import React from 'react';
import Link from 'next/link';
import { Badge } from '@/ui/Badge';
import { Icons } from '@/ui/Icons';
import { Button } from '@/ui/Button';

export type EventCategory = 'concerts' | 'sports' | 'conference' | 'theatre' | 'festival';

export interface EventCardProps {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time?: string;
  venue: string;
  price: string;
  image: string;
  isFeatured?: boolean;
  layout?: 'featured' | 'grid' | 'small' | 'wide' | 'upcoming';
  seats?: number;
  sections?: { name: string, price: string, selected?: boolean }[];
}

export function EventCard(props: EventCardProps) {
  const { id, title, category, date, time, venue, price, image, isFeatured, layout = 'grid', seats, sections } = props;

  if (layout === 'featured') {
    return (
      <div className="rounded-[20px] overflow-hidden bg-bg-card border border-border-card">
        <div className="relative">
          <img className="w-full h-[240px] object-cover" src={image} alt={title} />
          {isFeatured && <Badge variant="featured" className="absolute top-3.5 left-3.5">Featured</Badge>}
          <Badge variant="default" className="absolute top-3.5 right-3.5 capitalize">{category}</Badge>
        </div>
        <div className="p-5">
          <div className="text-[18px] font-extrabold text-text-main mb-2 leading-tight">{title}</div>
          <div className="flex flex-wrap gap-[18px] mb-3.5">
            <div className="flex items-center gap-[5px] text-text-muted">
              <Icons.Calendar className="text-text-muted" />
              <span className="text-[11px]">{date} {time && `· ${time}`}</span>
            </div>
            <div className="flex items-center gap-[5px] text-text-muted">
              <Icons.Location className="text-text-muted" />
              <span className="text-[11px]">{venue}</span>
            </div>
          </div>
          {sections && (
            <div className="flex gap-2 mb-4">
              {sections.map(sec => (
                <div key={sec.name} className={`flex-1 bg-bg-inner border ${sec.selected ? 'border-primary-green bg-primary-bg-light' : 'border-border-input'} rounded-[10px] p-2 text-center`}>
                  <div className="text-[9px] text-text-muted mb-[3px]">{sec.name}</div>
                  <div className={`text-xs font-extrabold ${sec.selected ? 'text-primary-green' : 'text-text-main'}`}>{sec.price}</div>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-between items-center">
            {seats !== undefined && <div className="text-[11px] text-text-muted">{seats.toLocaleString()} seats available</div>}
            <Link href={`/events/${id}`}>
              <Button size="md" className="py-[11px] px-6 rounded-[12px] text-[13px] font-extrabold">Book now</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'small') {
    return (
      <div className="rounded-2xl overflow-hidden bg-bg-card border border-border-card flex">
        <img className="w-[100px] h-[100px] object-cover shrink-0" src={image} alt={title} />
        <div className="p-3 px-3.5 flex flex-col justify-between flex-1">
          <div>
            <div className={`text-[9px] font-bold uppercase tracking-[0.06em] mb-1 ${category === 'sports' ? 'text-cat-sports' : category === 'conference' ? 'text-cat-conf' : category === 'theatre' ? 'text-cat-theatre' : 'text-primary-green'}`}>
              {category}
            </div>
            <div className="text-[13px] font-bold text-text-main leading-tight mb-1">{title}</div>
            <div className="text-[10px] text-text-muted">{venue.split(',')[0]} · {date.split(',')[0]}</div>
          </div>
          <div className="flex justify-between items-center mt-1.5">
            <div className="text-[13px] font-extrabold text-primary-green">{price}</div>
            <Link href={`/events/${id}`}>
              <button className="bg-transparent border border-primary-green text-primary-green text-[10px] font-bold py-[5px] px-3 rounded-lg cursor-pointer hover:bg-primary-bg-light">Book</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'upcoming') {
    return (
      <div className="rounded-2xl overflow-hidden bg-bg-card border border-border-card">
        <img className="w-full h-[160px] object-cover" src={image} alt={title} />
        <div className="p-3.5">
          <div className="flex justify-between items-center mb-1.5">
            <Badge variant={category} className="capitalize">{category}</Badge>
            <span className="text-[10px] text-text-muted">{date.split(',')[0]}</span>
          </div>
          <div className="text-[14px] font-bold text-text-main mb-1 leading-tight">{title}</div>
          <div className="text-[11px] text-text-muted mb-2.5">{venue.split(',')[0]} {time && `· ${time}`}</div>
          <div className="flex justify-between items-center">
            <div className="text-[14px] font-extrabold text-primary-green">{price}</div>
            {seats !== undefined && <span className="text-[9px] text-text-muted bg-[#1A1A26] px-2 py-[3px] rounded-md">{seats === 0 ? 'Sold out' : seats > 1000 ? 'Open' : `${seats} left`}</span>}
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'wide') {
    return (
      <div className="rounded-2xl overflow-hidden bg-bg-card border border-primary-green flex mb-[18px]">
        <img className="w-[280px] h-[180px] object-cover shrink-0" src={image} alt={title} />
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold text-primary-green uppercase tracking-[0.08em] mb-1.5 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-primary-green rounded-full"></div>
              Featured · {category}
            </div>
            <div className="text-[18px] font-extrabold text-white mb-1.5">{title}</div>
            <div className="text-[11px] text-text-muted mb-3">{venue} · {date} · {time && `${time} · `}{seats && `${seats} capacity`}</div>
            {sections && (
              <div className="flex gap-2 mb-4">
                {sections.map(sec => (
                  <div key={sec.name} className={`bg-bg-inner border ${sec.selected ? 'border-primary-green bg-primary-bg-light' : 'border-border-input'} rounded-[9px] px-3 py-1.5 text-center`}>
                    <div className="text-[9px] text-text-muted">{sec.name}</div>
                    <div className={`text-xs font-extrabold ${sec.selected ? 'text-primary-green' : 'text-white'}`}>{sec.price}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex justify-between items-center">
            <div className="text-[11px] text-text-muted">{seats?.toLocaleString()} seats available</div>
            <Link href={`/events/${id}`}>
              <Button size="md" className="py-[10px] px-[22px] rounded-[10px] text-[13px] font-extrabold">Book now</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Grid layout (Events list)
  return (
    <div className="rounded-2xl overflow-hidden bg-bg-card border border-border-card transition-colors hover:border-primary-green">
      <div className="relative">
        <Link href={`/events/${id}`}>
          <img className="w-full h-[180px] object-cover" src={image} alt={title} />
        </Link>
        <div className="absolute top-3 left-3">
          <Badge variant={category} className="capitalize">{category}</Badge>
        </div>
        <div className="absolute top-3 right-3 w-[30px] h-[30px] bg-[rgba(8,9,14,0.7)] rounded-lg flex items-center justify-center cursor-pointer text-text-muted-light hover:text-white">
          <Icons.Wishlist />
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-[7px]">
          <span className="text-[10px] text-text-muted">{date}</span>
        </div>
        <Link href={`/events/${id}`}>
          <div className="text-[15px] font-bold text-text-main mb-1.5 leading-tight hover:text-primary-green">{title}</div>
        </Link>
        <div className="text-[11px] text-text-muted mb-3 flex items-center gap-1">
          <Icons.Location className="text-text-muted w-[11px] h-[11px]" />
          {venue} {time && `· ${time}`}
        </div>
        <div className="flex justify-between items-center">
          <div className="text-[15px] font-extrabold text-primary-green">{price}</div>
          <Link href={`/events/${id}`}>
            <Button size="sm" className="rounded-[9px]">Book</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
