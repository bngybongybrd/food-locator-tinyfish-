import type { MarketFixture } from "@/lib/domain/types";

export const japanExtraFixtures: MarketFixture[] = [
  {
    slug: "jp-kissa-morning",
    label: "Kissa Morning Light",
    input: {
      marketCode: "jp",
      restaurantName: "Kissa Morning Light",
      city: "Kyoto",
      mode: "mock",
      sampleSlug: "jp-kissa-morning"
    },
    entity: {
      name: "Kissa Morning Light",
      city: "Kyoto",
      marketCode: "jp",
      countryLabel: "Japan",
      canonicalSlug: "kissa-morning-light-kyoto",
      categoryHints: ["kissaten", "coffee", "breakfast"],
      locationHints: ["Kyoto"]
    },
    sourceDocuments: [
      {
        id: "jp:tabelog:kissa-morning",
        sourceId: "tabelog",
        sourceName: "Tabelog",
        sourceClass: "specialist",
        documentKind: "specialist_review",
        marketCode: "jp",
        status: "success",
        matchedName: "Kissa Morning Light",
        canonicalUrl: "https://tabelog.com/kissa-morning-light",
        locationText: "Kyoto",
        rawRating: 3.51,
        ratingScaleMax: 5,
        reviewCount: 139,
        priceLevel: "JPY 900",
        summaryNotes: ["Warm toast set, quiet room, dependable morning stop."],
        errors: [],
        articleMatchConfidence: 0.92,
        evidenceDensity: 0.8,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.88,
        reviews: [
          {
            authorName: "Cafe walker",
            authorMeta: "reviewer",
            dateText: "2 months ago",
            rating: 3.5,
            text: "The thick toast set is comforting and the room stays pleasantly quiet, though service can feel a little reserved.",
            dishMentions: ["toast set", "coffee"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "toast set",
                confidence: 0.86,
                reviewWeight: 0,
                sourceId: "tabelog",
                evidenceSnippet: "The thick toast set is comforting.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "positive",
                target: "quiet room",
                confidence: 0.8,
                reviewWeight: 0,
                sourceId: "tabelog",
                evidenceSnippet: "The room stays pleasantly quiet.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "reserved service",
                confidence: 0.68,
                reviewWeight: 0,
                sourceId: "tabelog",
                evidenceSnippet: "Service can feel a little reserved.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "jp:google:kissa-morning",
        sourceId: "google-jp",
        sourceName: "Google Maps Japan",
        sourceClass: "google",
        documentKind: "broad_review",
        marketCode: "jp",
        status: "success",
        matchedName: "Kissa Morning Light",
        canonicalUrl: "https://maps.google.com/?cid=kissa-morning",
        locationText: "Kyoto",
        rawRating: 4.4,
        ratingScaleMax: 5,
        reviewCount: 189,
        priceLevel: "JPY 900",
        summaryNotes: ["Relaxing breakfast cafe with strong toast and coffee reviews."],
        errors: [],
        articleMatchConfidence: 0.85,
        evidenceDensity: 0.76,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.72,
        reviews: [
          {
            authorName: "Morning regular",
            authorMeta: "33 reviews",
            dateText: "3 weeks ago",
            rating: 4,
            text: "A calm breakfast stop with buttery toast and good coffee, though seats fill up on weekends.",
            dishMentions: ["toast", "coffee"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "buttery toast",
                confidence: 0.82,
                reviewWeight: 0,
                sourceId: "google-jp",
                evidenceSnippet: "Buttery toast and good coffee.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "weekend seats",
                confidence: 0.7,
                reviewWeight: 0,
                sourceId: "google-jp",
                evidenceSnippet: "Seats fill up on weekends.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  }
];
