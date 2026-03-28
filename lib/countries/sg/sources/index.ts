import { createBroadReviewPlugin } from "@/lib/countries/_shared/source-families/broad-review";
import { createEditorialReviewSitePlugin } from "@/lib/countries/_shared/source-families/editorial-review-site";
import { createForumDiscussionPlugin } from "@/lib/countries/_shared/source-families/forum-discussion";
import { createSpecialistReviewSitePlugin } from "@/lib/countries/_shared/source-families/specialist-review-site";
import type { SourcePlugin } from "@/lib/domain/types";

export const singaporeSources: SourcePlugin[] = [
  createEditorialReviewSitePlugin({
    id: "sethlui-sg",
    displayName: "SethLui",
    domains: ["sethlui.com"],
    priority: 10
  }),
  createEditorialReviewSitePlugin({
    id: "eatbook-sg",
    displayName: "Eatbook",
    domains: ["eatbook.sg"],
    priority: 9
  }),
  createEditorialReviewSitePlugin({
    id: "daniel-food-diary-sg",
    displayName: "DanielFoodDiary",
    domains: ["danielfooddiary.com"],
    priority: 8
  }),
  createEditorialReviewSitePlugin({
    id: "ladyironchef-sg",
    displayName: "Ladyironchef",
    domains: ["ladyironchef.com"],
    priority: 7
  }),
  createEditorialReviewSitePlugin({
    id: "misstamchiak-sg",
    displayName: "MissTamChiak",
    domains: ["misstamchiak.com"],
    priority: 6
  }),
  createEditorialReviewSitePlugin({
    id: "ieatishootipost-sg",
    displayName: "I Eat I Shoot I Post",
    domains: ["ieatishootipost.sg"],
    priority: 5
  }),
  createEditorialReviewSitePlugin({
    id: "sgfoodonfoot-sg",
    displayName: "SG Food On Foot",
    domains: ["sgfoodonfoot.com"],
    priority: 4
  }),
  createEditorialReviewSitePlugin({
    id: "therantingpanda-sg",
    displayName: "The Ranting Panda",
    domains: ["therantingpanda.com"],
    priority: 3
  }),
  createEditorialReviewSitePlugin({
    id: "foodgem-sg",
    displayName: "Foodgem",
    domains: ["foodgem.sg"],
    priority: 2
  }),
  createEditorialReviewSitePlugin({
    id: "mightyfoodie-sg",
    displayName: "Mighty Foodie",
    domains: ["mightyfoodie.com"],
    priority: 2
  }),
  createEditorialReviewSitePlugin({
    id: "mothership-food-sg",
    displayName: "Mothership Food",
    domains: ["mothership.sg"],
    priority: 2
  }),
  createEditorialReviewSitePlugin({
    id: "thehalalfoodblog-sg",
    displayName: "The Halal Food Blog",
    domains: ["thehalalfoodblog.com"],
    priority: 2
  }),
  createEditorialReviewSitePlugin({
    id: "8days-food-sg",
    displayName: "8days Eat & Drink",
    domains: ["8days.sg"],
    priority: 1
  }),
  createForumDiscussionPlugin({
    id: "reddit-sg",
    displayName: "Reddit Singapore",
    domains: ["reddit.com"],
    priority: 1
  }),
  createBroadReviewPlugin({
    id: "google-sg",
    displayName: "Google Maps Singapore",
    domains: ["maps.google.com"],
    priority: 1
  }),
  createSpecialistReviewSitePlugin({
    id: "openrice-sg",
    displayName: "OpenRice Singapore",
    domains: ["sg.openrice.com"],
    priority: 1,
    activationStage: "optional"
  }),
  createSpecialistReviewSitePlugin({
    id: "burpple-reviews-sg",
    displayName: "Burpple Reviews",
    domains: ["burpple.com"],
    priority: 1,
    activationStage: "optional"
  })
];
