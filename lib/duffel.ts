/**
 * Duffel API Client
 * Handles authentication and API requests to Duffel API
 */

const DUFFEL_BASE_URL = "https://api.duffel.com";

/**
 * Make authenticated request to Duffel API
 */
export async function duffelRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const accessToken = process.env.DUFFEL_ACCESS_TOKEN;

  if (!accessToken) {
    throw new Error("Duffel API access token not configured");
  }

  const url = `${DUFFEL_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Duffel-Version": "v2",
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Duffel API error details:", {
      status: response.status,
      statusText: response.statusText,
      error,
      url,
    });
    throw new Error(`Duffel API error: ${response.status} - ${error}`);
  }

  return response.json();
}
