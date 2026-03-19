"use client";

import { useState } from 'react';
import { Button } from '@/ui/Button';
import { Icons } from '@/ui/Icons';
import { Badge } from '@/ui/Badge';
import { EventCard } from '@/components/events/EventCard';
import { mockEvents } from '@/data/events';
import Link from 'next/link';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter events based on the active category
  const filteredEvents = mockEvents.filter(e => 
    selectedCategory === 'all' || e.category === selectedCategory
  );

  const featuredEvent = filteredEvents.find(e => e.isFeatured);
  // Get other featured/top events for the small side list
  const otherFeatured = filteredEvents.filter(e => e.id !== featuredEvent?.id).slice(0, 3);
  // Get the rest of the events for the upcoming list
  const upcomingEvents = filteredEvents.filter(e => e.id !== featuredEvent?.id && !otherFeatured.find(of => of.id === e.id)).slice(0, 6);

  const categories = [
    { id: 'all', label: 'All events', emoji: '' },
    { id: 'concerts', label: 'Concerts', emoji: '🎵 ' },
    { id: 'sports', label: 'Sports', emoji: '⚽ ' },
    { id: 'theatre', label: 'Theatre', emoji: '🎭 ' },
    { id: 'conference', label: 'Conference', emoji: '💼 ' },
    { id: 'festival', label: 'Festivals', emoji: '🎉 ' },
  ];

  return (
    <div className="w-full">
      {/* HERO */}
      <section className="max-w-[1280px] mx-auto px-12 pt-20 pb-15 grid grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-[7px] bg-primary-bg-light border border-primary-border-light rounded-[20px] px-3.5 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 bg-primary-green rounded-full" />
            <div className="text-[11px] font-bold text-primary-green">East Africa&apos;s #1 event ticketing platform</div>
          </div>
          <h1 className="text-[52px] font-extrabold leading-[1.08] tracking-[-2px] text-white mb-5 transition-transform hover:scale-[1.01] duration-500 origin-left">
            Your seat.<br />Your <span className="text-primary-green">event.</span><br />Your moment.
          </h1>
          <p className="text-[16px] text-text-muted leading-[1.7] mb-9 max-w-[460px]">
            Discover and book seats for concerts, sports, theatre, and conferences across Rwanda, Kenya, and Uganda. Pay instantly with MTN MoMo or Airtel Money.
          </p>
          <div className="bg-bg-card border-[1.5px] border-border-input rounded-[14px] p-1.5 pl-4 flex items-center gap-3 max-w-[480px] mb-7 transition-all focus-within:border-primary-green focus-within:shadow-[0_0_15px_rgba(57,211,83,0.1)]">
            <Icons.Search className="text-text-muted-dark" />
            <input 
              type="text" 
              placeholder="Search events, venues, artists..."
              className="bg-transparent border-none outline-none text-[14px] text-white font-sans flex-1 placeholder:text-text-muted-dark"
            />
            <Button className="py-[10px] px-5 rounded-[10px] text-[13px] whitespace-nowrap hover:scale-105 active:scale-95 transition-transform">Search</Button>
          </div>
          <div className="flex gap-7">
            <div>
              <div className="text-[22px] font-extrabold text-white">500+</div>
              <div className="text-[11px] text-text-muted mt-px">Events listed</div>
            </div>
            <div className="w-px bg-border-subtle" />
            <div>
              <div className="text-[22px] font-extrabold text-white">120K+</div>
              <div className="text-[11px] text-text-muted mt-px">Tickets sold</div>
            </div>
            <div className="w-px bg-border-subtle" />
            <div>
              <div className="text-[22px] font-extrabold text-white">3</div>
              <div className="text-[11px] text-text-muted mt-px">Countries</div>
            </div>
          </div>
        </div>
        <Link href={`/events/${featuredEvent?.id || mockEvents[0].id}`} className="relative group perspective-1000 block cursor-pointer">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-10px_rgba(57,211,83,0.2)] rounded-[22px]">
            <img 
              src={featuredEvent?.image || mockEvents[0].image}
              alt="featured"
              className="w-full h-[360px] object-cover rounded-[22px] block"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(8,9,14,0.6)] to-transparent rounded-[22px]"></div>
            <div className="absolute bottom-4 left-4 bg-[rgba(8,9,14,0.85)] backdrop-blur-md border border-border-input rounded-[14px] px-[18px] py-[14px] transition-transform duration-500 group-hover:translate-y-[-5px]">
              <div className="text-[13px] font-bold text-white mb-0.5">{featuredEvent?.title || mockEvents[0].title}</div>
              <div className="text-[11px] text-text-muted mb-2">{featuredEvent?.venue?.split(',')[0]} · {featuredEvent?.date?.split(',')[0]} · {featuredEvent?.time}</div>
              <div className="text-[15px] font-extrabold text-primary-green">{featuredEvent?.price || 'From 20,000 RWF'}</div>
            </div>
            <Badge variant="featured" className="absolute top-[18px] right-[18px] shadow-lg">Featured</Badge>
          </div>
        </Link>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-[1280px] mx-auto px-12 pb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-white">Browse by category</h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-[18px] py-2 rounded-[20px] text-xs font-bold border transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id 
                  ? 'border-primary-green bg-primary-green text-[#061008] shadow-[0_4px_12px_rgba(57,211,83,0.3)] scale-105' 
                  : 'border-border-input bg-transparent text-text-muted hover:border-primary-green hover:text-primary-green hover:bg-primary-bg-light hover:-translate-y-0.5'
              }`}
            >
              {cat.emoji}{cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      {featuredEvent && (
        <section className="max-w-[1280px] mx-auto px-12 pb-14 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[22px] font-extrabold text-white">Featured events</h2>
            <Link href="/events" className="text-[13px] font-semibold text-primary-green underline cursor-pointer hover:text-primary-green-hover transition-colors">View all →</Link>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <EventCard 
              {...featuredEvent}
              layout="featured"
            />
            {otherFeatured.length > 0 && (
              <div className="flex flex-col gap-5">
                {otherFeatured.map(event => (
                  <EventCard 
                    key={event.id}
                    {...event}
                    layout="small"
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* UPCOMING EVENTS */}
      {upcomingEvents.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-12 pb-14 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 ease-out fill-mode-both">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[22px] font-extrabold text-white">Upcoming {selectedCategory !== 'all' ? selectedCategory : 'events'}</h2>
            <Link href="/events" className="text-[13px] font-semibold underline text-primary-green cursor-pointer hover:text-primary-green-hover transition-colors">View all →</Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {upcomingEvents.map(event => (
              <EventCard 
                key={event.id}
                {...event}
                layout="upcoming"
              />
            ))}
          </div>
        </section>
      )}
      
      {/* NO RESULTS FALLBACK */}
      {filteredEvents.length === 0 && (
        <section className="max-w-[1280px] mx-auto px-12 pb-14 py-8 animate-in fade-in">
          <div className="bg-bg-inner border border-dashed border-border-input rounded-[20px] p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-bg-card border border-border-card rounded-2xl flex items-center justify-center mb-4 text-text-muted-light">
              <Icons.Search className="w-6 h-6" />
            </div>
            <h3 className="text-[18px] font-bold text-white mb-2">No events found</h3>
            <p className="text-[14px] text-text-muted mb-5">We couldn&apos;t find any events matching the selected category.</p>
            <Button variant="outline" onClick={() => setSelectedCategory('all')}>Clear filters</Button>
          </div>
        </section>
      )}

      {/* PAYMENT TRUST BANNER */}
      <section className="max-w-[1280px] mx-auto px-12 pb-14">
        <div className="bg-bg-card border border-border-card rounded-[18px] px-10 py-8 flex items-center justify-between flex-wrap gap-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-shadow duration-500">
          <div>
            <div className="text-[20px] font-extrabold text-white mb-1.5">Pay the way you know</div>
            <div className="text-[13px] text-text-muted">Instant checkout with East Africa&apos;s most trusted mobile money providers</div>
          </div>
          <div className="flex gap-3.5 items-center">
            <div className="bg-bg-inner border border-border-input rounded-xl px-5 py-3 text-center transition-transform hover:scale-105 duration-300">
              <div className="text-[14px] font-extrabold text-mtn-yellow">MTN</div>
              <div className="text-[10px] text-text-muted mt-0.5">Mobile Money</div>
            </div>
            <div className="bg-bg-inner border border-border-input rounded-xl px-5 py-3 text-center transition-transform hover:scale-105 duration-300">
              <div className="text-[14px] font-extrabold text-airtel-red">Airtel</div>
              <div className="text-[10px] text-text-muted mt-0.5">Money</div>
            </div>
            <div className="bg-bg-inner border border-border-input rounded-xl px-5 py-3 flex items-center gap-2">
              <Icons.Shield className="text-primary-green w-4 h-4" />
              <div>
                <div className="text-[11px] font-bold text-white">Secured</div>
                <div className="text-[9px] text-text-muted">SSL / TLS 1.3</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
