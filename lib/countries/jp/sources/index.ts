import { createBroadReviewPlugin } from "@/lib/countries/_shared/source-families/broad-review";
import { createForumDiscussionPlugin } from "@/lib/countries/_shared/source-families/forum-discussion";
import { createSpecialistReviewSitePlugin } from "@/lib/countries/_shared/source-families/specialist-review-site";
import type { SourcePlugin } from "@/lib/domain/types";

export const japanSources: SourcePlugin[] = [
  createSpecialistReviewSitePlugin({
    id: "tabelog",
    displayName: "Tabelog",
    domains: ["tabelog.com"],
    priority: 10
  }),
  createSpecialistReviewSitePlugin({
    id: "ramendb",
    displayName: "RamenDB",
    domains: ["ramendb.supleks.jp"],
    priority: 9
  }),
  createSpecialistReviewSitePlugin({
    id: "retty",
    displayName: "Retty",
    domains: ["retty.me"],
    priority: 3,
    activationStage: "optional"
  }),
  createSpecialistReviewSitePlugin({
    id: "hitosara",
    displayName: "Hitosara",
    domains: ["hitosara.com"],
    priority: 2,
    activationStage: "optional"
  }),
  createSpecialistReviewSitePlugin({
    id: "macaroni",
    displayName: "Macaroni",
    domains: ["macaro-ni.jp"],
    priority: 2,
    activationStage: "optional"
  }),
  createForumDiscussionPlugin({
    id: "reddit-jp",
    displayName: "Reddit Japan Food",
    domains: ["reddit.com"],
    priority: 1
  }),
  createBroadReviewPlugin({
    id: "google-jp",
    displayName: "Google Maps Japan",
    domains: ["maps.google.com"],
    priority: 1
  })
];
