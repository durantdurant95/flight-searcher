"use client";

import { DurationPriceChart } from "@/components/duration-price-chart";
import { PriceChart } from "@/components/price-chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFlightSearch } from "@/hooks/use-flight-search";

export function FlightCharts() {
  const { data, isLoading } = useFlightSearch();

  if (isLoading || !data || data.data.length === 0) {
    return null;
  }

  return (
    <Tabs defaultValue="price" className="mb-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="price">Price by Airline</TabsTrigger>
        <TabsTrigger value="duration">Duration vs Price</TabsTrigger>
      </TabsList>
      <TabsContent value="price" className="mt-4">
        <PriceChart />
      </TabsContent>
      <TabsContent value="duration" className="mt-4">
        <DurationPriceChart />
      </TabsContent>
    </Tabs>
  );
}
