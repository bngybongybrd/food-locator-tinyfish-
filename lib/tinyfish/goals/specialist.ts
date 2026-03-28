import type { SourcePluginContext } from "@/lib/domain/types";

export const buildSpecialistGoal = (context: SourcePluginContext) => `
You are evaluating a specialist restaurant review platform.

Restaurant to verify:
- name: ${context.entity.name}
- city: ${context.entity.city}
- market: ${context.market.displayName}

Candidate:
- domain: ${context.candidate.domain}
- query or url: ${context.candidate.url ?? context.candidate.query}

Instructions:
1. Use the direct URL if provided; otherwise use the query to locate the most likely restaurant page on the specified domain.
2. Confirm the exact restaurant match before extracting.
3. Prefer the main restaurant detail page over listing pages.
4. Extract available platform score information plus concrete review evidence.
5. Return strict JSON only.

Stop conditions:
- wrong restaurant
- ambiguous listing with no confident match
- login wall or captcha

Return this exact JSON schema:
{
  "source_type": "specialist",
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
