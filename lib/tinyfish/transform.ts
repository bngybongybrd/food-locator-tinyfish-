import type {
  ClaimBucket,
  ClaimSentiment,
  MarketPack,
  SourceDocument,
  SourcePluginContext,
  TinyFishRawReview,
  TinyFishRawSourceResult
} from "@/lib/domain/types";

const inferReviewerQuality = (authorMeta: string | null) => {
  const lower = (authorMeta ?? "").toLowerCase();

  if (
    lower.includes("guide") ||
    lower.includes("review") ||
    lower.includes("contributor") ||
    lower.includes("writer")
  ) {
    return "established" as const;
  }

  if (lower.includes("sponsored") || lower.includes("ad")) {
    return "suspicious" as const;
  }

  return "unknown" as const;
};

const inferRecencyBucket = (dateText: string | null) => {
  const lower = (dateText ?? "").toLowerCase();

  if (!lower) {
    return "stale" as const;
  }

  if (lower.includes("day") || lower.includes("week")) {
    return "fresh" as const;
  }

  if (lower.includes("month")) {
    return "recent" as const;
  }

  if (lower.includes("year")) {
    return "old" as const;
  }

  return "stale" as const;
};

const toClaim = ({
  bucket,
  sentiment,
  target,
  evidenceSnippet,
  sourceId,
  reviewIndex
}: {
  bucket: ClaimBucket;
  sentiment: ClaimSentiment;
  target: string;
  evidenceSnippet: string;
  sourceId: string;
  reviewIndex: number;
}) => ({
  bucket,
  sentiment,
  target,
  confidence: 0.9,
  reviewWeight: 0,
  sourceId,
  evidenceSnippet,
  reviewIndex
});

const claimsFromSignals = (
  review: TinyFishRawReview,
  sourceId: string,
  reviewIndex: number,
  market: MarketPack
) => {
  const claims = [];
  const text = review.text;
  const lower = text.toLowerCase();

  if (review.signals.service && review.signals.service !== "neutral") {
    claims.push(
      toClaim({
        bucket: "experience",
        sentiment: review.signals.service,
        target: "service",
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  if (review.signals.queue && review.signals.queue !== "neutral") {
    claims.push(
      toClaim({
        bucket: "experience",
        sentiment: review.signals.queue,
        target: "queue",
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  if (review.signals.value && review.signals.value !== "neutral") {
    claims.push(
      toClaim({
        bucket: "value",
        sentiment: review.signals.value,
        target: "price",
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  if (review.signals.freshness && review.signals.freshness !== "neutral") {
    claims.push(
      toClaim({
        bucket: "freshness",
        sentiment: review.signals.freshness,
        target: "consistency",
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  if (review.signals.hype && review.signals.hype !== "neutral") {
    claims.push(
      toClaim({
        bucket: "hype",
        sentiment: review.signals.hype,
        target: "buzz",
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  if (review.dish_mentions.length) {
    claims.push(
      toClaim({
        bucket: "food",
        sentiment:
          lower.includes("dry") || lower.includes("overrated") || lower.includes("bland")
            ? "negative"
            : "positive",
        target: review.dish_mentions[0],
        evidenceSnippet: text,
        sourceId,
        reviewIndex
      })
    );
  }

  for (const [phrase, bucket] of Object.entries(market.lexicon.phrases)) {
    if (lower.includes(phrase.toLowerCase())) {
      claims.push(
        toClaim({
          bucket,
          sentiment:
            lower.includes("not") || lower.includes("slow") || lower.includes("overhyped")
              ? "negative"
              : "positive",
          target: phrase,
          evidenceSnippet: text,
          sourceId,
          reviewIndex
        })
      );
    }
  }

  return claims;
};

export const transformTinyFishResult = (
  raw: TinyFishRawSourceResult,
  context: SourcePluginContext
): SourceDocument => {
  const lowerSummaries = raw.summary_notes.join(" ").toLowerCase();
  const reviews = raw.reviews.map((review, reviewIndex) => ({
    authorName: review.author_name,
    authorMeta: review.author_meta,
    dateText: review.date_text,
    rating: review.rating,
    text: review.text,
    dishMentions: review.dish_mentions,
    detailLevel:
      review.text.length > 320
        ? ("long" as const)
        : review.text.length > 120
          ? ("medium" as const)
          : ("short" as const),
    reviewerQuality: inferReviewerQuality(review.author_meta),
    sentimentBalance:
      review.text.toLowerCase().includes("but") || review.text.toLowerCase().includes("however")
        ? ("balanced" as const)
        : ("one_sided" as const),
    recencyBucket: inferRecencyBucket(review.date_text),
    extractedClaims: claimsFromSignals(
      review,
      context.plugin.id,
      reviewIndex,
      context.market
    )
  }));

  const directSignals = raw.summary_notes.length + reviews.length;

  return {
    id: `${context.market.marketCode}:${context.plugin.id}:${context.candidate.domain}`,
    sourceId: context.plugin.id,
    sourceName: context.plugin.displayName,
    sourceClass: context.plugin.sourceClass,
    documentKind: context.plugin.documentKind,
    marketCode: context.market.marketCode,
    status: raw.errors.length ? "partial" : "success",
    matchedName: raw.restaurant_name,
    canonicalUrl: raw.canonical_url ?? context.candidate.url ?? null,
    locationText: raw.location_text,
    rawRating: raw.raw_rating,
    ratingScaleMax: raw.rating_scale_max,
    reviewCount: raw.review_count,
    priceLevel: raw.price_level,
    summaryNotes: raw.summary_notes,
    errors: raw.errors,
    reviews,
    articleMatchConfidence: raw.restaurant_name ? 0.9 : 0.55,
    evidenceDensity: clampDensity(directSignals, reviews),
    isDirectReview: !lowerSummaries.includes("roundup") && !lowerSummaries.includes("list"),
    isRoundup:
      lowerSummaries.includes("roundup") ||
      lowerSummaries.includes("list") ||
      lowerSummaries.includes("best"),
    firsthandSignal:
      lowerSummaries.includes("visited") || lowerSummaries.includes("tried") ? 0.9 : 0.65
  };
};

export const createFailedSourceDocument = (
  context: SourcePluginContext,
  message: string
): SourceDocument => ({
  id: `${context.market.marketCode}:${context.plugin.id}:${context.candidate.domain}`,
  sourceId: context.plugin.id,
  sourceName: context.plugin.displayName,
  sourceClass: context.plugin.sourceClass,
  documentKind: context.plugin.documentKind,
  marketCode: context.market.marketCode,
  status: "failed",
  matchedName: context.entity.name,
  canonicalUrl: context.candidate.url ?? null,
  locationText: context.entity.city,
  rawRating: null,
  ratingScaleMax: null,
  reviewCount: null,
  priceLevel: null,
  summaryNotes: [],
  errors: [message],
  reviews: [],
  articleMatchConfidence: 0,
  evidenceDensity: 0,
  isDirectReview: false,
  isRoundup: false,
  firsthandSignal: 0
});

const clampDensity = (signals: number, reviews: SourceDocument["reviews"]) => {
  const totalClaims = reviews.reduce(
    (sum, review) => sum + review.extractedClaims.length,
    0
  );

  return Math.min(1, (signals + totalClaims) / 8);
};
