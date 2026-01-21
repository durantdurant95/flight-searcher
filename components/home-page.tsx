"use client";

import { Features } from "@/components/features";
import { FlightSearchForm } from "@/components/flight-search-form";
import { Header } from "@/components/header";
import { PopularRoutes } from "@/components/popular-routes";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/20">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-12 pb-8">
        <div className="text-center mb-8 space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Find Your Perfect Flight
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search hundreds of airlines for the best prices. Compare, filter,
            and book with confidence.
          </p>
        </div>

        <FlightSearchForm />
      </section>

      <Features />
      <PopularRoutes />
    </div>
  );
}
