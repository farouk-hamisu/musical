import { AnimatePresence, motion } from 'framer-motion';
import { Search, TrendingUp, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useCelebrities, useNews } from '@/hooks/useContent';
import { useDebounce } from '@/hooks/useDebounce';
import { LazyImage } from '@/components/ui/LazyImage';
import { cn } from '@/lib/utils';

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 250);
  const navigate = useNavigate();
  const { data: celebrities } = useCelebrities();
  const { data: news } = useNews();

  const results = useMemo(() => {
    if (!debounced.trim()) return { celebrities: [], news: [] };
    const q = debounced.toLowerCase();
    return {
      celebrities: (celebrities ?? []).filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.tagline ?? '').toLowerCase().includes(q) ||
          c.genres.some((g) => g.toLowerCase().includes(q)),
      ),
      news: (news ?? []).filter((n) => n.title.toLowerCase().includes(q)),
    };
  }, [debounced, celebrities, news]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const trending = useMemo(
    () => [...(celebrities ?? [])].sort((a, b) => b.is_trending ? 1 : 0 - (a.is_trending ? 1 : 0)).slice(0, 6),
    [celebrities],
  );

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-24 max-w-2xl overflow-hidden rounded-2xl border border-ink/10 bg-ivory shadow-card-lg dark:border-ivory/10 dark:bg-surface-dark"
          >
            <div className="flex items-center gap-3 border-b border-ink/8 px-5 dark:border-ivory/8">
              <Search className="h-5 w-5 text-accent" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && results.celebrities[0]) {
                    navigate(`/celebrities/${results.celebrities[0].slug}`);
                    onClose();
                  }
                }}
                placeholder="Search celebrities, genres, news…"
                className="w-full bg-transparent py-5 font-sans text-base text-ink placeholder:text-ink/35 focus:outline-none dark:text-ivory dark:placeholder:text-ivory/30"
                aria-label="Search"
              />
              <button onClick={onClose} className="rounded-full p-2 text-ink/50 hover:text-ink dark:text-ivory/50 dark:hover:text-ivory" aria-label="Close search">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {!debounced.trim() ? (
                <div className="p-4">
                  <p className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">
                    <TrendingUp className="h-4 w-4 text-accent" /> Trending now
                  </p>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {trending.map((c) => (
                      <Link
                        key={c.id}
                        to={`/celebrities/${c.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5"
                      >
                        <LazyImage src={c.profile_image_url} alt={c.name} className="h-10 w-10 shrink-0 rounded-lg" />
                        <span className="min-w-0">
                          <span className="block truncate font-sans text-sm font-semibold">{c.name}</span>
                          <span className="block truncate text-xs text-ink/50 dark:text-ivory/50">{c.category?.name}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">
                    {results.celebrities.length + results.news.length} results for “{debounced}”
                  </p>
                  {results.celebrities.length === 0 && results.news.length === 0 && (
                    <p className="py-8 text-center text-sm text-ink/50 dark:text-ivory/50">No results found. Try a different search.</p>
                  )}
                  {results.celebrities.map((c) => (
                    <Link
                      key={c.id}
                      to={`/celebrities/${c.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5"
                    >
                      <LazyImage src={c.profile_image_url} alt={c.name} className="h-12 w-12 shrink-0 rounded-xl" />
                      <div className="min-w-0">
                        <span className="block truncate font-sans text-sm font-semibold">{c.name}</span>
                        <span className={cn('block truncate text-xs text-ink/50 dark:text-ivory/50')}>{c.category?.name} · {c.country}</span>
                      </div>
                      <span className="ml-auto shrink-0 rounded-full border border-accent/30 px-3 py-1 font-sans text-xs font-semibold text-accent">
                        Book
                      </span>
                    </Link>
                  ))}
                  {results.news.length > 0 && (
                    <p className="mb-2 mt-4 font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">News</p>
                  )}
                  {results.news.map((n) => (
                    <Link
                      key={n.id}
                      to={`/news/${n.slug}`}
                      onClick={onClose}
                      className="block rounded-xl p-2 transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5"
                    >
                      <span className="block font-sans text-sm font-semibold">{n.title}</span>
                      <span className="block truncate text-xs text-ink/50 dark:text-ivory/50">{n.excerpt}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
