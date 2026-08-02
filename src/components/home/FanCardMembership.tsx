import { ArrowRight, Check, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';
import { useFanCards } from '@/hooks/useContent';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function FanCardMembership() {
  const { data } = useFanCards();
  const tiers = (data ?? []).filter((c) => c.is_active).slice(0, 4);

  return (
    <section className="section-pad bg-primary text-ivory" aria-labelledby="fancard-heading">
      <div className="container-lux">
        <SectionHeader
          light
          eyebrow="Join the inner circle"
          title="Fan Card Membership"
          description="Unlock exclusive perks, priority access and unforgettable moments with a MUSICAL Fan Card."
        />

        <div id="fancard-heading" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((card) => {
            const isFeatured = card.is_featured;
            return (
              <RevealItem key={card.id}>
                <div
                  className={cn(
                    'relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-2',
                    isFeatured
                      ? 'border-accent/60 bg-accent/15 shadow-lux'
                      : 'border-ivory/10 bg-ivory/[0.04]',
                  )}
                >
                  {isFeatured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 font-sans text-[0.6rem] font-bold uppercase tracking-widest text-primary">
                      <Crown className="h-3 w-3" /> Most popular
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold text-white">{card.name}</h3>
                  <p className="mt-3 font-display text-4xl font-semibold text-accent-soft">
                    {formatCurrency(card.price, card.currency)}
                    <span className="font-sans text-sm font-medium text-ivory/50"> /yr</span>
                  </p>
                  <div className="mt-6 flex-1 space-y-3">
                    {(card.benefits as unknown as string[]).map((benefit) => (
                      <p key={benefit} className="flex items-start gap-2 text-sm text-ivory/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" /> {benefit}
                      </p>
                    ))}
                  </div>
                  <Link
                    to={`/fan-cards/order/${card.tier}`}
                    className={cn(
                      'btn mt-8 w-full',
                      isFeatured ? 'btn-gold' : 'btn-outline border-ivory/25 text-ivory hover:bg-ivory hover:text-primary',
                    )}
                  >
                    Get {card.name}
                  </Link>
                </div>
              </RevealItem>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/fan-cards"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-accent-soft transition-colors hover:text-accent"
          >
            Compare all tiers <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
