"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFlightSearch } from "@/hooks/use-flight-search";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function PriceChart() {
  const { data, isLoading } = useFlightSearch();

  if (isLoading) {
    return (
      <Card className="p-6">
        <Skeleton className="h-75 w-full" />
      </Card>
    );
  }

  if (!data || data.data.length === 0) {
    return null;
  }

  // Process flight data for the chart
  // Group by airline and show average prices
  const priceByAirline = data.data.reduce(
    (acc, flight) => {
      const airline =
        flight.owner?.name ||
        flight.slices[0]?.segments[0]?.marketing_carrier?.name ||
        "Unknown";
      const price = parseFloat(flight.total_amount);

      if (!acc[airline]) {
        acc[airline] = { total: 0, count: 0, min: price, max: price };
      }

      acc[airline].total += price;
      acc[airline].count += 1;
      acc[airline].min = Math.min(acc[airline].min, price);
      acc[airline].max = Math.max(acc[airline].max, price);

      return acc;
    },
    {} as Record<
      string,
      { total: number; count: number; min: number; max: number }
    >,
  );

  const chartData = Object.entries(priceByAirline)
    .map(([airline, stats]) => ({
      airline: airline.length > 15 ? airline.substring(0, 12) + "..." : airline,
      avgPrice: Math.round(stats.total / stats.count),
      minPrice: stats.min,
      maxPrice: stats.max,
      count: stats.count,
    }))
    .sort((a, b) => a.avgPrice - b.avgPrice)
    .slice(0, 8); // Show top 8 airlines

  const currency = data.data[0]?.total_currency || "USD";

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold">Price Overview</h3>
        <p className="text-sm text-muted-foreground">
          Average prices by airline ({currency})
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            opacity={0.3}
          />
          <XAxis
            dataKey="airline"
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            stroke="var(--border)"
          />
          <YAxis
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            stroke="var(--border)"
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            cursor={false}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-popover text-popover-foreground border rounded-lg shadow-lg p-3">
                    <p className="font-semibold">{data.airline}</p>
                    <p className="text-sm text-muted-foreground">
                      {data.count} {data.count === 1 ? "flight" : "flights"}
                    </p>
                    <div className="mt-2 space-y-1 text-sm">
                      <p>
                        <span className="text-muted-foreground">Average:</span>{" "}
                        <span className="font-semibold">
                          {currency} {data.avgPrice}
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Min:</span>{" "}
                        {currency} {data.minPrice}
                      </p>
                      <p>
                        <span className="text-muted-foreground">Max:</span>{" "}
                        {currency} {data.maxPrice}
                      </p>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend
            wrapperStyle={{
              fontSize: "14px",
              color: "var(--foreground)",
            }}
            formatter={(value) => {
              if (value === "avgPrice") return "Average Price";
              return value;
            }}
          />
          <Bar dataKey="avgPrice" fill="var(--primary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
