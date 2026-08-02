import { motion } from 'framer-motion';
import { ArrowRight, Check, Crown, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';
import { useFanCards } from '@/hooks/useContent';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

const TIER_META: Record<string, { badge: string; text: string; card: string }> = {
  silver: { badge: 'border-[#C0C0C0] bg-[#C0C0C0]/10 text-[#A8A8A8]', text: 'text-ivory/70', card: 'bg-zinc-500' },
  gold: { badge: 'border-accent bg-accent/15 text-accent-soft', text: 'text-accent-soft', card: 'bg-yellow-700' },
  platinum: { badge: 'border-[#B9C0C7] bg-[#B9C0C7]/15 text-[#D8DDE3]', text: 'text-ivory/80', card: 'bg-slate-400' },
  diamond: { badge: 'border-[#A3C3DD] bg-[#A3C3DD]/15 text-[#CFE3F5]', text: 'text-[#CFE3F5]', card: 'bg-cyan-600' },
  vip_elite: { badge: 'border-accent bg-accent text-primary', text: 'text-accent-soft', card: 'bg-zinc-800' },
};

export default function FanCards() {
  const { data } = useFanCards();
  const tiers = data ?? [];

  return (
    <>
      <SEO title="Fan Cards" description="Join the MUSICAL inner circle with Silver, Gold, Platinum, Diamond and VIP Elite membership tiers." url="/fan-cards" />
      <section className="relative overflow-hidden bg-primary pb-24 pt-32 text-ivory md:pt-40">
        <div className="container-lux relative">
          <p className="eyebrow mb-4 text-accent-soft">Membership</p>
          <h1 className="font-display text-display-lg font-medium text-balance">Fan Card Membership</h1>
          <p className="mt-4 max-w-2xl text-ivory/60">
            A digital membership that unlocks exclusive perks, priority access and unforgettable moments with your
            favorite icons. Every card is unique, with a dedicated number and QR code.
          </p>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {tiers.map((card, i) => {
              const meta = TIER_META[card.tier] ?? TIER_META.silver;
              const isFeatured = card.is_featured;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className={cn(
                    'relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-2',
                    isFeatured ? 'border-accent/60 bg-accent/[0.07] shadow-lux' : 'border-ivory/10 bg-ivory/[0.03]',
                  )}
                >
                  {isFeatured && (
                    <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent px-3 py-1 font-sans text-[0.6rem] font-bold uppercase tracking-widest text-primary">
                      <Crown className="h-3 w-3" /> Featured
                    </span>
                  )}
                  <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 font-sans text-[0.6rem] font-bold uppercase tracking-widest', meta.badge)}>
                    <Sparkles className="h-3 w-3" /> {card.name}
                  </span>
                  <p className="mt-4 font-display text-3xl font-semibold text-white">
                    {formatCurrency(card.price, card.currency)}
                    <span className="font-sans text-xs font-medium text-ivory/40"> / year</span>
                  </p>
                  <p className={cn('mt-1 font-sans text-xs uppercase tracking-widest', meta.text)}>
                    {card.duration_months} months
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {(card.benefits as unknown as string[]).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[0.82rem] text-ivory/70">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-soft" /> {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/fan-cards/order/${card.tier}`}
                    className={cn('btn mt-7 w-full', isFeatured ? 'btn-gold' : 'btn-outline border-ivory/25 text-ivory hover:bg-ivory hover:text-primary')}
                  >
                    Get {card.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory dark:bg-primary">
        <div className="container-lux">
          <SectionHeader
            eyebrow="Your card, elevated"
            title="A Digital Card Built Like a Luxury Asset"
            description="Your Fan Card arrives instantly as a beautifully designed digital asset with a unique number, scannable QR code and downloadable artwork."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Verified & Secure', description: 'Unique card number tied to your identity, fully verifiable.' },
              { icon: Sparkles, title: 'Instant Delivery', description: 'Your digital card is generated the moment your payment is approved.' },
              { icon: Crown, title: 'Exclusive Access', description: 'Membership perks apply across bookings, events and experiences.' },
            ].map((f) => (
              <RevealItem key={f.title}>
                <div className="card-lux h-full p-8 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-deep dark:text-accent-soft">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-ink/55 dark:text-ivory/55">{f.description}</p>
                </div>
              </RevealItem>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/how-it-works" className="group inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-ink/60 hover:text-accent dark:text-ivory/60">
              See how it works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
