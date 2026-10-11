"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge, Button, Input, Textarea, CheckIconLarge } from "@/components/ui";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { TripSummary } from "@/components/booking/TripSummary";
import {
  createBooking,
  departureFor,
  maxBookablePax,
  type BookingResult,
} from "@/lib/booking";
import { formatDeparture, todayISO } from "@/lib/utils";
import type { Trip } from "@/types/trip";
import { useReducedMotionContext } from "@/components/animations";

type TripLite = Pick<Trip, "id" | "slug" | "title" | "departures" | "maxGroupSize">;

interface BookingFlowProps {
  trip: TripLite;
  initialDate?: string | null;
  initialPax?: number;
}

const STEPS = [
  { id: "dates", label: "Dates" },
  { id: "details", label: "Your details" },
  { id: "review", label: "Review" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function BookingFlow({ trip, initialDate, initialPax }: BookingFlowProps) {
  const reduceMotion = useReducedMotionContext();

  // the client picks any date from today onward
  const today = todayISO();
  const preselected = initialDate && initialDate >= today ? initialDate : "";
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [date, setDate] = useState<string>(preselected);
  const [pax, setPax] = useState(() =>
    Math.min(Math.max(1, initialPax ?? 1), maxBookablePax(trip, preselected)),
  );
  const [contact, setContact] = useState({ name: "", email: "", phone: "", notes: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [terms, setTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  const selectedDeparture = departureFor(trip, date);
  const departureFull = selectedDeparture?.spotsLeft === 0;
  const maxPax = maxBookablePax(trip, date);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  const validateDetails = () => {
    const errors: Record<string, string> = {};
    if (contact.name.trim().length < 2) errors.name = "Please tell us your name.";
    if (!EMAIL_RE.test(contact.email)) errors.email = "Enter a valid email address.";
    if (contact.phone && contact.phone.replace(/\D/g, "").length < 6) {
      errors.phone = "That phone number looks too short.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const submit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const booking = await createBooking({
        tripId: trip.id,
        departureDate: date,
        participants: pax,
        contact,
      });
      setResult(booking);
      goTo(3);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Booking failed — please retry.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const departureLabel = date ? formatDeparture(date) : undefined;

  /* ---------------------------------------------------------------- */

  if (result) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <CheckIconLarge className="size-8" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold">You&apos;re booked</h1>
        <p className="mt-3 text-muted">
          Confirmation for <span className="font-medium text-text">{trip.title}</span> is
          on its way to <span className="font-medium text-text">{contact.email}</span>.
        </p>

        <dl className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-canvas/60 p-5 text-left sm:grid-cols-3">
          <div>
            <dt className="text-[11px] tracking-wide text-subtle uppercase">Reference</dt>
            <dd className="mt-1 font-display font-semibold text-gold">
              {result.reference}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-wide text-subtle uppercase">Departure</dt>
            <dd className="mt-1 text-sm font-medium">{departureLabel}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-wide text-subtle uppercase">Travelers</dt>
            <dd className="mt-1 text-sm font-medium">{result.participants}</dd>
          </div>
        </dl>

        {result.offline && (
          <Badge tone="info" size="sm" className="mt-4">
            Demo mode — API offline, booking simulated
          </Badge>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/trips" withArrow>
            Browse more trips
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
      <div className="min-w-0">
        <StepIndicator steps={STEPS} current={step} className="mb-8" />

        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={step}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ---------------- STEP 1 — dates & travelers ---------------- */}
              {step === 0 && (
                <section aria-labelledby="step-dates" className="space-y-6">
                  <div>
                    <h2 id="step-dates" className="font-display text-2xl font-semibold">
                      Pick your date
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      Any date works — groups stay small, max {trip.maxGroupSize}{" "}
                      travelers.
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-medium" htmlFor="booking-date">
                      Departure date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={today}
                      onChange={(event) => {
                        const next = event.target.value;
                        setDate(next);
                        setPax((value) => Math.min(value, maxBookablePax(trip, next)));
                      }}
                      className="mt-2 block h-11 w-full max-w-56 rounded-xl border border-border bg-surface-2 px-3 text-sm text-text focus:border-accent-ink focus:outline-none"
                    />
                    <p className="mt-2 text-xs text-muted">
                      Tell us when you want to travel — we&apos;ll confirm the rest.
                    </p>
                    {departureFull && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-danger">
                        <span
                          className="size-1.5 rounded-full bg-danger"
                          aria-hidden="true"
                        />
                        This departure is full — pick another date
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="text-sm font-medium">Travelers</span>
                    <div className="mt-2 flex max-w-56 items-center justify-between rounded-xl border border-border bg-surface-2 px-3">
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
                        {pax}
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
                  </div>

                  <div className="flex justify-between gap-3 border-t border-border pt-5">
                    <Button href={`/trips/${trip.slug}`} variant="ghost" size="md">
                      ← Back to trip
                    </Button>
                    <Button
                      size="md"
                      withArrow
                      disabled={!date || departureFull}
                      onClick={() => goTo(1)}
                    >
                      Continue
                    </Button>
                  </div>
                </section>
              )}

              {/* ---------------- STEP 2 — contact details ---------------- */}
              {step === 1 && (
                <section aria-labelledby="step-details" className="space-y-6">
                  <div>
                    <h2 id="step-details" className="font-display text-2xl font-semibold">
                      Who&apos;s traveling?
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      We use this to confirm the booking and reach you the day before
                      departure.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      label="Full name"
                      value={contact.name}
                      onChange={(event) =>
                        setContact({ ...contact, name: event.target.value })
                      }
                      error={fieldErrors.name}
                      placeholder="Claire Moreau"
                      autoComplete="name"
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={contact.email}
                      onChange={(event) =>
                        setContact({ ...contact, email: event.target.value })
                      }
                      error={fieldErrors.email}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <Input
                    label="Phone / WhatsApp"
                    value={contact.phone}
                    onChange={(event) =>
                      setContact({ ...contact, phone: event.target.value })
                    }
                    error={fieldErrors.phone}
                    placeholder="+33 6 12 34 56 78"
                    autoComplete="tel"
                    hint="Optional — but useful if plans shift on the road."
                  />

                  <Textarea
                    label="Anything we should know?"
                    value={contact.notes}
                    onChange={(event) =>
                      setContact({ ...contact, notes: event.target.value })
                    }
                    rows={4}
                    placeholder="Dietary needs, arrival flight, celebrating something…"
                  />

                  <div className="flex justify-between gap-3 border-t border-border pt-5">
                    <Button variant="ghost" size="md" onClick={() => goTo(0)}>
                      ← Dates
                    </Button>
                    <Button
                      size="md"
                      withArrow
                      onClick={() => {
                        if (validateDetails()) goTo(2);
                      }}
                    >
                      Review booking
                    </Button>
                  </div>
                </section>
              )}

              {/* ---------------- STEP 3 — review & confirm ---------------- */}
              {step === 2 && (
                <section aria-labelledby="step-review" className="space-y-6">
                  <div>
                    <h2 id="step-review" className="font-display text-2xl font-semibold">
                      Review & confirm
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      Check the details below, then confirm your place on this departure.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
                    <dl className="space-y-3">
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Trip</dt>
                        <dd className="text-right font-medium">{trip.title}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Departure</dt>
                        <dd className="text-right font-medium">{departureLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Travelers</dt>
                        <dd className="text-right font-medium">{pax}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Lead traveler</dt>
                        <dd className="text-right font-medium">
                          {contact.name}
                          <span className="block text-xs font-normal text-subtle">
                            {contact.email}
                          </span>
                        </dd>
                      </div>
                      {contact.notes && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-muted">Notes</dt>
                          <dd className="max-w-[60%] text-right text-xs text-muted">
                            {contact.notes}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                    <input
                      type="checkbox"
                      checked={terms}
                      onChange={(event) => setTerms(event.target.checked)}
                      className="mt-0.5 size-4 accent-[var(--accent-solid)]"
                    />
                    <span>
                      I accept the booking terms — free cancellation up to 7 days before
                      departure, and the traveler responsible for the group is over 18.
                    </span>
                  </label>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-danger/40 bg-danger-soft p-3 text-sm text-danger"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="flex justify-between gap-3 border-t border-border pt-5">
                    <Button variant="ghost" size="md" onClick={() => goTo(1)}>
                      ← Your details
                    </Button>
                    <Button
                      size="md"
                      loading={submitting}
                      disabled={!terms}
                      onClick={submit}
                    >
                      Confirm booking
                    </Button>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* trip summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <TripSummary
          tripTitle={trip.title}
          departureLabel={departureLabel}
          participants={pax}
        />
        <p className="mt-3 px-1 text-xs leading-relaxed text-subtle">
          Questions first?{" "}
          <Link href="/contact" className="text-accent-ink underline underline-offset-4">
            Talk to a guide
          </Link>
        </p>
      </aside>
    </div>
  );
}
