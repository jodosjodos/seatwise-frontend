import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className = '', variant = 'primary', size = 'md', isLoading, children, ...props },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary-green focus:ring-offset-2 focus:ring-offset-bg-base disabled:opacity-50 disabled:pointer-events-none rounded-[9px] font-bold';

    const variants = {
      primary: 'bg-primary-green text-[#061008] hover:bg-primary-green-hover',
      ghost: 'bg-transparent text-text-muted-light border border-border-input hover:bg-bg-inner hover:text-text-main',
      outline: 'bg-transparent text-primary-green border-1.5 border-primary-green hover:bg-primary-bg-light',
      icon: 'bg-bg-inner border border-border-card text-text-muted-light hover:text-text-main',
    };

    const sizes = {
      sm: 'text-[11px] px-4 py-2',
      md: 'text-[13px] px-[20px] py-[9px]',
      lg: 'text-[15px] px-[24px] py-[13px] rounded-[12px]',
      icon: 'w-9 h-9 p-0',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em]" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
