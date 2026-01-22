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

    // Validate date format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(departureDate)) {
      return NextResponse.json(
        { error: "Invalid departure date format. Expected YYYY-MM-DD" },
        { status: 400 },
      );
    }

    // Validate departure date is in the future
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const departureDateObj = new Date(departureDate);
    if (departureDateObj < today) {
      return NextResponse.json(
        { error: "Departure date must be in the future" },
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

    console.log("Requesting flights with params:", params);

    // Make request to Amadeus API
    const data = await amadeusRequest<FlightOffersResponse>(
      "/v2/shopping/flight-offers",
      params,
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error("Flight search error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to search flights";
    const errorStack = error instanceof Error ? error.stack : undefined;
    console.error("Error details:", { errorMessage, errorStack });

    // Check if it's an Amadeus API error 141 (System Error)
    if (
      errorMessage.includes('code":141') ||
      errorMessage.includes("SYSTEM ERROR")
    ) {
      return NextResponse.json(
        {
          error:
            "The Amadeus test API is currently experiencing issues. Error code 141 typically indicates a temporary system error on their end. Please try again later or try different dates/routes.",
          amadeusError: errorMessage,
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        error: errorMessage,
        details:
          process.env.NODE_ENV === "development" ? errorStack : undefined,
      },
      { status: 500 },
    );
  }
}
