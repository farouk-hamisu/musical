import { CalendarDays, Clock, MapPin, Ticket } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useEvents } from '@/hooks/useContent';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import { PageLoader } from '@/components/ui/Skeleton';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function EventDetail() {
  const { slug = '' } = useParams();
  const { data, isLoading } = useEvents();
  const event = data?.find((e) => e.slug === slug);
  const related = (data ?? []).filter((e) => e.slug !== slug).slice(0, 3);

  if (isLoading) return <PageLoader />;

  if (!event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory dark:bg-primary">
        <p className="font-display text-2xl">Event not found</p>
        <Button to="/events" variant="gold" className="mt-6">
          Back to events
        </Button>
      </div>
    );
  }

  return (
    <>
      <SEO title={event.title} description={event.description ?? event.title} url={`/events/${event.slug}`} image={event.image_url ?? undefined} />
      <section className="relative overflow-hidden bg-primary text-ivory">
        <div className="absolute inset-0">
          <LazyImage src={event.image_url} alt="" eager className="h-full w-full" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="container-lux relative z-10 flex min-h-[60vh] flex-col justify-end pb-16 pt-36">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-luxury text-accent-soft">
              {event.category_id ? 'Event' : 'Featured'}
            </span>
            <span className="rounded-full border border-white/15 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-white/70">
              {formatDate(event.starts_at)}
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-display-md font-semibold text-white">{event.title}</h1>
          <p className="mt-4 max-w-2xl text-base text-white/70">{event.description}</p>
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-primary">
        <div className="container-lux grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: CalendarDays, label: 'Date', value: formatDateTime(event.starts_at) },
                { icon: Clock, label: 'Ends', value: event.ends_at ? formatDateTime(event.ends_at) : 'TBC' },
                { icon: MapPin, label: 'Venue', value: [event.venue, event.location, event.city, event.country].filter(Boolean).join(' · ') },
                { icon: Ticket, label: 'Tickets from', value: event.ticket_price != null ? formatCurrency(event.ticket_price, event.currency) : 'On request' },
              ].map((item) => (
                <div key={item.label} className="card-lux flex items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-deep dark:text-accent-soft">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">{item.label}</p>
                    <p className="mt-1 text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {event.description && (
              <div className="mt-10">
                <h2 className="font-display text-display-sm font-medium">About this event</h2>
                <p className="mt-5 text-base leading-loose text-ink/70 dark:text-ivory/70">{event.description}</p>
              </div>
            )}
          </div>

          <aside>
            <div className="card-lux sticky top-28 p-7">
              <p className="font-sans text-xs uppercase tracking-luxury text-ink/45 dark:text-ivory/45">Tickets</p>
              <p className="mt-2 font-display text-3xl font-semibold text-accent-deep dark:text-accent-soft">
                {event.ticket_price != null ? formatCurrency(event.ticket_price, event.currency) : 'On request'}
              </p>
              <p className="mt-2 text-sm text-ink/55 dark:text-ivory/55">
                Book this experience or purchase via our concierge team.
              </p>
              <Button to="/booking" variant="gold" className="mt-6 w-full">
                Request Access
              </Button>
              <Button to="/contact" variant="outline" className="mt-3 w-full">
                Ask a question
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-surface-muted dark:bg-primary-soft">
          <div className="container-lux">
            <h2 className="font-display text-display-sm font-medium">More Events</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} to={`/events/${r.slug}`} className="group card-lux overflow-hidden transition-all hover:border-accent/40">
                  <div className="relative aspect-video overflow-hidden">
                    <LazyImage src={r.image_url} alt={r.title} imgClassName="transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <p className="font-sans text-xs text-ink/45 dark:text-ivory/45">{formatDate(r.starts_at)} · {r.city}</p>
                    <h3 className="mt-1 line-clamp-2 font-display text-base font-semibold">{r.title}</h3>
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
