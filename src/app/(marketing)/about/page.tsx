import Image from "next/image";
import type { Metadata } from "next";
import { Button, Container, SectionHeading } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { unsplash } from "@/config/regions";
import { siteStats } from "@/config/site";

export const metadata: Metadata = {
  title: "About us — local organizers since 2016",
  description:
    "BafanaTours is a Marrakech-based travel agency built by guides and organizers who grew up on Morocco's roads. Small groups, honest pricing, routes we walk ourselves.",
  alternates: { canonical: "/about" },
};

const STORY = [
  "It started with one 4x4, a notebook of favorite roads and a stubborn idea: the best Morocco isn't the one on the postcard rack — it's the one you reach after the tarmac ends.",
  "Ten years on, we're a licensed agency with a team of twenty-two: guides born in the valleys we drive through, camp families we've booked since 2017, and organizers in Marrakech and Fes who answer your message at 23:00 because that's when travelers actually write.",
  "We keep groups at twelve. Not because it sounds nice in a brochure — because at twelve, the guide still knows everyone's name, the mountain restaurant still has the table, and nobody spends the trip queuing.",
];

const VALUES = [
  {
    title: "Small groups, always",
    body: "Maximum twelve travelers on shared departures. Private trips can be larger — shared ones never are.",
  },
  {
    title: "Routes we've walked",
    body: "Every itinerary is field-tested by the person selling it. If a road got worse, we changed the route — not the description.",
  },
  {
    title: "Honest inclusions",
    body: "Transport, guides and the stays we actually recommend are all covered. Lunches, tips and entry fees are listed clearly.",
  },
  {
    title: "Money stays local",
    body: "We contract directly with family-run kasbahs, camps and mountain guides — no middle layers taking a cut.",
  },
];

const ABOUT_STATS = [
  siteStats.travelers,
  siteStats.routes,
  siteStats.team,
  siteStats.rating,
];

export default function AboutPage() {
  return (
    <>
      {/* header band */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <Image
            src={unsplash("photo-1604569251410-025ed59f126a", 2000)}
            alt="A mountain trail winding through the High Atlas"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/70 to-canvas" />
        </div>

        <Container className="py-20 sm:py-28">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              About BafanaTours
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
              Built by locals, not by a template
            </h1>
          </FadeIn>
        </Container>
      </section>

      {/* story */}
      <section className="section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <FadeIn>
              <SectionHeading eyebrow="Our story" title="From one notebook of roads" />
              <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
                <p className="text-xs tracking-[0.14em] text-subtle uppercase">Founded</p>
                <p className="mt-1 font-display text-3xl font-semibold text-gold">2016</p>
                <p className="mt-2 text-sm text-muted">Marrakech, Morocco</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
                {STORY.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* stats */}
          <Stagger className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ABOUT_STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-2xl border border-border bg-surface p-6 text-center">
                  <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs tracking-wide text-subtle uppercase">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* values */}
      <section className="border-y border-border bg-surface/50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="What we hold to"
              title="Four rules we don't bend"
              align="center"
              className="mx-auto"
            />
          </FadeIn>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {VALUES.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-border bg-canvas/60 p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-ink">
                    <svg
                      className="size-5"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m4 10.5 4 4 8-9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold">
                    {value.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container>
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Come see how we work
            </h2>
            <p className="mt-4 text-muted">
              Ask us anything before you book — routes, safety, what a day actually looks
              like.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/trips" withArrow>
                Browse trips
              </Button>
              <Button href="/contact" variant="outline">
                Contact us
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
