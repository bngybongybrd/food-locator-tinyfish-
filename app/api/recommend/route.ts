import { NextResponse } from "next/server";
import { recommendRestaurants } from "@/lib/domain/recommend";
import { recommendationRequestSchema } from "@/lib/domain/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = recommendationRequestSchema.parse(body);
    const result = await recommendRestaurants(input);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to recommend restaurants."
      },
      {
        status: 400
      }
    );
  }
}
