"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Airplane01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <HugeiconsIcon
              icon={Airplane01Icon}
              strokeWidth={2}
              className="h-5 w-5 text-primary-foreground"
            />
          </div>
          <span className="font-bold text-xl">Flight Searcher</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
