import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { FadeIn } from "@/components/animations";
import { unsplash } from "@/config/regions";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Blog — Morocco travel stories and experiences",
  description:
    "Welcome to the official blog of Bafanatours — a space to share news and traveling experiences of Morocco: the mountains and desert, the ancient medinas, activities and traditional life.",
  alternates: { canonical: "/blog" },
};

const POSTS = [
  {
    id: "mountains-desert",
    title: "Mountains & Desert",
    image: unsplash("photo-1489573280374-2e193c63726c", 1200),
    alt: "Sunset over the Erg Chebbi dunes of the Moroccan Sahara",
    paragraphs: [
      "From Saharan dunes to the peaks of the High Atlas, Morocco could have been tailor-made for travellers. Lyrical landscapes carpet this slice of North Africa like the richly coloured and patterned rugs you'll lust after in local cooperatives.",
      "The mountains – not just the famous High Atlas but also the Rif and suntanned ranges leading to Saharan oases – offer simple, breathtaking pleasures: night skies glistening in the thin air, and views over a fluffy cloudbank from the Tizi n'Test pass. On lower ground, there are rugged coastlines, waterfalls and caves in forested hills, and the mighty desert.",
    ],
  },
  {
    id: "ancient-medinas",
    title: "Ancient Medinas",
    image: unsplash("photo-1489749798305-4fea3ae63d43", 1200),
    alt: "Spice stalls in the winding medina souk",
    paragraphs: [
      "Morocco's cities are some of the most exciting on the continent. Join the centuries-old trail of nomads and traders to their ancient hearts, from the winding medina maze of Fez to the carnivalesque street-theatre of the Djemaa el-Fna in Marrakesh.",
      "In the rocky deserts medinas are protected by kasbahs, on the coast by thick sea walls. But it's not just a heritage trip, as Morocco's cities are forward-facing too, with glitzy new urban design in Casablanca, Rabat and Tangier looking to the future as well as paying homage to their roots.",
    ],
  },
  {
    id: "moroccan-activities",
    title: "Moroccan Activities",
    image: unsplash("photo-1523044883946-4b4ad5c9bf45", 1200),
    alt: "Camel caravan crossing the Sahara dunes",
    paragraphs: [
      "Enjoying Morocco starts with nothing more strenuous than its national pastime – people-watching in a street cafe with a coffee or a mint tea. Use the opportunity to plan your next moves – hiking up North Africa's highest peak, learning to roll couscous, camel trekking in the desert, shopping in the souqs or getting lost in the medina.",
      "Between the activities, you can sleep in boutique riads, relax on panoramic terraces and grand squares, and mop up delicately flavoured tajines – before sweating it all out in a restorative hammam.",
    ],
  },
  {
    id: "traditional-life",
    title: "Traditional Life",
    image: unsplash("photo-1539020140153-e479b8c22e70", 1200),
    alt: "A traditional kasbah and palm grove in southern Morocco",
    paragraphs: [
      "Morocco is a storied country, that has, over the centuries, woven its ties to Sub-Saharan Africa, Europe and the wider Middle East into whole cloth. Its mixed Arab and Berber population forms a strong national identity, but an increasingly youthful one, taking the best of its traditions and weaving the pattern anew – from the countryside to the city, from the call to prayer from the mosque to the beat of local hip hop.",
      "Morocco has a hundred faces and sounds, all ready to welcome the traveller looking for spice and adventure.",
    ],
  },
];

export default function BlogPage() {
  return (
    <>
      {/* header band */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <Image
            src={unsplash("photo-1568241360857-e23e825c4e08", 2000)}
            alt="Lanterns glowing in a Moroccan souk at night"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/85 via-canvas/70 to-canvas" />
        </div>

        <Container className="py-20 sm:py-28">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              The blog
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold text-balance sm:text-6xl">
              Welcome to our official blog of Bafanatours
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted sm:text-lg">
              Welcome to this Morocco Travel Blog, the blog of Bafanatours.com — a space
              created to share news and traveling experiences of Morocco. You are more
              than welcome to add your comments so this blog can become a meeting point of
              travelers who love Morocco. We all clearly have a lot to tell about Morocco.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* posts */}
      <section className="section-pad">
        <Container>
          <div className="space-y-16 lg:space-y-24">
            {POSTS.map((post, index) => (
              <article key={post.id} id={post.id} className="scroll-mt-28">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
                  <FadeIn y={30} className={index % 2 === 1 ? "lg:order-2" : undefined}>
                    <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border">
                      <Image
                        src={post.image}
                        alt={post.alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </FadeIn>

                  <FadeIn
                    delay={0.1}
                    y={24}
                    className={index % 2 === 1 ? "lg:order-1" : undefined}
                  >
                    <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
                      Morocco travel blog
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                      {post.title}
                    </h2>
                    <div className="mt-5 space-y-4 leading-relaxed text-muted">
                      {post.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                      ))}
                    </div>
                  </FadeIn>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* reader comment */}
      <section className="border-y border-border bg-surface/50 py-16">
        <Container>
          <FadeIn className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
              From our readers
            </p>
            <figure className="mt-5 rounded-3xl border border-border bg-canvas/60 p-7 sm:p-10">
              <svg
                className="size-8 text-gold"
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 8.5C9.4 10 7 13.2 7 17.4c0 3.4 2.1 5.9 5.1 5.9 2.6 0 4.5-1.9 4.5-4.4 0-2.4-1.7-4.2-4-4.2-.4 0-.9.1-1.2.2.5-2.1 2-3.9 4.3-5l-2.7-1.4Zm12 0c-3.6 1.5-6 4.7-6 8.9 0 3.4 2.1 5.9 5.1 5.9 2.6 0 4.5-1.9 4.5-4.4 0-2.4-1.7-4.2-4-4.2-.4 0-.9.1-1.2.2.5-2.1 2-3.9 4.3-5L25 8.5Z" />
              </svg>
              <blockquote className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Hermosa experiencia en Marruecos!! Los paisajes son increíbles, cada lugar
                tiene su magia única e inigualable. La experiencia con los hermanos es
                hermosa, me sentí muy cuidada y acompañada en cada momento. El trato
                amoroso, la alegría y entusiasmo tanto de Mustapha como de Mahjoub hacen
                de tu viaje un viaje increíble. Regresaré muy pronto al calor de la gente
                de Marruecos, regresaré pronto a seguir viviendo una vida feliz, como
                ellos dicen…siempre felices. Gracias gracias!!!
              </blockquote>
              <figcaption className="mt-5 text-sm text-subtle">
                — A traveler on our blog
              </figcaption>
            </figure>
          </FadeIn>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Your own Morocco story starts here
            </h2>
            <p className="mt-4 text-muted">
              Pick a route through the dunes of Merzouga, or write to us and we will build
              one with you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/trips"
                className="inline-flex h-12 items-center justify-center rounded-full bg-cta px-7 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover"
              >
                Browse tours
              </Link>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border-strong px-7 text-sm font-medium transition-colors hover:border-accent-ink hover:text-accent-ink"
              >
                Write to us on WhatsApp
              </a>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
