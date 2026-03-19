"use client";

import Link from 'next/link';
import { use } from 'react';

export default function SeatMapPage(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  // Array lengths for loops
  const renderSeats = (count: number, classes: string[]) => {
    return Array(count).fill(0).map((_, i) => (
      <div key={i} className={`w-[22px] h-[22px] rounded-[5px] shrink-0 transition-transform ${classes[i] || classes[0]}`}></div>
    ));
  };

  return (
    <div className="max-w-[1400px] mx-auto px-12 py-7 pb-12">
      
      {/* TOP BAR */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-3.5">
          <Link href={`/events/${params.id}`} className="flex items-center gap-[6px] text-[13px] text-text-muted font-semibold cursor-pointer hover:text-primary-green">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            Back to event
          </Link>
          <div className="bg-bg-card border border-border-card rounded-[10px] px-4 py-2">
            <div className="text-[13px] font-bold text-white leading-tight">Kigali Music Festival 2026</div>
            <div className="text-[10px] text-text-muted mt-px">Kigali Arena · Jul 15, 2026 · 18:00 EAT · VIP section selected</div>
          </div>
        </div>
        
        <div className="bg-bg-timer border border-border-timer rounded-xl px-[18px] py-2.5 flex items-center gap-2.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#EF9F27" strokeWidth="1.5"/><path d="M12 6v6l4 2" stroke="#EF9F27" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <span className="text-[11px] text-cat-conf font-semibold">Reservation expires in</span>
          <span className="text-[22px] font-extrabold text-cat-conf tracking-[-0.5px]" style={{ fontVariantNumeric: 'tabular-nums' }}>04:47</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_300px] gap-5 items-start">
        
        {/* LEFT PANEL: SECTIONS */}
        <aside className="bg-bg-card border border-border-card rounded-2xl p-[18px]">
          <div className="text-[12px] font-bold text-text-muted uppercase tracking-[0.1em] mb-3.5">Sections</div>
          
          <button className="w-full bg-primary-bg-light border-[1.5px] border-primary-green rounded-[11px] p-3 mb-2 text-left cursor-pointer">
            <div className="text-[13px] font-bold text-primary-green mb-[3px]">VIP</div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-extrabold text-primary-green">50,000 RWF</span>
              <span className="text-[10px] text-text-muted">100 left</span>
            </div>
          </button>
          
          <button className="w-full bg-bg-inner border-[1.5px] border-border-input rounded-[11px] p-3 mb-2 text-left cursor-pointer hover:border-text-muted">
            <div className="text-[13px] font-bold text-white mb-[3px]">Premium</div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-extrabold text-text-muted-light">35,000 RWF</span>
              <span className="text-[10px] text-text-muted">320 left</span>
            </div>
          </button>

          <button className="w-full bg-bg-inner border-[1.5px] border-border-input rounded-[11px] p-3 text-left cursor-pointer hover:border-text-muted">
            <div className="text-[13px] font-bold text-white mb-[3px]">General</div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-extrabold text-text-muted-light">20,000 RWF</span>
              <span className="text-[10px] text-text-muted">4,380 left</span>
            </div>
          </button>

          <hr className="border-t border-border-subtle my-3.5 border-none h-[1px] bg-border-subtle" />

          <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.1em] mb-2.5">Seat status</div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded bg-bg-seat-avail border-[1.5px] border-primary-green shrink-0"></div>
              <span className="text-xs text-text-muted-light">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded bg-primary-green shrink-0"></div>
              <span className="text-xs text-text-muted-light">Selected by you</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded bg-bg-seat-locked border-[1.5px] border-cat-conf shrink-0"></div>
              <span className="text-xs text-text-muted-light">Locked — other user</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[18px] h-[18px] rounded bg-bg-seat-sold border-[1.5px] border-border-input shrink-0"></div>
              <span className="text-xs text-text-muted-light">Sold</span>
            </div>
          </div>

          <hr className="border-t border-border-subtle my-3.5 border-none h-px bg-border-subtle" />
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2.5">Zoom</div>
          <div className="flex gap-1.5 mt-3.5">
            <button className="flex-1 bg-bg-inner border border-border-input rounded-lg py-[7px] text-center text-base font-bold text-text-muted-light cursor-pointer hover:bg-border-input">−</button>
            <button className="flex-1 bg-bg-inner border border-border-input rounded-lg py-[7px] text-center text-[11px] font-bold text-primary-green cursor-pointer">100%</button>
            <button className="flex-1 bg-bg-inner border border-border-input rounded-lg py-[7px] text-center text-base font-bold text-text-muted-light cursor-pointer hover:bg-border-input">+</button>
          </div>
        </aside>

        {/* MIDDLE: MAP AREA */}
        <section className="bg-bg-card border border-border-card rounded-2xl p-6 overflow-hidden">
          <div className="bg-bg-logo border border-primary-green rounded-lg p-2.5 text-center mb-7 w-[60%] mx-auto">
            <span className="text-[11px] font-bold text-primary-green tracking-[0.1em] uppercase">— Stage —</span>
          </div>

          {/* VIP */}
          <div className="flex items-center gap-2 mb-2.5">
            <div className="flex-1 h-px bg-border-subtle"></div>
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">VIP section · 50,000 RWF per seat</div>
            <div className="flex-1 h-px bg-border-subtle"></div>
          </div>

          <div className="mb-5 overflow-auto pb-4">
            <div className="flex items-center gap-[5px] mb-1.5 pl-[23px]">
              {[1,2,3,4,5].map(i => <div key={i} className="w-[22px] text-center text-[9px] text-text-muted-dark font-semibold shrink-0">{i}</div>)}
              <div className="w-[12px] shrink-0"></div>
              {[6,7,8,9,10].map(i => <div key={i} className="w-[22px] text-center text-[9px] text-text-muted-dark font-semibold shrink-0">{i}</div>)}
              <div className="w-[12px] shrink-0"></div>
              {[11,12,13,14,15].map(i => <div key={i} className="w-[22px] text-center text-[9px] text-text-muted-dark font-semibold shrink-0">{i}</div>)}
            </div>
            
            <div className="flex items-center gap-[5px] mb-[5px] min-w-max">
              <div className="w-[18px] text-[10px] font-bold text-text-muted-dark text-center shrink-0">A</div>
              {renderSeats(5, ['bg-bg-seat-avail border-1.5 border-primary-green hover:scale-115 cursor-pointer', 'bg-bg-seat-avail border-1.5 border-primary-green hover:scale-115 cursor-pointer', 'bg-primary-green border-1.5 border-primary-green hover:scale-115 cursor-pointer', 'bg-bg-seat-avail border-1.5 border-primary-green hover:scale-115 cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-locked border-[1.5px] border-cat-conf cursor-not-allowed', 'bg-bg-seat-locked border-[1.5px] border-cat-conf cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
            </div>

            <div className="flex items-center gap-[5px] mb-[5px] min-w-max">
              <div className="w-[18px] text-[10px] font-bold text-text-muted-dark text-center shrink-0">B</div>
              {renderSeats(5, ['bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-locked border-[1.5px] border-cat-conf cursor-not-allowed'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-primary-green border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-locked border-[1.5px] border-cat-conf cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed'])}
            </div>

            <div className="flex items-center gap-[5px] min-w-max">
              <div className="w-[18px] text-[10px] font-bold text-text-muted-dark text-center shrink-0">C</div>
              {renderSeats(5, ['bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-locked border-[1.5px] border-cat-conf cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
              <div className="w-[12px] shrink-0"></div>
              {renderSeats(5, ['bg-bg-seat-sold border-[1.5px] border-border-input cursor-not-allowed', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer', 'bg-bg-seat-avail border-[1.5px] border-primary-green hover:scale-[1.15] cursor-pointer'])}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between">
            <div className="text-[12px] text-text-muted">Click any <span className="text-primary-green font-bold">green seat</span> to select · Click again to deselect</div>
            <div className="text-[12px] text-text-muted">Showing <span className="text-white font-bold">VIP + Premium + General</span> · Rows A–J</div>
          </div>
        </section>

        {/* RIGHT PANEL: ORDER */}
        <aside className="bg-bg-card border border-border-card rounded-2xl p-5">
          <div className="text-[15px] font-extrabold text-white mb-1">
            Selected seats <span className="bg-primary-green text-[#061008] text-[10px] font-extrabold px-2 py-0.5 rounded-[20px] ml-2">2</span>
          </div>
          <div className="text-[11px] text-text-muted mb-4">Max 6 seats per booking</div>

          <div className="flex flex-col gap-2 mb-4">
            <div className="bg-bg-seat-tag border border-border-seat-tag rounded-[10px] p-2.5 px-3 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="text-[12px] font-bold text-white">Seat A3</div>
                <div className="text-[10px] text-text-muted">VIP · Row A</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-[13px] font-extrabold text-primary-green">50,000 RWF</div>
                <div className="w-[22px] h-[22px] bg-border-subtle rounded-md flex items-center justify-center cursor-pointer shrink-0">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="#6B6B88" strokeWidth="2" strokeLinecap="round"/></svg>
                </div>
              </div>
            </div>
            
            <div className="bg-bg-seat-tag border border-border-seat-tag rounded-[10px] p-2.5 px-3 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="text-[12px] font-bold text-white">Seat B7</div>
                <div className="text-[10px] text-text-muted">VIP · Row B</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-[13px] font-extrabold text-primary-green">50,000 RWF</div>
                <div className="w-[22px] h-[22px] bg-border-subtle rounded-md flex items-center justify-center cursor-pointer shrink-0">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="#6B6B88" strokeWidth="2" strokeLinecap="round"/></svg>
                </div>
              </div>
            </div>

            <div className="bg-bg-inner border border-dashed border-border-input rounded-[10px] p-5 text-center">
              <div className="text-[12px] text-text-muted-dark">+ Select up to 4 more seats</div>
            </div>
          </div>

          <div className="bg-bg-inner rounded-[12px] p-3.5 mb-4">
            <div className="flex justify-between mb-1.5">
              <span className="text-xs text-text-muted">Seat A3 — VIP</span>
              <span className="text-xs text-text-muted-light font-semibold">50,000 RWF</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-xs text-text-muted">Seat B7 — VIP</span>
              <span className="text-xs text-text-muted-light font-semibold">50,000 RWF</span>
            </div>
            <div className="flex justify-between mb-1.5">
              <span className="text-xs text-text-muted">Service fee</span>
              <span className="text-xs text-text-muted-light font-semibold">2,000 RWF</span>
            </div>
            <hr className="border-t border-border-subtle my-2.5 border-none h-px bg-border-subtle" />
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-bold text-white">Total</span>
              <span className="text-[18px] font-extrabold text-primary-green">102,000 RWF</span>
            </div>
          </div>

          <button className="w-full bg-primary-green text-[#061008] text-[14px] font-extrabold p-3.5 rounded-[12px] cursor-pointer border-none mb-2">Proceed to payment →</button>
          <button className="w-full bg-transparent text-text-muted text-[12px] font-semibold p-2.5 rounded-[12px] cursor-pointer border border-border-input hover:text-white transition-colors">Clear selection</button>
          
          <div className="flex justify-center items-center gap-1.5 mt-2.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V6l-8-4z" stroke="#3A3A52" strokeWidth="1.5"/><path d="M9 12l2 2 4-4" stroke="#3A3A52" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span className="text-[10px] text-text-muted-dark">Secured · MTN MoMo & Airtel Money</span>
          </div>
        </aside>

      </div>
    </div>
  );
}
