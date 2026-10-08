import { Button, Container } from "@/components/ui";
import { FadeIn } from "@/components/animations";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export interface LegalSection {
  /** Stable anchor id — doubles as the heading's `id`. */
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalPageProps {
  /** Page H1 (the document title). */
  title: string;
  /** One-sentence summary shown under the heading. */
  intro: string;
  /** Human date rendered as "Last updated …". */
  updated: string;
  sections: LegalSection[];
  /** Sibling legal document offered at the end of the page. */
  related?: { href: string; label: string };
}

/**
 * Shared shell for the legal documents (privacy policy, terms of service):
 * title band, sticky "on this page" nav on large screens, then the sections
 * themselves and a contact card.
 */
export function LegalPage({ title, intro, updated, sections, related }: LegalPageProps) {
  return (
    <>
      {/* title band */}
      <section className="border-b border-border bg-surface/40">
        <Container className="py-16 sm:py-20">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              Legal
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight font-semibold sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{intro}</p>
            <p className="mt-6 text-xs tracking-[0.14em] text-subtle uppercase">
              Last updated {updated}
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* document */}
      <section className="section-pad">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
            <nav aria-label="Sections" className="hidden lg:block">
              <div className="sticky top-28 rounded-2xl border border-border bg-surface p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-muted transition-colors hover:text-text"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="max-w-3xl">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={cn(
                    "scroll-mt-28",
                    index > 0 && "mt-10 border-t border-border pt-10",
                  )}
                >
                  <h2 className="font-display text-xl font-semibold sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                    {section.paragraphs?.map((paragraph, paragraphIndex) => (
                      <p key={`${section.id}-p${paragraphIndex}`}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul className="list-disc space-y-2.5 pl-5 marker:text-accent-ink">
                        {section.list.map((item, itemIndex) => (
                          <li key={`${section.id}-li${itemIndex}`} className="pl-1">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}

              {/* contact card */}
              <div className="mt-12 rounded-2xl border border-border bg-surface p-6">
                <h2 className="font-display text-lg font-semibold">
                  Questions about this document?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Write to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-text underline underline-offset-4 transition-colors hover:text-accent-ink"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or message us on WhatsApp — a guide from the family answers, usually
                  within one working day.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={`mailto:${siteConfig.email}`} variant="outline" size="sm">
                    Email us
                  </Button>
                  <Button
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    variant="outline"
                    size="sm"
                  >
                    WhatsApp
                  </Button>
                  {related && (
                    <Button href={related.href} variant="ghost" size="sm">
                      {related.label}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
