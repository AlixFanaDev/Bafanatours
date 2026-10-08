import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Container, CheckIcon } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { TripGallery } from "@/components/trips/TripGallery";
import { ItineraryTimeline } from "@/components/trips/ItineraryTimeline";
import { BookingCta } from "@/components/trips/BookingCta";
import { ReviewSection } from "@/components/trips/ReviewSection";
import { TripCard } from "@/components/trips/TripCard";
import { regionLabel } from "@/config/regions";
import {
  breadcrumbJsonLd,
  reviewListJsonLd,
  touristTripJsonLd,
  tripKeywords,
} from "@/lib/seo";
import { getTrip, getTripReviews, getTrips } from "@/lib/trips";
import { formatDeparture, pluralize } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  const trips = await getTrips();
  return trips.map((trip) => ({ slug: trip.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trip = await getTrip(slug);
  if (!trip) return { title: "Trip not found" };

  const cover = trip.images[0]?.url;
  const canonical = `/trips/${trip.slug}`;

  return {
    title: trip.title,
    description: trip.summary,
    keywords: tripKeywords(trip),
    alternates: { canonical },
    openGraph: {
      title: `${trip.title} — ${trip.durationDays} days in Morocco`,
      description: trip.summary,
      url: canonical,
      type: "article",
      images: cover
        ? [
            {
              url: cover,
              width: 1200,
              height: 630,
              alt: trip.images[0]?.alt ?? trip.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: trip.title,
      description: trip.summary,
      images: cover ? [cover] : [],
    },
  };
}

const FACTS = (trip: NonNullable<Awaited<ReturnType<typeof getTrip>>>) => [
  { label: "Duration", value: `${trip.durationDays} days` },
  { label: "Group size", value: `max ${trip.maxGroupSize}` },
  { label: "Pace", value: trip.difficulty },
  { label: "Languages", value: "ES · FR · EN · AR · BER" },
];

export default async function TripDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trip = await getTrip(slug);
  if (!trip) notFound();

  const [reviews, allTrips] = await Promise.all([getTripReviews(trip.id), getTrips()]);
  const related = allTrips
    .filter((t) => t.region === trip.region && t.id !== trip.id)
    .slice(0, 3);
  const canonical = `/trips/${trip.slug}`;

  const jsonLd = [
    touristTripJsonLd(trip),
    ...(reviews.length > 0 ? [reviewListJsonLd(trip, reviews)] : []),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Trips", path: "/trips" },
      { name: regionLabel(trip.region), path: `/trips?region=${trip.region}` },
      { name: trip.title, path: canonical },
    ]),
  ];

  return (
    <div className="pb-4">
      {jsonLd.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <Container className="py-8 sm:py-12">
        {/* ---------- breadcrumb ---------- */}
        <nav aria-label="Breadcrumb" className="text-xs text-subtle">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-text">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/trips" className="hover:text-text">
                Trips
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/trips?region=${trip.region}`} className="hover:text-text">
                {regionLabel(trip.region)}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-muted">
              {trip.title}
            </li>
          </ol>
        </nav>

        {/* ---------- header ---------- */}
        <FadeIn className="mt-5">
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{regionLabel(trip.region)}</Badge>
            <Badge tone="neutral">{trip.durationDays} days</Badge>
            <Badge
              tone={
                trip.difficulty === "challenging"
                  ? "danger"
                  : trip.difficulty === "moderate"
                    ? "info"
                    : "success"
              }
            >
              {trip.difficulty} pace
            </Badge>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-3xl leading-tight font-semibold text-balance sm:text-5xl">
            {trip.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {trip.summary}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-4">
            {FACTS(trip).map((fact) => (
              <div key={fact.label}>
                <dt className="text-[11px] tracking-[0.14em] text-subtle uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold capitalize sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        {/* ---------- gallery ---------- */}
        <div className="mt-8">
          <TripGallery images={trip.images} title={trip.title} />
        </div>

        {/* ---------- body + sticky booking ---------- */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div className="min-w-0 space-y-14">
            {/* about */}
            <section aria-labelledby="about-heading" className="scroll-mt-28">
              <h2 id="about-heading" className="font-display text-2xl font-semibold">
                About this trip
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{trip.description}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {trip.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-text"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            {/* itinerary */}
            <section aria-labelledby="itinerary-heading" className="scroll-mt-28">
              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="itinerary-heading"
                  className="font-display text-2xl font-semibold"
                >
                  Day-by-day itinerary
                </h2>
                <span className="text-sm text-subtle">{trip.durationDays} days</span>
              </div>
              <div className="mt-7">
                <ItineraryTimeline itinerary={trip.itinerary} />
              </div>
            </section>

            {/* included */}
            <section aria-labelledby="included-heading" className="scroll-mt-28">
              <h2 id="included-heading" className="font-display text-2xl font-semibold">
                What&apos;s included
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-success uppercase">
                    Included
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {trip.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-success"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
                    Not included
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {trip.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-border-strong"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {trip.departures.length > 0 && (
                <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
                    Upcoming departures
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {trip.departures.map((departure) => (
                      <span
                        key={departure.date}
                        className={
                          "rounded-full border px-3 py-1.5 text-xs font-medium " +
                          (departure.spotsLeft === 0
                            ? "border-border text-subtle line-through"
                            : departure.spotsLeft <= 3
                              ? "border-danger/40 bg-danger-soft text-danger"
                              : "border-border text-text")
                        }
                      >
                        {formatDeparture(departure.date)}
                        {departure.spotsLeft === 0
                          ? " · full"
                          : departure.spotsLeft <= 3
                            ? ` · ${departure.spotsLeft} left`
                            : ""}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* reviews */}
            <ReviewSection
              reviews={reviews}
              rating={trip.rating}
              reviewCount={trip.reviewCount}
              tripTitle={trip.title}
            />

            {/* related */}
            {related.length > 0 && (
              <section aria-labelledby="related-heading" className="scroll-mt-28">
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="related-heading"
                    className="font-display text-2xl font-semibold"
                  >
                    More in {regionLabel(trip.region)}
                  </h2>
                  <Link
                    href={`/trips?region=${trip.region}`}
                    className="text-sm font-medium text-accent-ink hover:text-accent-hover"
                  >
                    View all
                  </Link>
                </div>
                <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {related.map((item) => (
                    <StaggerItem key={item.id}>
                      <TripCard trip={item} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </section>
            )}
          </div>

          {/* sticky booking card */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <BookingCta trip={trip} />
            </div>
          </aside>
        </div>

        {/* mobile sticky booking bar (sticky, not fixed → immune to transformed ancestors) */}
        <div className="sticky bottom-0 z-30 -mx-5 mt-10 flex items-center justify-between gap-4 border-t border-border px-5 py-3 glass lg:hidden">
          <div>
            <p className="text-[11px] text-subtle uppercase">Duration</p>
            <p className="font-display text-lg font-semibold">
              {pluralize(trip.durationDays, "day")} · max {trip.maxGroupSize}
            </p>
          </div>
          <a
            href={`/booking/${trip.id}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-cta px-6 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover"
          >
            Book
          </a>
        </div>
      </Container>
    </div>
  );
}
