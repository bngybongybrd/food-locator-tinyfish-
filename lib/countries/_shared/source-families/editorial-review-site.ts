import type { SourcePlugin } from "@/lib/domain/types";
import { buildEditorialGoal } from "@/lib/tinyfish/goals/editorial";
import { transformTinyFishResult } from "@/lib/tinyfish/transform";

export const createEditorialReviewSitePlugin = ({
  id,
  displayName,
  domains,
  priority,
  activationStage = "primary"
}: {
  id: string;
  displayName: string;
  domains: string[];
  priority: number;
  activationStage?: SourcePlugin["activationStage"];
}): SourcePlugin => ({
  id,
  displayName,
  domains,
  sourceClass: "editorial",
  documentKind: "editorial_review",
  activationStage,
  priority,
  supports: () => true,
  buildDiscoveryQueries: (_input, entity) => [
    `site:${domains[0]} "${entity.name}" "${entity.city}" review`,
    `site:${domains[0]} "${entity.name}" "${entity.city}" food`
  ],
  buildGoal: buildEditorialGoal,
  transform: transformTinyFishResult
});
