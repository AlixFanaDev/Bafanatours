import { SiteShell } from "@/components/layout/SiteShell";
import type { ReactNode } from "react";

export default function BookingLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
