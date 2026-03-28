import type { EntityResolutionProfile, RestaurantInput } from "@/lib/domain/types";

const normalizeBase = (value: string) =>
  value
    .toLowerCase()
    .replace(/#/g, " unit ")
    .replace(/\brd\b/g, "road")
    .replace(/\bctr\b/g, "center")
    .replace(/\bctr\./g, "center")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (value: string) =>
  normalizeBase(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const singaporeResolver: EntityResolutionProfile = {
  normalizeName: normalizeBase,
  normalizeLocation: normalizeBase,
  resolveEntity: (input: RestaurantInput) => ({
    name: input.restaurantName.trim(),
    city: input.city.trim(),
    marketCode: "sg",
    countryLabel: "Singapore",
    canonicalSlug: slugify(`${input.restaurantName}-${input.city}`),
    categoryHints: [],
    locationHints: [input.city.trim()],
    directUrl: input.url
  })
};
