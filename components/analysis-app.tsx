"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import type { MarketCode, RestaurantAnalysisResult } from "@/lib/domain/types";
import { ScoreCard } from "@/components/score-card";
import { SourceCard } from "@/components/source-card";

interface FixtureSummary {
  slug: string;
  label: string;
  restaurantName: string;
  city: string;
}

interface AnalysisAppProps {
  initialAnalysis: RestaurantAnalysisResult;
  fixtures: Record<MarketCode, FixtureSummary[]>;
}

export function AnalysisApp({ initialAnalysis, fixtures }: AnalysisAppProps) {
  const [analysis, setAnalysis] = useState(initialAnalysis);
  const [marketCode, setMarketCode] = useState<MarketCode>(initialAnalysis.market.code);
  const [restaurantName, setRestaurantName] = useState(initialAnalysis.input.restaurantName);
  const [city, setCity] = useState(initialAnalysis.input.city);
  const [url, setUrl] = useState(initialAnalysis.input.url ?? "");
  const [sampleSlug, setSampleSlug] = useState(initialAnalysis.input.sampleSlug ?? "");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const activeFixtures = fixtures[marketCode];

  const submit = (overrides?: {
    marketCode?: MarketCode;
    restaurantName?: string;
    city?: string;
    sampleSlug?: string;
    url?: string;
  }) => {
    setError(null);
    const nextMarketCode = overrides?.marketCode ?? marketCode;
    const nextRestaurantName = overrides?.restaurantName ?? restaurantName;
    const nextCity = overrides?.city ?? city;
    const nextSampleSlug = overrides?.sampleSlug ?? sampleSlug;
    const nextUrl = overrides?.url ?? url;

    startTransition(async () => {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            marketCode: nextMarketCode,
            restaurantName: nextRestaurantName,
            city: nextCity,
            url: nextUrl || undefined,
            sampleSlug: nextSampleSlug,
            mode: "mock"
          })
        });

        if (!response.ok) {
          throw new Error("Analysis failed.");
        }

        const nextAnalysis = (await response.json()) as RestaurantAnalysisResult;
        setAnalysis(nextAnalysis);
      } catch (caughtError) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Something went wrong while analyzing the restaurant."
        );
      }
    });
  };

  useEffect(() => {
    const defaultFixture = activeFixtures[0];

    if (!defaultFixture) {
      return;
    }

    setRestaurantName(defaultFixture.restaurantName);
    setCity(defaultFixture.city);
    setSampleSlug(defaultFixture.slug);
    setUrl("");
    submit({
      marketCode,
      restaurantName: defaultFixture.restaurantName,
      city: defaultFixture.city,
      sampleSlug: defaultFixture.slug,
      url: ""
    });
  }, [marketCode]);

  const selectedDocumentMap = useMemo(
    () => new Map(analysis.sourceDocuments.map((document) => [document.sourceId, document])),
    [analysis.sourceDocuments]
  );

  return (
    <main className="min-h-screen pb-16">
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[36px] border border-white/80 bg-white/70 p-8 shadow-panel backdrop-blur">
            <p className="text-sm uppercase tracking-[0.28em] text-umber/70">TrueTaste</p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-tight text-ink">
              Singapore-first restaurant intelligence for diners who want signal, not hype.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/75">
              Feed it a restaurant, and TrueTaste weighs editorial reviews, community
              conversation, and broad web sentiment into one transparent score.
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
                  Restaurant
                </span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  value={restaurantName}
                  onChange={(event) => setRestaurantName(event.target.value)}
                />
              </label>
              <label className="rounded-[24px] border border-mist bg-parchment/70 p-4 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-umber/70">
                  Optional Direct URL
                </span>
                <input
                  className="mt-3 w-full bg-transparent text-lg text-ink outline-none"
                  placeholder="https://..."
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                />
              </label>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {activeFixtures.map((fixture) => (
                <button
                  key={fixture.slug}
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    sampleSlug === fixture.slug
                      ? "bg-ink text-white"
                      : "bg-white/80 text-ink hover:bg-parchment"
                  }`}
                  onClick={() => {
                    setRestaurantName(fixture.restaurantName);
                    setCity(fixture.city);
                    setSampleSlug(fixture.slug);
                    submit({
                      marketCode,
                      restaurantName: fixture.restaurantName,
                      city: fixture.city,
                      sampleSlug: fixture.slug,
                      url: ""
                    });
                  }}
                >
                  {fixture.label}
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
                    restaurantName,
                    city,
                    sampleSlug,
                    url
                  })
                }
              >
                {isPending ? "Analyzing..." : "Analyze Restaurant"}
              </button>
              <p className="text-sm text-umber/80">
                Singapore runs the editorial-first stack. Japan stays activation-ready behind
                the same scoring engine.
              </p>
            </div>
            {error ? <p className="mt-4 text-sm text-blush">{error}</p> : null}
          </div>

          <div className="rounded-[36px] border border-white/80 bg-ink px-8 py-10 text-white shadow-panel">
            <p className="text-sm uppercase tracking-[0.28em] text-white/60">Live Verdict</p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-6xl">{analysis.trueScore}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/60">
                  TrueScore
                </p>
              </div>
              <div className="rounded-[22px] bg-white/10 px-5 py-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/55">Confidence</p>
                <p className="mt-2 text-2xl font-medium">{analysis.confidenceLabel}</p>
              </div>
            </div>
            <p className="mt-6 text-lg leading-8 text-white/80">{analysis.verdict}</p>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-white/78">
              {analysis.why.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">Market</p>
                <p className="mt-2 text-lg">{analysis.market.label}</p>
              </div>
              <div className="rounded-[24px] bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">Analyzed</p>
                <p className="mt-2 text-lg">
                  {new Date(analysis.analyzedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <ScoreCard
              label="Food"
              value={Math.round(analysis.scoreBreakdown.food)}
              accent="saffron"
            />
            <ScoreCard
              label="Value"
              value={Math.round(analysis.scoreBreakdown.value)}
              accent="umber"
            />
            <ScoreCard
              label="Experience"
              value={Math.round(analysis.scoreBreakdown.experience)}
              accent="moss"
            />
            <ScoreCard
              label="Freshness"
              value={Math.round(analysis.scoreBreakdown.freshness)}
              accent="blush"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ScoreCard
              label="Consensus"
              value={analysis.scoreBreakdown.consensusAdjustment}
              hint="Direction-aware adjustment"
            />
            <ScoreCard
              label="Hype Penalty"
              value={analysis.scoreBreakdown.hypePenalty}
              accent="blush"
              hint="Broad buzz vs credible quality"
            />
            <ScoreCard
              label="Confidence Score"
              value={analysis.confidenceScore}
              accent="moss"
              hint="Source diversity, recency, agreement"
            />
          </div>
          <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-panel">
            <p className="text-xs uppercase tracking-[0.2em] text-umber/70">Repeated Positives</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {analysis.repeatedPositives.length ? (
                analysis.repeatedPositives.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-moss/12 px-4 py-2 text-sm text-moss"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-umber/70">No strong repeated positives yet.</span>
              )}
            </div>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-umber/70">
              Repeated Negatives
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {analysis.repeatedNegatives.length ? (
                analysis.repeatedNegatives.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-blush/12 px-4 py-2 text-sm text-blush"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-umber/70">No strong repeated negatives yet.</span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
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
        </div>
      </section>
    </main>
  );
}
