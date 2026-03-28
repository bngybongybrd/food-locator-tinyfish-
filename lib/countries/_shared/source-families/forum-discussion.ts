import type { SourcePlugin } from "@/lib/domain/types";
import { buildForumGoal } from "@/lib/tinyfish/goals/forum";
import { transformTinyFishResult } from "@/lib/tinyfish/transform";

export const createForumDiscussionPlugin = ({
  id,
  displayName,
  domains,
  priority
}: {
  id: string;
  displayName: string;
  domains: string[];
  priority: number;
}): SourcePlugin => ({
  id,
  displayName,
  domains,
  sourceClass: "forum",
  documentKind: "forum_discussion",
  activationStage: "fallback",
  priority,
  supports: () => true,
  buildDiscoveryQueries: (_input, entity) => [
    `site:${domains[0]} "${entity.name}" "${entity.city}"`,
    `site:${domains[0]} "${entity.name}" food`
  ],
  buildGoal: buildForumGoal,
  transform: transformTinyFishResult
});
