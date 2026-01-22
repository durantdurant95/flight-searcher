// Quick test script to verify Amadeus API credentials
// Run with: npx tsx test-amadeus.ts

const AMADEUS_BASE_URL = "https://test.api.amadeus.com";

const AMADEUS_CLIENT_ID =
  process.env.AMADEUS_CLIENT_ID || "64ywsD8ZAjAeXGhioyr28dQR0mxuvCGq";
const AMADEUS_CLIENT_SECRET =
  process.env.AMADEUS_CLIENT_SECRET || "1nbWJK0ca7vTs51g";

interface TokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

interface FlightOffer {
  price: {
    total: string;
    currency: string;
  };
  itineraries: Array<{
    segments: Array<{
      departure: { iataCode: string; at: string };
      arrival: { iataCode: string; at: string };
    }>;
  }>;
}

interface FlightSearchResponse {
  data: FlightOffer[];
}

async function testAmadeusAPI() {
  console.log("Testing Amadeus API...\n");

  // Test 1: Get access token
  console.log("1. Testing authentication...");
  try {
    const tokenResponse = await fetch(
      `${AMADEUS_BASE_URL}/v1/security/oauth2/token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "client_credentials",
          client_id: AMADEUS_CLIENT_ID,
          client_secret: AMADEUS_CLIENT_SECRET,
        }),
      },
    );

    if (!tokenResponse.ok) {
      console.error(
        "❌ Authentication failed:",
        tokenResponse.status,
        await tokenResponse.text(),
      );
      return;
    }

    const tokenData = (await tokenResponse.json()) as TokenResponse;
    console.log("✅ Authentication successful!");
    console.log("   Token expires in:", tokenData.expires_in, "seconds\n");

    // Test 2: Try multiple flight searches with different routes and dates
    console.log("2. Testing flight search with different scenarios...\n");

    const testScenarios = [
      {
        origin: "SYD",
        destination: "BKK",
        days: 60,
        name: "Sydney to Bangkok (60 days out)",
      },
      {
        origin: "LHR",
        destination: "JFK",
        days: 45,
        name: "London to New York (45 days out)",
      },
      {
        origin: "PAR",
        destination: "NYC",
        days: 30,
        name: "Paris to New York (30 days out)",
      },
      {
        origin: "MAD",
        destination: "BCN",
        days: 30,
        name: "Madrid to Barcelona (30 days out)",
      },
      {
        origin: "LAX",
        destination: "SFO",
        days: 21,
        name: "Los Angeles to San Francisco (21 days out)",
      },
    ];

    for (const scenario of testScenarios) {
      console.log(`   Testing: ${scenario.name}`);

      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + scenario.days);
      const departureDate = futureDate.toISOString().split("T")[0];

      const searchUrl = new URL(
        `${AMADEUS_BASE_URL}/v2/shopping/flight-offers`,
      );
      searchUrl.searchParams.append("originLocationCode", scenario.origin);
      searchUrl.searchParams.append(
        "destinationLocationCode",
        scenario.destination,
      );
      searchUrl.searchParams.append("departureDate", departureDate);
      searchUrl.searchParams.append("adults", "1");
      searchUrl.searchParams.append("max", "3");

      const searchResponse = await fetch(searchUrl.toString(), {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      });

      if (!searchResponse.ok) {
        console.error(`   ❌ Failed (${searchResponse.status})`);
        const errorText = await searchResponse.text();
        console.error(`      Error: ${errorText}\n`);
        continue;
      }

      const searchData = (await searchResponse.json()) as FlightSearchResponse;
      console.log(
        `   ✅ Success! Found ${searchData.data?.length || 0} flights`,
      );

      if (searchData.data && searchData.data.length > 0) {
        const flight = searchData.data[0];
        console.log(
          `      Sample: ${flight.price.total} ${flight.price.currency}, ${flight.itineraries[0].segments.length} segment(s)`,
        );
      }
      console.log();

      // If we found a working scenario, stop here
      if (searchData.data && searchData.data.length > 0) {
        console.log(
          "✅ Found a working route! You can use this for testing.\n",
        );
        console.log("Working parameters:");
        console.log(`   Origin: ${scenario.origin}`);
        console.log(`   Destination: ${scenario.destination}`);
        console.log(`   Days out: ${scenario.days}`);
        console.log(`   Date: ${departureDate}`);
        break;
      }
    }
  } catch (error) {
    console.error(
      "❌ Error:",
      error instanceof Error ? error.message : String(error),
    );
  }
}

testAmadeusAPI();
