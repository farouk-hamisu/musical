import { CalendarDays, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useNews } from '@/hooks/useContent';
import { LazyImage } from '@/components/ui/LazyImage';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, truncate } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function News() {
  const { data, isLoading } = useNews();
  const [category, setCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set((data ?? []).map((n) => n.news_category?.name).filter(Boolean));
    return ['all', ...Array.from(set)] as string[];
  }, [data]);

  const filtered = useMemo(
    () => (data ?? []).filter((n) => category === 'all' || n.news_category?.name === category),
    [data, category],
  );

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <SEO title="News" description="The latest celebrity news, tour announcements and entertainment editorial from MUSICAL." url="/news" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Editorial</p>
          <h1 className="font-display text-display-lg font-medium">Celebrity News</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Tour announcements, award nights and the stories shaping entertainment around the world.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                  category === c
                    ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                    : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux mt-10">
          {isLoading ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)}
            </div>
          ) : (
            <>
              {featured && (
                <Link to={`/news/${featured.slug}`} className="group grid gap-8 lg:grid-cols-2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <LazyImage
                      src={featured.cover_image_url}
                      alt={featured.title}
                      imgClassName="transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-4">
                    <div className="flex items-center gap-3">
                      <span className="badge-lux border-accent/30 text-accent-deep dark:text-accent-soft">
                        {featured.news_category?.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink/50 dark:text-ivory/50">
                        <CalendarDays className="h-3.5 w-3.5" /> {formatDate(featured.published_at)}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-display-sm font-semibold leading-tight">{featured.title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-ink/60 dark:text-ivory/60">
                      {truncate(featured.excerpt, 220)}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-accent-deep dark:text-accent-soft">
                      Read the story <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              )}

              <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <Link key={article.id} to={`/news/${article.slug}`} className="group card-lux overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-accent/40">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <LazyImage
                        src={article.cover_image_url}
                        alt={article.title}
                        imgClassName="transition-transform duration-[1200ms] group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-widest text-accent-deep dark:text-accent-soft">
                          {article.news_category?.name}
                        </span>
                        <span className="font-sans text-xs text-ink/40 dark:text-ivory/40">{formatDate(article.published_at)}</span>
                      </div>
                      <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug">{article.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-ink/55 dark:text-ivory/55">{article.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
