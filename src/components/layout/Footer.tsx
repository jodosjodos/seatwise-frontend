import Link from 'next/link';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <div className="bg-bg-footer border-t border-border-subtle px-12 py-10 mt-16">
      <div className="max-w-[1280px] mx-auto grid grid-cols-4 gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="navbar" className="gap-2!" />
          <div className="text-xs text-text-muted mt-2.5 max-w-[220px] leading-[1.6]">
            East Africa&apos;s trusted platform for discovering and booking event tickets. Rwanda · Kenya · Uganda.
          </div>
        </div>
        <div>
          <div className="text-[11px] font-bold text-text-main mb-3.5 uppercase tracking-[0.08em]">Platform</div>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Browse events</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">My tickets</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Notifications</Link>
          <Link href="#" className="text-xs text-text-muted block hover:text-primary-green">Profile</Link>
        </div>
        <div>
          <div className="text-[11px] font-bold text-text-main mb-3.5 uppercase tracking-[0.08em]">Organizers</div>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Create event</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Admin dashboard</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Booking management</Link>
          <Link href="#" className="text-xs text-text-muted block hover:text-primary-green">Analytics</Link>
        </div>
        <div>
          <div className="text-[11px] font-bold text-text-main mb-3.5 uppercase tracking-[0.08em]">Support</div>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Help center</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Contact us</Link>
          <Link href="#" className="text-xs text-text-muted mb-2 block hover:text-primary-green">Privacy policy</Link>
          <Link href="#" className="text-xs text-text-muted block hover:text-primary-green">Terms of service</Link>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto mt-7 pt-5 border-t border-border-subtle flex justify-between items-center">
        <div className="text-[11px] text-text-muted-darker">© 2026 Seatwise. All rights reserved. Built for East Africa.</div>
        <div className="flex gap-2 items-center">
          <span className="text-[11px] text-text-muted-darker">Accepted payments:</span>
          <div className="bg-bg-seat-sold border border-border-input rounded-md px-2.5 py-1 pt-[5px] pb-[5px] text-[10px] font-bold text-text-muted flex items-center justify-center">MTN MoMo</div>
          <div className="bg-bg-seat-sold border border-border-input rounded-md px-2.5 py-1 pt-[5px] pb-[5px] text-[10px] font-bold text-text-muted flex items-center justify-center">Airtel Money</div>
        </div>
      </div>
    </div>
  );
}
