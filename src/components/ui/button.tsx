import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'accent' | 'outline' | 'ghost' | 'secondary' | 'glow';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]';
    
    const variants = {
      default: 'bg-white text-black hover:bg-neutral-200',
      accent: 'bg-[var(--accent-color,#f6570a)] text-[var(--accent-ink,#090401)] font-semibold hover:opacity-90 shadow-[0_0_20px_var(--accent-glow,rgba(246,87,10,0.3))]',
      outline: 'border border-[rgba(255,255,255,0.12)] bg-[#0A0A0A] hover:bg-[#151515] hover:border-[rgba(255,255,255,0.25)] text-white',
      secondary: 'bg-[#141416] text-white hover:bg-[#1E1E22] border border-[rgba(255,255,255,0.08)]',
      ghost: 'hover:bg-white/5 text-[#A1A1AA] hover:text-white',
      glow: 'bg-[var(--accent-color,#f6570a)] text-white hover:bg-[var(--accent-color,#f6570a)]/90 shadow-[0_0_25px_var(--accent-glow,rgba(246,87,10,0.4))]',
    };

    const sizes = {
      default: 'h-10 px-5 py-2 text-sm rounded-xl',
      sm: 'h-8 px-3.5 text-xs rounded-lg',
      lg: 'h-12 px-7 text-base rounded-2xl',
      icon: 'h-9 w-9 rounded-xl',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
