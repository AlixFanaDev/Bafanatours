import { ApiError, apiFetch } from "@/lib/api";
import type { CreateBookingInput } from "@/types/booking";
import type { Trip } from "@/types/trip";

/** The fields of a trip that determine how many seats one date can sell. */
export type TripSeats = Pick<Trip, "departures" | "maxGroupSize">;

/** The departure record backing a date, when the trip publishes one. */
export const departureFor = (trip: TripSeats, date: string) =>
  trip.departures.find((departure) => departure.date === date);

/**
 * Seats a single booking may claim on `date`: the trip's group size, tightened
 * by the departure's remaining spots when one exists — never below 1 (a
 * sold-out departure is flagged separately and blocks submission).
 *
 * Single source of truth shared by the sticky BookingCta and the BookingFlow.
 */
export function maxBookablePax(trip: TripSeats, date: string): number {
  const departure = departureFor(trip, date);
  const seats = departure ? departure.spotsLeft : trip.maxGroupSize;
  return Math.max(1, Math.min(trip.maxGroupSize, seats));
}

export interface BookingResult {
  reference: string;
  participants: number;
  /** true when the API was unreachable and the booking was simulated locally */
  offline: boolean;
}

const fixtureFallback = (input: CreateBookingInput): BookingResult => ({
  reference: `BT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  participants: input.participants,
  offline: true,
});

/**
 * Create a booking. Network-level failure (backend down) is simulated so the
 * demo flow completes; real backend rejections (409 sold out, 422 invalid…)
 * are re-thrown and surfaced to the user.
 */
export async function createBooking(input: CreateBookingInput): Promise<BookingResult> {
  try {
    const booking = await apiFetch<{ id: string }>("/bookings", {
      method: "POST",
      body: JSON.stringify(input),
    });
    return {
      reference: booking.id,
      participants: input.participants,
      offline: false,
    };
  } catch (error) {
    if (error instanceof ApiError && error.status !== 0) {
      // The API answered — propagate its message (e.g. "departure is full").
      let detail = error.message;
      try {
        const parsed = JSON.parse(error.message) as { detail?: string };
        if (parsed.detail) detail = parsed.detail;
      } catch {
        /* keep raw message */
      }
      throw new Error(detail);
    }
    return fixtureFallback(input);
  }
}
