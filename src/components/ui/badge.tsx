import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'accent' | 'outline' | 'secondary' | 'success';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white border-white/15',
    accent: 'bg-[var(--accent-color,#f6570a)] text-[var(--accent-ink,#090401)] font-bold border-transparent shadow-[0_0_12px_var(--accent-glow,rgba(246,87,10,0.3))]',
    outline: 'border border-[rgba(255,255,255,0.12)] bg-[#0A0A0A] text-[#A1A1AA]',
    secondary: 'bg-[#121214] border border-[#1E1E22] text-[#E4E4E7]',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-mono font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
