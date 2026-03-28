import type { ClaimBucket, SourceClass } from "@/lib/domain/types";

export const SOURCE_WEIGHTS: Record<SourceClass, number> = {
  specialist: 1,
  editorial: 0.85,
  forum: 0.7,
  google: 0.55,
  social: 0.25
};

export const CLAIM_BUCKET_WEIGHTS: Record<Exclude<ClaimBucket, "hype">, number> = {
  food: 0.45,
  value: 0.2,
  experience: 0.2,
  freshness: 0.15
};

export const RECENCY_FACTORS = {
  fresh: 1.15,
  recent: 1.05,
  stale: 0.95,
  old: 0.75
} as const;

export const SOURCE_CLASS_LABELS: Record<SourceClass, string> = {
  specialist: "Local specialist",
  editorial: "Editorial review",
  forum: "Forum discussion",
  google: "Google cross-check",
  social: "Social buzz"
};
