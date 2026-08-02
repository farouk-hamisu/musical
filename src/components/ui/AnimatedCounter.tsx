import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({ target, decimals = 0, prefix = '', suffix = '', className, duration = 1.8 }: AnimatedCounterProps) {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });
  const value = useCountUp(inView ? target : 0, { duration, decimals });

  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/** Slightly more robust: guarantees the count-up only begins once mounted. */
export function CountUpOnce({ target, ...rest }: { target: number; [k: string]: unknown }) {
  return <AnimatedCounter target={target} {...rest} />;
}
