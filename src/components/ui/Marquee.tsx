import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}

export function Marquee({ children, reverse, className }: MarqueeProps) {
  return (
    <div className={cn('mask-fade-x overflow-hidden', className)}>
      <div className={cn('flex w-max items-center gap-12', reverse ? 'animate-marquee-reverse' : 'animate-marquee')}>
        {children}
        {children}
      </div>
    </div>
  );
}
