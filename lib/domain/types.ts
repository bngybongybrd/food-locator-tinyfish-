export type MarketCode = "sg" | "jp" | (string & {});
export type EvidenceStrategy = "editorial_first" | "specialist_first" | "hybrid";
export type BudgetBand = "$" | "$$" | "$$$" | "$$$$";
export type SourceClass =
  | "specialist"
  | "editorial"
  | "forum"
  | "google"
  | "social";
export type DocumentKind =
  | "specialist_review"
  | "editorial_review"
  | "broad_review"
  | "forum_discussion"
  | "social_mention";
export type SourceStatus =
  | "success"
  | "partial"
  | "failed"
  | "skipped"
  | "not_applicable";
export type ConfidenceLabel = "Low" | "Medium" | "High";
export type ClaimBucket = "food" | "value" | "experience" | "freshness" | "hype";
export type ClaimSentiment = "positive" | "negative";
export type ActivationStage = "primary" | "fallback" | "optional";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface RestaurantInput {
  marketCode: MarketCode;
  restaurantName: string;
  city: string;
  url?: string;
  sampleSlug?: string;
  mode?: "mock" | "live" | "auto";
}

export interface RecommendationQuery {
  marketCode: MarketCode;
  city: string;
  craving?: string;
  area?: string;
  vibe?: string;
  budget?: BudgetBand | "";
  bounds?: MapBounds | null;
  mode?: "mock" | "live" | "auto";
}

export interface RestaurantEntity {
  name: string;
  city: string;
  marketCode: MarketCode;
  countryLabel: string;
  canonicalSlug: string;
  categoryHints: string[];
  locationHints: string[];
  directUrl?: string;
}

export interface DiscoveryCandidate {
  domain: string;
  query: string;
  reason: string;
  score: number;
  url?: string;
  direct: boolean;
}

export interface SourcePluginContext {
  input: RestaurantInput;
  entity: RestaurantEntity;
  market: MarketPack;
  plugin: SourcePlugin;
  candidate: DiscoveryCandidate;
}

export interface TinyFishRawReview {
  author_name: string | null;
  author_meta: string | null;
  date_text: string | null;
  rating: number | null;
  text: string;
  dish_mentions: string[];
  signals: {
    queue: "positive" | "negative" | "neutral" | null;
    service: "positive" | "negative" | "neutral" | null;
    value: "positive" | "negative" | "neutral" | null;
    freshness: "positive" | "negative" | "neutral" | null;
    hype: "positive" | "negative" | "neutral" | null;
  };
}

export interface TinyFishRawSourceResult {
  source_type: "specialist" | "editorial" | "google" | "forum" | "social";
  source_name: string;
  restaurant_name: string | null;
  canonical_url: string | null;
  location_text: string | null;
  raw_rating: number | null;
  rating_scale_max: number | null;
  review_count: number | null;
  price_level: string | null;
  reviews: TinyFishRawReview[];
  summary_notes: string[];
  errors: string[];
}

export interface ExtractedClaim {
  bucket: ClaimBucket;
  sentiment: ClaimSentiment;
  target: string;
  confidence: number;
  reviewWeight: number;
  sourceId: string;
  evidenceSnippet: string;
  reviewIndex: number;
}

export interface ReviewEvidence {
  authorName: string | null;
  authorMeta: string | null;
  dateText: string | null;
  rating: number | null;
  text: string;
  dishMentions: string[];
  detailLevel: "short" | "medium" | "long";
  reviewerQuality: "established" | "unknown" | "suspicious";
  sentimentBalance: "balanced" | "one_sided";
  recencyBucket: "fresh" | "recent" | "stale" | "old";
  extractedClaims: ExtractedClaim[];
}

