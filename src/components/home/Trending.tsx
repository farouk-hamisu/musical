import { ArrowUpRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmblaCarousel } from '@/components/ui/EmblaCarousel';
import { LazyImage } from '@/components/ui/LazyImage';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useCelebrities } from '@/hooks/useContent';
import { formatCompact } from '@/lib/utils';

export function Trending() {
  const { data } = useCelebrities({ trending: true, limit: 10 });

  return (
    <section className="section-pad bg-primary text-ivory" aria-labelledby="trending-heading">
      <div className="container-lux">
        <SectionHeader
          light
          eyebrow="This week"
          title="Trending Celebrities"
          description="The most in-demand talent right now — recently booked, widely loved, and ready for their next headline."
        />

        <div id="trending-heading" className="mt-14">
          <EmblaCarousel autoplay slidesClassName="[&>*]:w-[85%] sm:[&>*]:w-[55%] lg:[&>*]:w-[38%]">
            {(data ?? []).map((celebrity) => (
              <div key={celebrity.id} className="relative shrink-0 overflow-hidden rounded-2xl">
                <Link to={`/celebrities/${celebrity.slug}`} className="group relative block aspect-[3/4]">
                  <LazyImage
                    src={celebrity.profile_image_url}
                    alt={celebrity.name}
                    imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-danger/90 px-3 py-1.5 font-sans text-[0.65rem] font-bold uppercase tracking-widest text-white">
                    <Flame className="h-3 w-3" /> Trending
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="mb-3 flex items-center gap-4 border-b border-white/15 pb-4">
                      <AnimatedCounter
                        target={celebrity.popularity}
                        suffix="%"
                        className="font-display text-2xl font-semibold text-accent-soft"
                      />
                      <div className="font-sans text-[0.65rem] uppercase tracking-widest text-white/60">
                        <span className="block">Popularity</span>
                        <span className="text-white/90">{formatCompact(celebrity.followers_count)} followers</span>
                      </div>
                      <div className="ml-auto">
                        <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">{celebrity.name}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-white/60">{celebrity.tagline}</p>
                  </div>
                </Link>
              </div>
            ))}
          </EmblaCarousel>
        </div>
      </div>
    </section>
  );
}
