import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { TripBrowser } from "@/components/trips/TripBrowser";
import { getTrips } from "@/lib/trips";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "All tours — Sahara, Atlas, Chefchaouen & the coast",
  description:
    "Browse and filter our tours across Morocco: day trips, 1–3 day escapes, 7–8 day desert crossings and imperial city circuits.",
  alternates: { canonical: "/trips" },
  openGraph: {
    title: "Desert tours across Morocco",
    description:
      "Tours from Marrakech, Fes and Casablanca to Merzouga, Chefchaouen and the Atlantic coast. Filter by region and length.",
    url: "/trips",
    // Page-level `openGraph` opts the route out of the file-convention image
    // merge, so the branded card has to be referenced explicitly here.
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bafanatours — Organized Adventure Trips Around Morocco",
      },
    ],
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
          Our tours around Morocco
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          {trips.length} tours from Marrakech, Fes, Casablanca and Tangier, every one run
          by our own family team. Filter by region or length — the results update
          instantly.
        </p>
      </header>

      <div className="mt-8 sm:mt-10">
        <TripBrowser trips={trips} />
      </div>
    </Container>
  );
}
