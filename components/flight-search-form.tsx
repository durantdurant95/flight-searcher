"use client";

import { DatePicker } from "@/components/date-picker";
import { LocationInput } from "@/components/location-input";
import { PassengerSelector } from "@/components/passenger-selector";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeftRightIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Label } from "./ui/label";

interface SearchFormData {
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureDate: string;
  returnDate: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  travelClass: string;
  tripType: "round-trip" | "one-way";
}

export function FlightSearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Derive hasSearched directly from searchParams instead of using state
  const hasSearched = useMemo(
    () => !!searchParams.get("originLocationCode"),
    [searchParams],
  );

  // Initialize form data from URL params
  const initialFormData = useMemo((): SearchFormData => {
    const originCode = searchParams.get("originLocationCode");
    const destinationCode = searchParams.get("destinationLocationCode");
    const departureDate = searchParams.get("departureDate");
    const returnDate = searchParams.get("returnDate");
    const adults = parseInt(searchParams.get("adults") || "1");
    const children = parseInt(searchParams.get("children") || "0");
    const infants = parseInt(searchParams.get("infants") || "0");
    const travelClass = searchParams.get("travelClass") || "ECONOMY";

    if (originCode || destinationCode || departureDate) {
      return {
        origin: originCode || "",
        originCode: originCode || "",
        destination: destinationCode || "",
        destinationCode: destinationCode || "",
        departureDate: departureDate || "",
        returnDate: returnDate || "",
        passengers: { adults, children, infants },
        travelClass,
        tripType: returnDate ? "round-trip" : "one-way",
      };
    }

    return {
      origin: "",
      originCode: "",
      destination: "",
      destinationCode: "",
      departureDate: "",
      returnDate: "",
      passengers: { adults: 1, children: 0, infants: 0 },
      travelClass: "ECONOMY",
      tripType: "round-trip",
    };
  }, [searchParams]);

  const [formData, setFormData] = useState<SearchFormData>(initialFormData);

  const updateSearchParams = useCallback(() => {
    const params = new URLSearchParams({
      originLocationCode: formData.originCode,
      destinationLocationCode: formData.destinationCode,
      departureDate: formData.departureDate,
      adults: formData.passengers.adults.toString(),
      travelClass: formData.travelClass,
    });

    if (formData.tripType === "round-trip" && formData.returnDate) {
      params.append("returnDate", formData.returnDate);
    }

    if (formData.passengers.children > 0) {
      params.append("children", formData.passengers.children.toString());
    }

    if (formData.passengers.infants > 0) {
      params.append("infants", formData.passengers.infants.toString());
    }

    router.push(`/?${params.toString()}`, { scroll: false });
  }, [
    formData.originCode,
    formData.destinationCode,
    formData.departureDate,
    formData.returnDate,
    formData.passengers,
    formData.travelClass,
    formData.tripType,
    router,
  ]);

  // Auto-update URL when form data changes (after initial search)
  useEffect(() => {
    if (!hasSearched) return;

    if (
      !formData.originCode ||
      !formData.destinationCode ||
      !formData.departureDate
    ) {
      return;
    }

    const timeoutId = setTimeout(() => {
      updateSearchParams();
    }, 300); // Debounce for 300ms

    return () => clearTimeout(timeoutId);
  }, [
    formData.originCode,
    formData.destinationCode,
    formData.departureDate,
    formData.returnDate,
    formData.passengers,
    formData.travelClass,
    formData.tripType,
    hasSearched,
    updateSearchParams,
  ]);

  const handleSwapLocations = () => {
    setFormData((prev) => ({
      ...prev,
      origin: prev.destination,
      originCode: prev.destinationCode,
      destination: prev.origin,
      destinationCode: prev.originCode,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.originCode ||
      !formData.destinationCode ||
      !formData.departureDate
    ) {
      alert("Please fill in origin, destination, and departure date");
      return;
    }

    updateSearchParams();
  };

  return (
    <Card className="mx-auto p-6 shadow-xl overflow-visible">
      <form onSubmit={handleSubmit}>
        {/* Trip Type Selector */}
        <div className="flex gap-2 mb-6">
          <Button
            type="button"
            variant={formData.tripType === "round-trip" ? "default" : "outline"}
            size="sm"
            onClick={() =>
              setFormData((prev) => ({ ...prev, tripType: "round-trip" }))
            }
            className="rounded-full"
          >
            Round Trip
          </Button>
          <Button
            type="button"
            variant={formData.tripType === "one-way" ? "default" : "outline"}
            size="sm"
            onClick={() =>
              setFormData((prev) => ({ ...prev, tripType: "one-way" }))
            }
            className="rounded-full"
          >
            One Way
          </Button>
        </div>

        <div className="space-y-4">
          {/* Origin & Destination Row */}
          <div className="flex flex-col sm:flex-row gap-4">
            <LocationInput
              id="origin"
              label="From"
              placeholder="City or airport"
              value={formData.origin}
              onChange={(name, iataCode) =>
                setFormData((prev) => ({
                  ...prev,
                  origin: name,
                  originCode: iataCode,
                }))
              }
            />

            {/* Swap Button */}
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-12 w-12 md:h-14 md:w-14 rounded-full border-2 shrink-0 self-center sm:self-end"
              onClick={handleSwapLocations}
            >
              <HugeiconsIcon
                icon={ArrowLeftRightIcon}
                strokeWidth={2}
                className="h-4 w-4 sm:h-5 sm:w-5"
              />
            </Button>

            <LocationInput
              id="destination"
              label="To"
              placeholder="City or airport"
              value={formData.destination}
              onChange={(name, iataCode) =>
                setFormData((prev) => ({
                  ...prev,
                  destination: name,
                  destinationCode: iataCode,
                }))
              }
            />
          </div>

          {/* Dates & Passengers Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Departure Date */}
            <DatePicker
              id="departure"
              label="Departure"
              value={formData.departureDate}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, departureDate: value }))
              }
              minDate={new Date()}
            />

            {/* Return Date */}
            {formData.tripType === "round-trip" && (
              <DatePicker
                id="return"
                label="Return"
                value={formData.returnDate}
                onChange={(value) =>
                  setFormData((prev) => ({ ...prev, returnDate: value }))
                }
                minDate={
                  formData.departureDate
                    ? new Date(formData.departureDate)
                    : new Date()
                }
              />
            )}

            {/* Passengers & Class */}
            <div
              className={`space-y-2 ${formData.tripType === "one-way" ? "md:col-span-2" : ""}`}
            >
              <Label className="text-sm font-medium ml-5">
                Travelers & Class
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <PassengerSelector
                  value={formData.passengers}
                  onChange={(passengers) =>
                    setFormData((prev) => ({ ...prev, passengers }))
                  }
                />

                <Select
                  value={formData.travelClass}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, travelClass: value }))
                  }
                >
                  <SelectTrigger className="w-full" size="lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="-mt-1">
                    <SelectItem value="ECONOMY">Economy</SelectItem>
                    <SelectItem value="PREMIUM_ECONOMY">
                      Premium Economy
                    </SelectItem>
                    <SelectItem value="BUSINESS">Business</SelectItem>
                    <SelectItem value="FIRST">First Class</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Search Button - Only show before first search */}
          {!hasSearched && (
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-semibold"
            >
              <HugeiconsIcon
                icon={Search01Icon}
                strokeWidth={2}
                className="mr-2 h-5 w-5"
              />
              Search Flights
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
