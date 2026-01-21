import { amadeusRequest } from "@/lib/amadeus";
import type { LocationSearchResponse } from "@/lib/types/amadeus";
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

    const params = {
      subType: "CITY,AIRPORT",
      keyword,
      "page[limit]": "10",
    };

    const data = await amadeusRequest<LocationSearchResponse>(
      "/v1/reference-data/locations",
      params,
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("Location search error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to search locations",
      },
      { status: 500 },
    );
  }
}
