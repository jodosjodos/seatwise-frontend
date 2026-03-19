import Link from 'next/link';
import { Button } from '@/ui/Button';
import { Logo } from '@/components/ui/Logo';

export function Navbar() {
  return (
    <div className="bg-bg-nav border-b border-border-subtle px-12 flex items-center justify-between h-16">
      <div className="flex items-center gap-2">
        <Link href="/">
          <Logo variant="navbar" />
        </Link>
      </div>
      <div className="flex gap-7">
        <Link href="/events" className="text-[13px] font-medium text-text-main relative after:content-[''] after:absolute after:-bottom-[22px] after:left-0 after:right-0 after:h-0.5 after:bg-primary-green after:rounded-sm">Events</Link>
        <Link href="#" className="text-[13px] font-medium text-text-muted hover:text-text-main">My tickets</Link>
        <Link href="#" className="text-[13px] font-medium text-text-muted hover:text-text-main">Venues</Link>
        <Link href="#" className="text-[13px] font-medium text-text-muted hover:text-text-main">Notifications</Link>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-bg-card border border-border-card rounded-[9px] flex items-center justify-center relative shrink-0 cursor-pointer text-text-muted-light hover:text-white">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"/>
          </svg>
          <div className="w-1.5 h-1.5 bg-error rounded-full absolute top-1.5 right-1.5 border-[1.5px] border-bg-base"></div>
        </div>
        <Button variant="ghost" size="md">Sign in</Button>
        <Button variant="primary" size="md">Get started</Button>
      </div>
    </div>
  );
}
