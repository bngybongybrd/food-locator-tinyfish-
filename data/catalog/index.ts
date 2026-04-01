import type { MarketCode, RecommendationProfile } from "@/lib/domain/types";
import { japanCatalog } from "@/data/catalog/jp";
import { singaporeCatalog } from "@/data/catalog/sg";

export const catalogByMarket: Record<MarketCode, RecommendationProfile[]> = {
  sg: singaporeCatalog,
  jp: japanCatalog
};

export const getCatalogForMarket = (marketCode: MarketCode) => {
  const catalog = catalogByMarket[marketCode];

  if (!catalog?.length) {
    throw new Error(`No recommendation catalog registered for market: ${marketCode}`);
  }

  return catalog;
};
