import { z } from "zod";

export const analysisRequestSchema = z.object({
  marketCode: z.string().min(2),
  restaurantName: z.string().min(1),
  city: z.string().min(1),
  url: z.string().url().optional(),
  sampleSlug: z.string().optional(),
  mode: z.enum(["mock", "live", "auto"]).optional()
});

export type AnalysisRequestSchema = z.infer<typeof analysisRequestSchema>;

export const recommendationRequestSchema = z.object({
  marketCode: z.string().min(2),
  city: z.string().min(1),
  craving: z.string().optional(),
  area: z.string().optional(),
  vibe: z.string().optional(),
  budget: z.enum(["$", "$$", "$$$", "$$$$", ""]).optional(),
  bounds: z
    .object({
      north: z.number(),
      south: z.number(),
      east: z.number(),
      west: z.number()
    })
    .nullable()
    .optional(),
  mode: z.enum(["mock", "live", "auto"]).optional()
});

export type RecommendationRequestSchema = z.infer<typeof recommendationRequestSchema>;
