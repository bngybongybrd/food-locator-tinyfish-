import type { MarketFixture } from "@/lib/domain/types";

export const singaporeFixtures: MarketFixture[] = [
  {
    slug: "sg-ember-lane",
    label: "Ember Lane Noodles",
    input: {
      marketCode: "sg",
      restaurantName: "Ember Lane Noodles",
      city: "Singapore",
      mode: "mock",
      sampleSlug: "sg-ember-lane"
    },
    entity: {
      name: "Ember Lane Noodles",
      city: "Singapore",
      marketCode: "sg",
      countryLabel: "Singapore",
      canonicalSlug: "ember-lane-noodles-singapore",
      categoryHints: ["hawker", "noodles"],
      locationHints: ["Bugis", "Singapore"]
    },
    sourceDocuments: [
      {
        id: "sg:sethlui:ember-lane",
        sourceId: "sethlui-sg",
        sourceName: "SethLui",
        sourceClass: "editorial",
        documentKind: "editorial_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Ember Lane Noodles",
        canonicalUrl: "https://sethlui.com/ember-lane-noodles",
        locationText: "Bugis, Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: null,
        priceLevel: "$$",
        summaryNotes: ["Direct tasting review with strong broth and slower lunchtime queue."],
        errors: [],
        articleMatchConfidence: 0.94,
        evidenceDensity: 0.92,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.92,
        reviews: [
          {
            authorName: "Editor",
            authorMeta: "food writer",
            dateText: "3 weeks ago",
            rating: null,
            text: "The prawn broth tastes rich and smoky, but the weekday queue moves slowly and the portions feel slightly small for the price.",
            dishMentions: ["prawn broth", "noodles"],
            detailLevel: "long",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "prawn broth",
                confidence: 0.95,
                reviewWeight: 0,
                sourceId: "sethlui-sg",
                evidenceSnippet: "The prawn broth tastes rich and smoky.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "queue",
                confidence: 0.9,
                reviewWeight: 0,
                sourceId: "sethlui-sg",
                evidenceSnippet: "The weekday queue moves slowly.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "negative",
                target: "portion size",
                confidence: 0.86,
                reviewWeight: 0,
                sourceId: "sethlui-sg",
                evidenceSnippet: "The portions feel slightly small for the price.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:eatbook:ember-lane",
        sourceId: "eatbook-sg",
        sourceName: "Eatbook",
        sourceClass: "editorial",
        documentKind: "editorial_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Ember Lane Noodles",
        canonicalUrl: "https://eatbook.sg/ember-lane-noodles",
        locationText: "Bugis, Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: null,
        priceLevel: "$$",
        summaryNotes: ["Strong noodle texture and strong queue warning."],
        errors: [],
        articleMatchConfidence: 0.91,
        evidenceDensity: 0.88,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.89,
        reviews: [
          {
            authorName: "Team Eatbook",
            authorMeta: "editorial review",
            dateText: "2 months ago",
            rating: null,
            text: "The noodles hold their bite nicely and the sambal adds depth, but the lunch rush can be punishing if you arrive late.",
            dishMentions: ["noodles", "sambal"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "noodle texture",
                confidence: 0.9,
                reviewWeight: 0,
                sourceId: "eatbook-sg",
                evidenceSnippet: "The noodles hold their bite nicely.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "queue",
                confidence: 0.84,
                reviewWeight: 0,
                sourceId: "eatbook-sg",
                evidenceSnippet: "The lunch rush can be punishing.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:reddit:ember-lane",
        sourceId: "reddit-sg",
        sourceName: "Reddit Singapore",
        sourceClass: "forum",
        documentKind: "forum_discussion",
        marketCode: "sg",
        status: "partial",
        matchedName: "Ember Lane Noodles",
        canonicalUrl: "https://reddit.com/r/singaporefood/comments/ember_lane",
        locationText: "Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: 5,
        priceLevel: "$$",
        summaryNotes: ["Mixed buzz: strong broth praise but some overhype talk."],
        errors: [],
        articleMatchConfidence: 0.74,
        evidenceDensity: 0.7,
        isDirectReview: false,
        isRoundup: false,
        firsthandSignal: 0.58,
        reviews: [
          {
            authorName: "ramenrun",
            authorMeta: "local guide",
            dateText: "4 weeks ago",
            rating: null,
            text: "Worth trying once for the broth, but social media made it sound more life-changing than it really is.",
            dishMentions: ["broth"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "broth",
                confidence: 0.82,
                reviewWeight: 0,
                sourceId: "reddit-sg",
                evidenceSnippet: "Worth trying once for the broth.",
                reviewIndex: 0
              },
              {
                bucket: "hype",
                sentiment: "positive",
                target: "buzz",
                confidence: 0.8,
                reviewWeight: 0,
                sourceId: "reddit-sg",
                evidenceSnippet: "Social media made it sound more life-changing than it really is.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:google:ember-lane",
        sourceId: "google-sg",
        sourceName: "Google Maps Singapore",
        sourceClass: "google",
        documentKind: "broad_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Ember Lane Noodles",
        canonicalUrl: "https://maps.google.com/?cid=ember-lane",
        locationText: "Bugis, Singapore",
        rawRating: 4.5,
        ratingScaleMax: 5,
        reviewCount: 364,
        priceLevel: "$$",
        summaryNotes: ["Popular with office crowd; long queues show up frequently."],
        errors: [],
        articleMatchConfidence: 0.88,
        evidenceDensity: 0.8,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.74,
        reviews: [
          {
            authorName: "GMaps user",
            authorMeta: "118 reviews",
            dateText: "1 month ago",
            rating: 4,
            text: "Broth is satisfying, but the wait can hit forty minutes at lunch and prices have crept up.",
            dishMentions: ["broth"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "broth",
                confidence: 0.84,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Broth is satisfying.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "queue",
                confidence: 0.8,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "The wait can hit forty minutes at lunch.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "negative",
                target: "pricing",
                confidence: 0.74,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Prices have crept up.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "sg-orchid-room",
    label: "Orchid Room Patisserie",
    input: {
      marketCode: "sg",
      restaurantName: "Orchid Room Patisserie",
      city: "Singapore",
      mode: "mock",
      sampleSlug: "sg-orchid-room"
    },
    entity: {
      name: "Orchid Room Patisserie",
      city: "Singapore",
      marketCode: "sg",
      countryLabel: "Singapore",
      canonicalSlug: "orchid-room-patisserie-singapore",
      categoryHints: ["dessert", "cafe"],
      locationHints: ["Tanjong Pagar", "Singapore"]
    },
    sourceDocuments: [
      {
        id: "sg:ladyironchef:orchid-room",
        sourceId: "ladyironchef-sg",
        sourceName: "Ladyironchef",
        sourceClass: "editorial",
        documentKind: "editorial_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Orchid Room Patisserie",
        canonicalUrl: "https://ladyironchef.com/orchid-room-patisserie",
        locationText: "Tanjong Pagar, Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: null,
        priceLevel: "$$$",
        summaryNotes: ["Elegant desserts, strong atmosphere, softer value proposition."],
        errors: [],
        articleMatchConfidence: 0.9,
        evidenceDensity: 0.86,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.9,
        reviews: [
          {
            authorName: "Reviewer",
            authorMeta: "editorial team",
            dateText: "5 weeks ago",
            rating: null,
            text: "Beautiful plated desserts and a calm room, though the set menu pricing feels premium for the portion sizes.",
            dishMentions: ["plated desserts"],
            detailLevel: "long",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "desserts",
                confidence: 0.9,
                reviewWeight: 0,
                sourceId: "ladyironchef-sg",
                evidenceSnippet: "Beautiful plated desserts.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "positive",
                target: "ambience",
                confidence: 0.86,
                reviewWeight: 0,
                sourceId: "ladyironchef-sg",
                evidenceSnippet: "A calm room.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "negative",
                target: "set menu pricing",
                confidence: 0.82,
                reviewWeight: 0,
                sourceId: "ladyironchef-sg",
                evidenceSnippet: "Pricing feels premium for the portion sizes.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:google:orchid-room",
        sourceId: "google-sg",
        sourceName: "Google Maps Singapore",
        sourceClass: "google",
        documentKind: "broad_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Orchid Room Patisserie",
        canonicalUrl: "https://maps.google.com/?cid=orchid-room",
        locationText: "Tanjong Pagar, Singapore",
        rawRating: 4.7,
        ratingScaleMax: 5,
        reviewCount: 210,
        priceLevel: "$$$",
        summaryNotes: ["Instagrammable cafe with consistently strong service notes."],
        errors: [],
        articleMatchConfidence: 0.87,
        evidenceDensity: 0.82,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.73,
        reviews: [
          {
            authorName: "Dessert fan",
            authorMeta: "62 reviews",
            dateText: "2 weeks ago",
            rating: 5,
            text: "Service was gentle and polished, and the yuzu tart tasted bright and fresh.",
            dishMentions: ["yuzu tart"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "one_sided",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "experience",
                sentiment: "positive",
                target: "service",
                confidence: 0.84,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Service was gentle and polished.",
                reviewIndex: 0
              },
              {
                bucket: "food",
                sentiment: "positive",
                target: "yuzu tart",
                confidence: 0.84,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "The yuzu tart tasted bright and fresh.",
                reviewIndex: 0
              },
              {
                bucket: "freshness",
                sentiment: "positive",
                target: "desserts",
                confidence: 0.8,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Fresh.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "sg-lagoon-claypot",
    label: "Lagoon Claypot Kitchen",
    input: {
      marketCode: "sg",
      restaurantName: "Lagoon Claypot Kitchen",
      city: "Singapore",
      mode: "mock",
      sampleSlug: "sg-lagoon-claypot"
    },
    entity: {
      name: "Lagoon Claypot Kitchen",
      city: "Singapore",
      marketCode: "sg",
      countryLabel: "Singapore",
      canonicalSlug: "lagoon-claypot-kitchen-singapore",
      categoryHints: ["zi char", "claypot", "seafood"],
      locationHints: ["Katong", "Singapore"]
    },
    sourceDocuments: [
      {
        id: "sg:danielfooddiary:lagoon-claypot",
        sourceId: "daniel-food-diary-sg",
        sourceName: "DanielFoodDiary",
        sourceClass: "editorial",
        documentKind: "editorial_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Lagoon Claypot Kitchen",
        canonicalUrl: "https://danielfooddiary.com/lagoon-claypot-kitchen",
        locationText: "Katong, Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: null,
        priceLevel: "$$",
        summaryNotes: ["Excellent claypot rice crust, generous portions, louder group setting."],
        errors: [],
        articleMatchConfidence: 0.9,
        evidenceDensity: 0.84,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.9,
        reviews: [
          {
            authorName: "Editor",
            authorMeta: "food writer",
            dateText: "6 weeks ago",
            rating: null,
            text: "The claypot rice arrives with a satisfying crisp edge and the seafood portions feel fair for the price, though it gets loud once families pile in.",
            dishMentions: ["claypot rice", "seafood"],
            detailLevel: "long",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "claypot rice crust",
                confidence: 0.92,
                reviewWeight: 0,
                sourceId: "daniel-food-diary-sg",
                evidenceSnippet: "The claypot rice arrives with a satisfying crisp edge.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "positive",
                target: "portion value",
                confidence: 0.88,
                reviewWeight: 0,
                sourceId: "daniel-food-diary-sg",
                evidenceSnippet: "Seafood portions feel fair for the price.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "noise level",
                confidence: 0.74,
                reviewWeight: 0,
                sourceId: "daniel-food-diary-sg",
                evidenceSnippet: "It gets loud once families pile in.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:google:lagoon-claypot",
        sourceId: "google-sg",
        sourceName: "Google Maps Singapore",
        sourceClass: "google",
        documentKind: "broad_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Lagoon Claypot Kitchen",
        canonicalUrl: "https://maps.google.com/?cid=lagoon-claypot",
        locationText: "Katong, Singapore",
        rawRating: 4.4,
        ratingScaleMax: 5,
        reviewCount: 401,
        priceLevel: "$$",
        summaryNotes: ["Group-friendly with reliable value, but waits spike on weekends."],
        errors: [],
        articleMatchConfidence: 0.85,
        evidenceDensity: 0.78,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.7,
        reviews: [
          {
            authorName: "Claypot fan",
            authorMeta: "84 reviews",
            dateText: "1 month ago",
            rating: 4,
            text: "Good value for sharing and the claypot rice stays fragrant, but expect a queue on Friday night.",
            dishMentions: ["claypot rice"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "value",
                sentiment: "positive",
                target: "sharing value",
                confidence: 0.84,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Good value for sharing.",
                reviewIndex: 0
              },
              {
                bucket: "food",
                sentiment: "positive",
                target: "claypot rice",
                confidence: 0.82,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "The claypot rice stays fragrant.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "negative",
                target: "queue",
                confidence: 0.72,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Expect a queue on Friday night.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "sg-harbour-ember",
    label: "Harbour Ember Yakitori",
    input: {
      marketCode: "sg",
      restaurantName: "Harbour Ember Yakitori",
      city: "Singapore",
      mode: "mock",
      sampleSlug: "sg-harbour-ember"
    },
    entity: {
      name: "Harbour Ember Yakitori",
      city: "Singapore",
      marketCode: "sg",
      countryLabel: "Singapore",
      canonicalSlug: "harbour-ember-yakitori-singapore",
      categoryHints: ["yakitori", "japanese grill", "bar"],
      locationHints: ["Duxton", "Singapore"]
    },
    sourceDocuments: [
      {
        id: "sg:therantingpanda:harbour-ember",
        sourceId: "therantingpanda-sg",
        sourceName: "The Ranting Panda",
        sourceClass: "editorial",
        documentKind: "editorial_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Harbour Ember Yakitori",
        canonicalUrl: "https://therantingpanda.com/harbour-ember-yakitori",
        locationText: "Duxton, Singapore",
        rawRating: null,
        ratingScaleMax: null,
        reviewCount: null,
        priceLevel: "$$$",
        summaryNotes: ["Smoky skewers, good pacing, expensive but worthwhile for date-night energy."],
        errors: [],
        articleMatchConfidence: 0.89,
        evidenceDensity: 0.83,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.88,
        reviews: [
          {
            authorName: "Reviewer",
            authorMeta: "editorial team",
            dateText: "2 months ago",
            rating: null,
            text: "Skewers arrive with excellent char and the bar team keeps the evening moving, though the bill climbs quickly if you order widely.",
            dishMentions: ["skewers"],
            detailLevel: "long",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "recent",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "char on skewers",
                confidence: 0.91,
                reviewWeight: 0,
                sourceId: "therantingpanda-sg",
                evidenceSnippet: "Skewers arrive with excellent char.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "positive",
                target: "service pacing",
                confidence: 0.83,
                reviewWeight: 0,
                sourceId: "therantingpanda-sg",
                evidenceSnippet: "The bar team keeps the evening moving.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "negative",
                target: "bill size",
                confidence: 0.78,
                reviewWeight: 0,
                sourceId: "therantingpanda-sg",
                evidenceSnippet: "The bill climbs quickly if you order widely.",
                reviewIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "sg:google:harbour-ember",
        sourceId: "google-sg",
        sourceName: "Google Maps Singapore",
        sourceClass: "google",
        documentKind: "broad_review",
        marketCode: "sg",
        status: "success",
        matchedName: "Harbour Ember Yakitori",
        canonicalUrl: "https://maps.google.com/?cid=harbour-ember",
        locationText: "Duxton, Singapore",
        rawRating: 4.6,
        ratingScaleMax: 5,
        reviewCount: 292,
        priceLevel: "$$$",
        summaryNotes: ["Late-night favorite with reliable skewers and polished service."],
        errors: [],
        articleMatchConfidence: 0.86,
        evidenceDensity: 0.8,
        isDirectReview: true,
        isRoundup: false,
        firsthandSignal: 0.75,
        reviews: [
          {
            authorName: "Night diner",
            authorMeta: "47 reviews",
            dateText: "3 weeks ago",
            rating: 5,
            text: "Great late-night yakitori spot with attentive service and nicely paced courses, even if it is not cheap.",
            dishMentions: ["yakitori"],
            detailLevel: "medium",
            reviewerQuality: "established",
            sentimentBalance: "balanced",
            recencyBucket: "fresh",
            extractedClaims: [
              {
                bucket: "food",
                sentiment: "positive",
                target: "yakitori",
                confidence: 0.86,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Great late-night yakitori spot.",
                reviewIndex: 0
              },
              {
                bucket: "experience",
                sentiment: "positive",
                target: "service",
                confidence: 0.81,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "Attentive service and nicely paced courses.",
                reviewIndex: 0
              },
              {
                bucket: "value",
                sentiment: "negative",
                target: "price",
                confidence: 0.7,
                reviewWeight: 0,
                sourceId: "google-sg",
                evidenceSnippet: "It is not cheap.",
                reviewIndex: 0
              }
            ]
          }
        ]
      }
    ]
  }
];
