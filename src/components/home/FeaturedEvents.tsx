import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmblaCarousel } from '@/components/ui/EmblaCarousel';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatDate, formatCurrency } from '@/lib/utils';
import { useEvents } from '@/hooks/useContent';

export function FeaturedEvents() {
  const { data } = useEvents();
  const featured = (data ?? []).filter((e) => e.is_featured).slice(0, 6);

  return (
    <section className="section-pad bg-ivory dark:bg-primary" aria-labelledby="events-heading">
      <div className="container-lux">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Mark your calendar"
            title="Featured Events"
            description="Concerts, tours, live shows and award nights — experience the icons up close."
            align="left"
          />
          <Link
            to="/events"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-ink/60 transition-colors hover:text-accent dark:text-ivory/60"
          >
            All events <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div id="events-heading" className="mt-14">
          <EmblaCarousel autoplay slidesClassName="[&>*]:w-[85%] sm:[&>*]:w-[60%] lg:[&>*]:w-[45%]">
            {featured.map((event) => (
              <div key={event.id} className="relative shrink-0">
                <Link to={`/events/${event.slug}`} className="group block overflow-hidden rounded-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <LazyImage
                      src={event.image_url}
                      alt={event.title}
                      imgClassName="transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1.5 font-sans text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                      {formatDate(event.starts_at).split(' ').slice(0, 2).join(' ')}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="font-display text-xl font-semibold text-white md:text-2xl">{event.title}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/70">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-accent-soft" /> {event.city}, {event.country}
                        </span>
                        {event.ticket_price != null && (
                          <span className="font-sans font-semibold text-accent-soft">from {formatCurrency(event.ticket_price, event.currency)}</span>
                        )}
                      </div>
                    </div>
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
