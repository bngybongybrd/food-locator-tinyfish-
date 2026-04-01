import { getMarketPack } from "@/lib/countries";
import { SearchPlanDiscoveryProvider } from "@/lib/discovery/provider";
import { getFixtureBySlug } from "@/data/mock";
import type {
  MarketPack,
  RestaurantAnalysisResult,
  RestaurantInput,
  SourceDocument,
  SourcePlugin
} from "@/lib/domain/types";
import { scoreRestaurant } from "@/lib/scoring";
import { TinyFishProvider } from "@/lib/tinyfish/provider";

const liveAnalysisCache = new Map<string, Promise<RestaurantAnalysisResult>>();

const shouldUseMock = (input: RestaurantInput) => {
  if (input.mode === "mock") {
    return true;
  }

  if (input.mode === "live") {
    return false;
  }

  return process.env.MOCK_MODE !== "false" || !process.env.TINYFISH_API_KEY;
};

const pickPrimaryPlugins = (market: MarketPack, input: RestaurantInput) => {
  const directUrlPlugins = input.url
    ? market.sourcePlugins.filter((plugin) =>
        plugin.domains.some((domain) => input.url?.includes(domain))
      )
    : [];

  if (directUrlPlugins.length) {
    return directUrlPlugins;
  }

  const primaryPlugins = market.sourcePlugins.filter(
    (plugin) => plugin.activationStage === "primary"
  );

  if (market.evidenceStrategy === "editorial_first") {
    const editorial = primaryPlugins
      .filter((plugin) => plugin.sourceClass === "editorial")
      .slice(0, 1);

    return editorial.length ? editorial : primaryPlugins.slice(0, 1);
  }

  return primaryPlugins.slice(0, 3);
};

const pickFallbackPlugins = (market: MarketPack) =>
  market.sourcePlugins.filter((plugin) => plugin.activationStage === "fallback");

const runPlugin = async ({
  input,
  market,
  plugin,
  tinyFish
}: {
  input: RestaurantInput;
  market: MarketPack;
  plugin: SourcePlugin;
  tinyFish: TinyFishProvider;
}) => {
  const entity = market.entityResolutionProfile.resolveEntity(input);
  const discovery = new SearchPlanDiscoveryProvider();
  const candidates = await discovery.discover({
    input,
    entity,
    market,
    plugin
  });

  const candidate = candidates[0];

  if (!candidate) {
    return null;
  }

  return tinyFish.extract({
    input,
    entity,
    market,
    plugin,
    candidate
  });
};

export const analyzeRestaurant = async (
  input: RestaurantInput
): Promise<RestaurantAnalysisResult> => {
  const market = getMarketPack(input.marketCode);
  const entity = market.entityResolutionProfile.resolveEntity(input);

  if (shouldUseMock(input)) {
    const fixture = getFixtureBySlug(input.marketCode, input.sampleSlug);

    return scoreRestaurant({
      input: { ...fixture.input, mode: input.mode ?? fixture.input.mode },
      entity: fixture.entity,
      market,
      documents: fixture.sourceDocuments
    });
  }

  const cacheKey = JSON.stringify({
    marketCode: input.marketCode,
    restaurantName: input.restaurantName,
    city: input.city,
    url: input.url ?? null,
    sampleSlug: input.sampleSlug ?? null
  });
  const cached = liveAnalysisCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const run = (async () => {
  const tinyFish = new TinyFishProvider();
  const primaryPlugins = pickPrimaryPlugins(market, input);
  const primaryDocuments = (
    await Promise.all(
      primaryPlugins.map((plugin) => runPlugin({ input, market, plugin, tinyFish }))
    )
  ).filter((document): document is SourceDocument => Boolean(document));

  let documents = primaryDocuments;

  if (
    market.fallbackPolicy.allowFallback &&
    primaryDocuments.filter((document) => document.status !== "failed").length <
      market.fallbackPolicy.minimumPrimarySources
  ) {
    const fallbackDocuments = (
      await Promise.all(
        pickFallbackPlugins(market).map((plugin) =>
          runPlugin({ input, market, plugin, tinyFish })
        )
      )
    ).filter((document): document is SourceDocument => Boolean(document));

    documents = [...documents, ...fallbackDocuments];
  }

  return scoreRestaurant({
    input,
    entity,
    market,
    documents
  });
  })();

  liveAnalysisCache.set(cacheKey, run);

  try {
    return await run;
  } catch (error) {
    liveAnalysisCache.delete(cacheKey);
    throw error;
  }
};
