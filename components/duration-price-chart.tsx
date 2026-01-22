"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFlightSearch } from "@/hooks/use-flight-search";
import {
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function DurationPriceChart() {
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

  // Process flight data for scatter plot
  const chartData = data.data.map((flight) => {
    // Calculate total duration from all slices
    const totalDuration = flight.slices.reduce((total, slice) => {
      // Parse duration string (format: PT1H30M or PT30M)
      const durationMatch = slice.duration?.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
      const hours = parseInt(durationMatch?.[1] || "0");
      const minutes = parseInt(durationMatch?.[2] || "0");
      return total + hours * 60 + minutes;
    }, 0);

    // Count total stops
    const totalStops = flight.slices.reduce(
      (total, slice) => total + (slice.segments.length - 1),
      0,
    );

    return {
      duration: totalDuration / 60, // Convert to hours
      price: parseFloat(flight.total_amount),
      stops: totalStops,
      airline:
        flight.owner?.name ||
        flight.slices[0]?.segments[0]?.marketing_carrier?.name ||
        "Unknown",
      id: flight.id,
    };
  });

  const currency = data.data[0]?.total_currency || "USD";

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold">Duration vs Price</h3>
        <p className="text-sm text-muted-foreground">
          Find the best balance between travel time and cost
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            opacity={0.3}
          />
          <XAxis
            type="number"
            dataKey="duration"
            name="Duration"
            unit="h"
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            stroke="var(--border)"
            label={{
              value: "Duration (hours)",
              position: "insideBottom",
              offset: -10,
              style: { fill: "var(--muted-foreground)", fontSize: 12 },
            }}
          />
          <YAxis
            type="number"
            dataKey="price"
            name="Price"
            unit={` ${currency}`}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            stroke="var(--border)"
            label={{
              value: `Price (${currency})`,
              angle: -90,
              position: "insideLeft",
              style: { fill: "var(--muted-foreground)", fontSize: 12 },
            }}
          />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-popover text-popover-foreground border rounded-lg shadow-lg p-3">
                    <p className="font-semibold">{data.airline}</p>
                    <div className="mt-2 space-y-1 text-sm">
                      <p>
                        <span className="text-muted-foreground">Duration:</span>{" "}
                        <span className="font-semibold">
                          {data.duration.toFixed(1)}h
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Price:</span>{" "}
                        <span className="font-semibold">
                          {currency} {data.price}
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Stops:</span>{" "}
                        {data.stops === 0
                          ? "Direct"
                          : `${data.stops} stop${data.stops > 1 ? "s" : ""}`}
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
              paddingTop: "14px",
              color: "var(--foreground)",
            }}
            content={() => {
              const items = [
                { value: "Direct", color: "var(--chart-1)" },
                { value: "1 Stop", color: "var(--chart-2)" },
                { value: "2+ Stops", color: "var(--chart-3)" },
              ];
              return (
                <ul className="flex justify-center gap-4 mt-2">
                  {items.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--foreground)" }}
                      >
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }}
          />
          {/* Scatter points grouped by stops */}
          <Scatter
            data={chartData.filter((d) => d.stops === 0)}
            fill="var(--chart-1)"
          />
          <Scatter
            data={chartData.filter((d) => d.stops === 1)}
            fill="var(--chart-2)"
          />
          <Scatter
            data={chartData.filter((d) => d.stops >= 2)}
            fill="var(--chart-3)"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </Card>
  );
}
