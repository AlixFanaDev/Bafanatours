import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { FadeIn } from "@/components/animations";
import { ContactForm } from "@/components/layout/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact — talk to a guide in Merzouga",
  description:
    "Would you like to book a tour to Morocco? Write to Mustapha or Brahim in Ksar Khamlia, Merzouga — WhatsApp, phone or the form. Fields with * are required.",
  alternates: { canonical: "/contact" },
};

const PHONE_ICON =
  "M6.6 3.8c.4-.4 1-.5 1.5-.3l2.2 1c.5.2.8.7.9 1.2l.4 2c.1.5 0 1-.4 1.4l-1.2 1a11 11 0 0 0 4.9 4.9l1-1.2c.4-.4.9-.5 1.4-.4l2 .4c.5.1 1 .4 1.2.9l1 2.2c.2.5.1 1.1-.3 1.5l-1.4 1.4c-.4.4-1 .6-1.6.5-3.7-.6-7.2-2.5-9.9-5.2S4.4 8.6 3.8 4.9c-.1-.6.1-1.2.5-1.6Z";

const MAIL_ICON =
  "M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Zm0 1.2 7.1 5.1a2 2 0 0 0 2.3 0L21 7.7";

const PIN_ICON =
  "M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z";

const CONTACTS = [
  {
    label: "Mustapha — Professional Guide",
    value: "(+212) 611-161-201",
    href: "tel:+212611161201",
    note: "Ksar Khamlia, Merzouga, Morocco",
    icon: PHONE_ICON,
  },
  {
    label: "Brahim — Cook, Professional Guide",
    value: "(+212) 653-173-248",
    href: "tel:+212653173248",
    note: "Ksar Khamlia, Merzouga, Morocco",
    icon: PHONE_ICON,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: "Questions, bookings, photos and stories",
    icon: MAIL_ICON,
  },
  {
    label: "Abdelali — web developer",
    value: "alixfanaofficel@gmail.com",
    href: "mailto:alixfanaofficel@gmail.com",
    note: "(+212) 626-780-406 · website issues",
    icon: MAIL_ICON,
  },
];

const LOCATION_FACTS = [
  { label: "From Merzouga", value: "10 minutes by car" },
  { label: "From Rissani", value: "≈ 40 km — about 45 minutes" },
  { label: "From Marrakech", value: "≈ 560 km — 9 to 10 hours" },
];

export default function ContactPage() {
  return (
    <Container className="section-pad">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <FadeIn>
            <SectionHeading
              as="h1"
              eyebrow="Contact"
              title="Write us a message or apply here"
              description="Would you like to book a tour to Morocco? Do you have a question, comment, suggestion, photo or story you would like to share with Bafanatours.com? Contact us here — fields with * are required."
            />
          </FadeIn>

          <FadeIn delay={0.15}>
            <ul className="mt-8 space-y-3">
              {CONTACTS.map((channel) => {
                const inner = (
                  <>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent-ink">
                      <svg
                        className="size-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d={channel.icon}
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs tracking-wide text-subtle uppercase">
                        {channel.label}
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {channel.value}
                      </span>
                      <span className="block text-xs text-subtle">{channel.note}</span>
                    </span>
                  </>
                );

                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
                    >
                      {inner}
                    </a>
                  </li>
                );
              })}
            </ul>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="mt-10 rounded-2xl border border-border bg-surface p-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d={PIN_ICON}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Where to find us
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Bafanatours is based in{" "}
                <strong className="text-text">Ksar Khamlia</strong> (also spelled
                Khemliya), a small Gnawa village approximately 6 km south of Merzouga on
                the paved road toward Taouz, at the southern edge of the Erg Chebbi dunes
                in south-east Morocco.
              </p>
              <dl className="mt-4 space-y-2">
                {LOCATION_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-2 text-sm"
                  >
                    <dt className="text-subtle">{fact.label}</dt>
                    <dd className="font-medium text-text">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-subtle">
                Prefer messaging? WhatsApp is fastest — 8:00–21:00 GMT+1.
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              Write us a message or apply here
            </p>
          </div>
          <ContactForm />
        </FadeIn>
      </div>
    </Container>
  );
}
