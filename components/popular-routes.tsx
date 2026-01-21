"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeftRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";

const routes = [
  {
    from: "New York",
    fromCode: "NYC",
    to: "London",
    toCode: "LON",
    price: "$450",
  },
  {
    from: "Los Angeles",
    fromCode: "LAX",
    to: "Tokyo",
    toCode: "TYO",
    price: "$680",
  },
  {
    from: "San Francisco",
    fromCode: "SFO",
    to: "Paris",
    toCode: "PAR",
    price: "$520",
  },
  {
    from: "Miami",
    fromCode: "MIA",
    to: "Cancún",
    toCode: "CUN",
    price: "$280",
  },
];

export function PopularRoutes() {
  const router = useRouter();

  const handleRouteClick = (route: (typeof routes)[0]) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 7);
    const departureDate = tomorrow.toISOString().split("T")[0];

    const params = new URLSearchParams({
      originLocationCode: route.fromCode,
      destinationLocationCode: route.toCode,
      departureDate,
      adults: "1",
      travelClass: "ECONOMY",
    });

    router.push(`/results?${params.toString()}`);
  };

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Popular Routes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {routes.map((route, i) => (
          <Card
            key={i}
            className="p-4 hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => handleRouteClick(route)}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{route.from}</span>
              <HugeiconsIcon
                icon={ArrowLeftRightIcon}
                strokeWidth={2}
                className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"
              />
              <span className="font-medium">{route.to}</span>
            </div>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">Round Trip</Badge>
              <span className="text-lg font-bold text-primary">
                {route.price}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
