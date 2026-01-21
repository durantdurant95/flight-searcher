"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFlightSearch } from "@/hooks/use-flight-search";
import {
  Airplane01Icon,
  AlertCircleIcon,
  Clock01Icon,
  ClockIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function FlightResults() {
  const { data, isLoading, error } = useFlightSearch();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-4 w-48" />
                </div>
                <Skeleton className="h-10 w-32" />
              </div>
              <Skeleton className="h-24 w-full" />
            </div>
          </Card>
        ))}
      </div>
    );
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
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">
          {data.meta.count} {data.meta.count === 1 ? "Flight" : "Flights"} Found
        </h2>
      </div>

      {data.data.map((flight) => (
        <Card key={flight.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="space-y-4">
            {/* Flight Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="font-semibold text-lg">
                    {flight.validatingAirlineCodes.join(", ")}
                  </div>
                  {flight.itineraries.length === 1 && (
                    <Badge variant="secondary">One Way</Badge>
                  )}
                  {flight.numberOfBookableSeats <= 5 && (
                    <Badge variant="destructive">
                      Only {flight.numberOfBookableSeats} seats left
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {flight.price.currency} {flight.price.total}
                </div>
                <div className="text-xs text-muted-foreground">per person</div>
              </div>
            </div>

            {/* Itinerary Details */}
            <div className="space-y-4">
              {flight.itineraries.map((itinerary, idx) => (
                <div key={idx} className="border rounded-lg p-4 bg-muted/30">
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
                        {itinerary.duration
                          .replace("PT", "")
                          .replace("H", "h ")
                          .replace("M", "m")}
                      </div>
                      {itinerary.segments.length > 1 && (
                        <Badge variant="outline">
                          {itinerary.segments.length - 1}{" "}
                          {itinerary.segments.length === 2 ? "stop" : "stops"}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Segments */}
                  <div className="space-y-3">
                    {itinerary.segments.map((segment, segIdx) => (
                      <div key={segment.id}>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <div className="text-2xl font-bold">
                                {new Date(
                                  segment.departure.at,
                                ).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                              <div>
                                <div className="font-medium">
                                  {segment.departure.iataCode}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {new Date(
                                    segment.departure.at,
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
                                {segment.carrierCode} {segment.number}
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
                                  {segment.arrival.iataCode}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {new Date(
                                    segment.arrival.at,
                                  ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </div>
                              </div>
                              <div className="text-2xl font-bold">
                                {new Date(
                                  segment.arrival.at,
                                ).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Layover indicator */}
                        {segIdx < itinerary.segments.length - 1 && (
                          <div className="mt-3 pt-3 border-t border-dashed flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <HugeiconsIcon icon={ClockIcon} strokeWidth={2} />
                            Layover in {segment.arrival.iataCode}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <Button className="w-full" size="lg">
              Select Flight - {flight.price.currency} {flight.price.total}
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
