"use client";

import { useMemo, useState } from "react";
import { Button, Badge, CheckIcon } from "@/components/ui";
import { RatingStars } from "@/components/trips/RatingStars";
import { departureFor, maxBookablePax } from "@/lib/booking";
import { pluralize, todayISO } from "@/lib/utils";
import type { Trip } from "@/types/trip";

interface BookingCtaProps {
  trip: Pick<Trip, "id" | "departures" | "maxGroupSize" | "rating" | "reviewCount">;
}

const TRUST_NOTES = [
  "Free cancellation up to 7 days before",
  "Instant confirmation by email",
  "Balance settled on arrival",
];

/** Sticky booking card (desktop) with date/pax selection. */
export function BookingCta({ trip }: BookingCtaProps) {
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(1);

  const selected = departureFor(trip, date);
  const full = selected?.spotsLeft === 0;
  // any date is bookable — capacity only tightens when a departure record exists
  const maxPax = maxBookablePax(trip, date);
  // clamp against the selected date's capacity at use-site (no effect needed)
  const effectivePax = Math.min(pax, maxPax);

  const bookingHref = useMemo(() => {
    const params = new URLSearchParams();
    if (date) params.set("date", date);
    params.set("pax", String(effectivePax));
    return `/booking/${trip.id}?${params.toString()}`;
  }, [trip.id, date, effectivePax]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.9)] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <p className="text-xs tracking-wide text-subtle uppercase">Reserve your place</p>
        <RatingStars rating={trip.rating} reviewCount={trip.reviewCount} />
      </div>

      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Departure date</span>
          <input
            type="date"
            value={date}
            min={todayISO()}
            onChange={(event) => setDate(event.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-text focus:border-accent-ink focus:outline-none"
          />
        </label>

        <div>
          <span className="text-sm font-medium">Travelers</span>
          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-border bg-surface-2 px-3">
            <button
              type="button"
              onClick={() => setPax((value) => Math.max(1, value - 1))}
              disabled={effectivePax <= 1}
              aria-label="Remove one traveler"
              className="grid size-9 place-items-center rounded-lg text-lg text-muted transition-colors hover:bg-surface-3 hover:text-text disabled:opacity-40"
            >
              −
            </button>
            <span className="text-sm font-medium" aria-live="polite">
              {effectivePax} {pluralize(effectivePax, "traveler")}
            </span>
            <button
              type="button"
              onClick={() => setPax((value) => Math.min(maxPax, value + 1))}
              disabled={pax >= maxPax}
              aria-label="Add one traveler"
              className="grid size-9 place-items-center rounded-lg text-lg text-muted transition-colors hover:bg-surface-3 hover:text-text disabled:opacity-40"
            >
              +
            </button>
          </div>
          {full && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-danger">
              <span className="size-1.5 rounded-full bg-danger" aria-hidden="true" />
              This departure is full — pick another date
            </p>
          )}
        </div>

        <Button
          href={bookingHref}
          size="lg"
          className="w-full"
          withArrow
          disabled={!date || full}
        >
          {full ? "Join the waiting list" : "Book"}
        </Button>

        <ul className="space-y-2 border-t border-border pt-4">
          {TRUST_NOTES.map((note) => (
            <li key={note} className="flex items-start gap-2 text-xs text-muted">
              <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-success" />
              {note}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone="neutral" size="sm">
          max {trip.maxGroupSize} per group
        </Badge>
        <Badge tone="neutral" size="sm">
          English & French
        </Badge>
      </div>
    </div>
  );
}
