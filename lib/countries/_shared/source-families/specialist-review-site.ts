import type { SourcePlugin } from "@/lib/domain/types";
import { buildSpecialistGoal } from "@/lib/tinyfish/goals/specialist";
import { transformTinyFishResult } from "@/lib/tinyfish/transform";

export const createSpecialistReviewSitePlugin = ({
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
  sourceClass: "specialist",
  documentKind: "specialist_review",
  activationStage,
  priority,
  supports: () => true,
  buildDiscoveryQueries: (_input, entity) => [
    `site:${domains[0]} "${entity.name}" "${entity.city}"`,
    `site:${domains[0]} "${entity.name}" review`
  ],
  buildGoal: buildSpecialistGoal,
  transform: transformTinyFishResult
});
