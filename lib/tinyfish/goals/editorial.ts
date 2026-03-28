import type { SourcePluginContext } from "@/lib/domain/types";

export const buildEditorialGoal = (context: SourcePluginContext) => `
You are evaluating restaurant quality from an editorial or blog-style page.

Restaurant to verify:
- name: ${context.entity.name}
- city: ${context.entity.city}
- market: ${context.market.displayName}

Candidate:
- domain: ${context.candidate.domain}
- query or url: ${context.candidate.url ?? context.candidate.query}
- reason: ${context.candidate.reason}

Instructions:
1. If a direct URL is provided, open it. Otherwise use the query to find the most likely article on the specified domain.
2. Confirm the page is about the target restaurant. If the match is weak or ambiguous, return partial data with an error.
3. Prefer single-restaurant reviews over generic listicles.
4. If the page is a roundup, only keep claims that clearly refer to the target restaurant.
5. Extract concrete evidence about food, value, experience, freshness, and hype.
6. Preserve original language text where present.
7. Return strict JSON only. No markdown, no explanation.

Stop conditions:
- wrong restaurant match
- login wall or captcha
- dead page
- generic mention page with no real evidence

Return this exact JSON schema:
{
  "source_type": "editorial",
  "source_name": "${context.plugin.displayName}",
  "restaurant_name": "string|null",
  "canonical_url": "string|null",
  "location_text": "string|null",
  "raw_rating": null,
  "rating_scale_max": null,
  "review_count": null,
  "price_level": "string|null",
  "reviews": [
    {
      "author_name": "string|null",
      "author_meta": "string|null",
      "date_text": "string|null",
      "rating": null,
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
