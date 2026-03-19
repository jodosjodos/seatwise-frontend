import React from 'react';

type BadgeVariant = 'featured' | 'sports' | 'concerts' | 'conference' | 'theatre' | 'festival' | 'default';

export function Badge({ children, variant = 'default', className = '' }: { children: React.ReactNode, variant?: BadgeVariant, className?: string }) {
  const base = "inline-flex items-center justify-center rounded-full transition-colors";
  
  const variants: Record<BadgeVariant, string> = {
    featured: "bg-primary-green text-[#061008] text-[10px] font-extrabold px-3 py-1",
    sports: "bg-cat-sports-bg text-cat-sports text-[9px] font-bold px-[9px] py-[3px]",
    concerts: "bg-primary-bg-light text-primary-green text-[9px] font-bold px-[9px] py-[3px]",
    conference: "bg-cat-conf-bg text-cat-conf text-[9px] font-bold px-[9px] py-[3px]",
    theatre: "bg-cat-theatre-bg text-cat-theatre text-[9px] font-bold px-[9px] py-[3px]",
    festival: "bg-cat-fest-bg text-cat-fest text-[9px] font-bold px-[9px] py-[3px]",
    default: "bg-[rgba(8,9,14,0.75)] border border-border-input text-text-muted-light text-[10px] font-bold px-3 py-1",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
