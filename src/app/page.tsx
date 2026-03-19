import { Button } from '@/ui/Button';
import { Icons } from '@/ui/Icons';
import { Badge } from '@/ui/Badge';
import { EventCard } from '@/components/events/EventCard';

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO */}
      <section className="max-w-[1280px] mx-auto px-12 pt-20 pb-15 grid grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-[7px] bg-primary-bg-light border border-primary-border-light rounded-[20px] px-3.5 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 bg-primary-green rounded-full" />
            <div className="text-[11px] font-bold text-primary-green">East Africa&apos;s #1 event ticketing platform</div>
          </div>
          <h1 className="text-[52px] font-extrabold leading-[1.08] tracking-[-2px] text-white mb-5">
            Your seat.<br />Your <span className="text-primary-green">event.</span><br />Your moment.
          </h1>
          <p className="text-[16px] text-text-muted leading-[1.7] mb-9 max-w-[460px]">
            Discover and book seats for concerts, sports, theatre, and conferences across Rwanda, Kenya, and Uganda. Pay instantly with MTN MoMo or Airtel Money.
          </p>
          <div className="bg-bg-card border-[1.5px] border-border-input rounded-[14px] p-1.5 pl-4 flex items-center gap-3 max-w-[480px] mb-7">
            <Icons.Search className="text-text-muted-dark" />
            <input 
              type="text" 
              placeholder="Search events, venues, artists..."
              className="bg-transparent border-none outline-none text-[14px] text-white font-sans flex-1 placeholder:text-text-muted-dark"
            />
            <Button className="py-[10px] px-5 rounded-[10px] text-[13px] whitespace-nowrap">Search</Button>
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
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80" 
            alt="festival"
            className="w-full h-[360px] object-cover rounded-[22px] block"
          />
          <div className="absolute bottom-4 left-4 bg-[rgba(8,9,14,0.85)] backdrop-blur-md border border-border-input rounded-[14px] px-[18px] py-[14px]">
            <div className="text-[13px] font-bold text-white mb-0.5">Kigali Music Festival 2026</div>
            <div className="text-[11px] text-text-muted mb-2">Kigali Arena · Jul 15 · 18:00 EAT</div>
            <div className="text-[15px] font-extrabold text-primary-green">From 20,000 RWF</div>
          </div>
          <Badge variant="featured" className="absolute top-[18px] right-[18px]">Featured</Badge>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-[1280px] mx-auto px-12 pb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-white">Browse by category</h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-primary-green bg-primary-green text-[#061008] cursor-pointer">All events</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">🎵 Concerts</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">⚽ Sports</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">🎭 Theatre</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">💼 Conference</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">🎉 Festivals</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">🎤 Comedy</button>
          <button className="px-[18px] py-2 rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">🎨 Art & culture</button>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="max-w-[1280px] mx-auto px-12 pb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-white">Featured events</h2>
          <div className="text-[13px] font-semibold text-primary-green cursor-pointer">View all →</div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <EventCard 
            id="ev-1"
            title="Kigali Music Festival 2026"
            category="concerts"
            date="Jul 15, 2026"
            time="18:00 EAT"
            venue="Kigali Arena, KN 4 Ave"
            price="From 20,000 RWF"
            image="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80"
            isFeatured
            layout="featured"
            seats={4800}
            sections={[
              { name: 'VIP', price: '50,000 RWF', selected: true },
              { name: 'Premium', price: '35,000 RWF' },
              { name: 'General', price: '20,000 RWF' }
            ]}
          />
          <div className="flex flex-col gap-5">
            <EventCard 
              id="ev-2"
              title="APR FC vs Rayon Sports"
              category="sports"
              date="Aug 2, 2026"
              venue="Amahoro Stadium"
              price="From 5,000 RWF"
              image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=300&q=80"
              layout="small"
            />
            <EventCard 
              id="ev-3"
              title="Rwanda Tech Summit 2026"
              category="conference"
              date="Sep 10"
              venue="Kigali Convention Centre"
              price="From 50,000 RWF"
              image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&q=80"
              layout="small"
            />
            <EventCard 
              id="ev-4"
              title="Isoko Cultural Night"
              category="theatre"
              date="Oct 3, 2026"
              venue="Inema Arts Center"
              price="From 10,000 RWF"
              image="https://images.unsplash.com/photo-1503095396549-807759245b35?w=300&q=80"
              layout="small"
            />
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="max-w-[1280px] mx-auto px-12 pb-14">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-white">Upcoming events</h2>
          <div className="text-[13px] font-semibold text-primary-green cursor-pointer">View all →</div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <EventCard 
            id="ev-5"
            title="Kigali Jazz Festival"
            category="concerts"
            date="Jul 15"
            time="19:00 EAT"
            venue="Kigali Serena Hotel"
            price="15,000 RWF"
            image="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&q=80"
            layout="upcoming"
            seats={320}
          />
          <EventCard 
            id="ev-6"
            title="Kigali Marathon 2026"
            category="sports"
            date="Aug 10"
            time="06:00 EAT"
            venue="City of Kigali"
            price="8,000 RWF"
            image="https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=500&q=80"
            layout="upcoming"
            seats={2400}
          />
          <EventCard 
            id="ev-7"
            title="Nyamata Cultural Festival"
            category="festival"
            date="Sep 5"
            venue="Nyamata · Eastern Province"
            price="Free"
            image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80"
            layout="upcoming"
            seats={5000} /* > 1000 handles Open logic inside EventCard */
          />
        </div>
      </section>

      {/* PAYMENT TRUST BANNER */}
      <section className="max-w-[1280px] mx-auto px-12 pb-14">
        <div className="bg-bg-card border border-border-card rounded-[18px] px-10 py-8 flex items-center justify-between flex-wrap gap-6">
          <div>
            <div className="text-[20px] font-extrabold text-white mb-1.5">Pay the way you know</div>
            <div className="text-[13px] text-text-muted">Instant checkout with East Africa&apos;s most trusted mobile money providers</div>
          </div>
          <div className="flex gap-3.5 items-center">
            <div className="bg-bg-inner border border-border-input rounded-xl px-5 py-3 text-center">
              <div className="text-[14px] font-extrabold text-mtn-yellow">MTN</div>
              <div className="text-[10px] text-text-muted mt-0.5">Mobile Money</div>
            </div>
            <div className="bg-bg-inner border border-border-input rounded-xl px-5 py-3 text-center">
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
