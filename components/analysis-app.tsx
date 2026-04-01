"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import type { MapBounds, MarketCode, RecommendationResult } from "@/lib/domain/types";
import { FoodMap } from "@/components/food-map";
import { RecommendationCard } from "@/components/recommendation-card";
import { ScoreCard } from "@/components/score-card";
import { SourceCard } from "@/components/source-card";

interface AnalysisAppProps {
  initialRecommendations: RecommendationResult;
}

const LOCAL_CACHE_KEY = "food-finder-map-cache-v1";
const CACHE_TTL_MS = 1000 * 60 * 60 * 6;

interface CachedRecommendationEntry {
  storedAt: string;
  result: RecommendationResult;
}

const defaultCityByMarket: Record<MarketCode, string> = {
  sg: "Singapore",
  jp: "Tokyo"
};

const suggestionPresets: Record<
  string,
  Array<{
    label: string;
    craving?: string;
    vibe?: string;
    budget?: "$" | "$$" | "$$$";
  }>
> = {
  sg: [
    { label: "Cheap comfort", craving: "hawker noodles", vibe: "casual", budget: "$$" },
    { label: "Dessert date", craving: "desserts", vibe: "date night", budget: "$$$" },
    { label: "Group dinner", craving: "zi char seafood", vibe: "group dinner", budget: "$$" },
    { label: "Late-night grill", craving: "yakitori", vibe: "late night", budget: "$$$" }
  ],
  jp: [
    { label: "Ramen run", craving: "ramen", vibe: "quick meal", budget: "$$" },
    { label: "Quiet breakfast", craving: "toast coffee", vibe: "quiet", budget: "$$" }
  ]
};

