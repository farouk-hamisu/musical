import { CalendarDays, ChevronLeft, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useNews, useNewsArticle } from '@/hooks/useContent';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import { PageLoader } from '@/components/ui/Skeleton';
import { formatDate, formatCompact } from '@/lib/utils';

export default function NewsDetail() {
  const { slug = '' } = useParams();
  const { data: article, isLoading } = useNewsArticle(slug);
  const { data: all } = useNews();
  const related = (all ?? []).filter((n) => n.id !== article?.id).slice(0, 3);

  if (isLoading) return <PageLoader />;

  if (!article) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory dark:bg-primary">
        <p className="font-display text-2xl">Article not found</p>
        <Button to="/news" variant="gold" className="mt-6">
          Back to news
        </Button>
      </div>
    );
  }

  const paragraphs = (article.content ?? '').split('\n\n').filter((p) => p.trim());

  return (
    <>
      <SEO
        title={article.meta_title ?? article.title}
        description={article.meta_description ?? article.excerpt ?? article.title}
        url={`/news/${article.slug}`}
        type="article"
        image={article.cover_image_url ?? undefined}
        article={{ publishedAt: article.published_at ?? undefined, author: article.author ?? 'MUSICAL Editorial' }}
        jsonLd={[
          {
            '@type': 'NewsArticle',
            headline: article.title,
            datePublished: article.published_at,
            author: { '@type': 'Person', name: article.author ?? 'MUSICAL Editorial' },
            image: article.cover_image_url,
          },
        ]}
      />

      <section className="bg-ivory pt-32 dark:bg-primary md:pt-36">
        <div className="container-lux max-w-4xl">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-ink/50 hover:text-accent dark:text-ivory/50"
          >
            <ChevronLeft className="h-4 w-4" /> All stories
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="badge-lux border-accent/30 text-accent-deep dark:text-accent-soft">
              {article.news_category?.name}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink/50 dark:text-ivory/50">
              <CalendarDays className="h-3.5 w-3.5" /> {formatDate(article.published_at)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink/50 dark:text-ivory/50">
              <Clock className="h-3.5 w-3.5" /> {formatCompact(article.view_count)} views
            </span>
          </div>
          <h1 className="mt-5 font-display text-display-md font-semibold leading-tight text-balance">{article.title}</h1>
          <p className="mt-4 font-sans text-sm text-ink/50 dark:text-ivory/50">
            By {article.author ?? 'MUSICAL Editorial'}
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux max-w-4xl">
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <LazyImage src={article.cover_image_url} alt={article.title} eager />
          </div>

          <article className="mt-12">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'drop-cap mb-6 text-lg leading-loose text-ink/80 dark:text-ivory/80'
                    : 'mb-6 text-base leading-loose text-ink/70 dark:text-ivory/70'
                }
              >
                {para}
              </p>
            ))}
            <p className="mt-4 font-sans text-xs uppercase tracking-widest text-ink/40 dark:text-ivory/40">
              {article.tags.map((t) => `#${t}`).join('  ')}
            </p>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-surface-muted dark:bg-primary-soft">
          <div className="container-lux">
            <h2 className="font-display text-display-sm font-medium">More Stories</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} to={`/news/${r.slug}`} className="group card-lux overflow-hidden transition-all hover:border-accent/40">
                  <div className="relative aspect-video overflow-hidden">
                    <LazyImage src={r.cover_image_url} alt={r.title} imgClassName="transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
