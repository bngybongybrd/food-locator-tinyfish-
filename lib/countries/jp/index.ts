import type { MarketPack } from "@/lib/domain/types";
import { japanLexicon } from "@/lib/countries/jp/lexicon";
import { japanNormalization } from "@/lib/countries/jp/normalization";
import { japanResolver } from "@/lib/countries/jp/resolver";
import { japanSources } from "@/lib/countries/jp/sources";

export const japanPack: MarketPack = {
  marketCode: "jp",
  displayName: "Japan",
  languages: ["ja", "en"],
  currencies: ["JPY"],
  evidenceStrategy: "specialist_first",
  sourcePlugins: japanSources.sort((left, right) => right.priority - left.priority),
  entityResolutionProfile: japanResolver,
  normalizationBundle: japanNormalization,
  lexicon: japanLexicon,
  fallbackPolicy: {
    minimumPrimarySources: 2,
    allowFallback: true
  }
};
