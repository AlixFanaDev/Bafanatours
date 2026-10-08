import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { getTrip, getTrips } from "@/lib/trips";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ tripId: string }>;
  searchParams: Promise<{ date?: string; pax?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const trip = await resolveTrip(await params);
  if (!trip) return { title: "Booking" };
  return {
    title: `Book — ${trip.title}`,
    description: `Choose a departure date and book ${trip.title} — instant confirmation.`,
    robots: { index: false, follow: true },
  };
}

/** The route param carries a trip id (canonical) but slugs are accepted too. */
async function resolveTrip({ tripId }: { tripId: string }) {
  const trips = await getTrips();
  const match = trips.find((trip) => trip.id === tripId || trip.slug === tripId);
  if (!match) return null;
  return getTrip(match.slug);
}

export default async function BookingPage({ params, searchParams }: PageProps) {
  const [{ tripId }, query] = await Promise.all([params, searchParams]);
  const trip = await resolveTrip({ tripId });
  if (!trip) notFound();

  const pax = Number(query.pax);

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
          Booking
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          Reserve your place
        </h1>
        <p className="mt-3 text-muted">
          Three short steps — your place is held as soon as you confirm.
        </p>
      </header>

      <BookingFlow
        trip={{
          id: trip.id,
          slug: trip.slug,
          title: trip.title,
          departures: trip.departures,
          maxGroupSize: trip.maxGroupSize,
        }}
        initialDate={query.date ?? null}
        initialPax={Number.isFinite(pax) && pax > 0 ? pax : undefined}
      />
    </Container>
  );
}
