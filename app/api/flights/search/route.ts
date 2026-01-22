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
    // Note: Duffel uses either 'type' OR 'age', not both
    const passengers: Passenger[] = [];
    for (let i = 0; i < adults; i++) {
      passengers.push({ type: "adult" });
    }

    const children = parseInt(searchParams.get("children") || "0");
    for (let i = 0; i < children; i++) {
      // Children: only send age (2-11 years), not type
      passengers.push({ age: 8 });
    }

    const infants = parseInt(searchParams.get("infants") || "0");
    for (let i = 0; i < infants; i++) {
      // Infants: only send age (under 2 years), not type
      passengers.push({ age: 1 });
    }

    // Validate: Duffel requires at least one adult
    if (adults < 1) {
      return NextResponse.json(
        { error: "At least one adult passenger is required" },
        { status: 400 },
      );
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

    console.log(
      "Requesting flights with Duffel:",
      JSON.stringify(requestBody, null, 2),
    );

    // Create offer request with Duffel API
    const data = await duffelRequest<OfferRequest>("/air/offer_requests", {
      method: "POST",
      body: JSON.stringify({ data: requestBody }),
    });

    console.log(
      "Duffel response received, offers count:",
      data.data.offers?.length || 0,
    );

    // Limit results to first 15 offers for performance
    const offers = data.data.offers || [];
    const limitedOffers = offers.slice(0, 15);

    console.log(`Returning ${limitedOffers.length} of ${offers.length} offers`);

    // Return offers in a format compatible with the frontend
    return NextResponse.json({
      data: limitedOffers,
      meta: {
        request_id: data.data.id,
        total_count: offers.length,
        returned_count: limitedOffers.length,
      },
    });
  } catch (error) {
    console.error("Flight search error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Failed to search flights";
    const errorStack = error instanceof Error ? error.stack : undefined;
    console.error("Error details:", { errorMessage, errorStack });

    // Try to parse Duffel API error
    let duffelError = null;
    if (errorMessage.includes("Duffel API error")) {
      try {
        const match = errorMessage.match(/Duffel API error: \d+ - (.+)/);
        if (match) {
          duffelError = JSON.parse(match[1]);
          console.error(
            "Duffel API error details:",
            JSON.stringify(duffelError, null, 2),
          );
        }
      } catch (e) {
        // Ignore parse errors
        console.error("Failed to parse Duffel API error details:", e);
      }
    }

    return NextResponse.json(
      {
        error: errorMessage,
        duffelError,
        details:
          process.env.NODE_ENV === "development" ? errorStack : undefined,
      },
      { status: 500 },
    );
  }
}
