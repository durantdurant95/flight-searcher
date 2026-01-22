"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocationSearch } from "@/hooks/use-flight-search";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";
import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

interface LocationInputProps {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string, iataCode: string) => void;
  className?: string;
}

export function LocationInput({
  id,
  label,
  placeholder = "City or airport",
  value,
  onChange,
  className,
}: LocationInputProps) {
  const [query, setQuery] = useState(value);
  const [showResults, setShowResults] = useState(false);
  const { data, isLoading } = useLocationSearch(query, query.length >= 2);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Sync external value changes (e.g., from swap button)
  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setQuery(newValue);
    setShowResults(true);
  };

  const handleSelectLocation = (name: string, iataCode: string) => {
    setQuery(`${name} (${iataCode})`);
    onChange(name, iataCode);
    setShowResults(false);
  };

  return (
    <div ref={wrapperRef} className={`space-y-2 min-w-0 ${className} flex-1`}>
      <Label htmlFor={id} className="text-sm font-medium ml-5">
        {label}
      </Label>
      <div className="relative">
        <HugeiconsIcon
          icon={Location01Icon}
          strokeWidth={2}
          className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground pointer-events-none z-10"
        />
        <Input
          id={id}
          placeholder={placeholder}
          className="h-12 md:h-14 text-base md:text-lg pl-8 md:pl-10"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length >= 2 && setShowResults(true)}
          autoComplete="off"
        />

        {/* Results Dropdown */}
        {showResults && query.length >= 2 && (
          <Card className="absolute top-full mt-2 w-full shadow-lg z-100 max-h-64 overflow-y-auto">
            {isLoading ? (
              <div className="py-2 space-y-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="px-4 py-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-5 w-12" />
                    </div>
                    <Skeleton className="h-4 w-48" />
                  </div>
                ))}
              </div>
            ) : data?.data && data.data.length > 0 ? (
              <div className="py-2">
                {data.data.map((location) => (
                  <button
                    key={location.id}
                    type="button"
                    className="w-full p-3 text-left hover:bg-muted transition-colors"
                    onClick={() =>
                      handleSelectLocation(location.name, location.iata_code)
                    }
                  >
                    <div className="font-medium">
                      {location.name} ({location.iata_code})
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {location.city_name || location.city?.name},{" "}
                      {location.iata_country_code}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-sm text-muted-foreground">
                No locations found
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
