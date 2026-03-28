import type { NormalizationBundle } from "@/lib/domain/types";

export const japanNormalization: NormalizationBundle = {
  ratingProfiles: {
    tabelog: {
      sourceId: "tabelog",
      anchors: [
        { raw: 3.2, normalized: 62 },
        { raw: 3.4, normalized: 72 },
        { raw: 3.6, normalized: 80 },
        { raw: 3.8, normalized: 88 }
      ]
    },
    ramendb: {
      sourceId: "ramendb",
      anchors: [
        { raw: 75, normalized: 68 },
        { raw: 80, normalized: 76 },
        { raw: 85, normalized: 84 },
        { raw: 90, normalized: 91 }
      ]
    },
    "google-jp": {
      sourceId: "google-jp",
      anchors: [
        { raw: 4, normalized: 60 },
        { raw: 4.2, normalized: 68 },
        { raw: 4.4, normalized: 75 },
        { raw: 4.6, normalized: 82 },
        { raw: 4.8, normalized: 90 }
      ]
    }
  },
  priceScale: {
    JPY: 1
  }
};
