import { TinyFishClient } from "@/lib/tinyfish/client";
import { buildMapsSearchGoal } from "@/lib/tinyfish/goals/maps-search";
import { tinyFishRestaurantSearchSchema } from "@/lib/tinyfish/schema";
import type {
  BudgetBand,
  GeoPoint,
  RecommendationProfile,
  RecommendationQuery
} from "@/lib/domain/types";

const marketCenters: Record<string, GeoPoint> = {
  sg: { lat: 1.3003, lng: 103.8419 },
  jp: { lat: 35.6764, lng: 139.6501 }
};

const searchCache = new Map<string, Promise<RecommendationProfile[]>>();

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const parseBudgetBand = (value: string | null): BudgetBand => {
  const normalized = (value ?? "").trim();

  if (normalized.includes("$$$$")) {
    return "$$$$";
  }

  if (normalized.includes("$$$")) {
    return "$$$";
  }

  if (normalized.includes("$$")) {
    return "$$";
  }

  if (normalized.includes("$")) {
    return "$";
  }

  return "$$";
};

const parseCoordinatesFromMapsUrl = (url: string | null): GeoPoint | null => {
  if (!url) {
    return null;
  }

  const atMatch = url.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);

  if (atMatch) {
    return {
      lat: Number(atMatch[1]),
      lng: Number(atMatch[2])
    };
  }

  const dataMatch = url.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);

  if (dataMatch) {
    return {
      lat: Number(dataMatch[1]),
      lng: Number(dataMatch[2])
    };
  }

  return null;
};

const buildSearchUrl = (query: RecommendationQuery) => {
  const center = query.bounds
    ? {
        lat: (query.bounds.north + query.bounds.south) / 2,
        lng: (query.bounds.east + query.bounds.west) / 2
      }
    : (marketCenters[query.marketCode] ?? marketCenters.sg);
  const searchText = [query.craving, query.area, query.city, "restaurant"]
    .filter(Boolean)
    .join(" ");

  return `https://www.google.com/maps/search/${encodeURIComponent(searchText)}/@${center.lat},${center.lng},14z?hl=en`;
};

const toProfile = (
  result: {
    name: string;
    maps_url: string | null;
    neighborhood: string | null;
    address: string | null;
    price_level: string | null;
    cuisine_tags: string[];
    summary: string | null;
    latitude: number | null;
    longitude: number | null;
  },
  query: RecommendationQuery,
  index: number
): RecommendationProfile | null => {
  const coordinates =
    result.latitude !== null && result.longitude !== null
      ? {
          lat: result.latitude,
          lng: result.longitude
        }
      : parseCoordinatesFromMapsUrl(result.maps_url);

  if (!coordinates) {
    return null;
  }

  return {
    sampleSlug: `${slugify(result.name)}-${index + 1}`,
    restaurantName: result.name,
    neighborhood:
      result.neighborhood ??
      result.address?.split(",")[0]?.trim() ??
      query.area ??
      query.city,
    coordinates,
    cuisineTags: result.cuisine_tags.length
      ? result.cuisine_tags
      : query.craving
        ? [query.craving]
        : [],
    vibeTags: [query.vibe, query.area].filter(Boolean) as string[],
    bestFor: [query.craving, query.vibe].filter(Boolean) as string[],
    priceBand: parseBudgetBand(result.price_level),
    shortPitch:
      result.summary ?? "Live candidate discovered from the current map area and search."
  };
};

export const searchRestaurantsLive = async (
  query: RecommendationQuery
): Promise<RecommendationProfile[]> => {
  const cacheKey = JSON.stringify(query);
  const cached = searchCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const run = (async () => {
    const client = new TinyFishClient();
    const response = await client.runSse({
      url: buildSearchUrl(query),
      goal: buildMapsSearchGoal(query),
      browserProfile:
        process.env.TINYFISH_BROWSER_PROFILE === "stealth" ? "stealth" : "lite"
    });
    const parsed = tinyFishRestaurantSearchSchema.parse(response.result);

    if (!parsed.restaurants.length) {
      throw new Error(parsed.errors[0] ?? "TinyFish did not return any restaurants.");
    }

    const profiles = parsed.restaurants
      .map((restaurant, index) => toProfile(restaurant, query, index))
      .filter((restaurant): restaurant is RecommendationProfile => Boolean(restaurant))
      .slice(0, 3);

    if (!profiles.length) {
      throw new Error("TinyFish returned restaurants, but none had usable map coordinates.");
    }

    return profiles;
  })();

  searchCache.set(cacheKey, run);

  try {
    return await run;
  } catch (error) {
    searchCache.delete(cacheKey);
    throw error;
  }
};
