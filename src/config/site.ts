export type Theme = "dark" | "light";

export const siteConfig = {
  name: "BafanaTours",
  tagline: "Morocco, beyond the postcard",
  description:
    "Small-group Sahara desert tours, Atlas Mountains treks, Chefchaouen escapes and coastal trips across Morocco — designed and led by local organizers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_GB",
  localeCode: "en-GB",
  email: "hello@bafanatours.ma",
  phone: "+212 6 00 00 00 00",
  whatsapp: "212600000000",
  address: {
    street: "12 Rue Ibn Batouta",
    city: "Marrakech",
    postalCode: "40000",
    country: "MA",
  },
  social: {
    instagram: "https://instagram.com/bafanatours",
    facebook: "https://facebook.com/bafanatours",
    youtube: "https://youtube.com/@bafanatours",
  },
  nav: [
    { href: "/trips", label: "Trips" },
    { href: "/destinations", label: "Destinations" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  footer: {
    /** Region links live in the footer's "Destinations" column (from REGIONS). */
    explore: [
      { href: "/trips", label: "All trips" },
      { href: "/destinations", label: "All destinations" },
    ],
    company: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
} as const;

/**
 * Shared marketing numbers — declared once, each page picks the subset that
 * fits its story (home hero vs. about) so facts can never drift apart.
 */
export const siteStats = {
  rating: { value: "4.8", label: "average rating" },
  routes: { value: "38", label: "curated routes" },
  group: { value: "12", label: "max group size" },
  support: { value: "24/7", label: "local support" },
  travelers: { value: "2,400+", label: "travelers hosted" },
  team: { value: "22", label: "local team members" },
} as const;
