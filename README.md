# Food Finder

Singapore-first, Japan-next restaurant discovery app with a shared scoring core, shared TinyFish provider boundary, and market-pack architecture.

## What is included

- `app/` Next.js App Router UI and API route
- `components/` scorecards and source transparency UI
- `lib/domain/` core types and analysis pipeline
- `lib/scoring/` shared TrustScore math
- `lib/tinyfish/` sync TinyFish client, schemas, transforms, and goal builders
- `lib/discovery/` discovery planning layer
- `lib/countries/sg/` Singapore live-first pack
- `lib/countries/jp/` Japan expansion pack
- `data/mock/` seeded fixtures for both markets
- `tests/contracts/markets/` contract-style tests
- `scripts/new-market.ts` generator for new market packs

## Expected environment

Set the values in `.env.example`:

```bash
TINYFISH_API_KEY=
TINYFISH_BASE_URL=https://agent.tinyfish.ai
TINYFISH_BROWSER_PROFILE=lite
TINYFISH_ENABLE_PROXY=false
MOCK_MODE=true
```

`MOCK_MODE=true` keeps the UI on deterministic seeded data, which is the default-friendly path for local development and demos. Set `MOCK_MODE=false` and provide TinyFish credentials to activate live extraction from Singapore blogs, Reddit, Google, and the Japan expansion sources.

## Current product shape

- map-first browsing with an embedded OpenStreetMap surface
- viewport-aware recommendations that update when the user pans or zooms
- `mode: auto` search flow that uses TinyFish live scoring when credentials are present
- mock fallback for predictable demos and fast local development

## Scripts

```bash
npm install
npm run dev
npm run test
```

## Add a new market

```bash
npx tsx scripts/new-market.ts hk
```

Then fill in:

- `lib/countries/hk/index.ts`
- `lib/countries/hk/resolver.ts`
- `lib/countries/hk/lexicon.ts`
- `lib/countries/hk/normalization.ts`
- `lib/countries/hk/sources/index.ts`

The acceptance rule is simple: adding a new market should not require changes to the shared scoring engine or shared UI contracts.