export function AnalysisApp({ initialRecommendations }: AnalysisAppProps) {
  const [result, setResult] = useState(initialRecommendations);
  const [marketCode, setMarketCode] = useState<MarketCode>(initialRecommendations.market.code);
  const [city, setCity] = useState(initialRecommendations.query.city);
  const [craving, setCraving] = useState(initialRecommendations.query.craving ?? "");
  const [area, setArea] = useState(initialRecommendations.query.area ?? "");
  const [vibe, setVibe] = useState(initialRecommendations.query.vibe ?? "");
  const [budget, setBudget] = useState<"$" | "$$" | "$$$" | "$$$$" | "">(
    initialRecommendations.query.budget ?? ""
  );
  const [viewportBounds, setViewportBounds] = useState<MapBounds | null>(
    initialRecommendations.query.bounds ?? null
  );
  const [selectedSlug, setSelectedSlug] = useState(
    initialRecommendations.recommendations[0]?.profile.sampleSlug ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const buildCacheKey = (value: {
    marketCode: MarketCode;
    city: string;
    craving?: string;
    area?: string;
    vibe?: string;
    budget?: "$" | "$$" | "$$$" | "$$$$" | "";
    bounds?: MapBounds | null;
  }) =>
    JSON.stringify({
      marketCode: value.marketCode,
      city: value.city.trim().toLowerCase(),
      craving: (value.craving ?? "").trim().toLowerCase(),
      area: (value.area ?? "").trim().toLowerCase(),
      vibe: (value.vibe ?? "").trim().toLowerCase(),
      budget: value.budget ?? "",
      bounds: value.bounds
        ? {
            north: Number(value.bounds.north.toFixed(3)),
            south: Number(value.bounds.south.toFixed(3)),
            east: Number(value.bounds.east.toFixed(3)),
            west: Number(value.bounds.west.toFixed(3))
          }
        : null
    });

  const readCachedResult = (cacheKey: string) => {
    if (typeof window === "undefined") {
      return null;
    }

    try {
      const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);

      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as Record<string, CachedRecommendationEntry>;

      return parsed[cacheKey] ?? null;
    } catch {
      return null;
    }
  };

  const writeCachedResult = (cacheKey: string, nextResult: RecommendationResult) => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
      const current = raw ? (JSON.parse(raw) as Record<string, CachedRecommendationEntry>) : {};
      const nextEntries = Object.entries({
        ...current,
        [cacheKey]: {
          storedAt: new Date().toISOString(),
          result: nextResult
        }
      })
        .sort((left, right) =>
          right[1].storedAt.localeCompare(left[1].storedAt)
        )
        .slice(0, 30);

      window.localStorage.setItem(
        LOCAL_CACHE_KEY,
        JSON.stringify(Object.fromEntries(nextEntries))
      );
    } catch {
      // Ignore localStorage write failures and continue with live state only.
    }
  };

  const submit = (overrides?: {
    marketCode?: MarketCode;
    city?: string;
    craving?: string;
    area?: string;
    vibe?: string;
    budget?: "$" | "$$" | "$$$" | "$$$$" | "";
    bounds?: MapBounds | null;
    forceRefresh?: boolean;
  }) => {
    setError(null);
    const nextMarketCode = overrides?.marketCode ?? marketCode;
    const nextCity = overrides?.city ?? city;
    const nextCraving = overrides?.craving ?? craving;
    const nextArea = overrides?.area ?? area;
    const nextVibe = overrides?.vibe ?? vibe;
    const nextBudget = overrides?.budget ?? budget;
    const nextBounds = overrides?.bounds ?? viewportBounds;
    const cacheKey = buildCacheKey({
      marketCode: nextMarketCode,
      city: nextCity,
      craving: nextCraving,
      area: nextArea,
      vibe: nextVibe,
      budget: nextBudget,
      bounds: nextBounds
    });
    const cached = readCachedResult(cacheKey);
    const isFresh =
      cached &&
      Date.now() - new Date(cached.storedAt).getTime() < CACHE_TTL_MS;

    if (cached) {
      setResult(cached.result);
      setSelectedSlug(cached.result.recommendations[0]?.profile.sampleSlug ?? "");
      setCacheNotice(
        isFresh
          ? "Showing cached results for this map area."
          : "Showing cached results while live data refreshes."
      );

      if (isFresh && !overrides?.forceRefresh) {
        return;
      }
    } else {
      setCacheNotice(null);
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/recommend", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            marketCode: nextMarketCode,
            city: nextCity,
            craving: nextCraving || undefined,
            area: nextArea || undefined,
            vibe: nextVibe || undefined,
            budget: nextBudget || undefined,
            bounds: nextBounds,
            mode: "live"
          })
        });

        if (!response.ok) {
          throw new Error("Recommendation search failed.");
        }

        const nextResult = (await response.json()) as RecommendationResult;
        setResult(nextResult);
        setSelectedSlug(nextResult.recommendations[0]?.profile.sampleSlug ?? "");
        setCacheNotice("Live results loaded.");
        writeCachedResult(cacheKey, nextResult);
      } catch (caughtError) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Something went wrong while searching for food."
        );
      }
    });
  };

  useEffect(() => {
    const defaultCity = defaultCityByMarket[marketCode] ?? "Singapore";
    setCity(defaultCity);
    setCraving("");
    setArea("");
    setVibe("");
    setBudget("");
    setViewportBounds(null);
    submit({
      marketCode,
      city: defaultCity,
      craving: "",
      area: "",
      vibe: "",
      budget: "",
      bounds: null
    });
  }, [marketCode]);

  useEffect(() => {
    if (!viewportBounds) {
      return;
    }

    const timer = window.setTimeout(() => {
      submit({
        bounds: viewportBounds
      });
    }, 320);

    return () => window.clearTimeout(timer);
  }, [viewportBounds]);

  useEffect(() => {
    if (
      selectedSlug &&
      result.recommendations.some((option) => option.profile.sampleSlug === selectedSlug)
    ) {
      return;
    }

    setSelectedSlug(result.recommendations[0]?.profile.sampleSlug ?? "");
  }, [result.recommendations, selectedSlug]);

  const selectedRecommendation =
    result.recommendations.find((option) => option.profile.sampleSlug === selectedSlug) ??
    result.recommendations[0];
  const analysis = selectedRecommendation?.analysis;

  const selectedDocumentMap = useMemo(
    () =>
      new Map(
        (analysis?.sourceDocuments ?? []).map((document) => [document.sourceId, document])
      ),
    [analysis?.sourceDocuments]
  );

  return (
    <main className="min-h-screen pb-16">
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] border border-white/80 bg-white/70 p-8 shadow-panel backdrop-blur">
            <p className="text-sm uppercase tracking-[0.28em] text-umber/70">Food Finder</p>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-tight text-ink">
              Search with Food Finder: pan around the map, zoom into a pocket of the city, and pick the place worth leaving home for.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/75">
              Tell Food Finder what you feel like eating, which neighborhood you want, and what kind
              of mood or budget you are in. It ranks options using open-web evidence, then drops the
              best matches onto a browsable city map.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">Market</span>
                <select
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  value={marketCode}
                  onChange={(event) => setMarketCode(event.target.value as MarketCode)}
                >
                  <option value="sg">Singapore</option>
                  <option value="jp">Japan</option>
                </select>
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">City</span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                />
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">
                  Search For Food
                </span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  placeholder="laksa in Katong, yakitori date night, ramen near Bugis..."
                  value={craving}
                  onChange={(event) => setCraving(event.target.value)}
                />
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">Area</span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  placeholder="Bugis, Katong, Duxton..."
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                />
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">Mood</span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  placeholder="date night, quick lunch, group dinner..."
                  value={vibe}
                  onChange={(event) => setVibe(event.target.value)}
                />
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">Budget</span>
                <select
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  value={budget}
                  onChange={(event) =>
                    setBudget(event.target.value as "$" | "$$" | "$$$" | "$$$$" | "")
                  }
                >
                  <option value="">Any</option>
                  <option value="$">$</option>
                  <option value="$$">$$</option>
                  <option value="$$$">$$$</option>
                  <option value="$$$$">$$$$</option>
                </select>
              </label>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {(suggestionPresets[marketCode] ?? []).map((preset) => (
                <button
                  key={`${marketCode}-${preset.label}`}
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    craving === preset.craving && vibe === preset.vibe && budget === preset.budget
                      ? "bg-ink text-white"
                      : "bg-white/80 text-ink hover:bg-parchment"
                  }`}
                  onClick={() => {
                    setCraving(preset.craving ?? "");
                    setVibe(preset.vibe ?? "");
                    setBudget(preset.budget ?? "");
                    submit({
                      marketCode,
                      city,
                      craving: preset.craving ?? "",
                      vibe: preset.vibe ?? "",
                      area,
                      budget: preset.budget ?? "",
                      bounds: viewportBounds
                    });
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-umber disabled:cursor-not-allowed disabled:opacity-70"
                disabled={isPending}
                onClick={() =>
                  submit({
                    marketCode,
                    city,
                    craving,
                    area,
                    vibe,
                    budget,
                    bounds: viewportBounds
                  })
                }
              >
                {isPending ? "Searching..." : "Search Food"}
              </button>
              <p className="text-sm text-umber/80">
                Singapore is tuned for recommendation search first. Japan runs through the same
                ranking and trust engine as the first expansion market.
              </p>
            </div>
            {cacheNotice ? (
              <p className="mt-4 text-sm text-moss">{cacheNotice}</p>
            ) : null}
            {error ? <p className="mt-4 text-sm text-blush">{error}</p> : null}
          </div>

          <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <FoodMap
              marketCode={marketCode}
              recommendations={result.recommendations}
              selectedSlug={selectedRecommendation?.profile.sampleSlug}
              isUpdating={isPending}
              onSelect={setSelectedSlug}
              onBoundsChange={setViewportBounds}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-panel">
                <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Focused Place</p>
                <p className="mt-2 font-display text-3xl text-ink">
                  {selectedRecommendation?.profile.restaurantName ?? "No match yet"}
                </p>
                <p className="mt-2 text-sm text-ink/75">
                  {selectedRecommendation?.profile.neighborhood ?? "--"} ·{" "}
                  {selectedRecommendation?.profile.priceBand ?? "--"}
                </p>
              </div>
              <div className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-panel">
                <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Food Score</p>
                <p className="mt-2 text-4xl font-medium text-ink">{analysis?.trueScore ?? "--"}</p>
                <p className="mt-2 text-sm text-ink/75">{analysis?.confidenceLabel ?? "--"} confidence</p>
              </div>
              <div className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-panel">
                <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Search Story</p>
                <p className="mt-2 text-sm leading-6 text-ink/80">{result.summary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-panel">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-umber/70">Ranked Results</p>
                <h2 className="mt-2 font-display text-3xl text-ink">Places worth your time</h2>
              </div>
                <p className="text-sm text-umber/80">{new Date(result.generatedAt).toLocaleDateString()}</p>
            </div>
            <div className="mt-6 grid gap-4">
              {result.recommendations.length ? (
                result.recommendations.map((option) => (
                  <RecommendationCard
                    key={option.profile.sampleSlug}
                    option={option}
                    active={selectedRecommendation?.profile.sampleSlug === option.profile.sampleSlug}
                    onSelect={() => setSelectedSlug(option.profile.sampleSlug)}
                  />
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-mist bg-parchment/70 p-6 text-sm leading-6 text-ink/75">
                  No restaurants match this search in the current map area yet. Try widening the
                  map, changing the search, or switching neighborhoods.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {analysis ? (
            <>
              <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-panel">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-umber/70">Selected Place</p>
                    <h2 className="mt-2 font-display text-4xl text-ink">
                      {selectedRecommendation?.profile.restaurantName}
                    </h2>
                    <p className="mt-2 text-sm text-umber/80">
                      {selectedRecommendation?.profile.neighborhood} · {selectedRecommendation?.profile.priceBand} ·{" "}
                      {selectedRecommendation?.profile.cuisineTags.slice(0, 3).join(" · ")}
                    </p>
                  </div>
                  <div className="rounded-[22px] bg-parchment/80 px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Recommended For</p>
                    <p className="mt-2 text-base text-ink">{result.recommendedFor.join(" · ")}</p>
                  </div>
                </div>
                <p className="mt-5 text-base leading-7 text-ink/80">
                  {selectedRecommendation?.profile.shortPitch}
                </p>
                <ul className="mt-5 space-y-2 text-sm leading-6 text-ink/80">
                  {(selectedRecommendation?.reasons ?? []).map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(selectedRecommendation?.profile.bestFor ?? []).map((moment) => (
                    <span
                      key={moment}
                      className="rounded-full bg-ink/6 px-3 py-1 text-sm text-ink/80"
                    >
                      {moment}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <ScoreCard label="Food" value={Math.round(analysis.scoreBreakdown.food)} accent="saffron" />
                <ScoreCard label="Value" value={Math.round(analysis.scoreBreakdown.value)} accent="umber" />
                <ScoreCard label="Experience" value={Math.round(analysis.scoreBreakdown.experience)} accent="moss" />
                <ScoreCard label="Freshness" value={Math.round(analysis.scoreBreakdown.freshness)} accent="blush" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <ScoreCard
                  label="Query Fit"
                  value={selectedRecommendation?.fitScore ?? "--"}
                  hint="How well this matches your ask"
                />
                <ScoreCard
                  label="Consensus"
                  value={analysis.scoreBreakdown.consensusAdjustment}
                  hint="Direction-aware adjustment"
                />
                <ScoreCard
                  label="Hype Penalty"
                  value={analysis.scoreBreakdown.hypePenalty}
                  accent="blush"
                  hint="Buzz vs credible quality"
                />
              </div>
              <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-umber/70">Why This Works</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {analysis.repeatedPositives.length ? (
                    analysis.repeatedPositives.map((item) => (
                      <span key={item} className="rounded-full bg-moss/12 px-4 py-2 text-sm text-moss">
                        {item}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-umber/70">No repeated positives yet.</span>
                  )}
                </div>
                <p className="mt-8 text-xs uppercase tracking-[0.2em] text-umber/70">Watch Outs</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {analysis.repeatedNegatives.length ? (
                    analysis.repeatedNegatives.map((item) => (
                      <span key={item} className="rounded-full bg-blush/12 px-4 py-2 text-sm text-blush">
                        {item}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-umber/70">No repeated negatives yet.</span>
                  )}
                </div>
              </div>
              <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-panel">
                <p className="text-xs uppercase tracking-[0.2em] text-umber/70">Source Transparency</p>
                <div className="mt-5 grid gap-4">
                  {analysis.sourceContributions.map((contribution) => (
                    <SourceCard
                      key={contribution.sourceId}
                      contribution={contribution}
                      document={selectedDocumentMap.get(contribution.sourceId)}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>
    </main>
  );
}
