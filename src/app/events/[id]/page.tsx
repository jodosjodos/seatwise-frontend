import Link from 'next/link';
import { Icons } from '@/ui/Icons';
import { Badge } from '@/ui/Badge';
import { Button } from '@/ui/Button';
import { EventCard } from '@/components/events/EventCard';

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  // In a real app we'd fetch data using params.id
  return (
    <div className="max-w-[1280px] mx-auto px-12 py-8 pb-16">
      
      {/* BREADCRUMB */}
      <div className="flex items-center gap-2 mb-7">
        <Link href="/" className="text-xs text-text-muted hover:text-primary-green cursor-pointer transition-colors">Home</Link>
        <div className="text-xs text-text-muted-darker">›</div>
        <Link href="/events" className="text-xs text-text-muted hover:text-primary-green cursor-pointer transition-colors">Events</Link>
        <div className="text-xs text-text-muted-darker">›</div>
        <span className="text-xs text-text-muted hover:text-primary-green cursor-pointer transition-colors">Concerts</span>
        <div className="text-xs text-text-muted-darker">›</div>
        <span className="text-xs text-text-muted-light">Kigali Music Festival 2026</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div>
          {/* HERO IMAGE */}
          <div className="relative rounded-[20px] overflow-hidden mb-7 group">
            <img 
              src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80" 
              alt="Kigali Music Festival" 
              className="w-full h-[400px] object-cover block"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,9,14,0.8)] to-transparent pointer-events-none"></div>
            
            <div className="absolute top-5 left-5 flex gap-2">
              <Badge variant="featured">Featured</Badge>
              <Badge variant="default">Concerts</Badge>
            </div>
            
            <div className="absolute top-5 right-5 flex gap-2">
              <button className="w-9 h-9 bg-[rgba(8,9,14,0.75)] border border-border-input rounded-xl flex items-center justify-center cursor-pointer text-text-muted hover:text-white transition-colors">
                <Icons.Wishlist className="w-[15px] h-[15px]" />
              </button>
              <button className="w-9 h-9 bg-[rgba(8,9,14,0.75)] border border-border-input rounded-xl flex items-center justify-center cursor-pointer text-text-muted hover:text-white transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke="currentColor" strokeWidth="1.5"/></svg>
              </button>
            </div>
          </div>

          {/* TITLE & META */}
          <h1 className="text-[32px] font-extrabold text-white tracking-[-0.5px] mb-3 leading-[1.2]">
            Kigali Music Festival 2026
          </h1>
          
          <div className="flex flex-wrap gap-5 mb-6">
            <div className="flex items-center gap-[7px]">
              <Icons.Calendar className="text-primary-green w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-white font-bold">July 15, 2026</strong> · 18:00 EAT
              </div>
            </div>
            <div className="flex items-center gap-[7px]">
              <Icons.Location className="text-primary-green w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-white font-bold">Kigali Arena</strong>, KN 4 Ave, Kigali
              </div>
            </div>
            <div className="flex items-center gap-[7px]">
              <Icons.Capacity className="text-primary-green w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-white font-bold">10,000</strong> capacity
              </div>
            </div>
            <div className="flex items-center gap-[7px]">
              <Icons.Star className="text-cat-conf w-[15px] h-[15px]" />
              <div className="text-[13px] text-text-muted-light">
                <strong className="text-cat-conf font-bold">4.8</strong> · 1,240 reviews
              </div>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-[1px] bg-border-subtle" />

          {/* ABOUT */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">About this event</h2>
          <p className="text-[14px] text-text-muted-light leading-[1.8] mb-3">
            The Kigali Music Festival is East Africa&apos;s premier annual music celebration, bringing together local and international artists for three unforgettable days of live performances, cultural exchange, and community celebration at the iconic Kigali Arena.
          </p>
          <p className="text-[14px] text-text-muted-light leading-[1.8] mb-4">
            Featuring artists from Rwanda, Kenya, Uganda, Nigeria, and beyond — this year&apos;s lineup includes Afrobeats, jazz, traditional Rwandan music, and contemporary pop. Gates open at 16:00 EAT. Food and beverages available on-site. All ages welcome.
          </p>
          <div className="flex gap-2 flex-wrap mt-4">
            {['Afrobeats', 'Live music', 'Cultural', '3 days', 'All ages', 'Food & drinks'].map((tag) => (
              <span key={tag} className="bg-bg-pagination border border-border-input text-text-muted-light text-[11px] font-semibold px-3 py-1.5 rounded-[20px]">
                {tag}
              </span>
            ))}
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-[1px] bg-border-subtle" />

          {/* VENUE */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">Venue</h2>
          <div className="bg-bg-card border border-border-card rounded-[16px] p-5">
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <div className="text-[16px] font-bold text-white mb-1">Kigali Arena</div>
                <div className="text-xs text-text-muted mb-3.5">KN 4 Ave, Nyarugenge, Kigali, Rwanda</div>
                
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-bg-inner rounded-[10px] px-3 py-2.5 text-center">
                    <div className="text-[15px] font-extrabold text-primary-green">10,000</div>
                    <div className="text-[9px] text-text-muted mt-0.5">Capacity</div>
                  </div>
                  <div className="bg-bg-inner rounded-[10px] px-3 py-2.5 text-center">
                    <div className="text-[15px] font-extrabold text-primary-green">Stadium</div>
                    <div className="text-[9px] text-text-muted mt-0.5">Layout type</div>
                  </div>
                  <div className="bg-bg-inner rounded-[10px] px-3 py-2.5 text-center">
                    <div className="text-[15px] font-extrabold text-primary-green">Yes</div>
                    <div className="text-[9px] text-text-muted mt-0.5">Accessible</div>
                  </div>
                  <div className="bg-bg-inner rounded-[10px] px-3 py-2.5 text-center">
                    <div className="text-[15px] font-extrabold text-primary-green">3</div>
                    <div className="text-[9px] text-text-muted mt-0.5">Sections</div>
                  </div>
                </div>
              </div>
              
              <div className="w-[160px] h-[120px] bg-bg-inner rounded-xl border border-border-input flex flex-col items-center justify-center gap-1.5 shrink-0 cursor-pointer hover:border-primary-green transition-colors">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(57,211,83,.15)" stroke="#39D353" strokeWidth="1.5"/><circle cx="12" cy="9" r="2.5" fill="#39D353"/></svg>
                <div className="text-[11px] text-primary-green font-bold">View on map</div>
                <div className="text-[9px] text-text-muted">Kigali Arena</div>
              </div>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-[1px] bg-border-subtle" />

          {/* ORGANIZER */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">Organizer</h2>
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-bg-logo flex items-center justify-center text-[18px] font-extrabold text-primary-green shrink-0">
              KE
            </div>
            <div>
              <div className="text-[14px] font-bold text-white">Kigali Events Ltd</div>
              <div className="text-[11px] text-text-muted mt-0.5">Professional event organizer · Est. 2018</div>
              <div className="inline-flex items-center gap-1 bg-primary-bg-light border border-primary-border-light rounded-[20px] px-2 py-0.5 text-[9px] font-bold text-primary-green mt-1.5">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#39D353" strokeWidth="2.5" strokeLinecap="round"/></svg>
                Verified organizer
              </div>
            </div>
            <Button variant="ghost" className="ml-auto text-xs py-[7px] px-4 rounded-[10px]">View profile</Button>
          </div>

          <hr className="border-t border-border-subtle my-7 border-none h-[1px] bg-border-subtle" />

          {/* RELATED */}
          <h2 className="text-[18px] font-extrabold text-white mb-4">More events you may like</h2>
          <div className="grid grid-cols-3 gap-4">
            <EventCard 
              id="ev-99"
              title="Kigali Jazz Festival"
              category="concerts"
              date="Jul 20"
              venue="Serena Hotel"
              price="15,000 RWF"
              image="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80"
              layout="upcoming"
            />
            <EventCard 
              id="ev-100"
              title="Nyamata Cultural Fest"
              category="festival"
              date="Nov 1"
              venue="Nyamata"
              price="Free"
              image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80"
              layout="upcoming"
            />
            <EventCard 
              id="ev-101"
              title="Isoko Cultural Night"
              category="theatre"
              date="Oct 3"
              venue="Inema Arts Center"
              price="10,000 RWF"
              image="https://images.unsplash.com/photo-1503095396549-807759245b35?w=400&q=80"
              layout="upcoming"
            />
          </div>
        </div>

        {/* RIGHT COLUMN - BOOKING CARD */}
        <div className="relative">
          <div className="bg-bg-card border border-border-card rounded-[20px] p-6 sticky top-5">
            <h3 className="text-[16px] font-extrabold text-white mb-1.5">Reserve your seats</h3>
            <p className="text-xs text-text-muted mb-5">Select a section and quantity to continue</p>
            
            <div className="bg-bg-timer border border-border-timer rounded-[10px] px-3.5 py-2.5 flex items-center gap-2 mb-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#EF9F27" strokeWidth="1.5"/><path d="M12 6v6l4 2" stroke="#EF9F27" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span className="text-[11px] text-cat-conf font-semibold">Seats held for only 5 minutes after selection</span>
            </div>

            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-2.5">Choose section</div>
            
            <div className="flex flex-col gap-2 mb-5">
              <div className="bg-primary-bg-light border-[1.5px] border-primary-green rounded-xl py-3.5 px-4 cursor-pointer flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-bold text-white mb-[3px]">VIP</div>
                  <div className="text-[11px] text-text-muted">100 seats available</div>
                </div>
                <div className="text-right">
                  <div className="text-[16px] font-extrabold text-primary-green">50,000 RWF</div>
                  <div className="text-[10px] text-text-muted">per seat</div>
                </div>
              </div>
              <div className="bg-bg-inner border-[1.5px] border-border-input rounded-xl py-3.5 px-4 cursor-pointer flex items-center justify-between hover:border-text-muted">
                <div>
                  <div className="text-[13px] font-bold text-white mb-[3px]">Premium</div>
                  <div className="text-[11px] text-text-muted">320 seats available</div>
                </div>
                <div className="text-right">
                  <div className="text-[16px] font-extrabold text-white">35,000 RWF</div>
                  <div className="text-[10px] text-text-muted">per seat</div>
                </div>
              </div>
              <div className="bg-bg-inner border-[1.5px] border-border-input rounded-xl py-3.5 px-4 cursor-pointer flex items-center justify-between hover:border-text-muted">
                <div>
                  <div className="text-[13px] font-bold text-white mb-[3px]">General admission</div>
                  <div className="text-[11px] text-text-muted">4,380 seats available</div>
                </div>
                <div className="text-right">
                  <div className="text-[16px] font-extrabold text-white">20,000 RWF</div>
                  <div className="text-[10px] text-text-muted">per seat</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-5">
              <div className="text-[13px] font-semibold text-text-muted-light">Number of seats</div>
              <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-lg bg-bg-pagination border border-border-input text-white text-[18px] font-bold flex items-center justify-center cursor-pointer hover:border-primary-green">−</button>
                <span className="text-[16px] font-extrabold text-white min-w-[20px] text-center">2</span>
                <button className="w-8 h-8 rounded-lg bg-bg-pagination border border-border-input text-white text-[18px] font-bold flex items-center justify-center cursor-pointer hover:border-primary-green">+</button>
              </div>
            </div>

            <div className="bg-bg-inner rounded-xl p-3.5 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-xs text-text-muted">VIP × 2 seats</span>
                <span className="text-xs text-text-muted-light font-semibold">100,000 RWF</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-xs text-text-muted">Service fee</span>
                <span className="text-xs text-text-muted-light font-semibold">2,000 RWF</span>
              </div>
              <hr className="border-t border-bg-pagination my-2.5 border-none h-[1px] bg-bg-pagination" />
              <div className="flex justify-between items-center mt-1">
                <span className="text-[13px] font-bold text-white">Total</span>
                <span className="text-[16px] font-extrabold text-primary-green">102,000 RWF</span>
              </div>
            </div>

            <Link href={`/events/${params.id}/seats`}>
              <Button size="lg" className="w-full mb-2.5 !py-[15px] !rounded-[13px]">Choose seats on map →</Button>
            </Link>
            
            <Link href={`/events/${params.id}/seats`}>
              <button className="w-full bg-transparent text-primary-green text-[13px] font-bold py-3 rounded-[13px] border-[1.5px] border-primary-green cursor-pointer hover:bg-primary-bg-light transition-colors">
                View full seat map
              </button>
            </Link>

            <div className="flex items-center justify-center gap-1.5 mt-3">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V6l-8-4z" stroke="#3A3A52" strokeWidth="1.5"/></svg>
              <span className="text-[11px] text-text-muted-dark">Secured by SSL · Pay with MTN MoMo or Airtel Money</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
