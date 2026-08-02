import { Quote, Star } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmblaCarousel } from '@/components/ui/EmblaCarousel';
import { useTestimonials } from '@/hooks/useContent';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const { data } = useTestimonials();

  return (
    <section className="section-pad bg-primary text-ivory" aria-labelledby="testimonials-heading">
      <div className="container-lux">
        <SectionHeader
          light
          eyebrow="Word of mouth"
          title="Loved by Clients Worldwide"
          description="From private galas to global summits — hear from those who booked the extraordinary."
        />

        <div id="testimonials-heading" className="mt-14">
          <EmblaCarousel autoplay slidesClassName="[&>*]:w-[90%] sm:[&>*]:w-[55%] lg:[&>*]:w-[34%]">
            {(data ?? []).map((t) => (
              <div key={t.id} className="relative shrink-0">
                <figure className="card-lux flex h-full flex-col bg-ivory/[0.04] p-8 dark:border-ivory/10">
                  <Quote className="h-8 w-8 text-accent" />
                  <blockquote className="mt-5 flex-1 text-base leading-relaxed text-ivory/80">"{t.quote}"</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-ivory/10 pt-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-display text-lg font-semibold text-accent-soft">
                      {t.client_name[0]}
                    </span>
                    <div>
                      <figcaption className="font-sans text-sm font-semibold text-white">{t.client_name}</figcaption>
                      <p className="text-xs text-ivory/50">{t.client_role}{t.company ? ` · ${t.company}` : ''}</p>
                    </div>
                    <span className="ml-auto flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('h-4 w-4', i < t.rating ? 'fill-accent text-accent' : 'text-ivory/20')} />
                      ))}
                    </span>
                  </div>
                </figure>
              </div>
            ))}
          </EmblaCarousel>
        </div>
      </div>
    </section>
  );
}
