import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icons } from '@/ui/Icons';
import { Badge } from '@/ui/Badge';
import { Button } from '@/ui/Button';
import { EventCard } from '@/components/events/EventCard';
import { getEventById, mockEvents } from '@/data/events';

export default async function EventDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const event = getEventById(params.id);
  
  if (!event) {
    // If not found, gracefully 404
    notFound();
  }

  // Find some related events
  const relatedEvents = mockEvents.filter(e => e.id !== event.id).slice(0, 3);

  return (
    <div className="max-w-[1280px] mx-auto px-12 py-8 pb-16">
      
      {/* BREADCRUMB */}
      <div className="flex items-center gap-2 mb-7">
        <Link href="/" className="text-xs text-text-muted hover:text-primary-green cursor-pointer transition-colors">Home</Link>
        <div className="text-xs text-text-muted-darker">›</div>
        <Link href="/events" className="text-xs text-text-muted hover:text-primary-green cursor-pointer transition-colors">Events</Link>
        <div className="text-xs text-text-muted-darker">›</div>
        <span className="text-xs text-text-muted capitalize hover:text-primary-green cursor-pointer transition-colors">{event.category}</span>
        <div className="text-xs text-text-muted-darker">›</div>
        <span className="text-xs text-text-muted-light">{event.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div>
          {/* HERO IMAGE */}
          <div className="relative rounded-[20px] overflow-hidden mb-7 group">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-[400px] object-cover block"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(8,9,14,0.8)] to-transparent pointer-events-none"></div>
            
            <div className="absolute top-5 left-5 flex gap-2">
              {event.isFeatured && <Badge variant="featured">Featured</Badge>}
              <Badge variant="default" className="capitalize">{event.category}</Badge>
            </div>
            
            <div className="absolute top-5 right-5 flex gap-2">
              <button className="w-9 h-9 bg-[rgba(8,9,14,0.75)] border border-border-input rounded-xl flex items-center justify-center cursor-pointer text-text-muted hover:text-white transition-colors">
                <Icons.Wishlist className="w-[15px] h-[15px]" />
              </button>
            </div>
          </div>

          {/* TITLE & META */}
          <h1 className="text-[32px] font-extrabold text-white tracking-[-0.5px] mb-3 leading-[1.2]">
            {event.title}
          </h1>
          
          <div className="flex flex-wrap gap-5 mb-6">
            <div className="flex items-center gap-[7px]">
              <Icons.Calendar className="text-primary-green w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-white font-bold">{event.date}</strong> {event.time && `· ${event.time}`}
              </div>
            </div>
            <div className="flex items-center gap-[7px]">
              <Icons.Location className="text-primary-green w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-white font-bold">{event.venue.split(',')[0]}</strong>{event.venue.includes(',') && `, ${event.venue.split(',').slice(1).join(',')}`}
              </div>
            </div>
            {event.seatsTotal !== undefined && (
              <div className="flex items-center gap-[7px]">
                <Icons.Capacity className="text-primary-green w-[15px] h-[15px]" />
                <div className="text-[13px] text-text-muted-light">
                  <strong className="text-white font-bold">{event.seatsTotal.toLocaleString()}</strong> capacity
                </div>
              </div>
            )}
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-px bg-border-subtle" />

          {/* ABOUT */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">About this event</h2>
          <p className="text-[14px] text-text-muted-light leading-[1.8] mb-3">
            Join us for {event.title}, one of East Africa&apos;s most anticipated gatherings. This unforgettable experience brings together fans and enthusiasts to enjoy a spectacular program at {event.venue}. 
          </p>
          <div className="flex gap-2 flex-wrap mt-4">
            {['Live', 'Entertaining', event.category].map((tag) => (
              <span key={tag} className="bg-bg-pagination border border-border-input capitalize text-text-muted-light text-[11px] font-semibold px-3 py-1.5 rounded-[20px]">
                {tag}
              </span>
            ))}
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-px bg-border-subtle" />

          {/* RELATED */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">More events you may like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedEvents.map(rel => (
              <EventCard 
                key={rel.id}
                {...rel}
                layout="upcoming"
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - BOOKING CARD */}
        <div className="relative">
          <div className="bg-bg-card border border-border-card rounded-[20px] p-6 sticky top-5">
            <h3 className="text-[16px] font-extrabold text-white mb-1.5">Reserve your seats</h3>
            <p className="text-xs text-text-muted mb-5">Select a section and quantity to continue</p>
            
            <div className="bg-bg-timer border border-border-timer rounded-[10px] px-3.5 py-2.5 flex items-center gap-2 mb-4">
              <span className="text-[11px] text-cat-conf font-semibold">Seats held for only 5 minutes after selection</span>
            </div>

            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-2.5">Choose section</div>
            
            <div className="flex flex-col gap-2 mb-5">
              {(event.sections && event.sections.length > 0) ? (
                event.sections.map((sec, i) => (
                  <div key={i} className={`${sec.selected ? 'bg-primary-bg-light border-primary-green' : 'bg-bg-inner border-border-input'} border-[1.5px] rounded-xl py-3.5 px-4 cursor-pointer flex items-center justify-between`}>
                    <div>
                      <div className="text-[13px] font-bold text-white mb-[3px]">{sec.name}</div>
                      <div className="text-[11px] text-text-muted">Available</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-[16px] font-extrabold ${sec.selected ? 'text-primary-green' : 'text-white'}`}>{sec.price}</div>
                      <div className="text-[10px] text-text-muted">per seat</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-primary-bg-light border-[1.5px] border-primary-green rounded-xl py-3.5 px-4 cursor-pointer flex items-center justify-between">
                  <div>
                    <div className="text-[13px] font-bold text-white mb-[3px]">General Admission</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[16px] font-extrabold text-primary-green">{event.price}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mb-5 mt-5">
              <div className="text-[13px] font-semibold text-text-muted-light">Number of seats</div>
              <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-lg bg-bg-pagination border border-border-input text-white text-[18px] font-bold flex items-center justify-center cursor-pointer hover:border-primary-green">−</button>
                <span className="text-[16px] font-extrabold text-white min-w-[20px] text-center">2</span>
                <button className="w-8 h-8 rounded-lg bg-bg-pagination border border-border-input text-white text-[18px] font-bold flex items-center justify-center cursor-pointer hover:border-primary-green">+</button>
              </div>
            </div>

            <div className="bg-bg-inner rounded-xl p-3.5 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-xs text-text-muted">Section × 2 seats</span>
                <span className="text-xs text-text-muted-light font-semibold">-- RWF</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-xs text-text-muted">Service fee</span>
                <span className="text-xs text-text-muted-light font-semibold">2,000 RWF</span>
              </div>
              <hr className="border-t border-bg-pagination my-2.5 border-none h-px bg-bg-pagination" />
              <div className="flex justify-between items-center mt-1">
                <span className="text-[13px] font-bold text-white">Total</span>
                <span className="text-[16px] font-extrabold text-primary-green">-- RWF</span>
              </div>
            </div>

            <Link href={`/events/${params.id}/seats`}>
              <Button size="lg" className="w-full mb-2.5 py-[15px]! rounded-[13px]!">Choose exact seats on map →</Button>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}
