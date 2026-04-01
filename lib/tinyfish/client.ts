interface TinyFishRunInput {
  url: string;
  goal: string;
  browserProfile?: "lite" | "stealth";
  proxyConfig?: {
    enabled: boolean;
    country_code?: string;
  };
}

interface TinyFishSseCompleteEvent {
  type: "COMPLETE";
  status: "COMPLETED" | "FAILED" | "CANCELLED";
  run_id: string;
  result: unknown;
  error?: {
    message?: string;
  } | null;
}

export class TinyFishClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor() {
    const apiKey = process.env.TINYFISH_API_KEY;

    if (!apiKey) {
      throw new Error("Missing TINYFISH_API_KEY.");
    }

    this.apiKey = apiKey;
    this.baseUrl = (process.env.TINYFISH_BASE_URL ?? "https://agent.tinyfish.ai").replace(
      /\/$/,
      ""
    );
  }

  async runSse(input: TinyFishRunInput) {
    const response = await fetch(`${this.baseUrl}/v1/automation/run-sse`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": this.apiKey
      },
      body: JSON.stringify({
        url: input.url,
        goal: input.goal,
        browser_profile: input.browserProfile ?? "lite",
        proxy_config: input.proxyConfig,
        api_integration: "food-finder"
      }),
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`TinyFish run-sse failed with status ${response.status}.`);
    }

    if (!response.body) {
      throw new Error("TinyFish run-sse returned no stream body.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let completeEvent: TinyFishSseCompleteEvent | null = null;

    while (!completeEvent) {
      const { value, done } = await reader.read();

      if (done) {
        break;
      }

      buffer += decoder.decode(value, { stream: true });
      const chunks = buffer.split("\n\n");
      buffer = chunks.pop() ?? "";

      for (const chunk of chunks) {
        const dataLine = chunk
          .split("\n")
          .find((line) => line.trimStart().startsWith("data:"));

        if (!dataLine) {
          continue;
        }

        const payload = dataLine.trimStart().replace(/^data:\s*/, "").trim();

        if (!payload) {
          continue;
        }

        const event = JSON.parse(payload) as { type?: string };

        if (event.type === "COMPLETE") {
          completeEvent = event as TinyFishSseCompleteEvent;
          break;
        }
      }
    }

    if (!completeEvent) {
      throw new Error("TinyFish run-sse ended without a COMPLETE event.");
    }

    if (completeEvent.status !== "COMPLETED") {
      throw new Error(completeEvent.error?.message ?? "TinyFish automation did not complete.");
    }

    return {
      run_id: completeEvent.run_id,
      status: completeEvent.status,
      result: completeEvent.result,
      error: completeEvent.error ?? null
    };
  }
}
