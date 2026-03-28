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
1. Find the most relevant thread discussing the target restaurant.
2. Ignore weak mentions and off-topic posts.
3. Extract concrete discussion snippets about food, value, experience, freshness, and hype.
4. Favor specific posts over jokes or generic endorsements.
5. Return strict JSON only.

Stop conditions:
- thread is off-topic
- no meaningful discussion
- wrong restaurant or wrong city

Return the same strict schema as other sources, with "source_type": "forum".
`;
