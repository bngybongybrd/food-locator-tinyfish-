import type { RecommendationProfile } from "@/lib/domain/types";

export const japanCatalog: RecommendationProfile[] = [
  {
    sampleSlug: "jp-broth-lab",
    restaurantName: "Tokyo Broth Lab",
    neighborhood: "Tokyo",
    coordinates: {
      lat: 35.6812,
      lng: 139.7671
    },
    cuisineTags: ["ramen", "shoyu", "broth-forward"],
    vibeTags: ["solo dining", "quick meal", "specialist favorite"],
    bestFor: ["ramen cravings", "efficient lunches"],
    priceBand: "$$",
    shortPitch: "A high-confidence ramen specialist with reliable broth quality."
  },
  {
    sampleSlug: "jp-kissa-morning",
    restaurantName: "Kissa Morning Light",
    neighborhood: "Kyoto",
    coordinates: {
      lat: 35.0116,
      lng: 135.7681
    },
    cuisineTags: ["kissaten", "coffee", "breakfast", "toast"],
    vibeTags: ["quiet", "morning", "retro", "slow"],
    bestFor: ["breakfast", "solo mornings", "low-key cafe time"],
    priceBand: "$$",
    shortPitch: "A slower, quieter pick when you want atmosphere and comfort over hype."
  }
];
