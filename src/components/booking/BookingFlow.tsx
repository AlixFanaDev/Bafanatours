"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button, Input, Textarea } from "@/components/ui";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { TravelerStepper } from "@/components/booking/TravelerStepper";
import { TripSummary } from "@/components/booking/TripSummary";
import { siteConfig } from "@/config/site";
import { enquiryLinks, type EnquiryLinks } from "@/lib/enquiry";
import { formatDeparture, todayISO } from "@/lib/utils";
import type { Trip } from "@/types/trip";
import { useReducedMotionContext } from "@/components/animations";

type TripLite = Pick<Trip, "id" | "slug" | "title" | "maxGroupSize">;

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

/** Validated fields in page order; each value is the id of its control. */
const FIELD_IDS = {
  date: "booking-date",
  name: "booking-name",
  email: "booking-email",
  phone: "booking-phone",
  terms: "booking-terms",
};
type FieldErrors = Partial<Record<keyof typeof FIELD_IDS, string>>;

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
    Math.min(Math.max(1, initialPax ?? 1), trip.maxGroupSize),
  );
  const [contact, setContact] = useState({ name: "", email: "", phone: "", notes: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [terms, setTerms] = useState(false);
  const [links, setLinks] = useState<EnquiryLinks | null>(null);

  // Each step replaces the last, so focus moves to the new heading. Without it
  // keyboard focus is lost and screen readers are not told the step changed.
  const focusHeading = useRef(false);
  const headingRef = useCallback((node: HTMLHeadingElement | null) => {
    if (node && focusHeading.current) {
      focusHeading.current = false;
      node.focus({ preventScroll: true });
    }
  }, []);

  const goTo = (next: number) => {
    focusHeading.current = true;
    setDirection(next > step ? 1 : -1);
    setStep(next);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const clearError = (field: keyof FieldErrors) =>
    setFieldErrors((errors) => ({ ...errors, [field]: undefined }));

  const updateContact = (field: "name" | "email" | "phone", value: string) => {
    setContact({ ...contact, [field]: value });
    clearError(field);
  };

  /** Shows the errors and focuses the first bad field. True when there are none. */
  const passes = (errors: FieldErrors) => {
    setFieldErrors(errors);
    const fields = Object.keys(FIELD_IDS) as (keyof FieldErrors)[];
    const firstBad = fields.find((field) => errors[field]);
    if (firstBad) document.getElementById(FIELD_IDS[firstBad])?.focus();
    return !firstBad;
  };

  const validateDate = () => {
    if (!date) return passes({ date: "Pick a departure date." });
    if (date < today) return passes({ date: "Pick today or a later date." });
    return passes({});
  };

  const validateDetails = () => {
    const errors: FieldErrors = {};
    if (contact.name.trim().length < 2) errors.name = "Please tell us your name.";
    if (!EMAIL_RE.test(contact.email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (contact.phone.trim() && contact.phone.replace(/\D/g, "").length < 6) {
      errors.phone = "That phone number looks too short.";
    }
    return passes(errors);
  };

  const validateTerms = () =>
    passes(terms ? {} : { terms: "Accept the booking terms to continue." });

  const departureLabel = date ? formatDeparture(date) : undefined;

  const submit = () => {
    const next = enquiryLinks(`Booking request: ${trip.title}`, [
      `Departure: ${departureLabel} (${date})`,
      `Travelers: ${pax}`,
      `Name: ${contact.name.trim()}`,
      `Email: ${contact.email.trim()}`,
      contact.phone.trim() && `Phone: ${contact.phone.trim()}`,
      contact.notes.trim() && `Notes: ${contact.notes.trim()}`,
    ]);
    focusHeading.current = true;
    setLinks(next);
    window.open(next.whatsapp, "_blank", "noopener,noreferrer");
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (step === 0) {
      if (validateDate()) goTo(1);
    } else if (step === 1) {
      if (validateDetails()) goTo(2);
    } else if (validateTerms()) {
      submit();
    }
  };

  /* ---------------------------------------------------------------- */

  if (links) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-surface p-8 text-center">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-3xl font-semibold outline-none"
        >
          Press send in WhatsApp to finish
        </h2>
        <p className="mt-3 text-muted">
          Your request for <span className="font-medium text-text">{trip.title}</span> is
          written and ready to send. Once we have it, we reply with availability and the
          price. Your place is booked when we confirm in writing.
        </p>

        <dl className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-canvas/60 p-5 text-left">
          <div>
            <dt className="text-[11px] tracking-wide text-subtle uppercase">Departure</dt>
            <dd className="mt-1 text-sm font-medium">{departureLabel}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-wide text-subtle uppercase">Travelers</dt>
            <dd className="mt-1 text-sm font-medium">{pax}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full bg-cta px-6 text-sm font-medium text-cta-fg transition-colors hover:bg-cta-hover"
          >
            Open WhatsApp again
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border-strong px-6 text-sm font-medium transition-colors hover:border-accent-ink hover:text-accent-ink"
          >
            Call us instead
          </a>
          <Button
            variant="ghost"
            onClick={() => {
              focusHeading.current = true;
              setLinks(null);
            }}
          >
            Edit request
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
                <form
                  noValidate
                  aria-labelledby="step-dates"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h2
                      ref={headingRef}
                      tabIndex={-1}
                      id="step-dates"
                      className="font-display text-2xl font-semibold outline-none"
                    >
                      <span className="sr-only">Step 1 of {STEPS.length}: </span>
                      Pick your date
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      Any date works — groups stay small, max {trip.maxGroupSize}{" "}
                      travelers.
                    </p>
                  </div>

                  <Input
                    id={FIELD_IDS.date}
                    label="Departure date"
                    type="date"
                    value={date}
                    min={today}
                    onChange={(event) => {
                      setDate(event.target.value);
                      clearError("date");
                    }}
                    error={fieldErrors.date}
                    hint="Tell us when you want to travel — we'll confirm the rest."
                    className="max-w-56"
                    required
                  />

                  <TravelerStepper
                    value={pax}
                    max={trip.maxGroupSize}
                    onChange={setPax}
                    className="max-w-56"
                  />

                  <div className="flex justify-between gap-3 border-t border-border pt-5">
                    <Button href={`/trips/${trip.slug}`} variant="ghost" size="md">
                      ← Back to trip
                    </Button>
                    <Button type="submit" size="md" withArrow>
                      Continue
                    </Button>
                  </div>
                </form>
              )}

              {/* ---------------- STEP 2 — contact details ---------------- */}
              {step === 1 && (
                <form
                  noValidate
                  aria-labelledby="step-details"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h2
                      ref={headingRef}
                      tabIndex={-1}
                      id="step-details"
                      className="font-display text-2xl font-semibold outline-none"
                    >
                      <span className="sr-only">Step 2 of {STEPS.length}: </span>
                      Who&apos;s traveling?
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      We use this to confirm the booking and reach you the day before
                      departure. Fields marked * are required.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id={FIELD_IDS.name}
                      label="Full name"
                      value={contact.name}
                      onChange={(event) => updateContact("name", event.target.value)}
                      error={fieldErrors.name}
                      placeholder="Claire Moreau"
                      autoComplete="name"
                      required
                    />
                    <Input
                      id={FIELD_IDS.email}
                      label="Email"
                      type="email"
                      value={contact.email}
                      onChange={(event) => updateContact("email", event.target.value)}
                      error={fieldErrors.email}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <Input
                    id={FIELD_IDS.phone}
                    label="Phone / WhatsApp"
                    type="tel"
                    value={contact.phone}
                    onChange={(event) => updateContact("phone", event.target.value)}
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
                    <Button type="submit" size="md" withArrow>
                      Review request
                    </Button>
                  </div>
                </form>
              )}

              {/* ---------------- STEP 3 — review & confirm ---------------- */}
              {step === 2 && (
                <form
                  noValidate
                  aria-labelledby="step-review"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h2
                      ref={headingRef}
                      tabIndex={-1}
                      id="step-review"
                      className="font-display text-2xl font-semibold outline-none"
                    >
                      <span className="sr-only">Step 3 of {STEPS.length}: </span>
                      Review & send
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      Check the details below, then send us your request.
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

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                      <input
                        id={FIELD_IDS.terms}
                        type="checkbox"
                        checked={terms}
                        onChange={(event) => {
                          setTerms(event.target.checked);
                          clearError("terms");
                        }}
                        required
                        aria-invalid={fieldErrors.terms ? true : undefined}
                        aria-describedby={
                          fieldErrors.terms ? `${FIELD_IDS.terms}-error` : undefined
                        }
                        className="mt-0.5 size-4 accent-[var(--accent-solid)]"
                      />
                      <span>
                        I accept the booking terms — free cancellation up to 7 days before
                        departure, and the traveler responsible for the group is over 18.
                      </span>
                    </label>
                    {fieldErrors.terms && (
                      <p
                        id={`${FIELD_IDS.terms}-error`}
                        role="alert"
                        className="mt-2 text-xs text-danger"
                      >
                        {fieldErrors.terms}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between gap-3 border-t border-border pt-5">
                    <Button variant="ghost" size="md" onClick={() => goTo(1)}>
                      ← Your details
                    </Button>
                    <Button type="submit" size="md">
                      Send request on WhatsApp
                    </Button>
                  </div>
                </form>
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
