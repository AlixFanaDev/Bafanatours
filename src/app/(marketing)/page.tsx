import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon, Container, SearchIcon } from "@/components/ui";
import { FadeIn, Parallax, Stagger, StaggerItem } from "@/components/animations";
import { TripCard } from "@/components/trips/TripCard";
import { RegionCard } from "@/components/trips/RegionCard";
import { RatingStars } from "@/components/trips/RatingStars";
import { DURATION_BUCKETS, REGIONS, tripsInRegion, unsplash } from "@/config/regions";
import { siteConfig, siteStats } from "@/config/site";
import { getFeaturedTrips, getTrips } from "@/lib/trips";
import { MOCK_REVIEWS } from "@/lib/mock/trips";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

/* ---------------------------------------------------------------- */
/* Hero                                                              */
/* ---------------------------------------------------------------- */

const HERO_STATS = [
  siteStats.rating,
  siteStats.routes,
  siteStats.group,
  siteStats.support,
];

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* photography layer */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Parallax amount={70} className="absolute inset-x-0 -top-24 -bottom-24">
          <Image
            src={unsplash("photo-1489573280374-2e193c63726c", 2400, 75)}
            alt="Sunset over the Erg Chebbi dunes of the Moroccan Sahara"
            fill
            priority
            sizes="100vw"
            quality={75}
            className="object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/60 to-canvas" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,transparent_0%,var(--canvas)_100%)] opacity-70" />
      </div>

      <Container className="pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-36 lg:pb-32">
        <FadeIn y={30} duration={0.7}>
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium tracking-wide text-muted glass">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Licensed Moroccan travel agency · local organizers since 2016
          </p>
        </FadeIn>

        <FadeIn delay={0.1} y={30} duration={0.7}>
          <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
            Morocco, <span className="text-gradient">beyond the postcard</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2} y={24}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Sahara nights, Atlas ridgelines, blue medinas and Atlantic wind — designed and
            led by people who grew up on these roads, in groups small enough to share a
            table.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} y={24}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/trips"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cta px-7 text-sm font-medium text-cta-fg shadow-[0_16px_40px_-16px_var(--cta)] transition-all hover:bg-cta-hover active:scale-[0.98]"
            >
              Explore trips
              <ArrowIcon className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong px-7 text-sm font-medium text-text transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              Talk to a local organizer
            </Link>
          </div>
        </FadeIn>

        {/* quick search — plain GET, works without JS */}
        <FadeIn delay={0.42} y={28}>
          <form
            action="/trips"
            method="get"
            className="mt-10 flex max-w-3xl flex-col gap-2 rounded-2xl border border-border p-2.5 glass sm:flex-row sm:items-center sm:gap-3"
          >
            <label className="sr-only" htmlFor="hero-region">
              Destination
            </label>
            <select
              id="hero-region"
              name="region"
              defaultValue=""
              className="h-11 w-full rounded-xl border border-transparent bg-surface-2 px-4 text-sm text-text focus:border-accent-ink focus:outline-none sm:w-auto sm:min-w-[10rem]"
            >
              <option value="">Anywhere in Morocco</option>
              {REGIONS.map((region) => (
                <option key={region.slug} value={region.slug}>
                  {region.name}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="hero-duration">
              Duration
            </label>
            <select
              id="hero-duration"
              name="duration"
              defaultValue=""
              className="h-11 w-full rounded-xl border border-transparent bg-surface-2 px-4 text-sm text-text focus:border-accent-ink focus:outline-none sm:w-auto"
            >
              <option value="">Any length</option>
              {DURATION_BUCKETS.map((bucket) => (
                <option key={bucket.slug} value={bucket.slug}>
                  {bucket.label}
                </option>
              ))}
            </select>

            <div
              className="hidden w-px self-stretch bg-border sm:block"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:ml-auto"
            >
              <SearchIcon className="size-4" />
              Search
            </button>
          </form>
        </FadeIn>

        <FadeIn delay={0.55} y={20}>
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold text-gold">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs tracking-wide text-subtle uppercase">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Sections                                                          */
/* ---------------------------------------------------------------- */

const VALUES = [
  {
    title: "Organizers who live here",
    body: "Every route is walked by the person selling it — guides born in the valleys, camps run by families we have worked with for years.",
  },
  {
    title: "Groups of twelve, maximum",
    body: "No 40-seat coaches. Small groups mean the mountain pass stop, the rooftop dinner and the detour all still work.",
  },
  {
    title: "Pricing with no asterisks",
    body: "What you see includes transport, local guides and the stays we actually recommend. Lunches and tips are listed honestly.",
  },
  {
    title: "Plans change — we do too",
    body: "Free cancellation up to 7 days before departure, and a human on WhatsApp in Morocco for the whole trip.",
  },
];

export default async function HomePage() {
  const [featured, allTrips] = await Promise.all([getFeaturedTrips(3), getTrips()]);
  const reviews = MOCK_REVIEWS;

  return (
    <>
      <Hero />

      {/* ---------- destinations ---------- */}
      <section className="section-pad">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <FadeIn>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
                Destinations
              </p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold sm:text-4xl">
                Five sides of Morocco
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink transition-colors hover:text-accent-hover"
              >
                All destinations
                <ArrowIcon className="size-4" />
              </Link>
            </FadeIn>
          </div>

          <Stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-5">
            {REGIONS.map((region) => (
              <StaggerItem key={region.slug}>
                <RegionCard
                  region={region}
                  tripCount={tripsInRegion(allTrips, region.slug)}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------- featured trips ---------- */}
      <section className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <FadeIn>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
                Featured trips
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Where travelers start
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/trips"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink transition-colors hover:text-accent-hover"
              >
                View all {allTrips.length} trips
                <ArrowIcon className="size-4" />
              </Link>
            </FadeIn>
          </div>

          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((trip, index) => (
              <StaggerItem key={trip.id}>
                <TripCard trip={trip} priority={index === 0} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------- values ---------- */}
      <section className="border-y border-border bg-surface/50 py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative hidden lg:block">
              <FadeIn y={40}>
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-border">
                  <Image
                    src={unsplash("photo-1523044883946-4b4ad5c9bf45", 1200)}
                    alt="Camel caravan heading into the dunes at sunset"
                    fill
                    sizes="(min-width: 1024px) 45vw, 0vw"
                    className="object-cover"
                  />
                </div>
              </FadeIn>
              <FadeIn y={40} delay={0.18}>
                <div className="absolute -right-4 -bottom-8 w-56 rounded-2xl border border-border bg-surface p-5 shadow-2xl">
                  <RatingStars rating={4.8} reviewCount={286} size="md" />
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    “The rare trip where the reality beat the photos.”
                  </p>
                  <p className="mt-3 text-xs text-subtle">
                    — Amira D., traveled March 2026
                  </p>
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
                  How we travel
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  Built by locals, not by a template
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">
                  We started this in Marrakech with one 4x4 and a notebook of favorite
                  roads. The notebook got longer; the standard didn&apos;t move.
                </p>
              </FadeIn>

              <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
                {VALUES.map((value, index) => (
                  <StaggerItem key={value.title}>
                    <div className="h-full rounded-2xl border border-border bg-canvas/60 p-5">
                      <span className="font-display text-sm font-semibold text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 font-display text-base font-semibold">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {value.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <FadeIn delay={0.2}>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink transition-colors hover:text-accent-hover"
                >
                  Read our story
                  <ArrowIcon className="size-4" />
                </Link>
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- reviews ---------- */}
      <section className="section-pad">
        <Container>
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              Traveler reviews
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Notes from the road
            </h2>
          </FadeIn>

          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <StaggerItem key={review.id}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <RatingStars rating={review.rating} size="md" />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    “{review.comment}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <span className="grid size-9 place-items-center rounded-full bg-accent-soft font-display text-sm font-semibold text-accent-ink">
                      {review.authorName.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium">
                        {review.authorName}
                      </span>
                      <span className="block text-xs text-subtle">{review.country}</span>
                    </span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="pb-24">
        <Container>
          <FadeIn y={30}>
            <div className="relative overflow-hidden rounded-3xl border border-accent-ink/40 bg-gradient-to-br from-[#B4552F] via-[#9A4A28] to-[#7F5716] p-8 sm:p-14">
              <div
                className="absolute -top-24 -right-16 size-72 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-28 -left-10 size-64 rounded-full bg-black/20 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                    Your Morocco starts with one conversation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Tell us your dates and what you actually want out of the trip — a
                    local organizer answers within a day, with a route that fits.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link
                    href="/trips"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#7F3418] transition-transform hover:scale-[1.03] active:scale-100"
                  >
                    Browse all trips
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
