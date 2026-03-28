import type { SourcePluginContext } from "@/lib/domain/types";

export const buildGoogleGoal = (context: SourcePluginContext) => `
You are cross-checking broad user sentiment from Google.

Restaurant:
- name: ${context.entity.name}
- city: ${context.entity.city}
- market: ${context.market.displayName}

Candidate:
- query or url: ${context.candidate.url ?? context.candidate.query}

Instructions:
1. Find the best Google result or Google Maps page for the restaurant.
2. Confirm the correct location.
3. Extract the visible rating summary and a few detailed, recent reviews if available.
4. Focus on concrete experience, queue, price, freshness, and hype signals.
5. Return strict JSON only.

Stop conditions:
- wrong restaurant
- no confident location match
- login wall or captcha

Return the same strict schema as other sources, with "source_type": "google".
`;
