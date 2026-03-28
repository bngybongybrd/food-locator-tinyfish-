import { describe, expect, it } from "vitest";
import { allMarketPacks } from "@/lib/countries";
import { fixturesByMarket } from "@/data/mock";
import { analyzeRestaurant } from "@/lib/domain/analyze";

describe("market packs", () => {
  it("exports valid market packs with source plugins", () => {
    for (const pack of allMarketPacks) {
      expect(pack.marketCode).toBeTruthy();
      expect(pack.displayName).toBeTruthy();
      expect(pack.sourcePlugins.length).toBeGreaterThan(0);
      expect(pack.normalizationBundle).toBeTruthy();
      expect(pack.entityResolutionProfile).toBeTruthy();
    }
  });

  it("keeps Singapore configured as the default editorial-first market", () => {
    const singaporePack = allMarketPacks.find((pack) => pack.marketCode === "sg");

    expect(singaporePack?.evidenceStrategy).toBe("editorial_first");
    expect(
      singaporePack?.sourcePlugins.some((plugin) => plugin.sourceClass === "editorial")
    ).toBe(true);
  });

  it("keeps Japan configured as a specialist-first expansion pack", () => {
    const japanPack = allMarketPacks.find((pack) => pack.marketCode === "jp");

    expect(japanPack?.evidenceStrategy).toBe("specialist_first");
    expect(
      japanPack?.sourcePlugins.some((plugin) => plugin.sourceClass === "specialist")
    ).toBe(true);
  });

  it("runs both markets through the same analysis pipeline", async () => {
    const sgFixture = fixturesByMarket.sg[0];
    const jpFixture = fixturesByMarket.jp[0];

    const sgResult = await analyzeRestaurant({
      ...sgFixture.input,
      mode: "mock"
    });
    const jpResult = await analyzeRestaurant({
      ...jpFixture.input,
      mode: "mock"
    });

    expect(sgResult.market.code).toBe("sg");
    expect(jpResult.market.code).toBe("jp");
    expect(sgResult.trueScore).toBeGreaterThan(0);
    expect(jpResult.trueScore).toBeGreaterThan(0);
    expect(sgResult.scoreBreakdown.food).toBeGreaterThan(0);
    expect(jpResult.scoreBreakdown.food).toBeGreaterThan(0);
  });
});
