import type { SourcePlugin } from "@/lib/domain/types";
import { buildGoogleGoal } from "@/lib/tinyfish/goals/google";
import { transformTinyFishResult } from "@/lib/tinyfish/transform";

export const createBroadReviewPlugin = ({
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
  sourceClass: "google",
  documentKind: "broad_review",
  activationStage: "fallback",
  priority,
  supports: () => true,
  buildDiscoveryQueries: (_input, entity) => [
    `"${entity.name}" "${entity.city}" site:${domains[0]}`,
    `"${entity.name}" "${entity.city}" google maps`
  ],
  buildGoal: buildGoogleGoal,
  transform: transformTinyFishResult
});
