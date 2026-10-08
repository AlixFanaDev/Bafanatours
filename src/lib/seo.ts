import { regionLabel } from "@/config/regions";
import { siteConfig } from "@/config/site";
import type { Trip } from "@/types/trip";
import type { Review } from "@/types/user";

const abs = (path: string) => `${siteConfig.url}${path}`;

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: "en-GB",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteConfig.url}/trips?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
});

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  slogan: siteConfig.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.youtube,
  ],
});

/**
 * TouristTrip structured data for a trip detail page — this is what powers
 * rich results (rating, duration) in search.
 */
export const touristTripJsonLd = (trip: Trip) => ({
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: trip.title,
  description: trip.summary,
  url: abs(`/trips/${trip.slug}`),
  itinerary: {
    "@type": "ItemList",
    numberOfItems: trip.itinerary.length,
    itemListElement: trip.itinerary.map((day, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Day ${day.day}: ${day.title}`,
      description: day.description,
    })),
  },
  touristType: ["Traveler", "Adventure seeker"],
  provider: {
    "@type": "TravelAgency",
    name: siteConfig.name,
    url: siteConfig.url,
  },
  aggregateRating:
    trip.reviewCount > 0
      ? {
          "@type": "AggregateRating",
          ratingValue: trip.rating,
          reviewCount: trip.reviewCount,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined,
  image: trip.images.map((image) => image.url),
});

export const reviewListJsonLd = (trip: Trip, reviews: Review[]) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: {
    "@type": "TouristTrip",
    name: trip.title,
    url: abs(`/trips/${trip.slug}`),
  },
  reviewBody: reviews[0]?.comment,
  reviewRating: reviews[0]
    ? { "@type": "Rating", ratingValue: reviews[0].rating, bestRating: 5, worstRating: 1 }
    : undefined,
  author: reviews[0] ? { "@type": "Person", name: reviews[0].authorName } : undefined,
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

export const tripKeywords = (trip: Trip) =>
  [
    trip.title,
    regionLabel(trip.region),
    `${trip.durationDays} day Morocco tour`,
    ...trip.tags,
    ...trip.itinerary.slice(0, 2).map((day) => day.title),
  ].join(", ");
