import type {
  ClaimBucket,
  ConfidenceLabel,
  ExtractedClaim,
  MarketPack,
  RestaurantAnalysisResult,
  RestaurantEntity,
  RestaurantInput,
  ScoreBreakdown,
  SourceContribution,
  SourceDocument
} from "@/lib/domain/types";
import {
  CLAIM_BUCKET_WEIGHTS,
  RECENCY_FACTORS,
  SOURCE_CLASS_LABELS,
  SOURCE_WEIGHTS
} from "@/lib/scoring/constants";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const interpolateAnchors = (
  value: number,
  anchors: Array<{ raw: number; normalized: number }>
) => {
  const ordered = [...anchors].sort((a, b) => a.raw - b.raw);

  if (value <= ordered[0].raw) {
    return ordered[0].normalized;
  }

  if (value >= ordered[ordered.length - 1].raw) {
    return ordered[ordered.length - 1].normalized;
  }

  for (let index = 0; index < ordered.length - 1; index += 1) {
    const left = ordered[index];
    const right = ordered[index + 1];

    if (value >= left.raw && value <= right.raw) {
      const ratio = (value - left.raw) / (right.raw - left.raw);
      return left.normalized + ratio * (right.normalized - left.normalized);
    }
  }

  return ordered[ordered.length - 1].normalized;
};

const normalizeRating = (document: SourceDocument, market: MarketPack) => {
  if (document.rawRating === null) {
    return null;
  }

  const profile = market.normalizationBundle.ratingProfiles[document.sourceId];

  if (profile) {
    return interpolateAnchors(document.rawRating, profile.anchors);
  }

  if (document.ratingScaleMax) {
    return clamp((document.rawRating / document.ratingScaleMax) * 100, 0, 100);
  }

  return null;
};

const reviewDetailScore = (length: number) => {
  if (length > 320) {
    return 1.1;
  }

  if (length > 120) {
    return 1;
  }

  return 0.6;
};

const reviewSpecificityScore = (claimCount: number, dishMentions: number) => {
  return claimCount > 1 || dishMentions > 0 ? 1.1 : 0.8;
};

const reviewBalanceScore = (review: SourceDocument["reviews"][number]) => {
  const positives = review.extractedClaims.filter(
    (claim) => claim.sentiment === "positive"
  ).length;
  const negatives = review.extractedClaims.filter(
    (claim) => claim.sentiment === "negative"
  ).length;

  return positives > 0 && negatives > 0 ? 1.05 : 0.85;
};

const reviewerScore = (quality: SourceDocument["reviews"][number]["reviewerQuality"]) => {
  if (quality === "established") {
    return 1.1;
  }

  if (quality === "suspicious") {
    return 0.6;
  }

  return 1;
};

const credibilityMultiplier = (
  document: SourceDocument,
  review: SourceDocument["reviews"][number]
) => {
  const raw =
    reviewDetailScore(review.text.length) *
    reviewSpecificityScore(review.extractedClaims.length, review.dishMentions.length) *
    RECENCY_FACTORS[review.recencyBucket] *
    reviewerScore(review.reviewerQuality) *
    reviewBalanceScore(review);

  return clamp(raw, 0.35, 1.6) * SOURCE_WEIGHTS[document.sourceClass];
};

const buildWeightedClaims = (documents: SourceDocument[]) =>
  documents.flatMap((document) =>
    document.reviews.flatMap((review, reviewIndex) => {
      const weight = credibilityMultiplier(document, review);

      return review.extractedClaims.map((claim) => ({
        ...claim,
        reviewWeight: weight * claim.confidence,
        sourceId: document.sourceId,
        reviewIndex,
        evidenceSnippet: claim.evidenceSnippet || review.text
      }));
    })
  );

const bucketScore = (claims: ExtractedClaim[]) => {
  if (!claims.length) {
    return 60;
  }

  const positiveMass = claims
    .filter((claim) => claim.sentiment === "positive")
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);
  const negativeMass = claims
    .filter((claim) => claim.sentiment === "negative")
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);

  const total = positiveMass + negativeMass;

  if (total === 0) {
    return 60;
  }

  return clamp(50 + ((positiveMass - negativeMass) / total) * 35, 0, 100);
};

