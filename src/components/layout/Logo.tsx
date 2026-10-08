import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Intrinsic size of public/logo.png — the artwork trimmed to its 2921 × 838 content box (≈ 3.49:1). */
const LOGO_RATIO = { width: 2921, height: 838 } as const;

/**
 * The BafanaTours logo (bafanatours.png — sunset dunes + wordmark, transparent
 * background; the transparent margins were trimmed so the box hugs the artwork).
 *
 * Routed through the image optimizer, so the navbar fetches a small responsive
 * variant instead of the 1.1 MB original. `className` drives the rendered size
 * (e.g. `h-9 w-auto`); the width follows the intrinsic ratio so the mark never
 * distorts.
 *
 * The tab icon is a separate asset — `src/app/icon.png` (preview.png, trimmed
 * and downscaled; Next serves metadata icons as-is, unoptimized).
 */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  /** Prefetch the image — useful for the navbar, which paints above the fold. */
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt={siteConfig.name}
      width={LOGO_RATIO.width}
      height={LOGO_RATIO.height}
      sizes="(max-width: 768px) 96px, 128px"
      priority={priority}
      className={cn("aspect-[2921/838] h-auto w-auto", className)}
    />
  );
}
