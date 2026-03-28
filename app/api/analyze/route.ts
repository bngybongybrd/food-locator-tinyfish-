import { NextResponse } from "next/server";
import { analyzeRestaurant } from "@/lib/domain/analyze";
import { analysisRequestSchema } from "@/lib/domain/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = analysisRequestSchema.parse(body);
    const result = await analyzeRestaurant(input);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to analyze restaurant."
      },
      {
        status: 400
      }
    );
  }
}
