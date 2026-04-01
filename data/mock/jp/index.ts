import type { MarketFixture } from "@/lib/domain/types";
import { japanExtraFixtures } from "@/data/mock/jp/extra";

export const japanFixtures: MarketFixture[] = [
  {
    slug: "jp-broth-lab",
    label: "Tokyo Broth Lab",
    input: {
      marketCode: "jp",
      restaurantName: "Tokyo Broth Lab",
      city: "Tokyo",
      mode: "mock",
      sampleSlug: "jp-broth-lab"
    },
    entity: {
      name: "Tokyo Broth Lab",
      city: "Tokyo",
      marketCode: "jp",
      countryLabel: "Japan",
      canonicalSlug: "tokyo-broth-lab-tokyo",
      categoryHints: ["ramen"],
      locationHints: ["Tokyo"]
    },
    sourceDocuments: [
      {
        id: "jp:tabelog:broth-lab",
        sourceId: "tabelog",
        sourceName: "Tabelog",
        sourceClass: "specialist",
        documentKind: "specialist_review",
        marketCode: "jp",
        status: "success",
        matchedName: "Tokyo Broth Lab",
        canonicalUrl: "https://tabelog.com/tokyo-broth-lab",
        locationText: "Tokyo",
        rawRating: 3.62,
        ratingScaleMax: 5,
        reviewCount: 281,
        priceLevel: "JPY 1200",
        summaryNotes: ["Return-worthy bowl with strong broth and attentive service."],
        errors: [],
        articleMatchConfidence: 0.95,
        evidenceDensity: 0.88,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.91,
        reviews: [
          {
            authorName: "Ramen lover",
            authorMeta: "reviewer",
            dateText: "1 month ago",
            rating: 3.7,
            text: "The shoyu broth is deep and balanced, and service is quick even during peak lunch.",
            dishMentions: ["shoyu broth"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "one_sided",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "shoyu broth",
                confidence: 0.9,
                reviewWeight: 0,
                sourceId: "tabelog",
                evidenceSnippet: "The shoyu broth is deep and balanced.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "positive",
                target: "service",
                confidence: 0.82,
                reviewWeight: 0,
                sourceId: "tabelog",
                evidenceSnippet: "Service is quick even during peak lunch.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "jp:ramendb:broth-lab",
        sourceId: "ramendb",
        sourceName: "RamenDB",
        sourceClass: "specialist",
        documentKind: "specialist_review",
        marketCode: "jp",
        status: "success",
        matchedName: "Tokyo Broth Lab",
        canonicalUrl: "https://ramendb.supleks.jp/tokyo-broth-lab",
        locationText: "Tokyo",
        rawRating: 86,
        ratingScaleMax: 100,
        reviewCount: 132,
        priceLevel: "JPY 1100",
        summaryNotes: ["Consistent ramen quality with strong broth praise."],
        errors: [],
        articleMatchConfidence: 0.93,
        evidenceDensity: 0.8,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.88,
        reviews: [
          {
            authorName: "Noodlehunter",
            authorMeta: "guide",
            dateText: "3 weeks ago",
            rating: 86,
            text: "Excellent broth body and good noodle bite, though the egg felt a little cold on arrival.",
            dishMentions: ["broth", "noodle", "egg"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "broth body",
                confidence: 0.88,
                reviewWeight: 0,
                sourceId: "ramendb",
                evidenceSnippet: "Excellent broth body.",
                reviewIndex: 0
              },
              {
                bucket: "food",
                sentiment: "negative",
                target: "egg temperature",
                confidence: 0.72,
                reviewWeight: 0,
                sourceId: "ramendb",
                evidenceSnippet: "The egg felt a little cold on arrival.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  },
  ...japanExtraFixtures
];
