"use client";

import { LocationInput } from "@/components/location-input";
import { PassengerSelector } from "@/components/passenger-selector";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeftRightIcon,
  Calendar03Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
  const [formData, setFormData] = useState<SearchFormData>({
    origin: "",
    originCode: "",
    destination: "",
    destinationCode: "",
    departureDate: "",
    returnDate: "",
    passengers: { adults: 1, children: 0, infants: 0 },
    travelClass: "ECONOMY",
    tripType: "round-trip",
  });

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

    // Build search params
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

    // Update URL params on same page
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  return (
    <Card className="max-w-5xl mx-auto p-6 shadow-xl">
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

        <div className="space-y-6">
          {/* Origin & Destination Row */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-end">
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
            <div className="hidden md:block pb-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-2"
                onClick={handleSwapLocations}
              >
                <HugeiconsIcon
                  icon={ArrowLeftRightIcon}
                  strokeWidth={2}
                  className="h-5 w-5"
                />
              </Button>
            </div>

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
            <div className="space-y-2">
              <Label htmlFor="departure" className="text-sm font-medium">
                Departure
              </Label>
              <div className="relative">
                <HugeiconsIcon
                  icon={Calendar03Icon}
                  strokeWidth={2}
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none z-10"
                />
                <Input
                  id="departure"
                  type="date"
                  className="h-12 pl-10"
                  value={formData.departureDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      departureDate: e.target.value,
                    }))
                  }
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>

            {/* Return Date */}
            {formData.tripType === "round-trip" && (
              <div className="space-y-2">
                <Label htmlFor="return" className="text-sm font-medium">
                  Return
                </Label>
                <div className="relative">
                  <HugeiconsIcon
                    icon={Calendar03Icon}
                    strokeWidth={2}
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none z-10"
                  />
                  <Input
                    id="return"
                    type="date"
                    className="h-12 pl-10"
                    value={formData.returnDate}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        returnDate: e.target.value,
                      }))
                    }
                    min={
                      formData.departureDate ||
                      new Date().toISOString().split("T")[0]
                    }
                  />
                </div>
              </div>
            )}

            {/* Passengers & Class */}
            <div
              className={`space-y-2 ${formData.tripType === "one-way" ? "md:col-span-2" : ""}`}
            >
              <Label className="text-sm font-medium">Travelers & Class</Label>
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
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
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

          {/* Search Button */}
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
        </div>
      </form>
    </Card>
  );
}
