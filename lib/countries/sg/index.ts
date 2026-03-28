import type { MarketPack } from "@/lib/domain/types";
import { singaporeLexicon } from "@/lib/countries/sg/lexicon";
import { singaporeNormalization } from "@/lib/countries/sg/normalization";
import { singaporeResolver } from "@/lib/countries/sg/resolver";
import { singaporeSources } from "@/lib/countries/sg/sources";

export const singaporePack: MarketPack = {
  marketCode: "sg",
  displayName: "Singapore",
  languages: ["en", "zh"],
  currencies: ["SGD"],
  evidenceStrategy: "editorial_first",
  sourcePlugins: singaporeSources.sort((left, right) => right.priority - left.priority),
  entityResolutionProfile: singaporeResolver,
  normalizationBundle: singaporeNormalization,
  lexicon: singaporeLexicon,
  fallbackPolicy: {
    minimumPrimarySources: 2,
    allowFallback: true
  }
};
