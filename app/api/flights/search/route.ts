import { amadeusRequest } from "@/lib/amadeus";
import type { FlightOffersResponse } from "@/lib/types/amadeus";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Required parameters
    const originLocationCode = searchParams.get("originLocationCode");
    const destinationLocationCode = searchParams.get("destinationLocationCode");
    const departureDate = searchParams.get("departureDate");
    const adults = searchParams.get("adults") || "1";

    if (!originLocationCode || !destinationLocationCode || !departureDate) {
      return NextResponse.json(
        {
          error:
            "Missing required parameters: originLocationCode, destinationLocationCode, departureDate",
        },
        { status: 400 },
      );
    }

    // Build API parameters
    const params: Record<string, string> = {
      originLocationCode,
      destinationLocationCode,
      departureDate,
      adults,
    };

    // Optional parameters
    const returnDate = searchParams.get("returnDate");
    if (returnDate) params.returnDate = returnDate;

    const children = searchParams.get("children");
    if (children) params.children = children;

    const infants = searchParams.get("infants");
    if (infants) params.infants = infants;

    const travelClass = searchParams.get("travelClass");
    if (travelClass) params.travelClass = travelClass;

    const nonStop = searchParams.get("nonStop");
    if (nonStop) params.nonStop = nonStop;

    const currencyCode = searchParams.get("currencyCode");
    if (currencyCode) params.currencyCode = currencyCode;

    const maxPrice = searchParams.get("maxPrice");
    if (maxPrice) params.maxPrice = maxPrice;

    const max = searchParams.get("max") || "50";
    params.max = max;

    // Make request to Amadeus API
    const data = await amadeusRequest<FlightOffersResponse>(
      "/v2/shopping/flight-offers",
      params,
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("Flight search error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to search flights",
      },
      { status: 500 },
    );
  }
}
