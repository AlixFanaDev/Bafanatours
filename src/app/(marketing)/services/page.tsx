import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Button, Container, SectionHeading } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { unsplash } from "@/config/regions";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services — desert tours, 4x4 excursions and desert nights",
  description:
    "The tours and services of Bafanatours: desert tour packages, 4x4 excursions around Merzouga and Khamlia, the Gnawa music experience, and accommodation from luxury camps to riads.",
  alternates: { canonical: "/services" },
};

const EXCURSIONS = [
  {
    title: "Merzouga Village",
    body: "The gateway to the Sahara — the starting point of every desert adventure.",
  },
  {
    title: "Dayet Srij",
    body: "A seasonal lake that attracts flamingos and migratory birds after the rain.",
  },
  {
    title: "Khamlia Village",
    body: "Home of the Gnawa people and their spiritual music, 6 km south of Merzouga.",
  },
  {
    title: "M'ifis Mines",
    body: "Abandoned lead and mineral mines from the French colonial period.",
  },
  {
    title: "Berber Nomad Families",
    body: "Traditional tent visits, a conversation and sweet mint tea.",
  },
  {
    title: "Hassi Labied Oasis",
    body: "Palm groves and the traditional irrigation systems of the oasis.",
  },
  {
    title: "Erg Chebbi Dunes",
    body: "Photography and sandboarding on the highest dunes of the Sahara.",
  },
];

const STAYS = [
  {
    title: "Luxury Desert Camp",
    body: "30 tents in the Khamlia area, approximately 1.5 km from the dunes. Free Wi-Fi, free parking, pet friendly and non-smoking rooms — rated 8.2/10 “Very good” from 83 reviews.",
    accent: true,
  },
  {
    title: "Standard Desert Camp",
    body: "Nomad Berber tents with shared facilities — dinner, Berber drums and the stars of Erg Chebbi around the campfire.",
    accent: false,
  },
  {
    title: "Hotels & Riads",
    body: "3, 4 or 5-star hotels and traditional riads in Marrakech, Fes and along the route, from the Atlas passes to the edge of the desert.",
    accent: false,
  },
];

const LANGUAGES = [
  "Spanish",
  "French",
  "English",
  "Berber",
  "Arabic",
  "Italian",
  "Portuguese",
];

export default function ServicesPage() {
  return (
    <>
      {/* header band */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <Image
            src={unsplash("photo-1571406761713-615eb52fb588", 2000)}
            alt="A 4x4 crossing the desert track towards Merzouga"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/70 to-canvas" />
        </div>

        <Container className="py-20 sm:py-28">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              Services
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
              Desert tours, 4x4 excursions and nights under the stars
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted sm:text-lg">
              We are a family agency in Ksar Khamlia, Merzouga. Our services are the tours
              we run ourselves, the excursions we drive in our own 4x4s, the Gnawa music
              of our village and the desert camps where you will sleep.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* tour packages */}
      <section className="section-pad">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Tour packages"
              title="The five tours we run"
              description="From Marrakech, Fes and Casablanca to the dunes — every route is guided by a member of the family."
            />
          </FadeIn>

          <FadeIn delay={0.15} className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6">
              <div>
                <p className="font-display text-lg font-semibold">
                  2 days to Zagora · 3 days to Merzouga · 3 days to Fes · 4 days imperial
                  cities
                </p>
                <p className="mt-1 text-sm text-muted">
                  Camel treks, nights in nomad tents, kasbahs and gorges along the way.
                </p>
              </div>
              <Button href="/trips" withArrow>
                See all tours
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* 4x4 excursions */}
      <section className="border-y border-border bg-surface/50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="4×4 desert excursions"
              title="A day around Merzouga and Khamlia"
              description="Half-day and full-day trips in 4x4 vehicles prepared for the desert, with air conditioning."
            />
          </FadeIn>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXCURSIONS.map((stop) => (
              <StaggerItem key={stop.title}>
                <div className="h-full rounded-2xl border border-border bg-canvas/60 p-5">
                  <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent-ink">
                    <svg
                      className="size-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 2.5 12 8l5.5.3-4.3 3.4 1.5 5.3L10 14l-4.7 3 1.5-5.3L2.5 8.3 8 8Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold">
                    {stop.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{stop.body}</p>
                </div>
              </StaggerItem>
            ))}

            <StaggerItem>
              <Link
                href="/contact"
                className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-border-strong p-5 transition-colors hover:border-accent-ink"
              >
                <p className="font-display text-base font-semibold text-accent-ink">
                  Ask for a private excursion
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Tell us your dates and we will put together the day that fits.
                </p>
              </Link>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      {/* gnawa music */}
      <section className="section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <FadeIn>
              <SectionHeading
                eyebrow="Khamlia experience"
                title="Gnawa music of the Gnawa people"
              />
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                <p>
                  Guests are welcomed into a community house or association hall, seated
                  on cushions, and served sweet mint tea. A small group of musicians
                  performs Gnawa music — a spiritual tradition built on hypnotic
                  call-and-response singing, iron castanets (<em>qraqeb</em>), large
                  drums, and the three-string bass lute (<em>guembri</em>).
                </p>
                <p>
                  Sessions last 20–45 minutes. The best-known group,{" "}
                  <strong className="text-text">Pigeons du Sable</strong> (Sand Pigeons),
                  has played here for years.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border lg:aspect-4/5">
                <Image
                  src={unsplash("photo-1568241360857-e23e825c4e08", 1200)}
                  alt="Lanterns glowing at night — the atmosphere of a Gnawa evening"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* accommodation */}
      <section className="border-y border-border bg-surface/50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Accommodation"
              title="Where you sleep"
              align="center"
              className="mx-auto"
            />
          </FadeIn>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-3">
            {STAYS.map((stay) => (
              <StaggerItem key={stay.title}>
                <div
                  className={
                    "h-full rounded-2xl border p-6 " +
                    (stay.accent
                      ? "border-gold/40 bg-canvas/80"
                      : "border-border bg-canvas/60")
                  }
                >
                  <h3 className="font-display text-lg font-semibold">{stay.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{stay.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* languages */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              We speak your language
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Talk to us in your own language
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Spanish, French, English, Berber, Arabic and a little Italian and
              Portuguese.
            </p>
            <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
              {LANGUAGES.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
                >
                  {language}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact" withArrow>
                Contact now
              </Button>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong px-7 text-sm font-medium transition-colors hover:border-accent-ink hover:text-accent-ink"
              >
                WhatsApp us
              </a>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
