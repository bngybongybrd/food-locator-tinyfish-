export class TinyFishClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor() {
    const apiKey = process.env.TINYFISH_API_KEY;
    const baseUrl = process.env.TINYFISH_BASE_URL;

    if (!apiKey) {
      throw new Error("Missing TINYFISH_API_KEY.");
    }

    if (!baseUrl) {
      throw new Error("Missing TINYFISH_BASE_URL.");
    }

    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  async run(goal: string) {
    const response = await fetch(`${this.baseUrl}/run`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        goal
      }),
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`TinyFish run failed with status ${response.status}.`);
    }

    return response.json();
  }
}
