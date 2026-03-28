import { promises as fs } from "node:fs";
import path from "node:path";

const marketCode = process.argv[2];

if (!marketCode) {
  throw new Error("Usage: tsx scripts/new-market.ts <market-code>");
}

const root = process.cwd();
const marketDir = path.join(root, "lib", "countries", marketCode);
const sourcesDir = path.join(marketDir, "sources");
const fixturesDir = path.join(marketDir, "fixtures");

const toTitle = (value: string) => value.toUpperCase();

const templates = {
  index: `import type { MarketPack } from "@/lib/domain/types";
import { ${marketCode}Lexicon } from "@/lib/countries/${marketCode}/lexicon";
import { ${marketCode}Normalization } from "@/lib/countries/${marketCode}/normalization";
import { ${marketCode}Resolver } from "@/lib/countries/${marketCode}/resolver";
import { ${marketCode}Sources } from "@/lib/countries/${marketCode}/sources";

export const ${marketCode}Pack: MarketPack = {
  marketCode: "${marketCode}" as const,
  displayName: "${toTitle(marketCode)}",
  languages: ["en"],
  currencies: ["USD"],
  evidenceStrategy: "hybrid",
  sourcePlugins: ${marketCode}Sources,
  entityResolutionProfile: ${marketCode}Resolver,
  normalizationBundle: ${marketCode}Normalization,
  lexicon: ${marketCode}Lexicon,
  fallbackPolicy: {
    minimumPrimarySources: 2,
    allowFallback: true
  }
};
`,
  resolver: `import type { EntityResolutionProfile, RestaurantInput } from "@/lib/domain/types";

const normalizeBase = (value: string) =>
  value.toLowerCase().replace(/\\s+/g, " ").trim();

export const ${marketCode}Resolver: EntityResolutionProfile = {
  normalizeName: normalizeBase,
  normalizeLocation: normalizeBase,
  resolveEntity: (input: RestaurantInput) => ({
    name: input.restaurantName.trim(),
    city: input.city.trim(),
    marketCode: "${marketCode}" as const,
    countryLabel: "${toTitle(marketCode)}",
    canonicalSlug: normalizeBase(\`\${input.restaurantName}-\${input.city}\`).replace(/[^a-z0-9]+/g, "-"),
    categoryHints: [],
    locationHints: [input.city.trim()],
    directUrl: input.url
  })
};
`,
  lexicon: `import type { LocaleLexicon } from "@/lib/domain/types";

export const ${marketCode}Lexicon: LocaleLexicon = {
  phrases: {},
  venueTypes: []
};
`,
  normalization: `import type { NormalizationBundle } from "@/lib/domain/types";

export const ${marketCode}Normalization: NormalizationBundle = {
  ratingProfiles: {},
  priceScale: {}
};
`,
  sources: `import type { SourcePlugin } from "@/lib/domain/types";

export const ${marketCode}Sources: SourcePlugin[] = [];
`
};

const ensureDir = async (target: string) => {
  await fs.mkdir(target, { recursive: true });
};

const writeIfMissing = async (filePath: string, contents: string) => {
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, contents, "utf8");
  }
};

const registerMarket = async () => {
  const registryPath = path.join(root, "lib", "countries", "index.ts");
  const existing = await fs.readFile(registryPath, "utf8");
  const importStatement = `import { ${marketCode}Pack } from "@/lib/countries/${marketCode}";`;
  const registryEntry = `  ${marketCode}: ${marketCode}Pack,`;

  let next = existing;

  if (!existing.includes(importStatement)) {
    next = `${importStatement}\n${next}`;
  }

  if (!existing.includes(registryEntry)) {
    next = next.replace("export const marketPacks: Record<MarketCode, MarketPack> = {", `export const marketPacks: Record<MarketCode, MarketPack> = {\n${registryEntry}`);
  }

  await fs.writeFile(registryPath, next, "utf8");
};

const run = async () => {
  await ensureDir(sourcesDir);
  await ensureDir(fixturesDir);

  await writeIfMissing(path.join(marketDir, "index.ts"), templates.index);
  await writeIfMissing(path.join(marketDir, "resolver.ts"), templates.resolver);
  await writeIfMissing(path.join(marketDir, "lexicon.ts"), templates.lexicon);
  await writeIfMissing(path.join(marketDir, "normalization.ts"), templates.normalization);
  await writeIfMissing(path.join(sourcesDir, "index.ts"), templates.sources);
  await writeIfMissing(path.join(fixturesDir, ".gitkeep"), "");

  await registerMarket();
};

run();
