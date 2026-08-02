import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LazyImage } from '@/components/ui/LazyImage';
import { Lightbox } from '@/components/ui/Lightbox';
import { useGallery } from '@/hooks/useContent';

export function GalleryTeaser() {
  const { data } = useGallery();
  const images = (data ?? []).slice(0, 6).map((g) => ({ src: g.image_url, alt: g.alt_text ?? g.title ?? 'Gallery image' }));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="section-pad bg-ivory dark:bg-primary" aria-labelledby="gallery-heading">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Moments in focus"
            title="From the Gallery"
            description="A glimpse of the nights, runways and red carpets captured by MUSICAL."
            align="left"
          />
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-ink/60 transition-colors hover:text-accent dark:text-ivory/60"
          >
            Full gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div id="gallery-heading" className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((image, i) => (
            <button
              key={image.src}
              onClick={() => setLightboxIndex(i)}
              className={`group relative overflow-hidden rounded-2xl ${i % 3 === 1 ? 'row-span-2' : ''}`}
              aria-label={`Open image ${i + 1}`}
            >
              <LazyImage
                src={image.src}
                alt={image.alt}
                className={`${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                imgClassName="transition-transform duration-[1400ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />
            </button>
          ))}
        </div>

        {lightboxIndex !== null && (
          <Lightbox images={images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} />
        )}
      </div>
    </section>
  );
}
