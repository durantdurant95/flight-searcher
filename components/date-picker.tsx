"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Calendar03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { format } from "date-fns";
import { useEffect, useRef, useState } from "react";

interface DatePickerProps {
  id: string;
  label: string;
  value: string; // ISO date string (YYYY-MM-DD)
  onChange: (value: string) => void;
  minDate?: Date;
  disabled?: boolean;
}

export function DatePicker({
  id,
  label,
  value,
  onChange,
  minDate,
  disabled = false,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close the calendar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Derive selectedDate from value prop
  // Parse as local date to avoid timezone issues
  const selectedDate = value ? new Date(value + "T00:00:00") : undefined;

  const handleSelect = (date: Date | undefined) => {
    if (date) {
      onChange(format(date, "yyyy-MM-dd"));
      setIsOpen(false);
    }
  };

  const displayValue = selectedDate
    ? format(selectedDate, "MMM dd, yyyy")
    : "Select date";

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium ml-5">
        {label}
      </Label>
      <div ref={wrapperRef} className="relative">
        <Button
          id={id}
          type="button"
          variant="outline"
          className="h-12 w-full justify-start text-left font-normal"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
        >
          <HugeiconsIcon
            icon={Calendar03Icon}
            strokeWidth={2}
            className="mr-2 h-5 w-5 text-muted-foreground"
          />
          <span
            className={
              selectedDate ? "text-foreground" : "text-muted-foreground"
            }
          >
            {displayValue}
          </span>
        </Button>

        {isOpen && (
          <div className="absolute top-full mt-2 z-50 bg-popover rounded-xl border shadow-lg">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleSelect}
              disabled={(date) => {
                if (minDate && date < minDate) return true;
                return false;
              }}
              className="rounded-xl"
            />
          </div>
        )}
      </div>
    </div>
  );
}
