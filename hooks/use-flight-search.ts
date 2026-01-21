"use client";

import type {
  FlightOffersResponse,
  LocationSearchResponse,
} from "@/lib/types/amadeus";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * Hook to manage search params as state
 */
export function useFlightSearchParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const updateSearchParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return {
    searchParams,
    updateSearchParams,
    get: (key: string) => searchParams.get(key),
  };
}

/**
 * Hook to search for flights based on URL parameters
 */
export function useFlightSearch() {
  const searchParams = useSearchParams();

  const originLocationCode = searchParams.get("originLocationCode");
  const destinationLocationCode = searchParams.get("destinationLocationCode");
  const departureDate = searchParams.get("departureDate");
  const returnDate = searchParams.get("returnDate");
  const adults = searchParams.get("adults") || "1";
  const children = searchParams.get("children");
  const infants = searchParams.get("infants");
  const travelClass = searchParams.get("travelClass");
  const nonStop = searchParams.get("nonStop");
  const maxPrice = searchParams.get("maxPrice");
  const max = searchParams.get("max");

  // Only enable query if required params are present
  const enabled = Boolean(
    originLocationCode && destinationLocationCode && departureDate,
  );

  return useQuery({
    queryKey: [
      "flights",
      originLocationCode,
      destinationLocationCode,
      departureDate,
      returnDate,
      adults,
      children,
      infants,
      travelClass,
      nonStop,
      maxPrice,
      max,
    ],
    queryFn: async (): Promise<FlightOffersResponse> => {
      const params = new URLSearchParams({
        originLocationCode: originLocationCode!,
        destinationLocationCode: destinationLocationCode!,
        departureDate: departureDate!,
        adults: adults!,
      });

      if (returnDate) params.append("returnDate", returnDate);
      if (children) params.append("children", children);
      if (infants) params.append("infants", infants);
      if (travelClass) params.append("travelClass", travelClass);
      if (nonStop) params.append("nonStop", nonStop);
      if (maxPrice) params.append("maxPrice", maxPrice);
      if (max) params.append("max", max);

      const response = await fetch(`/api/flights/search?${params.toString()}`);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to fetch flights");
      }

      return response.json();
    },
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Hook to search for airport/city locations
 */
export function useLocationSearch(keyword: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["locations", keyword],
    queryFn: async (): Promise<LocationSearchResponse> => {
      const params = new URLSearchParams({ keyword });
      const response = await fetch(
        `/api/locations/search?${params.toString()}`,
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to search locations");
      }

      return response.json();
    },
    enabled: enabled && keyword.length >= 2,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

/**
 * Hook to get flight filtering state from URL
 */
export function useFlightFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filters = {
    nonStop: searchParams.get("nonStop") === "true",
    maxPrice: searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined,
    travelClass: searchParams.get("travelClass") as
      | "ECONOMY"
      | "PREMIUM_ECONOMY"
      | "BUSINESS"
      | "FIRST"
      | null,
    airlines: searchParams.get("airlines")?.split(",").filter(Boolean) || [],
    maxDuration: searchParams.get("maxDuration")
      ? Number(searchParams.get("maxDuration"))
      : undefined,
    departureTimeRange: searchParams.get("departureTimeRange") || null,
  };

  const updateFilters = (updates: Partial<typeof filters>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (
        value === null ||
        value === undefined ||
        value === false ||
        (Array.isArray(value) && value.length === 0)
      ) {
        params.delete(key);
      } else if (Array.isArray(value)) {
        params.set(key, value.join(","));
      } else if (typeof value === "boolean") {
        params.set(key, "true");
      } else {
        params.set(key, String(value));
      }
    });

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    // Keep only search params, remove filter params
    [
      "nonStop",
      "maxPrice",
      "travelClass",
      "airlines",
      "maxDuration",
      "departureTimeRange",
    ].forEach((key) => {
      params.delete(key);
    });

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return {
    filters,
    updateFilters,
    clearFilters,
  };
}
