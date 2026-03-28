import type { MarketCode, MarketPack } from "@/lib/domain/types";
import { japanPack } from "@/lib/countries/jp";
import { singaporePack } from "@/lib/countries/sg";

export const marketPacks: Record<MarketCode, MarketPack> = {
  sg: singaporePack,
  jp: japanPack
};

export const getMarketPack = (marketCode: MarketCode) => {
  const pack = marketPacks[marketCode];

  if (!pack) {
    throw new Error(`Unknown market pack: ${marketCode}`);
  }

  return pack;
};

export const allMarketPacks = Object.values(marketPacks);
