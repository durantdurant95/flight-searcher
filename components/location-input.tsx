"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocationSearch } from "@/hooks/use-flight-search";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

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
    <div ref={wrapperRef} className={`space-y-2 ${className}`}>
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <HugeiconsIcon
          icon={Location01Icon}
          strokeWidth={2}
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none z-10"
        />
        <Input
          id={id}
          placeholder={placeholder}
          className="h-14 text-lg pl-10"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length >= 2 && setShowResults(true)}
          autoComplete="off"
        />

        {/* Results Dropdown */}
        {showResults && query.length >= 2 && (
          <Card className="absolute top-full mt-2 w-full shadow-lg z-50 max-h-64 overflow-y-auto">
            {isLoading ? (
              <div className="p-4 text-sm text-muted-foreground">
                Searching...
              </div>
            ) : data?.data && data.data.length > 0 ? (
              <div className="py-2">
                {data.data.map((location) => (
                  <button
                    key={location.id}
                    type="button"
                    className="w-full px-4 py-3 text-left hover:bg-muted transition-colors"
                    onClick={() =>
                      handleSelectLocation(location.name, location.iataCode)
                    }
                  >
                    <div className="font-medium">
                      {location.name} ({location.iataCode})
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {location.address.cityName},{" "}
                      {location.address.countryName}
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
