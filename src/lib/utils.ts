import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names with Tailwind-aware conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "2026-04-12" -> "12 Apr 2026" */
export function formatDate(iso: string, locale = "en-GB") {
  return new Date(iso).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** "2026-04-12" -> "Sat 12 Apr" (no year) */
export function formatDeparture(iso: string, locale = "en-GB") {
  return new Date(iso).toLocaleDateString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    // the ISO day is parsed as UTC; local time would show the day before in the US
    timeZone: "UTC",
  });
}

export function pluralize(count: number, singular: string, plural?: string) {
  return count === 1 ? singular : (plural ?? `${singular}s`);
}

/** Today as `YYYY-MM-DD` — the `min` value for date inputs. */
export const todayISO = () => new Date().toISOString().slice(0, 10);
