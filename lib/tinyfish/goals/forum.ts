import type { SourcePluginContext } from "@/lib/domain/types";

export const buildForumGoal = (context: SourcePluginContext) => `
You are extracting restaurant discussion evidence from a forum or Reddit thread.

Restaurant:
- name: ${context.entity.name}
- city: ${context.entity.city}
- market: ${context.market.displayName}

Candidate:
- query or url: ${context.candidate.url ?? context.candidate.query}

Instructions:
1. If the starting page is a search results page, open the most relevant Reddit or forum thread discussing the target restaurant.
2. Ignore weak mentions, off-topic posts, and generic recommendation lists with no firsthand detail.
3. Extract up to 4 concrete discussion snippets about food, value, experience, freshness, and hype.
4. Favor specific posts over jokes, low-effort comments, or generic endorsements.
5. If the thread is mixed or only partly relevant, return partial data and explain the problem in errors.
6. Return strict JSON only. No markdown, no prose outside JSON.

Stop conditions:
- thread is off-topic
- no meaningful discussion
- wrong restaurant or wrong city

Return this exact JSON schema:
{
  "source_type": "forum",
  "source_name": "${context.plugin.displayName}",
  "restaurant_name": "string|null",
  "canonical_url": "string|null",
  "location_text": "string|null",
  "raw_rating": null,
  "rating_scale_max": null,
  "review_count": "number|null",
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
