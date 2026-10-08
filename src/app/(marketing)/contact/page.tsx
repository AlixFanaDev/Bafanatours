import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { FadeIn } from "@/components/animations";
import { ContactForm } from "@/components/layout/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact — talk to a local organizer",
  description:
    "Questions about a route, dates or a custom itinerary? A Marrakech-based organizer replies within one working day — WhatsApp, email or the form.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: "Replies within one working day",
    icon: "M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Zm0 1.2 7.1 5.1a2 2 0 0 0 2.3 0L21 7.7",
  },
  {
    label: "WhatsApp",
    value: `+${siteConfig.whatsapp.replace(/^212/, "212 ")}`,
    href: `https://wa.me/${siteConfig.whatsapp}`,
    note: "Fastest — 8:00–21:00 GMT+1",
    icon: "M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm4.6 12.3c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a11 11 0 0 1-4.9-4.3c-.4-.6-.9-1.5-.9-2.4 0-.9.5-1.4.7-1.6.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6a8 8 0 0 0 3.6 3.1c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5Z",
  },
  {
    label: "Office",
    value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
    href: undefined,
    note: "Visits by appointment",
    icon: "M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  },
];

const FAQ = [
  {
    q: "How far in advance should I book?",
    a: "Six to eight weeks for peak season (March–May, September–November). Desert camps and Toubkal refuges sell out earlier for holidays. Last minute? Ask — we often have space.",
  },
  {
    q: "Can you build a private itinerary?",
    a: "Yes — that's half of what we do. Send your dates, group size and pace, and an organizer comes back with a route and a quote within a day.",
  },
];

export default function ContactPage() {
  return (
    <Container className="section-pad">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <FadeIn>
            <SectionHeading
              eyebrow="Contact"
              title="Talk to someone who's been there"
              description="No call center, no ticket queue — your message lands with an organizer in Marrakech who knows the route you're asking about."
            />
          </FadeIn>

          <FadeIn delay={0.15}>
            <ul className="mt-8 space-y-3">
              {CHANNELS.map((channel) => {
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
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="mt-10">
              <h2 className="font-display text-lg font-semibold">Before you write…</h2>
              <dl className="mt-4 space-y-5">
                {FAQ.map((item) => (
                  <div key={item.q} className="border-l-2 border-accent-ink/50 pl-4">
                    <dt className="text-sm font-medium">{item.q}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <ContactForm />
        </FadeIn>
      </div>
    </Container>
  );
}
