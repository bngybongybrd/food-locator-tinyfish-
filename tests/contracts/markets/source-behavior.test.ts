import { describe, expect, it } from "vitest";
import { analyzeRestaurant } from "@/lib/domain/analyze";

describe("source behavior", () => {
  it("downweights weaker Singapore discussion sources without breaking the score", async () => {
    const result = await analyzeRestaurant({
      marketCode: "sg",
      restaurantName: "Ember Lane Noodles",
      city: "Singapore",
      sampleSlug: "sg-ember-lane",
      mode: "mock"
    });

    const redditContribution = result.sourceContributions.find(
      (contribution) => contribution.sourceId === "reddit-sg"
    );

    expect(redditContribution?.sourceClass).toBe("forum");
    expect(result.confidenceScore).toBeGreaterThan(0);
  });

  it("maps Japan specialist evidence into the same global subscores", async () => {
    const result = await analyzeRestaurant({
      marketCode: "jp",
      restaurantName: "Tokyo Broth Lab",
      city: "Tokyo",
      sampleSlug: "jp-broth-lab",
      mode: "mock"
    });

    expect(result.scoreBreakdown.food).toBeGreaterThan(0);
    expect(result.scoreBreakdown.value).toBeGreaterThan(0);
    expect(result.sourceContributions.every((contribution) => contribution.weight > 0)).toBe(
      true
    );
  });
});
