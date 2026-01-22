"use client";

import { Features } from "@/components/features";
import { FlightCharts } from "@/components/flight-charts";
import { FlightResults } from "@/components/flight-results";
import { FlightSearchForm } from "@/components/flight-search-form";
import { Header } from "@/components/header";
import { PageSkeleton } from "@/components/skeletons";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function HomeContent() {
  const searchParams = useSearchParams();
  const hasSearchParams = searchParams.get("originLocationCode") !== null;

  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/20">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-12 pb-8">
        {!hasSearchParams && (
          <div className="text-center mb-8 space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Find Your Perfect Flight
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Search hundreds of airlines for the best prices. Compare and
              filter with ease.
            </p>
          </div>
        )}

        <FlightSearchForm />
      </section>

      {/* Results Section - Only show when search params exist */}
      {hasSearchParams && (
        <section className="container mx-auto px-4 space-y-4 pb-8">
          <FlightCharts />
          <FlightResults />
        </section>
      )}

      {/* Features and Popular Routes - Only show when no search */}
      {!hasSearchParams && <Features />}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/20">
          <Header />
          <PageSkeleton />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
