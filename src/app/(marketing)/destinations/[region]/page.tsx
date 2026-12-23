import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Badge, Button } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "@/components/animations";
import { TripCard } from "@/components/trips/TripCard";
import { REGIONS, regionBySlug } from "@/config/regions";
import { breadcrumbJsonLd } from "@/lib/seo";
import { getTrips } from "@/lib/trips";
import { pluralize } from "@/lib/utils";

export const revalidate = 3600;

export function generateStaticParams() {
  return REGIONS.map((region) => ({ region: region.slug }));
}

interface PageProps {
  params: Promise<{ region: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { region: slug } = await params;
  const region = regionBySlug(slug);
  if (!region) return { title: "Destination not found" };

  return {
    title: `${region.name} trips — ${region.keywords.join(", ")}`,
    description: `${region.description} Browse ${region.name.toLowerCase()} tours run by our family from Ksar Khamlia, Merzouga.`,
    alternates: { canonical: `/destinations/${region.slug}` },
    openGraph: {
      title: `${region.name} trips`,
      description: region.description,
      url: `/destinations/${region.slug}`,
      images: [{ url: region.heroImage, width: 1600, height: 900, alt: region.name }],
    },
  };
}

export default async function RegionPage({ params }: PageProps) {
  const { region: slug } = await params;
  const region = regionBySlug(slug);
  if (!region) notFound();

  const trips = (await getTrips()).filter((trip) => trip.region === region.slug);

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Destinations", path: "/destinations" },
      { name: region.name, path: `/destinations/${region.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${region.name} trips`,
      description: region.description,
      url: `/destinations/${region.slug}`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: trips.length,
        itemListElement: trips.map((trip, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: trip.title,
          url: `/trips/${trip.slug}`,
        })),
      },
    },
  ];

  return (
    <>
      {jsonLd.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      {/* hero */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <Image
            src={region.heroImage}
            alt={region.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/65 to-canvas" />
        </div>

        <Container className="py-16 sm:py-24">
          <FadeIn>
            <nav aria-label="Breadcrumb" className="text-xs text-subtle">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-text">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/destinations" className="hover:text-text">
                    Destinations
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-muted">
                  {region.name}
                </li>
              </ol>
            </nav>

            <div className="mt-4 flex flex-wrap gap-2">
              {region.keywords.map((keyword) => (
                <Badge key={keyword} tone="accent" size="sm">
                  {keyword}
                </Badge>
              ))}
            </div>

            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
              {region.name} trips
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {region.description}
            </p>
            <div className="mt-7">
              <Button href={`/trips?region=${region.slug}`} size="md" withArrow>
                See all {trips.length} {pluralize(trips.length, "trip")}
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        {trips.length > 0 ? (
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
              <StaggerItem key={trip.id}>
                <TripCard trip={trip} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-muted">
              New routes for this region are being field-tested.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Button href="/trips" variant="outline" size="sm">
                All trips
              </Button>
              <Button href="/contact" size="sm">
                Ask about private dates
              </Button>
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
