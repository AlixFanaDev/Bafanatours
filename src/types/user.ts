export interface Review {
  id: string;
  tripId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  country?: string;
}
