export interface BookingRow {
  id: number;
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: string;
  status: "confirmed" | "cancelled";
  created_at: Date;
  updated_at: Date;
}

export interface EventBookingCheckRow {
  id: number;
  organizer_id: number;
  date: Date;
  available_seats: number;
  price: string;
}

export interface UserBookingJoinRow {
  id: number;
  tickets_booked: number;
  total_price: string;
  status: "confirmed" | "cancelled";
  created_at: Date;
  event_id: number;
  event_title: string;
  event_date: Date;
  event_location: string;
}

export interface CancelBookingJoinRow extends BookingRow {
  event_date: Date;
}
