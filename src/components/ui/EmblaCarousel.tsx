import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmblaCarouselProps {
  children: ReactNode;
  className?: string;
  slidesClassName?: string;
  autoplay?: boolean;
  autoplayInterval?: number;
  loop?: boolean;
  align?: 'start' | 'center';
  showArrows?: boolean;
  showDots?: boolean;
  ariaLabel?: string;
}

export function EmblaCarousel({
  children,
  className,
  slidesClassName,
  autoplay = false,
  autoplayInterval = 4000,
  loop = true,
  align = 'start',
  showArrows = true,
  showDots = true,
  ariaLabel,
}: EmblaCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop, align });
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setCount(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!autoplay || !emblaApi) return;
    const timer = setInterval(() => {
      if (emblaApi.canScrollNext()) emblaApi.scrollNext();
      else if (loop) emblaApi.scrollTo(0);
    }, autoplayInterval);
    return () => clearInterval(timer);
  }, [autoplay, autoplayInterval, emblaApi, loop]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className={className}>
      <div ref={emblaRef} className="overflow-hidden" role="region" aria-label={ariaLabel ?? 'Carousel'}>
        <div className={cn('flex gap-5', slidesClassName)}>{children}</div>
      </div>

      {(showArrows || showDots) && (
        <div className="mt-8 flex items-center justify-between">
          {showDots ? (
            <div className="flex gap-2" role="tablist" aria-label="Carousel pages">
              {Array.from({ length: count }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-500',
                    i === selected ? 'w-8 bg-accent' : 'w-3 bg-ink/15 hover:bg-ink/30 dark:bg-ivory/20 dark:hover:bg-ivory/40',
                  )}
                  role="tab"
                  aria-selected={i === selected}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          ) : (
            <div />
          )}
          {showArrows && (
            <div className="flex gap-2">
              <button
                onClick={scrollPrev}
                className="rounded-full border border-ink/10 p-3 text-ink/60 transition-all hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={scrollNext}
                className="rounded-full border border-ink/10 p-3 text-ink/60 transition-all hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60"
                aria-label="Next slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
