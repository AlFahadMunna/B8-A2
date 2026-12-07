export interface IEvent {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: string;
  organizer_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface IEventWithOrganizer extends IEvent {
  org_id: number;
  org_name: string;
  org_email: string;
}
