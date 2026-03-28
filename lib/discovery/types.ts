import type { DiscoveryCandidate, MarketPack, RestaurantEntity, RestaurantInput, SourcePlugin } from "@/lib/domain/types";

export interface DiscoveryProvider {
  discover: (args: {
    input: RestaurantInput;
    entity: RestaurantEntity;
    market: MarketPack;
    plugin: SourcePlugin;
  }) => Promise<DiscoveryCandidate[]>;
}
