"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UserMultiple02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}

interface PassengerSelectorProps {
  value: PassengerCount;
  onChange: (value: PassengerCount) => void;
}

export function PassengerSelector({ value, onChange }: PassengerSelectorProps) {
  const [showMenu, setShowMenu] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const totalPassengers = value.adults + value.children + value.infants;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateCount = (type: keyof PassengerCount, delta: number) => {
    const newValue = { ...value };
    const newCount = value[type] + delta;

    if (type === "adults" && newCount >= 1) {
      newValue[type] = newCount;
    } else if (type !== "adults" && newCount >= 0) {
      newValue[type] = newCount;
    }

    onChange(newValue);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <Button
        type="button"
        variant="outline"
        className="h-12 w-full justify-start text-left font-normal"
        onClick={() => setShowMenu(!showMenu)}
      >
        <HugeiconsIcon
          icon={UserMultiple02Icon}
          strokeWidth={2}
          className="mr-2 h-5 w-5 text-muted-foreground"
        />
        {totalPassengers} {totalPassengers === 1 ? "Passenger" : "Passengers"}
      </Button>

      {showMenu && (
        <Card className="absolute top-full mt-2 p-4 w-72 shadow-lg z-50 right-0">
          <div className="space-y-4">
            {/* Adults */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Adults</div>
                <div className="text-xs text-muted-foreground">12+ years</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("adults", -1)}
                  disabled={value.adults <= 1}
                >
                  -
                </Button>
                <span className="w-8 text-center font-medium">
                  {value.adults}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("adults", 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Children */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Children</div>
                <div className="text-xs text-muted-foreground">2-11 years</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("children", -1)}
                  disabled={value.children <= 0}
                >
                  -
                </Button>
                <span className="w-8 text-center font-medium">
                  {value.children}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("children", 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Infants */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Infants</div>
                <div className="text-xs text-muted-foreground">
                  Under 2 years
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("infants", -1)}
                  disabled={value.infants <= 0}
                >
                  -
                </Button>
                <span className="w-8 text-center font-medium">
                  {value.infants}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => updateCount("infants", 1)}
                >
                  +
                </Button>
              </div>
            </div>

            <Button
              type="button"
              className="w-full"
              onClick={() => setShowMenu(false)}
            >
              Done
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
