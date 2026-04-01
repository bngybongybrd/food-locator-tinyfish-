import { z } from "zod";

export const tinyFishReviewSchema = z.object({
  author_name: z.string().nullable(),
  author_meta: z.string().nullable(),
  date_text: z.string().nullable(),
  rating: z.number().nullable(),
  text: z.string(),
  dish_mentions: z.array(z.string()),
  signals: z.object({
    queue: z.enum(["positive", "negative", "neutral"]).nullable(),
    service: z.enum(["positive", "negative", "neutral"]).nullable(),
    value: z.enum(["positive", "negative", "neutral"]).nullable(),
    freshness: z.enum(["positive", "negative", "neutral"]).nullable(),
    hype: z.enum(["positive", "negative", "neutral"]).nullable()
  })
});

export const tinyFishSourceSchema = z.object({
  source_type: z.enum(["specialist", "editorial", "google", "forum", "social"]),
  source_name: z.string(),
  restaurant_name: z.string().nullable(),
  canonical_url: z.string().nullable(),
  location_text: z.string().nullable(),
  raw_rating: z.number().nullable(),
  rating_scale_max: z.number().nullable(),
  review_count: z.number().nullable(),
  price_level: z.string().nullable(),
  reviews: z.array(tinyFishReviewSchema),
  summary_notes: z.array(z.string()),
  errors: z.array(z.string())
});

export const tinyFishRestaurantSearchSchema = z.object({
  restaurants: z.array(
    z.object({
      name: z.string(),
      maps_url: z.string().nullable(),
      neighborhood: z.string().nullable(),
      address: z.string().nullable(),
      price_level: z.string().nullable(),
      raw_rating: z.number().nullable(),
      review_count: z.number().nullable(),
      cuisine_tags: z.array(z.string()),
      summary: z.string().nullable(),
      latitude: z.number().nullable(),
      longitude: z.number().nullable()
    })
  ),
  notes: z.array(z.string()).default([]),
  errors: z.array(z.string()).default([])
});

export const tinyFishRunResponseSchema = z.object({
  run_id: z.string().nullable().optional(),
  status: z.enum(["PENDING", "RUNNING", "COMPLETED", "FAILED", "CANCELLED"]).optional(),
  result: z.unknown().nullable(),
  streaming_url: z.string().nullable().optional(),
  error: z
    .object({
      message: z.string(),
      category: z.string().optional(),
      code: z.string().optional(),
      retry_after: z.number().optional()
    })
    .nullable()
    .optional()
});

export type TinyFishSourceSchema = z.infer<typeof tinyFishSourceSchema>;
