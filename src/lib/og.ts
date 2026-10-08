import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * OG-image helpers shared by `src/app/opengraph-image.tsx` and the per-trip
 * variant — satori (next/og) can only embed images as data URIs, and fetching
 * over HTTP at render time would need a running origin, so the wordmark is
 * read from disk once and memoised for the life of the process.
 */

/** Intrinsic ratio of the logo artwork (2921 × 838). */
const LOGO_RATIO = 2921 / 838;

let logoDataUri: Promise<string> | undefined;

/** data: URI of the trimmed wordmark, pre-scaled for OG rendering. */
export function ogLogoDataUri(): Promise<string> {
  logoDataUri ??= readFile(join(process.cwd(), "src/assets/logo-og.png")).then(
    (buffer) => `data:image/png;base64,${buffer.toString("base64")}`,
  );
  return logoDataUri;
}

/** Width/height box for the wordmark at a given rendered height (never distorts). */
export function ogLogoBox(height: number): { width: number; height: number } {
  return { width: Math.round(height * LOGO_RATIO), height };
}
