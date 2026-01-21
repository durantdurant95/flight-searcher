"use client";

import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFlightSearch } from "@/hooks/use-flight-search";
import { AlertCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Suspense } from "react";

function ResultsContent() {
  const { data, isLoading, error } = useFlightSearch();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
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
        <h3 className="font-semibold text-lg mb-2">No Flights Found</h3>
        <p className="text-muted-foreground mb-4">
          Try adjusting your search criteria or dates
        </p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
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
        <Card key={flight.id} className="p-6">
          <div className="space-y-4">
            {/* Flight Info */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-lg">
                  {flight.validatingAirlineCodes.join(", ")}
                </div>
                <div className="text-sm text-muted-foreground">
                  {flight.itineraries.map((itinerary, idx) => (
                    <div key={idx}>
                      {itinerary.segments[0].departure.iataCode} →{" "}
                      {
                        itinerary.segments[itinerary.segments.length - 1]
                          .arrival.iataCode
                      }
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {flight.price.total} {flight.price.currency}
                </div>
                <div className="text-sm text-muted-foreground">
                  {flight.numberOfBookableSeats} seats available
                </div>
              </div>
            </div>

            {/* Itinerary Details */}
            {flight.itineraries.map((itinerary, idx) => (
              <div key={idx} className="border-t pt-4">
                <div className="text-sm font-medium mb-2">
                  {idx === 0 ? "Outbound" : "Return"} - Duration:{" "}
                  {itinerary.duration}
                </div>
                <div className="space-y-2">
                  {itinerary.segments.map((segment) => (
                    <div
                      key={segment.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <div>
                        {segment.departure.iataCode}{" "}
                        {new Date(segment.departure.at).toLocaleTimeString(
                          "en-US",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </div>
                      <div className="text-muted-foreground">
                        {segment.carrierCode} {segment.number} •{" "}
                        {segment.duration}
                      </div>
                      <div>
                        {new Date(segment.arrival.at).toLocaleTimeString(
                          "en-US",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}{" "}
                        {segment.arrival.iataCode}
                      </div>
                    </div>
                  ))}
                </div>
                {itinerary.segments.length > 1 && (
                  <div className="text-sm text-muted-foreground mt-2">
                    {itinerary.segments.length - 1}{" "}
                    {itinerary.segments.length === 2 ? "stop" : "stops"}
                  </div>
                )}
              </div>
            ))}

            <Button className="w-full mt-4">Select Flight</Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/20">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          }
        >
          <ResultsContent />
        </Suspense>
      </div>
    </div>
  );
}