const aggregateClusters = (claims: ExtractedClaim[]) => {
  const clusters = new Map<
    string,
    {
      bucket: ClaimBucket;
      sentiment: ExtractedClaim["sentiment"];
      target: string;
      weight: number;
      sources: Set<string>;
      snippet: string;
    }
  >();

  for (const claim of claims) {
    const key = `${claim.bucket}:${claim.sentiment}:${claim.target.toLowerCase()}`;
    const existing = clusters.get(key);

    if (existing) {
      existing.weight += claim.reviewWeight;
      existing.sources.add(claim.sourceId);
      continue;
    }

    clusters.set(key, {
      bucket: claim.bucket,
      sentiment: claim.sentiment,
      target: claim.target,
      weight: claim.reviewWeight,
      sources: new Set([claim.sourceId]),
      snippet: claim.evidenceSnippet
    });
  }

  return [...clusters.values()]
    .filter((cluster) => cluster.sources.size >= 2 || cluster.weight > 1.6)
    .sort((left, right) => right.weight - left.weight);
};

const buildWhy = (
  positives: string[],
  negatives: string[],
  hypeWarning: string | null,
  confidenceLabel: ConfidenceLabel
) => {
  const reasons: string[] = [];

  if (positives[0]) {
    reasons.push(positives[0]);
  }

  if (negatives[0]) {
    reasons.push(negatives[0]);
  }

  if (hypeWarning) {
    reasons.push(hypeWarning);
  }

  if (confidenceLabel !== "High") {
    reasons.push("Evidence is still limited or mixed across sources.");
  }

  return reasons.slice(0, 3);
};

const buildVerdict = (score: number, confidenceLabel: ConfidenceLabel) => {
  if (score >= 82 && confidenceLabel === "High") {
    return "Strong signal. Credible sources align on a genuinely worthwhile visit.";
  }

  if (score >= 70) {
    return "Promising, but double-check the trade-offs before you commit.";
  }

  if (score >= 55) {
    return "Mixed picture. This looks more situational than universally reliable.";
  }

  return "Proceed with caution. Negative signals outweigh the strongest praise.";
};

