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
