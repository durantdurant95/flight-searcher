"use client";

import { Card } from "@/components/ui/card";
import {
  Clock01Icon,
  Search01Icon,
  TrendingUp,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const features = [
  {
    icon: TrendingUp,
    title: "Price Trends",
    description:
      "See real-time price graphs and find the best time to book your flight",
  },
  {
    icon: Clock01Icon,
    title: "Instant Results",
    description: "Get live flight data from hundreds of airlines in seconds",
  },
  {
    icon: Search01Icon,
    title: "Advanced Filters",
    description:
      "Filter by stops, airlines, duration, and more to find your perfect flight",
  },
];

export function Features() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <Card
            key={index}
            className="p-6 text-center hover:shadow-lg transition-shadow"
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <HugeiconsIcon
                icon={feature.icon}
                strokeWidth={2}
                className="h-6 w-6 text-primary"
              />
            </div>
            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
