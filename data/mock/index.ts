import type { MarketCode, MarketFixture } from "@/lib/domain/types";
import { japanFixtures } from "@/data/mock/jp";
import { singaporeFixtures } from "@/data/mock/sg";

export const fixturesByMarket: Record<MarketCode, MarketFixture[]> = {
  sg: singaporeFixtures,
  jp: japanFixtures
};

export const getFixturesForMarket = (marketCode: MarketCode) => fixturesByMarket[marketCode];

export const getFixtureBySlug = (marketCode: MarketCode, slug?: string) => {
  const fixtures = fixturesByMarket[marketCode];

  if (!fixtures?.length) {
    throw new Error(`No fixtures registered for market: ${marketCode}`);
  }

  if (!slug) {
    return fixtures[0];
  }

  return fixtures.find((fixture) => fixture.slug === slug) ?? fixtures[0];
};
