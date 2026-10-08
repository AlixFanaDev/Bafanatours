export interface CreateBookingInput {
  tripId: string;
  departureDate: string;
  participants: number;
  contact: {
    name: string;
    email: string;
    phone?: string;
    notes?: string;
  };
}