export interface SourceDocument {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceClass: SourceClass;
  documentKind: DocumentKind;
  marketCode: MarketCode;
  status: SourceStatus;
  matchedName: string | null;
  canonicalUrl: string | null;
  locationText: string | null;
  rawRating: number | null;
  ratingScaleMax: number | null;
  reviewCount: number | null;
  priceLevel: string | null;
  summaryNotes: string[];
  errors: string[];
  reviews: ReviewEvidence[];
  articleMatchConfidence: number;
  evidenceDensity: number;
  isDirectReview: boolean;
  isRoundup: boolean;
  firsthandSignal: number;
}

export interface SourceContribution {
  sourceId: string;
  sourceName: string;
  sourceClass: SourceClass;
  status: SourceStatus;
  weight: number;
  normalizedRating: number | null;
  claimCount: number;
  topSignals: string[];
}

export interface ScoreBreakdown {
  food: number;
  value: number;
  experience: number;
  freshness: number;
  claimBase: number;
  ratingPrior: number | null;
  baseScore: number;
  consensusAdjustment: number;
  hypePenalty: number;
}

export interface RestaurantAnalysisResult {
  input: RestaurantInput;
  entity: RestaurantEntity;
  market: {
    code: MarketCode;
    label: string;
  };
  analyzedAt: string;
  trueScore: number;
  confidenceLabel: ConfidenceLabel;
  confidenceScore: number;
  why: string[];
  verdict: string;
  scoreBreakdown: ScoreBreakdown;
  sourceContributions: SourceContribution[];
  repeatedPositives: string[];
  repeatedNegatives: string[];
  hypeWarning: string | null;
  sourceDocuments: SourceDocument[];
}

export interface RecommendationProfile {
  sampleSlug: string;
  restaurantName: string;
  neighborhood: string;
  coordinates: GeoPoint;
  cuisineTags: string[];
  vibeTags: string[];
  bestFor: string[];
  priceBand: BudgetBand;
  shortPitch: string;
}

export interface RecommendationOption {
  rank: number;
  rankScore: number;
  fitScore: number;
  reasons: string[];
  profile: RecommendationProfile;
  analysis: RestaurantAnalysisResult;
}

export interface RecommendationResult {
  query: RecommendationQuery;
  market: {
    code: MarketCode;
    label: string;
  };
  generatedAt: string;
  summary: string;
  recommendedFor: string[];
  recommendations: RecommendationOption[];
}

export interface RatingNormalizationProfile {
  sourceId: string;
  anchors: Array<{
    raw: number;
    normalized: number;
  }>;
}

export interface NormalizationBundle {
  ratingProfiles: Record<string, RatingNormalizationProfile>;
  priceScale: Record<string, number>;
}

export interface LocaleLexicon {
  phrases: Record<string, ClaimBucket>;
  venueTypes: string[];
}

export interface EntityResolutionProfile {
  normalizeName: (value: string) => string;
  normalizeLocation: (value: string) => string;
  resolveEntity: (input: RestaurantInput) => RestaurantEntity;
}

export interface MarketPack {
  marketCode: MarketCode;
  displayName: string;
  languages: string[];
  currencies: string[];
  evidenceStrategy: EvidenceStrategy;
  sourcePlugins: SourcePlugin[];
  entityResolutionProfile: EntityResolutionProfile;
  normalizationBundle: NormalizationBundle;
  lexicon: LocaleLexicon;
  fallbackPolicy: {
    minimumPrimarySources: number;
    allowFallback: boolean;
  };
}

export interface SourcePlugin {
  id: string;
  displayName: string;
  domains: string[];
  sourceClass: SourceClass;
  documentKind: DocumentKind;
  activationStage: ActivationStage;
  priority: number;
  supports: (input: RestaurantInput, market: MarketPack) => boolean;
  buildDiscoveryQueries: (
    input: RestaurantInput,
    entity: RestaurantEntity,
    market: MarketPack
  ) => string[];
  buildGoal: (context: SourcePluginContext) => string;
  transform: (
    raw: TinyFishRawSourceResult,
    context: SourcePluginContext
  ) => SourceDocument;
}

export interface MarketFixture {
  slug: string;
  label: string;
  input: RestaurantInput;
  entity: RestaurantEntity;
  sourceDocuments: SourceDocument[];
}
