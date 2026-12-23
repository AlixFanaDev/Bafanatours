"use client";

import { useMemo, useState } from "react";
import { Button, Badge, CheckIcon } from "@/components/ui";
import { pluralize, todayISO } from "@/lib/utils";
import type { Trip } from "@/types/trip";

interface BookingCtaProps {
  trip: Pick<Trip, "id" | "maxGroupSize">;
}

const TRUST_NOTES = [
  "Free cancellation up to 7 days before",
  "Written confirmation by email or WhatsApp",
  "Balance settled on arrival",
];

/** Sticky booking card (desktop) with date/pax selection. */
export function BookingCta({ trip }: BookingCtaProps) {
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(1);

  const bookingHref = useMemo(() => {
    const params = new URLSearchParams();
    if (date) params.set("date", date);
    params.set("pax", String(pax));
    return `/booking/${trip.id}?${params.toString()}`;
  }, [trip.id, date, pax]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.9)] sm:p-6">
      <p className="text-xs tracking-wide text-subtle uppercase">Request your place</p>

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
              disabled={pax <= 1}
              aria-label="Remove one traveler"
              className="grid size-9 place-items-center rounded-lg text-lg text-muted transition-colors hover:bg-surface-3 hover:text-text disabled:opacity-40"
            >
              −
            </button>
            <span className="text-sm font-medium" aria-live="polite">
              {pax} {pluralize(pax, "traveler")}
            </span>
            <button
              type="button"
              onClick={() => setPax((value) => Math.min(trip.maxGroupSize, value + 1))}
              disabled={pax >= trip.maxGroupSize}
              aria-label="Add one traveler"
              className="grid size-9 place-items-center rounded-lg text-lg text-muted transition-colors hover:bg-surface-3 hover:text-text disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        <Button
          href={bookingHref}
          size="lg"
          className="w-full"
          withArrow
          disabled={!date}
        >
          Book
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
