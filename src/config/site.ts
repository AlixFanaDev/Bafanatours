export type Theme = "dark" | "light";

/**
 * Public origin for canonicals, the sitemap and social images (server-only use).
 * Vercel provides the production domain, so a deploy never falls back to localhost.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "Bafanatours",
  tagline: "Organized Adventure Trips Around Morocco",
  description:
    "A family-run travel agency from the Ait Hammi family in Ksar Khamlia, Merzouga — desert tours from Marrakech, Fes and Casablanca, responsible tourism and authentic Berber and Gnawa experiences.",
  url: siteUrl,
  locale: "en_GB",
  localeCode: "en-GB",
  email: "info@bafanatours.com",
  phone: "+212 611 161 201",
  whatsapp: "212611161201",
  address: {
    street: "Ksar El Khamlia",
    city: "Merzouga",
    postalCode: "52202",
    country: "MA",
  },
  social: {
    instagram: "https://instagram.com/bafanatours",
    facebook: "https://facebook.com/bafanatours",
    youtube: "https://youtube.com/@bafanatours",
  },
  nav: [
    { href: "/trips", label: "Tours" },
    { href: "/destinations", label: "Destinations" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  footer: {
    /** Region links live in the footer's "Destinations" column (from REGIONS). */
    explore: [
      { href: "/trips", label: "All tours" },
      { href: "/services", label: "Services" },
    ],
    company: [
      { href: "/about", label: "About us" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
    legal: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
    ],
  },
} as const;

/**
 * Shared marketing numbers — declared once, each page picks the subset that
 * fits its story (home hero vs. about) so facts can never drift apart.
 * Sourced from the agency's own accommodation listing and language offering.
 */
export const siteStats = {
  rating: { value: "8.2/10", label: "camp rating · 83 reviews" },
  discount: { value: "20%", label: "first-trip discount" },
  languages: { value: "6", label: "languages spoken" },
  tents: { value: "30", label: "luxury desert tents" },
  since: { value: "2019", label: "welcoming guests since" },
  dunes: { value: "1.5 km", label: "from the Erg Chebbi dunes" },
} as const;
