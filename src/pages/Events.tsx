import { MapPin, Ticket } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useEvents } from '@/hooks/useContent';
import { LazyImage } from '@/components/ui/LazyImage';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function Events() {
  const { data, isLoading } = useEvents();
  const [past, setPast] = useState(false);

  const events = useMemo(
    () => {
      const now = new Date();
      return (data ?? []).filter((e) => (past ? new Date(e.starts_at) < now : new Date(e.starts_at) >= now));
    },
    [data, past],
  );

  return (
    <>
      <SEO title="Events" description="Discover upcoming concerts, tours, live shows, TV appearances and award ceremonies." url="/events" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Mark your calendar</p>
          <h1 className="font-display text-display-lg font-medium">Events</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Concerts, tours, live shows and award nights — be part of the moments the world talks about.
          </p>
          <div className="mt-8 flex gap-2">
            {(['upcoming', 'past'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setPast(k === 'past')}
                className={cn(
                  'rounded-full border px-5 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                  (k === 'past') === past
                    ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                    : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="aspect-[16/10] rounded-2xl" />)
            : events.map((event) => (
                <Link key={event.id} to={`/events/${event.slug}`} className="group card-lux overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-accent/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <LazyImage src={event.image_url} alt={event.title} imgClassName="transition-transform duration-[1200ms] group-hover:scale-110" />
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 font-sans text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                      {formatDate(event.starts_at)}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug">{event.title}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ink/55 dark:text-ivory/55">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-accent" /> {event.city}, {event.country}
                      </span>
                      {event.ticket_price != null && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-accent-deep dark:text-accent-soft">
                          <Ticket className="h-4 w-4" /> {formatCurrency(event.ticket_price, event.currency)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
        </div>
        {!isLoading && events.length === 0 && (
          <p className="py-20 text-center text-ink/50 dark:text-ivory/50">No events in this view.</p>
        )}
      </section>
    </>
  );
}
