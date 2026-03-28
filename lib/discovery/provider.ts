import type { DiscoveryProvider } from "@/lib/discovery/types";
import type { DiscoveryCandidate, MarketPack, RestaurantEntity, RestaurantInput, SourcePlugin } from "@/lib/domain/types";

const buildDirectCandidate = (
  input: RestaurantInput,
  plugin: SourcePlugin
): DiscoveryCandidate[] => {
  if (!input.url) {
    return [];
  }

  const matchesDomain = plugin.domains.some((domain) => input.url?.includes(domain));

  if (!matchesDomain) {
    return [];
  }

  return [
    {
      domain: plugin.domains[0],
      query: input.url,
      reason: "Direct URL supplied by the user.",
      score: 100,
      url: input.url,
      direct: true
    }
  ];
};

const buildQueryCandidates = ({
  input,
  entity,
  market,
  plugin
}: {
  input: RestaurantInput;
  entity: RestaurantEntity;
  market: MarketPack;
  plugin: SourcePlugin;
}) =>
  plugin.buildDiscoveryQueries(input, entity, market).map((query, index) => ({
    domain: plugin.domains[0],
    query,
    reason: "Domain-scoped search query generated from the market pack.",
    score: Math.max(40, 90 - index * 10),
    direct: false
  }));

export class SearchPlanDiscoveryProvider implements DiscoveryProvider {
  async discover(args: {
    input: RestaurantInput;
    entity: RestaurantEntity;
    market: MarketPack;
    plugin: SourcePlugin;
  }): Promise<DiscoveryCandidate[]> {
    const directCandidates = buildDirectCandidate(args.input, args.plugin);

    if (directCandidates.length) {
      return directCandidates;
    }

    return buildQueryCandidates(args);
  }
}
