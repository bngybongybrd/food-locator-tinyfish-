import { describe, expect, it } from "vitest";
import { recommendRestaurants } from "@/lib/domain/recommend";

describe("recommendation flow", () => {
  it("returns a ranked Singapore recommendation list", async () => {
    const result = await recommendRestaurants({
      marketCode: "sg",
      city: "Singapore",
      mode: "mock"
    });

    expect(result.market.code).toBe("sg");
    expect(result.recommendations.length).toBeGreaterThanOrEqual(4);
    expect(result.recommendations[0].rank).toBe(1);
    expect(result.recommendations[0].analysis.trueScore).toBeGreaterThan(0);
  });

  it("biases toward the right kind of place for dessert date queries", async () => {
    const result = await recommendRestaurants({
      marketCode: "sg",
      city: "Singapore",
      craving: "desserts",
      vibe: "date night",
      budget: "$$$",
      mode: "mock"
    });

    expect(result.recommendations[0].profile.sampleSlug).toBe("sg-orchid-room");
  });

  it("supports Japan through the same recommendation pipeline", async () => {
    const result = await recommendRestaurants({
      marketCode: "jp",
      city: "Tokyo",
      craving: "ramen",
      vibe: "quick meal",
      mode: "mock"
    });

    expect(result.market.code).toBe("jp");
    expect(result.recommendations.length).toBeGreaterThan(0);
    expect(result.recommendations[0].analysis.market.code).toBe("jp");
  });

  it("filters recommendations to the visible map area", async () => {
    const result = await recommendRestaurants({
      marketCode: "sg",
      city: "Singapore",
      bounds: {
        north: 1.285,
        south: 1.27,
        east: 103.85,
        west: 103.83
      },
      mode: "mock"
    });

    expect(result.recommendations.length).toBeGreaterThan(0);
    expect(
      result.recommendations.every(
        (option) =>
          option.profile.coordinates.lat <= 1.285 &&
          option.profile.coordinates.lat >= 1.27 &&
          option.profile.coordinates.lng <= 103.85 &&
          option.profile.coordinates.lng >= 103.83
      )
    ).toBe(true);
  });
});
