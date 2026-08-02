import { Filter } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useGallery, useCelebrities } from '@/hooks/useContent';
import { LazyImage } from '@/components/ui/LazyImage';
import { Lightbox } from '@/components/ui/Lightbox';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

export default function Gallery() {
  const { data, isLoading } = useGallery();
  const { data: celebrities } = useCelebrities();
  const [tag, setTag] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tags = useMemo(() => {
    const set = new Set<string>();
    (data ?? []).forEach((g) => g.tags.forEach((t) => set.add(t)));
    return ['all', ...Array.from(set)];
  }, [data]);

  const images = useMemo(
    () => (data ?? []).filter((g) => tag === 'all' || g.tags.includes(tag)),
    [data, tag],
  );

  const lightboxImages = images.map((g) => ({ src: g.image_url, alt: g.alt_text ?? g.title ?? 'Gallery image' }));
  const celebrityName = (id: string | null) => celebrities?.find((c) => c.id === id)?.name;

  return (
    <>
      <SEO title="Gallery" description="Browse the MUSICAL gallery — concerts, red carpets, fashion and behind-the-scenes moments." url="/gallery" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Moments in focus</p>
          <h1 className="font-display text-display-lg font-medium">The Gallery</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Concerts, red carpets, runways and everything in between — captured through the MUSICAL lens.
          </p>

          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <Filter className="h-4 w-4 shrink-0 text-accent" />
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                  tag === t
                    ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                    : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux mt-10">
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
              {images.map((image, i) => (
                <button
                  key={image.id}
                  onClick={() => setLightboxIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl"
                  aria-label={`Open image: ${image.title ?? 'gallery image'}`}
                >
                  <LazyImage
                    src={image.image_url}
                    alt={image.alt_text ?? image.title ?? 'Gallery image'}
                    className={cn('w-full', (i + (image.width ?? 800)) % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]')}
                    imgClassName="transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="line-clamp-1 font-display text-sm font-semibold text-white">{image.title ?? 'Untitled'}</p>
                    {image.celebrity_id && (
                      <p className="text-xs text-white/70">{celebrityName(image.celebrity_id)}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {!isLoading && images.length === 0 && (
            <p className="py-20 text-center text-ink/50 dark:text-ivory/50">No images in this collection yet.</p>
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox images={lightboxImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </>
  );
}
