import type { NormalizationBundle } from "@/lib/domain/types";

export const singaporeNormalization: NormalizationBundle = {
  ratingProfiles: {
    "google-sg": {
      sourceId: "google-sg",
      anchors: [
        { raw: 4, normalized: 60 },
        { raw: 4.2, normalized: 68 },
        { raw: 4.4, normalized: 75 },
        { raw: 4.6, normalized: 82 },
        { raw: 4.8, normalized: 90 }
      ]
    },
    "openrice-sg": {
      sourceId: "openrice-sg",
      anchors: [
        { raw: 3.2, normalized: 62 },
        { raw: 3.4, normalized: 72 },
        { raw: 3.6, normalized: 80 },
        { raw: 3.8, normalized: 88 }
      ]
    },
    "burpple-reviews-sg": {
      sourceId: "burpple-reviews-sg",
      anchors: [
        { raw: 3.2, normalized: 62 },
        { raw: 3.4, normalized: 72 },
        { raw: 3.6, normalized: 80 },
        { raw: 3.8, normalized: 88 }
      ]
    }
  },
  priceScale: {
    SGD: 1
  }
};
