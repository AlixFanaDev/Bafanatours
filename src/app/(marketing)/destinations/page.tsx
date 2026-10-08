import type { Metadata } from "next";
import Link from "next/link";
import { Container, Badge, SectionHeading } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { RegionCard } from "@/components/trips/RegionCard";
import { REGIONS, tripsInRegion } from "@/config/regions";
import { getTrips } from "@/lib/trips";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Destinations — where to go in Morocco",
  description:
    "The Sahara, the Atlas, Chefchaouen, the Atlantic coast and the imperial cities — pick a region and see the tours we run there.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const trips = await getTrips();

  return (
    <>
      <Container className="pt-12 pb-4 sm:pt-16">
        <FadeIn>
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
            Destinations
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">
            Five sides of Morocco
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Saharan dunes, mountain passes, blue medinas, Atlantic surf and palaces. Each
            region below links to the tours we actually run there — with routes tested by
            the guide who sells them.
          </p>
        </FadeIn>
      </Container>

      <Container className="pb-20">
        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {REGIONS.map((region) => (
            <StaggerItem key={region.slug}>
              <div className="flex h-full flex-col gap-4">
                <RegionCard
                  region={region}
                  tripCount={tripsInRegion(trips, region.slug)}
                />
                <div className="flex flex-wrap gap-1.5">
                  {region.keywords.map((keyword) => (
                    <Badge key={keyword} tone="neutral" size="sm">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn className="mt-16">
          <div className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
            <SectionHeading
              align="center"
              eyebrow="Not sure yet?"
              title="Tell us the feeling, we'll pick the place"
              description="Ten days, two people, moderate budget — describe the trip you're imagining and a guide from the family sends back two route options."
            />
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-cta px-6 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover"
              >
                Request an itinerary
              </Link>
              <Link
                href="/trips"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border-strong px-6 text-sm font-medium transition-colors hover:border-accent-ink hover:text-accent-ink"
              >
                Browse all trips
              </Link>
            </div>
          </div>
        </FadeIn>
      </Container>
    </>
  );
}
