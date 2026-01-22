"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Toggle } from "@/components/ui/toggle";
import { FilterHorizontalIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";

export interface FlightFilters {
  sortBy: "price" | "duration" | "departure" | "stops";
  airlines: string[];
  maxStops: number;
  departureTime: "any" | "morning" | "afternoon" | "evening" | "night";
  priceRange: [number, number];
}

interface FlightFiltersProps {
  filters: FlightFilters;
  onFiltersChange: (filters: FlightFilters) => void;
  availableAirlines: string[];
  minPrice: number;
  maxPrice: number;
}

export function FlightFilters({
  filters,
  onFiltersChange,
  availableAirlines,
  minPrice,
  maxPrice,
}: FlightFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  const handleReset = () => {
    onFiltersChange({
      sortBy: "price",
      airlines: [],
      maxStops: 3,
      departureTime: "any",
      priceRange: [minPrice, maxPrice],
    });
  };

  const toggleAirline = (airline: string) => {
    const newAirlines = filters.airlines.includes(airline)
      ? filters.airlines.filter((a) => a !== airline)
      : [...filters.airlines, airline];
    onFiltersChange({ ...filters, airlines: newAirlines });
  };

  return (
    <div className="space-y-4">
      {/* Sort and Filter Toggle Bar */}
      <div className="flex flex-wrap gap-3 items-center mx-4">
        {/* Sort By */}
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Sort by:</Label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) =>
              onFiltersChange({
                ...filters,
                sortBy: value as FlightFilters["sortBy"],
              })
            }
          >
            <SelectTrigger className="w-35">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price">Price (Low)</SelectItem>
              <SelectItem value="duration">Duration (Short)</SelectItem>
              <SelectItem value="departure">Departure Time</SelectItem>
              <SelectItem value="stops">Stops (Fewer)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filter Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="ml-auto"
        >
          <HugeiconsIcon
            icon={FilterHorizontalIcon}
            strokeWidth={2}
            className="mr-2 h-4 w-4"
          />
          Filters
          {(filters.airlines.length > 0 ||
            filters.maxStops < 3 ||
            filters.departureTime !== "any" ||
            filters.priceRange[0] !== minPrice ||
            filters.priceRange[1] !== maxPrice) && (
            <span className="ml-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
              {
                [
                  filters.airlines.length > 0,
                  filters.maxStops < 3,
                  filters.departureTime !== "any",
                  filters.priceRange[0] !== minPrice ||
                    filters.priceRange[1] !== maxPrice,
                ].filter(Boolean).length
              }
            </span>
          )}
        </Button>
      </div>

      {/* Expandable Filters Panel */}
      {showFilters && (
        <Card className="p-4 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Filter Results</h3>
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset All
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Airlines Filter */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Airlines</Label>
              <div className="flex flex-col gap-2 max-w-48 overflow-y-auto">
                {availableAirlines.slice(0, 10).map((airline) => (
                  <Toggle
                    key={airline}
                    pressed={filters.airlines.includes(airline)}
                    onPressedChange={() => toggleAirline(airline)}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    {airline.length > 20
                      ? airline.substring(0, 17) + "..."
                      : airline}
                  </Toggle>
                ))}
              </div>
            </div>

            {/* Max Stops Filter */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Max Stops</Label>
              <RadioGroup
                value={filters.maxStops.toString()}
                onValueChange={(value) =>
                  onFiltersChange({ ...filters, maxStops: parseInt(value) })
                }
              >
                {[
                  { value: "0", label: "Direct only" },
                  { value: "1", label: "1 stop max" },
                  { value: "2", label: "2 stops max" },
                  { value: "3", label: "Any" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <RadioGroupItem
                      value={option.value}
                      id={`stops-${option.value}`}
                    />
                    <Label
                      htmlFor={`stops-${option.value}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Departure Time Filter */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Departure Time</Label>
              <RadioGroup
                value={filters.departureTime}
                onValueChange={(value) =>
                  onFiltersChange({
                    ...filters,
                    departureTime: value as FlightFilters["departureTime"],
                  })
                }
              >
                {[
                  { value: "any", label: "Any time" },
                  { value: "morning", label: "Morning (5am-12pm)" },
                  { value: "afternoon", label: "Afternoon (12pm-5pm)" },
                  { value: "evening", label: "Evening (5pm-9pm)" },
                  { value: "night", label: "Night (9pm-5am)" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2"
                  >
                    <RadioGroupItem
                      value={option.value}
                      id={`time-${option.value}`}
                    />
                    <Label
                      htmlFor={`time-${option.value}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">
                Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
              </Label>
              <Slider
                min={minPrice}
                max={maxPrice}
                step={10}
                value={filters.priceRange}
                onValueChange={(value) =>
                  onFiltersChange({
                    ...filters,
                    priceRange: value as [number, number],
                  })
                }
                className="mt-4"
              />
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
