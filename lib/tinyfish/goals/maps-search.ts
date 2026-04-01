import type { RecommendationQuery } from "@/lib/domain/types";

const formatBounds = (query: RecommendationQuery) => {
  if (!query.bounds) {
    return "No explicit map bounds were provided. Use the current map area that best matches the city and query.";
  }

  return [
    `north: ${query.bounds.north}`,
    `south: ${query.bounds.south}`,
    `east: ${query.bounds.east}`,
    `west: ${query.bounds.west}`
  ].join("\n");
};

export const buildMapsSearchGoal = (query: RecommendationQuery) => `
You are finding actual restaurant candidates from the live web for a food search product.

User search:
- market: ${query.marketCode}
- city: ${query.city}
- craving: ${query.craving ?? "not specified"}
- area text: ${query.area ?? "not specified"}
- vibe: ${query.vibe ?? "not specified"}
- budget: ${query.budget ?? "not specified"}

Current visible map bounds:
${formatBounds(query)}

Instructions:
1. Search Google Maps for restaurants that best match the user search.
2. If map bounds are provided, keep the visible map centered in that area and prioritize results currently visible in that viewport.
3. Prefer restaurants over generic articles, neighborhoods, or delivery listings.
4. Return up to 8 strong candidate places from the visible results list.
5. For each candidate, extract the restaurant name, Google Maps URL if available, neighborhood or local area, address if visible, price level if visible, raw rating if visible, review count if visible, cuisine tags if visible, a one-sentence summary of why it matches, and latitude/longitude if available from the URL or page.
6. If a field is unavailable, use null.
7. Return strict JSON only. No markdown. No prose outside the JSON object.

Stop conditions:
- no relevant restaurant search results
- login wall or captcha
- map area cannot be matched confidently

Return this exact JSON schema:
{
  "restaurants": [
    {
      "name": "string",
      "maps_url": "string|null",
      "neighborhood": "string|null",
      "address": "string|null",
      "price_level": "string|null",
      "raw_rating": "number|null",
      "review_count": "number|null",
      "cuisine_tags": ["string"],
      "summary": "string|null",
      "latitude": "number|null",
      "longitude": "number|null"
    }
  ],
  "notes": ["string"],
  "errors": ["string"]
}
`;
