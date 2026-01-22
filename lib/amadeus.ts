/**
 * Amadeus API Client
 * Handles authentication and API requests to Amadeus Self-Service API
 */

const AMADEUS_BASE_URL =
  process.env.AMADEUS_API_ENV === "production"
    ? "https://api.amadeus.com"
    : "https://test.api.amadeus.com";

interface AmadeusToken {
  access_token: string;
  expires_in: number;
  token_type: string;
}

let cachedToken: { token: string; expiresAt: number } | null = null;

/**
 * Get OAuth2 access token for Amadeus API
 */
export async function getAmadeusToken(): Promise<string> {
  // Return cached token if still valid
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }

  const clientId = process.env.AMADEUS_CLIENT_ID;
  const clientSecret = process.env.AMADEUS_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Amadeus API credentials not configured");
  }

  const response = await fetch(`${AMADEUS_BASE_URL}/v1/security/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to get Amadeus token: ${response.statusText}`);
  }

  const data: AmadeusToken = await response.json();

  // Cache token with 30 seconds buffer before expiration
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 30) * 1000,
  };

  return data.access_token;
}

/**
 * Make authenticated request to Amadeus API
 */
export async function amadeusRequest<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean>,
): Promise<T> {
  const token = await getAmadeusToken();

  const url = new URL(`${AMADEUS_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Amadeus API error details:", {
      status: response.status,
      statusText: response.statusText,
      error,
      url: url.toString(),
    });
    throw new Error(`Amadeus API error: ${response.status} - ${error}`);
  }

  return response.json();
}
