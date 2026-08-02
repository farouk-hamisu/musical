import { useEffect, useRef, useState } from 'react';

interface CountUpOptions {
  duration?: number;
  start?: number;
  decimals?: number;
  delay?: number;
}

/**
 * Animated number counter that eases towards the target value.
 * Uses requestAnimationFrame for smooth, performant animations.
 */
export function useCountUp(target: number, { duration = 1.6, start = 0, decimals = 0, delay = 0 }: CountUpOptions = {}) {
  const [value, setValue] = useState(start);
  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = (now - startRef.current) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start + (target - start) * eased;
      setValue(Number(next.toFixed(decimals)));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    const timeout = setTimeout(() => {
      frameRef.current = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      startRef.current = null;
    };
  }, [target, duration, start, decimals, delay]);

  return value;
}
