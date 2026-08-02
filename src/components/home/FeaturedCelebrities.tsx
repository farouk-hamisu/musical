import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CelebrityCard } from '@/components/celebrity/CelebrityCard';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { useCelebrities } from '@/hooks/useContent';

export function FeaturedCelebrities() {
  const { data, isLoading } = useCelebrities({ featured: true, limit: 4 });

  return (
    <section className="section-pad bg-ivory dark:bg-primary" aria-labelledby="featured-heading">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="The A-List"
            title="Featured Celebrities"
            description="Talent in its finest form — hand-selected icons at the very top of their craft."
            align="left"
          />
          <Link
            to="/celebrities"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-ink/60 transition-colors hover:text-accent dark:text-ivory/60"
          >
            View all celebrities
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div id="featured-heading" className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : (data ?? []).map((celebrity, i) => <CelebrityCard key={celebrity.id} celebrity={celebrity} index={i} />)}
        </div>
      </div>
    </section>
  );
}
