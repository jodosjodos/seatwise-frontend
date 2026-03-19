import { Icons } from '@/ui/Icons';
import { EventCard } from '@/components/events/EventCard';
import { mockEvents, getFeaturedEvents } from '@/data/events';

export default function EventsPage() {
  const featured = getFeaturedEvents()[0];
  const listEvents = mockEvents.filter(e => !e.isFeatured);

  return (
    <div className="max-w-[1280px] mx-auto px-12 py-10 pb-16">
      
      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-white mb-2 leading-tight">All events</h1>
        <p className="text-[14px] text-text-muted">Discover and book seats for events across East Africa — sorted by upcoming date</p>
      </div>

      {/* LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        
        {/* SIDEBAR */}
        <aside className="bg-bg-card border border-border-card rounded-[18px] p-6 lg:sticky lg:top-5">
          <div className="text-[14px] font-extrabold text-white mb-5 flex justify-between items-center">
            Filters <span className="text-[11px] text-primary-green cursor-pointer font-semibold">Clear all</span>
          </div>

          <div className="mb-6">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">Category</div>
            <div className="flex flex-col gap-2">
              {[
                { name: 'All categories', count: null },
                { name: 'Concerts', count: 142 },
                { name: 'Sports', count: 87 },
                { name: 'Theatre', count: 34 }
              ].map((cat, i) => (
                <label key={cat.name} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border-[1.5px] transition-colors ${i < 2 ? 'bg-primary-green border-primary-green' : 'border-border-input group-hover:border-primary-green'}`}>
                      {i < 2 && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#061008" strokeWidth="1.8" strokeLinecap="round"/></svg>}
                    </div>
                    <span className={`text-[13px] ${i < 2 ? 'text-text-muted-light font-medium' : 'text-text-muted'}`}>{cat.name}</span>
                  </div>
                  {cat.count !== null && <div className="text-[10px] text-text-muted-dark bg-bg-pagination px-[7px] py-[2px] rounded-[10px]">{cat.count}</div>}
                </label>
              ))}
            </div>
          </div>

          <hr className="border-t border-border-subtle my-5 border-none h-[1px] bg-border-subtle" />

          <div className="mb-6">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3">Date</div>
            <div className="flex flex-col gap-1.5">
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold bg-primary-bg-light text-primary-green border border-primary-border-light cursor-pointer">Today</button>
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold border border-transparent text-text-muted cursor-pointer hover:text-text-muted-light">This weekend</button>
              <button className="text-left px-3 py-2 rounded-[9px] text-xs font-semibold border border-transparent text-text-muted cursor-pointer hover:text-text-muted-light">This month</button>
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
            <div className="flex flex-wrap items-center gap-2.5">
              <select className="bg-bg-card border border-border-input rounded-[10px] px-3.5 py-2.5 text-xs text-text-muted-light font-sans outline-none cursor-pointer">
                <option>Sort: Date (soonest)</option>
                <option>Sort: Price (low to high)</option>
              </select>
            </div>
          </div>

          <div className="text-[13px] text-text-muted mb-4">Showing <span className="text-white font-bold">{mockEvents.length} events</span> in Kigali · sorted by date</div>

          {/* EVENTS LIST */}
          {featured && (
            <EventCard 
              {...featured}
              layout="wide"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
            {listEvents.map(event => (
              <EventCard 
                key={event.id}
                {...event}
                layout="grid"
              />
            ))}
          </div>

        </main>
      </div>

    </div>
  );
}
