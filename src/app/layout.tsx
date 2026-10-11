import { Inter, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";
import { HydrationMarker } from "@/components/layout/HydrationMarker";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { ReducedMotionProvider } from "@/components/animations";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Morocco tours",
    "Sahara desert trips",
    "Merzouga desert tours",
    "Zagora desert tour",
    "Chefchaouen tours",
    "Essaouira day trips",
    "Morocco travel agency",
    "Gnawa music Khamlia",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0F0F12" },
    { media: "(prefers-color-scheme: light)", color: "#FAF6F0" },
  ],
};

/**
 * Applies the persisted theme before first paint (dark by default) so there is
 * no light-flash on load. Kept tiny and synchronous on purpose.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t="dark";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

/**
 * Scroll-in reveals render their content at `opacity:0` in the server HTML and
 * only become visible once React hydration runs the animation. If the JS
 * bundle never arrives (blocked, failed, hydration crash), this inline script —
 * parsed with the HTML, needing no bundle — reveals everything after 3s.
 * The `data-hydrated` flag is set by <HydrationMarker>, so a healthy page is
 * never touched and below-the-fold reveals stay scroll-triggered.
 */
const revealFallbackScript = `(function(){function reveal(){document.querySelectorAll("[data-reveal]").forEach(function(el){if(parseFloat(getComputedStyle(el).opacity)<0.99){el.style.opacity="1";el.style.transform="none";}})}function arm(){setTimeout(function(){if(!document.documentElement.hasAttribute("data-hydrated"))reveal()},3000)}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",arm)}else{arm()}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealFallbackScript }} />
        {/* JS disabled: reveal scroll-in content immediately (it ships hidden). */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      {/* Extensions may inject attributes into <body> before hydration (e.g.
          `__processed_<uuid>__`); React 19's strict hydration would flag them
          as a mismatch on this element. Only <body>'s own attributes are
          exempt — children still hydrate strictly. */}
      <body
        className="min-h-dvh bg-canvas font-sans text-text antialiased"
        suppressHydrationWarning
      >
        {/* `reducedMotion="user"` makes every Framer Motion animation in the
            app honour the OS-level prefers-reduced-motion setting. */}
        <MotionConfig reducedMotion="user">
          <ReducedMotionProvider>
            <HydrationMarker />
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-cta focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-cta-fg"
            >
              Skip to content
            </a>
            {children}
          </ReducedMotionProvider>
        </MotionConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
