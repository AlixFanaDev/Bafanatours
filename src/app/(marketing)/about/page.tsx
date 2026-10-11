import Image from "next/image";
import type { Metadata } from "next";
import { Button, Container, SectionHeading } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { unsplash } from "@/config/regions";
import { siteStats } from "@/config/site";

export const metadata: Metadata = {
  title: "About us — the Ait Hammi family from Merzouga",
  description:
    "Bafanatours is a family agency from the Ait Hammi family in Ksar Khamlia, Merzouga — guides raised between the dunes of the Sahara. Meet Mustapha, Brahim and Mahjoub.",
  alternates: { canonical: "/about" },
};

const STORY = [
  "We are a professional team in the tourist sector in Morocco, we are a family agency, we are your professional guides. We are a group from the Ait Hammi family and we chose the name Bafanatours because our origins date back from the nomads of the Black Africa.",
  'We grew up in the "khaimas" between the dunes, and we are the sons of the Tuareg people from the desert. Our grandparents came from the Black Africa during slavery, and with time they gained freedom and became nomads who survived with their camels, sheep, goats and cattle.',
  "The Bafanatours project means to share our own experience as nomads, to open our nomadic culture to the rest of the world, and to give the opportunity to travellers to get the authentic experience in the desert.",
];

const TEAM = [
  {
    name: "Mustapha",
    role: "Professional Guide",
    body: "I am your professional and trustworthy guide in Morocco, I am a local specialist guide in the desert of Merzouga, I take care of everything you need, I am here to help you in everything you need. Welcome, Marhaba!",
  },
  {
    name: "Brahim",
    role: "Cook, Professional Guide",
    body: "I am a simple person, attentive to my clients, with all my respect, I will be your local guide in the desert of Merzouga, I know very well the dunes of Erg Chebbi, any questions or doubts that you have can you write to me, if you need a trip through Morocco we are your best option.",
  },
  {
    name: "Mahjoub",
    role: "Professional Guide",
    body: "Welcome everyone to Morocco, I am and I will be your travel guide for Morocco, if you need help or any doubt about our routes you can contact me.",
  },
  {
    name: "Abdelali",
    role: "Professional photographer",
    body: "I professinal phtogragher that will help you memories the must beautiful moments in your life "
  }
];

const GOOD_TO_KNOW = [
  {
    title: "We speak your language",
    body: "Spanish, French, English, Berber, Arabic and a little Italian and Portuguese — one of us will always talk to you in your own language.",
  },
  {
    title: "Vehicles prepared for the desert",
    body: "4x4 prepared for the desert, with air conditioning — just miss you. Hotels of 3, 4 or 5 stars and wonderful riads along the route.",
  },
  {
    title: "Nights in the desert",
    body: "Nights in the desert in a haima or shelter, under the stars of Erg Chebbi — with dinner and Berber music at the camp.",
  },
];

const CAMP_FACTS = [
  { label: "Location", value: "Ksar El Khamlia, Merzouga, Morocco, 52202" },
  { label: "Capacity", value: "30 luxury tents designed to blend with the desert" },
  { label: "Distance to the dunes", value: "≈ 1.5 km from the dunes of Erg Chebbi" },
  { label: "Guest rating", value: "8.2 / 10 — “Very good”, 83 reviews" },
  {
    label: "Facilities",
    value: "Free Wi-Fi, free parking, pet friendly, non-smoking rooms",
  },
  { label: "To Khamlia centre", value: "380 m — about a 4-minute walk" },
  { label: "Welcoming guests since", value: "2019" },
  {
    label: "Meals",
    value: "No on-site restaurant — meals are provided through tour packages",
  },
];

const ABOUT_STATS = [siteStats.since, siteStats.rating, siteStats.tents, siteStats.dunes];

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
              About Bafanatours
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
              We grew up in the khaimas between the dunes
            </h1>
          </FadeIn>
        </Container>
      </section>

      {/* story */}
      <section className="section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <FadeIn>
              <SectionHeading eyebrow="Who we are" title="Nomads between the dunes" />
              <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
                <p className="text-xs tracking-[0.14em] text-subtle uppercase">Founded</p>
                <p className="mt-1 font-display text-3xl font-semibold text-gold">2019</p>
                <p className="mt-2 text-sm text-muted">Ksar Khamlia, Merzouga, Morocco</p>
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

      {/* team */}
      <section className="border-y border-border bg-surface/50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="The team"
              title="Your guides in Merzouga"
              align="center"
              className="mx-auto"
            />
          </FadeIn>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-canvas/60 p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-accent-soft font-display text-base font-semibold text-accent-ink">
                    {member.name.charAt(0)}
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] text-accent-ink uppercase">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* good to know */}
          <Stagger className="mt-8 grid gap-5 sm:grid-cols-3">
            {GOOD_TO_KNOW.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-border bg-canvas/60 p-6">
                  <h2 className="font-display text-base font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* desert camp */}
      <section className="section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <FadeIn>
              <SectionHeading
                eyebrow="Our camp"
                title="30 tents on the edge of Erg Chebbi"
              />
              <p className="mt-5 max-w-md leading-relaxed text-muted">
                Our home and our desert camp sit in Ksar El Khamlia, a small Gnawa village
                a few minutes south of Merzouga, at the southern edge of the Erg Chebbi
                dunes.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                {CAMP_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4"
                  >
                    <dt className="text-xs tracking-[0.14em] text-subtle uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-text">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container>
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Come and see the dunes with us
            </h2>
            <p className="mt-4 text-muted">
              Ask us anything before you book — routes, safety, what a day actually looks
              like. We answer on WhatsApp, usually the same day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/trips" withArrow>
                Browse tours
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
