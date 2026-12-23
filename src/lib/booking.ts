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
