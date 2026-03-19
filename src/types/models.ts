export type EventCategory = 'concerts' | 'sports' | 'conference' | 'theatre' | 'festival';

export interface EventSection {
  name: string;
  price: string;
  selected?: boolean;
}

export interface EventModel {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time?: string;
  venue: string;
  price: string;
  image: string;
  isFeatured?: boolean;
  seatsTotal?: number;
  seatsAvailable?: number;
  sections?: EventSection[];
}
