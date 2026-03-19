import { Icons } from '@/ui/Icons';
import { EventCard } from '@/components/events/EventCard';

export default function EventsPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-12 py-10 pb-16">
      
      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-white mb-2 leading-tight">All events</h1>
        <p className="text-[14px] text-text-muted">Discover and book seats for events across East Africa — sorted by upcoming date</p>
      </div>

      {/* LAYOUT */}
      <div className="grid grid-cols-[260px_1fr] gap-8 items-start">
        
        {/* SIDEBAR */}
        <aside className="bg-bg-card border border-border-card rounded-[18px] p-6">
          <div className="text-[14px] font-extrabold text-white mb-5 flex justify-between items-center">
            Filters <span className="text-[11px] text-primary-green cursor-pointer font-semibold">Clear all</span>
          </div>

          <div className="mb-6">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">Category</div>
            <div className="flex flex-col gap-2">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary-green border border-primary-green flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#061008" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </div>
                  <span className="text-[13px] text-text-muted-light">All categories</span>
                </div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary-green border border-primary-green flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#061008" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </div>
                  <span className="text-[13px] text-text-muted-light">Concerts</span>
                </div>
                <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">142</div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-[1.5px] border-border-input flex shrink-0"></div>
                  <span className="text-[13px] text-text-muted-light">Sports</span>
                </div>
                <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">87</div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-[1.5px] border-border-input flex shrink-0"></div>
                  <span className="text-[13px] text-text-muted-light">Theatre</span>
                </div>
                <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">34</div>
              </label>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-5 border-none h-[1px] bg-border-subtle" />

          <div className="mb-6">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">Date</div>
            <div className="flex flex-col gap-1.5">
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold bg-primary-bg-light text-primary-green border border-primary-border-light cursor-pointer">Today</button>
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold border border-transparent text-text-muted cursor-pointer hover:text-text-muted-light">This weekend</button>
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold border border-transparent text-text-muted cursor-pointer hover:text-text-muted-light">This month</button>
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold border border-transparent text-text-muted cursor-pointer hover:text-text-muted-light">Next month</button>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-5 border-none h-[1px] bg-border-subtle" />

          <div className="mb-6">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">Price range (RWF)</div>
            <div className="mt-2">
              <div className="flex justify-between mb-2">
                <span className="text-xs font-bold text-primary-green">0 RWF</span>
                <span className="text-xs font-bold text-primary-green">100,000 RWF</span>
              </div>
              <div className="h-1 bg-bg-pagination rounded-sm relative my-2">
                <div className="absolute left-[10%] right-[25%] h-full bg-primary-green rounded-sm"></div>
                <div className="absolute w-[14px] h-[14px] bg-primary-green rounded-full top-1/2 -translate-y-1/2 cursor-pointer" style={{ left: 'calc(10% - 7px)' }}></div>
                <div className="absolute w-[14px] h-[14px] bg-primary-green rounded-full top-1/2 -translate-y-1/2 cursor-pointer" style={{ left: 'calc(75% - 7px)' }}></div>
              </div>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-5 border-none h-[1px] bg-border-subtle" />

          <div>
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">City</div>
            <div className="flex flex-col gap-2">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary-green border border-primary-green flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#061008" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </div>
                  <span className="text-[13px] text-text-muted-light">Kigali</span>
                </div>
                <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">310</div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-[1.5px] border-border-input flex shrink-0"></div>
                  <span className="text-[13px] text-text-muted-light">Nairobi</span>
                </div>
                <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">128</div>
              </label>
            </div>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main>
          
          {/* TOOLBAR */}
          <div className="flex items-center justify-between mb-6 gap-4">
            <div className="bg-bg-card border-[1.5px] border-border-input rounded-xl px-4 py-2.5 flex items-center gap-2.5 flex-1 max-w-[400px]">
              <Icons.Search className="text-text-muted-dark w-[15px] h-[15px]" />
              <input 
                type="text" 
                placeholder="Search events, artists, venues..."
                className="bg-transparent border-none outline-none text-[13px] text-white w-full placeholder:text-text-muted-dark font-sans"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <select className="bg-bg-card border border-border-input rounded-[10px] px-3.5 py-2.5 text-xs text-text-muted-light font-sans outline-none cursor-pointer">
                <option>Sort: Date (soonest)</option>
                <option>Sort: Price (low to high)</option>
                <option>Sort: Price (high to low)</option>
                <option>Sort: Most popular</option>
              </select>
              <div className="flex bg-bg-card border border-border-input rounded-[10px] overflow-hidden">
                <button className="px-3 py-[9px] cursor-pointer border-none bg-bg-pagination">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="#39D353" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="#39D353" strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="#39D353" strokeWidth="1.8"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="#39D353" strokeWidth="1.8"/></svg>
                </button>
                <button className="px-3 py-[9px] cursor-pointer border-none bg-transparent">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="#6B6B88" strokeWidth="2" strokeLinecap="round"/></svg>
                </button>
              </div>
            </div>
          </div>

          {/* CHIPS */}
          <div className="flex gap-2 flex-wrap mb-5">
            <button className="px-4 py-[7px] rounded-[20px] text-xs font-bold border border-primary-green bg-primary-green text-[#061008] cursor-pointer">All</button>
            <button className="px-4 py-[7px] rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">Concerts</button>
            <button className="px-4 py-[7px] rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">Sports</button>
            <button className="px-4 py-[7px] rounded-[20px] text-xs font-bold border border-border-input bg-transparent text-text-muted cursor-pointer hover:border-primary-green hover:text-primary-green">Theatre</button>
          </div>

          <div className="text-[13px] text-text-muted mb-4">Showing <span className="text-white font-bold">560 events</span> in Kigali · sorted by date</div>

          {/* EVENTS LIST */}
          <EventCard 
            id="featured-wide"
            layout="wide"
            title="Kigali Music Festival 2026"
            category="concerts"
            date="Jul 15, 2026"
            time="18:00 EAT"
            venue="Kigali Arena, KN 4 Ave"
            price="From 20,000 RWF"
            image="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=560&q=80"
            isFeatured
            seats={4800}
            sections={[
              { name: 'VIP', price: '50,000 RWF', selected: true },
              { name: 'Premium', price: '35,000 RWF' },
              { name: 'General', price: '20,000 RWF' }
            ]}
          />

          <div className="grid grid-cols-2 gap-[18px]">
            <EventCard 
              id="ev-10"
              title="APR FC vs Rayon Sports"
              category="sports"
              date="Aug 2, 2026"
              time="15:00 EAT"
              venue="Amahoro Stadium"
              price="From 5,000 RWF"
              image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&q=80"
            />
            <EventCard 
              id="ev-11"
              title="Rwanda Tech Summit 2026"
              category="conference"
              date="Sep 10, 2026"
              venue="Kigali Convention Centre"
              price="From 50,000 RWF"
              image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80"
            />
            <EventCard 
              id="ev-12"
              title="Isoko Cultural Night"
              category="theatre"
              date="Oct 3, 2026"
              time="19:00 EAT"
              venue="Inema Arts Center"
              price="From 10,000 RWF"
              image="https://images.unsplash.com/photo-1503095396549-807759245b35?w=500&q=80"
            />
            <EventCard 
              id="ev-13"
              title="Nyamata Cultural Festival"
              category="festival"
              date="Nov 1, 2026"
              venue="Nyamata · Eastern Province"
              price="Free"
              image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80"
            />
          </div>

          {/* PAGINATION */}
          <div className="flex items-center justify-center gap-[6px] mt-8">
            <button className="w-9 h-9 rounded-[9px] flex flex-shrink-0 items-center justify-center text-[13px] font-bold cursor-pointer border border-border-input text-text-muted bg-transparent hover:border-primary-green hover:text-primary-green">←</button>
            <button className="w-9 h-9 rounded-[9px] flex flex-shrink-0 items-center justify-center text-[13px] font-bold cursor-pointer border border-primary-green text-[#061008] bg-primary-green">1</button>
            <button className="w-9 h-9 rounded-[9px] flex flex-shrink-0 items-center justify-center text-[13px] font-bold cursor-pointer border border-border-input text-text-muted bg-transparent hover:border-primary-green hover:text-primary-green">2</button>
            <button className="w-9 h-9 rounded-[9px] flex flex-shrink-0 items-center justify-center text-[13px] font-bold cursor-pointer border border-border-input text-text-muted bg-transparent hover:border-primary-green hover:text-primary-green">3</button>
            <div className="w-auto px-2.5 h-9 rounded-[9px] flex items-center justify-center text-[13px] border border-border-input text-text-muted bg-transparent">...</div>
            <button className="w-9 h-9 rounded-[9px] flex items-center justify-center text-[13px] font-bold cursor-pointer border border-border-input text-text-muted bg-transparent hover:border-primary-green hover:text-primary-green">24</button>
            <button className="w-9 h-9 rounded-[9px] flex flex-shrink-0 items-center justify-center text-[13px] font-bold cursor-pointer border border-border-input text-text-muted bg-transparent hover:border-primary-green hover:text-primary-green">→</button>
          </div>

        </main>
      </div>

    </div>
  );
}
