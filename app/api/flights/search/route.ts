import { duffelRequest } from "@/lib/duffel";
import type {
  OfferRequest,
  OfferRequestParams,
  Passenger,
  Slice,
} from "@/lib/types/duffel";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Required parameters
    const originLocationCode = searchParams.get("originLocationCode");
    const destinationLocationCode = searchParams.get("destinationLocationCode");
    const departureDate = searchParams.get("departureDate");
    const adults = parseInt(searchParams.get("adults") || "1");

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

    // Build passengers array
    const passengers: Passenger[] = [];
    for (let i = 0; i < adults; i++) {
      passengers.push({ type: "adult" });
    }

    const children = parseInt(searchParams.get("children") || "0");
    for (let i = 0; i < children; i++) {
      passengers.push({ type: "child", age: 8 }); // Default age 8 for children
    }

    const infants = parseInt(searchParams.get("infants") || "0");
    for (let i = 0; i < infants; i++) {
      passengers.push({ type: "infant_without_seat" });
    }

    // Build slices array
    const slices: Slice[] = [
      {
        origin: originLocationCode,
        destination: destinationLocationCode,
        departure_date: departureDate,
      },
    ];

    // Add return slice if round trip
    const returnDate = searchParams.get("returnDate");
    if (returnDate) {
      slices.push({
        origin: destinationLocationCode,
        destination: originLocationCode,
        departure_date: returnDate,
      });
    }

    // Build request body
    const requestBody: OfferRequestParams = {
      slices,
      passengers,
      return_offers: true,
    };

    // Map travel class
    const travelClass = searchParams.get("travelClass");
    if (travelClass) {
      const classMap: Record<string, typeof requestBody.cabin_class> = {
        ECONOMY: "economy",
        PREMIUM_ECONOMY: "premium_economy",
        BUSINESS: "business",
        FIRST: "first",
      };
      requestBody.cabin_class = classMap[travelClass] || "economy";
    }

    console.log("Requesting flights with Duffel:", requestBody);

    // Create offer request with Duffel API
    const data = await duffelRequest<OfferRequest>("/air/offer_requests", {
      method: "POST",
      body: JSON.stringify({ data: requestBody }),
    });

    // Return offers in a format compatible with the frontend
    return NextResponse.json({
      data: data.data.offers,
      meta: {
        request_id: data.data.id,
      },
    });
  } catch (error) {
    console.error("Flight search error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to search flights";
    const errorStack = error instanceof Error ? error.stack : undefined;
    console.error("Error details:", { errorMessage, errorStack });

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
