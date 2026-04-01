import type { SourcePluginContext } from "@/lib/domain/types";

export const buildGoogleGoal = (context: SourcePluginContext) => `
You are cross-checking broad user sentiment from Google or Google Maps.

Restaurant:
- name: ${context.entity.name}
- city: ${context.entity.city}
- market: ${context.market.displayName}

Candidate:
- query or url: ${context.candidate.url ?? context.candidate.query}

Instructions:
1. If the starting page is a Google search results page, open the most relevant Google Maps or Google business result for the target restaurant.
2. Confirm the correct restaurant and city before extracting any evidence.
3. Extract the visible overall rating, rating scale, review count, and up to 4 detailed recent reviews if available.
4. Prefer reviews that mention dishes, waiting time, service, price, freshness, or whether the place is overhyped.
5. If the match is weak, wrong, or ambiguous, return partial data and explain the problem in errors.
6. Return strict JSON only. No markdown, no prose outside JSON.

Stop conditions:
- wrong restaurant
- no confident location match
- login wall or captcha

Return this exact JSON schema:
{
  "source_type": "google",
  "source_name": "${context.plugin.displayName}",
  "restaurant_name": "string|null",
  "canonical_url": "string|null",
  "location_text": "string|null",
  "raw_rating": "number|null",
  "rating_scale_max": "number|null",
  "review_count": "number|null",
  "price_level": "string|null",
  "reviews": [
    {
      "author_name": "string|null",
      "author_meta": "string|null",
      "date_text": "string|null",
      "rating": "number|null",
      "text": "string",
      "dish_mentions": ["string"],
      "signals": {
        "queue": "positive|negative|neutral|null",
        "service": "positive|negative|neutral|null",
        "value": "positive|negative|neutral|null",
        "freshness": "positive|negative|neutral|null",
        "hype": "positive|negative|neutral|null"
      }
    }
  ],
  "summary_notes": ["string"],
  "errors": ["string"]
}
`;
