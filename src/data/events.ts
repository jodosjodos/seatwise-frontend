import { EventModel } from '@/types/models';

export const mockEvents: EventModel[] = [
  {
    id: "kigali-music-festival",
    title: "Kigali Music Festival 2026",
    category: "concerts",
    date: "Jul 15, 2026",
    time: "18:00 EAT",
    venue: "Kigali Arena, KN 4 Ave",
    price: "From 20,000 RWF",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80",
    isFeatured: true,
    seatsTotal: 10000,
    seatsAvailable: 4800,
    sections: [
      { name: 'VIP', price: '50,000 RWF', selected: true },
      { name: 'Premium', price: '35,000 RWF' },
      { name: 'General', price: '20,000 RWF' }
    ]
  },
  {
    id: "apr-vs-rayon",
    title: "APR FC vs Rayon Sports",
    category: "sports",
    date: "Aug 2, 2026",
    time: "15:00 EAT",
    venue: "Amahoro Stadium",
    price: "From 5,000 RWF",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&q=80",
  },
  {
    id: "rwanda-tech-summit",
    title: "Rwanda Tech Summit 2026",
    category: "conference",
    date: "Sep 10, 2026",
    venue: "Kigali Convention Centre",
    price: "From 50,000 RWF",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80",
  },
  {
    id: "isoko-cultural-night",
    title: "Isoko Cultural Night",
    category: "theatre",
    date: "Oct 3, 2026",
    time: "19:00 EAT",
    venue: "Inema Arts Center",
    price: "From 10,000 RWF",
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=500&q=80",
  },
  {
    id: "kigali-jazz-festival",
    title: "Kigali Jazz Festival",
    category: "concerts",
    date: "Jul 20, 2026",
    time: "19:00 EAT",
    venue: "Serena Hotel",
    price: "15,000 RWF",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&q=80",
    seatsAvailable: 320,
  },
  {
    id: "kigali-marathon",
    title: "Kigali Marathon 2026",
    category: "sports",
    date: "Aug 10, 2026",
    time: "06:00 EAT",
    venue: "City of Kigali",
    price: "8,000 RWF",
    image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=500&q=80",
    seatsAvailable: 2400,
  },
  {
    id: "nyamata-cultural-fest",
    title: "Nyamata Cultural Festival",
    category: "festival",
    date: "Nov 1, 2026",
    venue: "Nyamata · Eastern Province",
    price: "Free",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80",
    seatsAvailable: 5000,
  }
];

export function getFeaturedEvents() {
  return mockEvents.filter(e => e.isFeatured);
}

export function getUpcomingEvents() {
  return mockEvents.filter(e => !e.isFeatured);
}

export function getEventById(id: string) {
  return mockEvents.find(e => e.id === id);
}