export const scoreRestaurant = ({
  input,
  entity,
  market,
  documents
}: {
  input: RestaurantInput;
  entity: RestaurantEntity;
  market: MarketPack;
  documents: SourceDocument[];
}): RestaurantAnalysisResult => {
  const successfulDocuments = documents.filter(
    (document) => document.status === "success" || document.status === "partial"
  );
  const weightedClaims = buildWeightedClaims(successfulDocuments);

  const bucketClaims = {
    food: weightedClaims.filter((claim) => claim.bucket === "food"),
    value: weightedClaims.filter((claim) => claim.bucket === "value"),
    experience: weightedClaims.filter((claim) => claim.bucket === "experience"),
    freshness: weightedClaims.filter((claim) => claim.bucket === "freshness"),
    hype: weightedClaims.filter((claim) => claim.bucket === "hype")
  };

  const food = bucketScore(bucketClaims.food);
  const value = bucketScore(bucketClaims.value);
  const experience = bucketScore(bucketClaims.experience);
  const freshness = bucketScore(bucketClaims.freshness);

  const claimBase =
    food * CLAIM_BUCKET_WEIGHTS.food +
    value * CLAIM_BUCKET_WEIGHTS.value +
    experience * CLAIM_BUCKET_WEIGHTS.experience +
    freshness * CLAIM_BUCKET_WEIGHTS.freshness;

  const ratings = successfulDocuments
    .map((document) => ({
      weight: SOURCE_WEIGHTS[document.sourceClass],
      rating: normalizeRating(document, market)
    }))
    .filter(
      (item): item is { weight: number; rating: number } => item.rating !== null
    );

  const ratingPrior = ratings.length
    ? ratings.reduce((sum, item) => sum + item.rating * item.weight, 0) /
      ratings.reduce((sum, item) => sum + item.weight, 0)
    : null;

  const baseScore =
    ratingPrior === null ? claimBase : claimBase * 0.75 + ratingPrior * 0.25;

  const positiveMass = weightedClaims
    .filter((claim) => claim.sentiment === "positive")
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);
  const negativeMass = weightedClaims
    .filter((claim) => claim.sentiment === "negative")
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);
  const disagreementRatio =
    positiveMass > 0 && negativeMass > 0
      ? Math.min(positiveMass, negativeMass) / Math.max(positiveMass, negativeMass)
      : 0;
  const consensusStrength = 1 - disagreementRatio;

  let consensusAdjustment = 0;

  if (consensusStrength >= 0.7) {
    consensusAdjustment = baseScore >= 50 ? 4 : -4;
  } else if (consensusStrength < 0.4) {
    consensusAdjustment = -4;
  }

  const broadHypeMass = weightedClaims
    .filter((claim) => claim.bucket === "hype")
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);
  const credibleSourceIds = new Set(
    successfulDocuments
      .filter(
        (document) =>
          document.sourceClass === "specialist" || document.sourceClass === "editorial"
      )
      .map((document) => document.sourceId)
  );

  const credibleQualityMass = weightedClaims
    .filter(
      (claim) =>
        credibleSourceIds.has(claim.sourceId) &&
        claim.sentiment === "positive" &&
        claim.bucket !== "hype"
    )
    .reduce((sum, claim) => sum + claim.reviewWeight, 0);
  const hypeGap = broadHypeMass - credibleQualityMass;

  let hypePenalty = 0;

  if (hypeGap > 20) {
    hypePenalty = -10;
  } else if (hypeGap > 12) {
    hypePenalty = -6;
  } else if (hypeGap >= 5) {
    hypePenalty = -3;
  }

  const trueScore = clamp(
    baseScore + consensusAdjustment + hypePenalty,
    0,
    100
  );

  const distinctSources = new Set(successfulDocuments.map((document) => document.sourceId))
    .size;
  const sourceDiversity = Math.min(100, distinctSources * 25);

  const avgSourceQuality =
    successfulDocuments.length === 0
      ? 0
      : successfulDocuments.reduce(
          (sum, document) => sum + SOURCE_WEIGHTS[document.sourceClass],
          0
        ) /
        successfulDocuments.length;

  const recencyValues = successfulDocuments.flatMap((document) =>
    document.reviews.map((review) => RECENCY_FACTORS[review.recencyBucket])
  );
  const recencyStrength =
    recencyValues.length === 0
      ? 0
      : ((recencyValues.reduce((sum, value) => sum + value, 0) /
          recencyValues.length -
          0.75) /
          0.4) *
        100;

  const confidenceScore = clamp(
    sourceDiversity * 0.35 +
      avgSourceQuality * 100 * 0.3 +
      recencyStrength * 0.2 +
      consensusStrength * 100 * 0.15,
    0,
    100
  );

  const confidenceLabel: ConfidenceLabel =
    confidenceScore >= 70 ? "High" : confidenceScore >= 40 ? "Medium" : "Low";

  const clusters = aggregateClusters(weightedClaims);
  const repeatedPositives = clusters
    .filter((cluster) => cluster.sentiment === "positive")
    .slice(0, 3)
    .map((cluster) => `${cluster.target} keeps showing up as a strength.`);
  const repeatedNegatives = clusters
    .filter((cluster) => cluster.sentiment === "negative")
    .slice(0, 3)
    .map((cluster) => `${cluster.target} repeatedly appears as a trade-off.`);

  const hypeWarning =
    hypePenalty < 0
      ? "Buzz is outrunning the strongest credible quality signals."
      : null;

  const why = buildWhy(repeatedPositives, repeatedNegatives, hypeWarning, confidenceLabel);

  const sourceContributions: SourceContribution[] = successfulDocuments.map((document) => ({
    sourceId: document.sourceId,
    sourceName: document.sourceName,
    sourceClass: document.sourceClass,
    status: document.status,
    weight: SOURCE_WEIGHTS[document.sourceClass],
    normalizedRating: normalizeRating(document, market),
    claimCount: document.reviews.reduce(
      (sum, review) => sum + review.extractedClaims.length,
      0
    ),
    topSignals: [
      SOURCE_CLASS_LABELS[document.sourceClass],
      document.isRoundup ? "Roundup article" : "Direct review",
      document.firsthandSignal > 0.66 ? "High firsthand confidence" : "Lower firsthand confidence"
    ]
  }));

  const scoreBreakdown: ScoreBreakdown = {
    food,
    value,
    experience,
    freshness,
    claimBase,
    ratingPrior,
    baseScore,
    consensusAdjustment,
    hypePenalty
  };

  return {
    input,
    entity,
    market: {
      code: market.marketCode,
      label: market.displayName
    },
    analyzedAt: new Date().toISOString(),
    trueScore: Math.round(trueScore),
    confidenceLabel,
    confidenceScore: Math.round(confidenceScore),
    why,
    verdict: buildVerdict(trueScore, confidenceLabel),
    scoreBreakdown,
    sourceContributions,
    repeatedPositives,
    repeatedNegatives,
    hypeWarning,
    sourceDocuments: documents
  };
};
