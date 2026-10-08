import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { ReactNode } from "react";

/** Chrome for public pages: navbar + main + footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content" className="min-h-[70vh]">
        {children}
      </main>
      <Footer />
    </>
  );
}
