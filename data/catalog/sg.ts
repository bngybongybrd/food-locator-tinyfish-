import type { RecommendationProfile } from "@/lib/domain/types";

export const singaporeCatalog: RecommendationProfile[] = [
  {
    sampleSlug: "sg-ember-lane",
    restaurantName: "Ember Lane Noodles",
    neighborhood: "Bugis",
    coordinates: {
      lat: 1.2998,
      lng: 103.8545
    },
    cuisineTags: ["prawn noodles", "hawker", "spicy", "comfort food"],
    vibeTags: ["casual", "queue-worthy", "lunch", "local favorite"],
    bestFor: ["quick comfort meal", "solo lunch", "spicy cravings"],
    priceBand: "$$",
    shortPitch: "Rich broth, high signal from blogs, and worth it if you can stomach the queue."
  },
  {
    sampleSlug: "sg-orchid-room",
    restaurantName: "Orchid Room Patisserie",
    neighborhood: "Tanjong Pagar",
    coordinates: {
      lat: 1.2776,
      lng: 103.8457
    },
    cuisineTags: ["desserts", "patisserie", "cafe", "tea"],
    vibeTags: ["date night", "quiet", "polished", "instagrammable"],
    bestFor: ["dessert dates", "slow afternoons", "celebrations"],
    priceBand: "$$$",
    shortPitch: "Elegant desserts and atmosphere, with a premium price that needs the right mood."
  },
  {
    sampleSlug: "sg-lagoon-claypot",
    restaurantName: "Lagoon Claypot Kitchen",
    neighborhood: "Katong",
    coordinates: {
      lat: 1.3038,
      lng: 103.9048
    },
    cuisineTags: ["zi char", "claypot", "seafood", "family-style"],
    vibeTags: ["group dinner", "hearty", "value", "no-frills"],
    bestFor: ["family dinners", "rainy nights", "big appetites"],
    priceBand: "$$",
    shortPitch: "A value-forward zi char pick with crowd-pleasing claypot dishes and strong group energy."
  },
  {
    sampleSlug: "sg-harbour-ember",
    restaurantName: "Harbour Ember Yakitori",
    neighborhood: "Duxton",
    coordinates: {
      lat: 1.2798,
      lng: 103.8425
    },
    cuisineTags: ["yakitori", "japanese grill", "small plates", "sake"],
    vibeTags: ["date night", "late night", "moody", "bar seating"],
    bestFor: ["after-work dinners", "dates", "long catch-ups"],
    priceBand: "$$$",
    shortPitch: "Smoky skewers, better service than average, and a strong late-night fit."
  }
];
