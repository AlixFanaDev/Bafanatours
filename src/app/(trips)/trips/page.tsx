import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { TripBrowser } from "@/components/trips/TripBrowser";
import { getTrips } from "@/lib/trips";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "All trips — Sahara, Atlas, coast & medinas",
  description:
    "Browse and filter small-group trips across Morocco: Sahara desert tours, Atlas Mountains treks, Chefchaouen escapes, coastal getaways and imperial city circuits.",
  alternates: { canonical: "/trips" },
  openGraph: {
    title: "Trips across Morocco",
    description:
      "38 curated routes — Sahara, Atlas, Chefchaouen, coast and imperial cities. Filter by region and length.",
    url: "/trips",
  },
};

export default async function TripsPage() {
  const trips = await getTrips();

  return (
    <Container className="py-10 sm:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
          Browse
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          Trips across Morocco
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          {trips.length} curated routes, every one run by a local organizer. Filter by
          region or length — the results update instantly.
        </p>
      </header>

      <div className="mt-8 sm:mt-10">
        <TripBrowser trips={trips} />
      </div>
    </Container>
  );
}
