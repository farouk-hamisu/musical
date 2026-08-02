import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LazyImage } from '@/components/ui/LazyImage';
import { RevealItem, RevealGroup } from '@/components/ui/Reveal';
import { Skeleton } from '@/components/ui/Skeleton';
import { useCategories } from '@/hooks/useContent';

const ICONS: Record<string, string> = {
  clapperboard: '🎬',
  music: '🎵',
  trophy: '🏆',
  sparkles: '✨',
  play: '▶',
  camera: '📷',
  tv: '📺',
  briefcase: '💼',
  smile: '😄',
  mic: '🎤',
  star: '⭐',
};

export function Categories() {
  const { data, isLoading } = useCategories();

  return (
    <section className="section-pad bg-surface-muted dark:bg-primary-soft" aria-labelledby="categories-heading">
      <div className="container-lux">
        <SectionHeader
          eyebrow="Curated for you"
          title="Explore by Category"
          description="From screen legends to sporting icons, find the perfect talent for your occasion."
        />

        <div id="categories-heading" className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)
            : (data ?? []).map((cat) => (
                <RevealGroup key={cat.id}>
                  <RevealItem>
                    <Link
                      to={`/celebrities?category=${cat.slug}`}
                      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl"
                      aria-label={`Browse ${cat.name}`}
                    >
                      <LazyImage
                        src={cat.image_url}
                        alt={cat.name}
                        imgClassName="transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="absolute inset-0 flex flex-col justify-end p-5">
                        <span className="text-2xl transition-transform duration-500 group-hover:-translate-y-1" aria-hidden>
                          {ICONS[cat.icon ?? 'star'] ?? '⭐'}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-semibold text-white md:text-xl">{cat.name}</h3>
                        <span className="mt-1 inline-block h-px w-8 bg-accent transition-all duration-500 group-hover:w-16" />
                      </div>
                    </Link>
                  </RevealItem>
                </RevealGroup>
              ))}
        </div>
      </div>
    </section>
  );
}
