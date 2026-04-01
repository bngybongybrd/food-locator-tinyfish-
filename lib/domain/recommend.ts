import { getMarketPack } from "@/lib/countries";
import { getCatalogForMarket } from "@/data/catalog";
import { analyzeRestaurant } from "@/lib/domain/analyze";
import { searchRestaurantsLive } from "@/lib/domain/live-search";
import type {
  BudgetBand,
  MapBounds,
  RecommendationOption,
  RecommendationProfile,
  RecommendationQuery,
  RecommendationResult
} from "@/lib/domain/types";

const tokenize = (value?: string) =>
  (value ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const matchesTag = (query: string | undefined, tags: string[]) => {
  const tokens = tokenize(query);

  if (!tokens.length) {
    return {
      score: 55,
      matched: [] as string[]
    };
  }

  const matched = tags.filter((tag) =>
    tokens.some((token) => tag.toLowerCase().includes(token) || token.includes(tag.toLowerCase()))
  );

  return {
    score: matched.length ? Math.min(100, 45 + matched.length * 25) : 8,
    matched
  };
};

const areaScore = (queryArea: string | undefined, neighborhood: string) => {
  const area = queryArea?.trim().toLowerCase();

  if (!area) {
    return {
      score: 55,
      matched: false
    };
  }

  const matched = neighborhood.toLowerCase().includes(area) || area.includes(neighborhood.toLowerCase());

  return {
    score: matched ? 100 : 15,
    matched
  };
};

const isWithinBounds = (
  profile: RecommendationProfile,
  bounds: MapBounds | null | undefined
) => {
  if (!bounds) {
    return true;
  }

  const { lat, lng } = profile.coordinates;

  return (
    lat <= bounds.north &&
    lat >= bounds.south &&
    lng <= bounds.east &&
    lng >= bounds.west
  );
};

const budgetScore = (requested: RecommendationQuery["budget"], actual: BudgetBand) => {
  if (!requested) {
    return 55;
  }

  const scale: Record<BudgetBand, number> = {
    $: 1,
    $$: 2,
    $$$: 3,
    $$$$: 4
  };

  const delta = Math.abs(scale[requested] - scale[actual]);

  if (delta === 0) {
    return 100;
  }

  if (delta === 1) {
    return 65;
  }

  return 20;
};

const buildReasons = ({
  profile,
  cravingMatch,
  vibeMatch,
  areaMatched,
  analysis
}: {
  profile: RecommendationProfile;
  cravingMatch: ReturnType<typeof matchesTag>;
  vibeMatch: ReturnType<typeof matchesTag>;
  areaMatched: boolean;
  analysis: Awaited<ReturnType<typeof analyzeRestaurant>>;
}) => {
  const reasons: string[] = [];

  if (cravingMatch.matched[0]) {
    reasons.push(`Matches your craving through ${cravingMatch.matched.slice(0, 2).join(" and ")}.`);
  }

  if (vibeMatch.matched[0]) {
    reasons.push(`Fits the mood for ${vibeMatch.matched.slice(0, 2).join(" and ")}.`);
  }

  if (areaMatched) {
    reasons.push(`Sits right in ${profile.neighborhood}.`);
  }

  if (analysis.repeatedPositives[0]) {
    reasons.push(analysis.repeatedPositives[0]);
  }

  if (analysis.hypeWarning) {
    reasons.push(analysis.hypeWarning);
  }

  if (!reasons.length) {
    reasons.push(profile.shortPitch);
  }

  return reasons.slice(0, 3);
};

const sortRecommendations = (options: RecommendationOption[]) =>
  [...options]
    .sort((left, right) => right.rankScore - left.rankScore)
    .map((option, index) => ({
      ...option,
      rank: index + 1
    }));

export const recommendRestaurants = async (
  query: RecommendationQuery
): Promise<RecommendationResult> => {
  const market = getMarketPack(query.marketCode);
  const useMock =
    query.mode === "mock" || (query.mode !== "live" && process.env.MOCK_MODE === "true");
  const catalog = useMock
    ? getCatalogForMarket(query.marketCode)
    : await searchRestaurantsLive(query);

  const options = await Promise.all(
    catalog.map(async (profile) => {
      const analysis = await analyzeRestaurant({
        marketCode: query.marketCode,
        restaurantName: profile.restaurantName,
        city: query.city,
        sampleSlug: profile.sampleSlug,
        mode: query.mode ?? "mock"
      });

      const cravingMatch = matchesTag(query.craving, [
        ...profile.cuisineTags,
        ...profile.bestFor
      ]);
      const vibeMatch = matchesTag(query.vibe, profile.vibeTags);
      const area = areaScore(query.area, profile.neighborhood);
      const budget = budgetScore(query.budget, profile.priceBand);

      const fitScore =
        cravingMatch.score * 0.45 +
        vibeMatch.score * 0.2 +
        area.score * 0.2 +
        budget * 0.15;

      const rankScore =
        analysis.trueScore * 0.52 + analysis.confidenceScore * 0.18 + fitScore * 0.3;

      return {
        rank: 0,
        rankScore,
        fitScore: Math.round(fitScore),
        reasons: buildReasons({
          profile,
          cravingMatch,
          vibeMatch,
          areaMatched: area.matched,
          analysis
        }),
        profile,
        analysis
      } satisfies RecommendationOption;
    })
  );

  const filtered = options.filter((option) => {
    if (!isWithinBounds(option.profile, query.bounds)) {
      return false;
    }

    if (query.craving && option.fitScore < 28) {
      return false;
    }

    if (query.area && option.fitScore < 35) {
      return false;
    }

    return true;
  });

  const pool = query.bounds ? filtered : filtered.length ? filtered : options;
  const recommendations = sortRecommendations(pool).slice(0, 6);
  const recommendationTokens = [query.craving, query.vibe, query.area, query.budget]
    .filter(Boolean)
    .map((token) => String(token));
  const searchContext = recommendationTokens.length
    ? recommendationTokens.join(" · ")
    : "whatever sounds good";
  const inViewLabel = query.bounds ? " in this map area" : "";

  return {
    query,
    market: {
      code: market.marketCode,
      label: market.displayName
    },
    generatedAt: new Date().toISOString(),
    summary: recommendations.length
      ? `${recommendations.length} evidence-backed picks for ${searchContext}${inViewLabel} in ${query.city}.`
      : `No strong matches yet${inViewLabel} for ${query.city}.`,
    recommendedFor: recommendationTokens.length ? recommendationTokens : ["best overall"],
    recommendations
  };
};
