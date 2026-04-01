import { tinyFishRunResponseSchema, tinyFishSourceSchema } from "@/lib/tinyfish/schema";
import { TinyFishClient } from "@/lib/tinyfish/client";
import { createFailedSourceDocument } from "@/lib/tinyfish/transform";
import type { SourceDocument, SourcePluginContext } from "@/lib/domain/types";

const marketProxyCountry: Record<string, string> = {
  sg: "SG",
  jp: "JP"
};

const buildTargetUrl = (context: SourcePluginContext) => {
  if (context.candidate.url) {
    return context.candidate.url;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(context.candidate.query)}`;
};

export class TinyFishProvider {
  private readonly client: TinyFishClient;

  constructor() {
    this.client = new TinyFishClient();
  }

  async extract(context: SourcePluginContext): Promise<SourceDocument> {
    try {
      const response = await this.client.runSse({
        url: buildTargetUrl(context),
        goal: context.plugin.buildGoal(context),
        browserProfile:
          process.env.TINYFISH_BROWSER_PROFILE === "stealth" ? "stealth" : "lite",
        proxyConfig:
          process.env.TINYFISH_ENABLE_PROXY === "true"
            ? {
                enabled: true,
                country_code: marketProxyCountry[context.market.marketCode] ?? "SG"
              }
            : undefined
      });
      const parsedResponse = tinyFishRunResponseSchema.parse(response);

      if (parsedResponse.status === "FAILED" || parsedResponse.result === null) {
        return createFailedSourceDocument(
          context,
          parsedResponse.error?.message ?? "TinyFish run failed before returning structured data."
        );
      }

      const rawResult = tinyFishSourceSchema.parse(parsedResponse.result);

      return context.plugin.transform(rawResult, context);
    } catch (error) {
      return createFailedSourceDocument(
        context,
        error instanceof Error ? error.message : "TinyFish extraction failed."
      );
    }
  }
}
