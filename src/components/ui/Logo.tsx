import React from 'react';

interface TicketIconProps {
  size: string;
}

const TicketIcon = ({ size }: TicketIconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Official Seatwise Ticket Icon based on design */}
    <path 
      d="M2 9C2 7.89543 2.89543 7 4 7H20C21.1046 7 22 7.89543 22 9V11C20.8954 11 20 11.8954 20 13C20 14.1046 20.8954 15 22 15V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V15C3.10457 15 4 14.1046 4 13C4 11.8954 3.10457 11 2 11V9Z" 
      fill="currentColor" 
    />
    <rect x="11" y="11" width="6" height="1.5" rx="0.75" fill="#061008" />
    <rect x="11" y="14" width="4" height="1.5" rx="0.75" fill="#061008" />
  </svg>
);

interface LogoProps {
  variant?: 'full' | 'navbar' | 'icon' | 'favicon' | 'simple';
  className?: string;
  size?: number;
}

export function Logo({ variant = 'navbar', className = '', size }: LogoProps) {
  const isIconOnly = variant === 'icon' || variant === 'favicon';
  const boxSize = size ? `w-${size} h-${size}` : variant === 'favicon' ? 'w-full h-full' : variant === 'icon' ? 'w-16 h-16' : 'w-8 h-8';
  const iconSize = variant === 'favicon' ? '14' : variant === 'icon' ? '32' : '18';

  if (variant === 'simple') {
    return (
      <div className={`text-primary-green ${className}`}>
        <TicketIcon size={iconSize} />
      </div>
    );
  }

  if (isIconOnly) {
    return (
      <div className={`bg-[#1A301C] rounded-lg flex items-center justify-center ${boxSize} ${className}`}>
        <div className="text-primary-green">
          <TicketIcon size={iconSize} />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className={`bg-[#1A301C] rounded-lg flex items-center justify-center ${boxSize}`}>
        <div className="text-primary-green">
          <TicketIcon size={iconSize} />
        </div>
      </div>
      {(variant === 'full' || variant === 'navbar') && (
        <div className={`${variant === 'full' ? 'text-[24px]' : 'text-[19px]'} font-extrabold text-text-main tracking-tight`}>
          Seat<span className="text-primary-green">wise</span>
        </div>
      )}
    </div>
  );
}
