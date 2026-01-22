import { duffelRequest } from "@/lib/duffel";
import type { PlacesResponse } from "@/lib/types/duffel";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const keyword = searchParams.get("keyword");

    if (!keyword || keyword.length < 2) {
      return NextResponse.json(
        { error: "Keyword must be at least 2 characters" },
        { status: 400 },
      );
    }

    // Search places using Duffel API
    // Duffel uses 'name' query parameter to search for places by name
    const data = await duffelRequest<PlacesResponse>(
      `/places/suggestions?query=${encodeURIComponent(keyword)}`,
      {
        method: "GET",
      },
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("Location search error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to search locations";
    console.error("Error details:", errorMessage);
    return NextResponse.json(
      {
        error: errorMessage,
      },
      { status: 500 },
    );
  }
}
