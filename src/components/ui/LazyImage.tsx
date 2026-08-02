import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/Skeleton';

interface LazyImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  sizes?: string;
}

export function LazyImage({ src, alt = '', className, imgClassName, eager, sizes }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.01, rootMargin: '300px' });
  const shouldRender = eager || inView;

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
      {shouldRender && src && (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={cn('h-full w-full object-cover transition-all duration-700', loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-md', imgClassName)}
        />
      )}
    </div>
  );
}
