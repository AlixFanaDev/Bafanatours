"use client";

import { useMemo, useState } from "react";
import { TravelerStepper } from "@/components/booking/TravelerStepper";
import { Button, Badge, CheckIcon, Input } from "@/components/ui";
import { todayISO } from "@/lib/utils";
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
        <Input
          label="Departure date"
          type="date"
          value={date}
          min={todayISO()}
          onChange={(event) => setDate(event.target.value)}
        />

        <TravelerStepper value={pax} max={trip.maxGroupSize} onChange={setPax} />

        {/* the booking form asks for the date if it is still empty */}
        <Button href={bookingHref} size="lg" className="w-full" withArrow>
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
