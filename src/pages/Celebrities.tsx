import { SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useCelebrities, useCategories } from '@/hooks/useContent';
import { CelebrityCard } from '@/components/celebrity/CelebrityCard';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { Select } from '@/components/ui/Form';
import { cn } from '@/lib/utils';

const SORTS = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
  { value: 'recent', label: 'Recently Added' },
];

export default function Celebrities() {
  const [params, setParams] = useSearchParams();
  const categorySlug = params.get('category');
  const [sort, setSort] = useState('popularity');
  const [page, setPage] = useState(1);
  const perPage = 12;

  const { data: categories } = useCategories();
  const activeCategory = categories?.find((c) => c.slug === categorySlug);
  const { data: all, isLoading } = useCelebrities();

  const filtered = useMemo(() => {
    let list = all ?? [];
    if (activeCategory) list = list.filter((c) => c.category_id === activeCategory.id || c.category?.slug === activeCategory.slug);
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price_per_event - b.price_per_event);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price_per_event - a.price_per_event);
        break;
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recent':
        list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at));
        break;
      default:
        list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [all, activeCategory, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const setCategory = (slug: string | null) => {
    const next = new URLSearchParams(params);
    if (slug) next.set('category', slug);
    else next.delete('category');
    setParams(next, { replace: true });
    setPage(1);
  };

  return (
    <>
      <SEO
        title="Celebrities"
        description="Discover and book world-class celebrities across actors, musicians, athletes, influencers and more."
        url="/celebrities"
      />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">The talent roster</p>
          <h1 className="font-display text-display-lg font-medium text-balance">
            {activeCategory ? activeCategory.name : 'Celebrities'}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ink/60 dark:text-ivory/60">
            {activeCategory
              ? `Browse the ${activeCategory.name.toLowerCase()} in the MUSICAL roster — verified, available and ready for your occasion.`
              : 'Every icon on MUSICAL is verified and represented by professional management. Explore, discover and book.'}
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux">
          <div className="mt-10 flex flex-col gap-4 border-y border-ink/8 py-4 dark:border-ivory/8 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-ink/60 dark:text-ivory/60">Filters</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory(null)}
                className={cn(
                  'rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                  !activeCategory
                    ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                    : 'border-ink/10 text-ink/60 hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
              >
                All
              </button>
              {(categories ?? []).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.slug)}
                  className={cn(
                    'rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                    activeCategory?.slug === cat.slug
                      ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                      : 'border-ink/10 text-ink/60 hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60',
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="md:ml-auto md:w-56">
              <label htmlFor="sort" className="sr-only">
                Sort celebrities
              </label>
              <Select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="py-2 text-xs">
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : pageItems.map((celebrity, i) => <CelebrityCard key={celebrity.id} celebrity={celebrity} index={i} />)}
          </div>

          {!isLoading && pageItems.length === 0 && (
            <p className="py-20 text-center text-ink/50 dark:text-ivory/50">No celebrities found for this filter.</p>
          )}

          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full font-sans text-sm transition-all',
                    page === i + 1
                      ? 'bg-accent font-bold text-primary'
                      : 'border border-ink/10 text-ink/60 hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60',
                  )}
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={page === i + 1 ? 'page' : undefined}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
