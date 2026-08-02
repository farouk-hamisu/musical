import { ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LazyImage } from '@/components/ui/LazyImage';
import { RevealItem } from '@/components/ui/Reveal';
import { formatDate, truncate } from '@/lib/utils';
import { useNews } from '@/hooks/useContent';

export function NewsSection() {
  const { data } = useNews();
  const [featured, ...rest] = data ?? [];

  if (!featured) return null;

  return (
    <section className="section-pad bg-ivory dark:bg-primary" aria-labelledby="news-heading">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="The latest"
            title="Celebrity News"
            description="Editorial coverage of the moments shaping entertainment."
            align="left"
          />
          <Link
            to="/news"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-ink/60 transition-colors hover:text-accent dark:text-ivory/60"
          >
            All stories <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div id="news-heading" className="mt-14 grid gap-8 lg:grid-cols-5">
          <Link to={`/news/${featured.slug}`} className="group relative col-span-3 block overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <LazyImage
                src={featured.cover_image_url}
                alt={featured.title}
                imgClassName="transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                <span className="badge-lux mb-4 border-white/25 bg-white/10 text-white">
                  {featured.news_category?.name ?? 'Featured'}
                </span>
                <h3 className="font-display text-2xl font-semibold text-white md:text-3xl">{featured.title}</h3>
                <p className="mt-3 hidden max-w-xl text-sm leading-relaxed text-white/70 md:block">
                  {truncate(featured.excerpt, 160)}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-accent-soft">
                  <CalendarDays className="h-4 w-4" /> {formatDate(featured.published_at)} · Read story
                </p>
              </div>
            </div>
          </Link>

          <div className="col-span-2 flex flex-col gap-4">
            {rest.slice(0, 3).map((article) => (
              <RevealItem key={article.id}>
                <Link
                  to={`/news/${article.slug}`}
                  className="group flex gap-4 rounded-2xl border border-ink/8 p-4 transition-all hover:border-accent/40 hover:bg-white dark:border-ivory/8 dark:hover:bg-ivory/5"
                >
                  <LazyImage
                    src={article.cover_image_url}
                    alt={article.title}
                    className="h-24 w-24 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0">
                    <p className="font-sans text-[0.65rem] uppercase tracking-widest text-accent-deep dark:text-accent-soft">
                      {article.news_category?.name}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-display text-base font-semibold leading-snug">{article.title}</h3>
                    <p className="mt-1 font-sans text-xs text-ink/45 dark:text-ivory/45">{formatDate(article.published_at)}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
