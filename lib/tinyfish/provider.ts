import { tinyFishRunResponseSchema, tinyFishSourceSchema } from "@/lib/tinyfish/schema";
import { TinyFishClient } from "@/lib/tinyfish/client";
import type { SourceDocument, SourcePluginContext } from "@/lib/domain/types";

export class TinyFishProvider {
  private readonly client: TinyFishClient;

  constructor() {
    this.client = new TinyFishClient();
  }

  async extract(context: SourcePluginContext): Promise<SourceDocument> {
    const response = await this.client.run(context.plugin.buildGoal(context));
    const parsedResponse = tinyFishRunResponseSchema.parse(response);
    const rawResult = tinyFishSourceSchema.parse(parsedResponse.result);

    return context.plugin.transform(rawResult, context);
  }
}
