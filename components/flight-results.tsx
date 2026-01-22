"use client";

import { FlightFilters } from "@/components/flight-filters";
import { FlightResultsSkeleton } from "@/components/skeletons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFlightSearch } from "@/hooks/use-flight-search";
import {
  Airplane01Icon,
  AlertCircleIcon,
  Clock01Icon,
  ClockIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMemo, useState } from "react";

export function FlightResults() {
  const { data, isLoading, error } = useFlightSearch();

  // Calculate available airlines and price range first
  const { availableAirlines, minPrice, maxPrice } = useMemo(() => {
    if (!data?.data)
      return { availableAirlines: [], minPrice: 0, maxPrice: 10000 };

    const airlines = new Set<string>();
    let min = Infinity;
    let max = 0;

    data.data.forEach((flight) => {
      const price = parseFloat(flight.total_amount);
      min = Math.min(min, price);
      max = Math.max(max, price);
      airlines.add(flight.owner.name);
    });

    return {
      availableAirlines: Array.from(airlines).sort(),
      minPrice: Math.floor(min),
      maxPrice: Math.ceil(max),
    };
  }, [data]);

  // Filter and sort state - initialize with actual price range
  const [filters, setFilters] = useState<FlightFilters>(() => ({
    sortBy: "price",
    airlines: [],
    maxStops: 3,
    departureTime: "any",
    priceRange: [minPrice || 0, maxPrice || 10000],
  }));

  // Update price range when data changes (only if not manually modified)
  const effectivePriceRange = useMemo(() => {
    // If user hasn't modified the price range, use the data's min/max
    if (
      data &&
      filters.priceRange[0] === 0 &&
      filters.priceRange[1] === 10000
    ) {
      return [minPrice, maxPrice] as [number, number];
    }
    return filters.priceRange;
  }, [data, filters.priceRange, minPrice, maxPrice]);

  // Apply filters and sorting
  const filteredAndSortedFlights = useMemo(() => {
    if (!data?.data) return [];

    let flights = [...data.data];

    // Apply airline filter
    if (filters.airlines.length > 0) {
      flights = flights.filter((flight) =>
        filters.airlines.includes(flight.owner.name),
      );
    }

    // Apply max stops filter
    if (filters.maxStops < 3) {
      flights = flights.filter((flight) => {
        const totalStops = flight.slices.reduce(
          (total, slice) => total + (slice.segments.length - 1),
          0,
        );
        return totalStops <= filters.maxStops;
      });
    }

    // Apply departure time filter
    if (filters.departureTime !== "any") {
      flights = flights.filter((flight) => {
        const departureTime = new Date(
          flight.slices[0].segments[0].departing_at,
        );
        const hour = departureTime.getHours();

        switch (filters.departureTime) {
          case "morning":
            return hour >= 5 && hour < 12;
          case "afternoon":
            return hour >= 12 && hour < 17;
          case "evening":
            return hour >= 17 && hour < 21;
          case "night":
            return hour >= 21 || hour < 5;
          default:
            return true;
        }
      });
    }

    // Apply price range filter (use effective price range)
    flights = flights.filter((flight) => {
      const price = parseFloat(flight.total_amount);
      return price >= effectivePriceRange[0] && price <= effectivePriceRange[1];
    });

    // Apply sorting
    flights.sort((a, b) => {
      switch (filters.sortBy) {
        case "price":
          return parseFloat(a.total_amount) - parseFloat(b.total_amount);
        case "duration": {
          const aDuration = a.slices.reduce((total, slice) => {
            const match = slice.duration?.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
            const hours = parseInt(match?.[1] || "0");
            const minutes = parseInt(match?.[2] || "0");
            return total + hours * 60 + minutes;
          }, 0);
          const bDuration = b.slices.reduce((total, slice) => {
            const match = slice.duration?.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
            const hours = parseInt(match?.[1] || "0");
            const minutes = parseInt(match?.[2] || "0");
            return total + hours * 60 + minutes;
          }, 0);
          return aDuration - bDuration;
        }
        case "departure": {
          const aTime = new Date(
            a.slices[0].segments[0].departing_at,
          ).getTime();
          const bTime = new Date(
            b.slices[0].segments[0].departing_at,
          ).getTime();
          return aTime - bTime;
        }
        case "stops": {
          const aStops = a.slices.reduce(
            (total, slice) => total + (slice.segments.length - 1),
            0,
          );
          const bStops = b.slices.reduce(
            (total, slice) => total + (slice.segments.length - 1),
            0,
          );
          return aStops - bStops;
        }
        default:
          return 0;
      }
    });

    return flights;
  }, [data, filters, effectivePriceRange]);

  if (isLoading) {
    return <FlightResultsSkeleton />;
  }

  if (error) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <HugeiconsIcon
              icon={AlertCircleIcon}
              strokeWidth={2}
              className="h-6 w-6 text-destructive"
            />
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">
              Error Loading Flights
            </h3>
            <p className="text-muted-foreground">{error.message}</p>
          </div>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </Card>
    );
  }

  if (!data || data.data.length === 0) {
    return (
      <Card className="p-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
            <HugeiconsIcon
              icon={Airplane01Icon}
              strokeWidth={2}
              className="h-6 w-6 text-muted-foreground"
            />
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">No Flights Found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or dates
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters and Sort */}
      <FlightFilters
        filters={{ ...filters, priceRange: effectivePriceRange }}
        onFiltersChange={setFilters}
        availableAirlines={availableAirlines}
        minPrice={minPrice}
        maxPrice={maxPrice}
      />

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            {filteredAndSortedFlights.length}{" "}
            {filteredAndSortedFlights.length === 1 ? "Flight" : "Flights"}{" "}
            {filteredAndSortedFlights.length < (data?.data.length || 0)
              ? "Match"
              : "Found"}
          </h2>
          {data.meta?.total_count &&
            data.meta.total_count > data.data.length && (
              <p className="text-sm text-muted-foreground mt-1">
                Filtered from {data.data.length} shown results
              </p>
            )}
        </div>
      </div>

      {/* No results after filtering */}
      {filteredAndSortedFlights.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
              <HugeiconsIcon
                icon={Airplane01Icon}
                strokeWidth={2}
                className="h-6 w-6 text-muted-foreground"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">
                No Flights Match Your Filters
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your filters to see more results
              </p>
            </div>
          </div>
        </Card>
      ) : (
        filteredAndSortedFlights.map((flight) => (
          <Card
            key={flight.id}
            className="p-6 hover:shadow-lg transition-shadow"
          >
            <div className="space-y-4">
              {/* Flight Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="font-semibold text-lg">
                      {flight.owner.name}
                    </div>
                    {flight.slices.length === 1 && (
                      <Badge variant="secondary">One Way</Badge>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">
                    {flight.total_currency} {flight.total_amount}
                  </div>
                  <div className="text-xs text-muted-foreground">total</div>
                </div>
              </div>

              {/* Itinerary Details */}
              <div className="space-y-4">
                {flight.slices.map((slice, idx) => (
                  <div
                    key={slice.id}
                    className="border rounded-lg p-4 bg-muted/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-medium">
                        {idx === 0 ? "✈️ Outbound" : "🔄 Return"}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <HugeiconsIcon
                            icon={Clock01Icon}
                            strokeWidth={2}
                            className="h-4 w-4"
                          />
                          {slice.duration
                            .replace("PT", "")
                            .replace("H", "h ")
                            .replace("M", "m")}
                        </div>
                        {slice.segments.length > 1 && (
                          <Badge variant="outline">
                            {slice.segments.length - 1}{" "}
                            {slice.segments.length === 2 ? "stop" : "stops"}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Segments */}
                    <div className="space-y-3">
                      {slice.segments.map((segment, segIdx) => (
                        <div key={segment.id}>
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <div className="text-2xl font-bold">
                                  {new Date(
                                    segment.departing_at,
                                  ).toLocaleTimeString("en-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </div>
                                <div>
                                  <div className="font-medium">
                                    {segment.origin.iata_code}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {new Date(
                                      segment.departing_at,
                                    ).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                    })}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex-1 flex items-center justify-center px-4">
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground mb-1">
                                  {segment.marketing_carrier.iata_code}{" "}
                                  {segment.marketing_carrier_flight_number}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">
                                  {segment.duration
                                    .replace("PT", "")
                                    .replace("H", "h ")
                                    .replace("M", "m")}
                                </div>
                              </div>
                            </div>

                            <div className="flex-1 text-right">
                              <div className="flex items-center justify-end gap-3">
                                <div>
                                  <div className="font-medium">
                                    {segment.destination.iata_code}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {new Date(
                                      segment.arriving_at,
                                    ).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                    })}
                                  </div>
                                </div>
                                <div className="text-2xl font-bold">
                                  {new Date(
                                    segment.arriving_at,
                                  ).toLocaleTimeString("en-US", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Layover indicator */}
                          {segIdx < slice.segments.length - 1 && (
                            <div className="mt-3 pt-3 border-t border-dashed flex items-center justify-center gap-2 text-sm text-muted-foreground">
                              <HugeiconsIcon icon={ClockIcon} strokeWidth={2} />
                              Layover in {segment.destination.iata_code}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
