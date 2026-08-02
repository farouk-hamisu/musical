import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

const DONORS = [
  { name: 'Anonymous', amount: 25000 },
  { name: 'The Okafor Circle', amount: 50000 },
  { name: 'Anonymous', amount: 12000 },
  { name: 'Charity Gala 2026', amount: 75000 },
];

export function DonationSection() {
  const goal = 1000000;
  const raised = 682000;
  const pct = Math.round((raised / goal) * 100);

  return (
    <section className="relative overflow-hidden section-pad bg-ivory dark:bg-primary" aria-labelledby="donate-heading">
      <div className="container-lux relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Support your icons</p>
            <h2 id="donate-heading" className="font-display text-display-md font-medium text-balance">
              Fuel the Dreams Behind the Stage
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/60 dark:text-ivory/60">
              Donations power charitable causes championed by our artists — from education funds to global relief. Give
              anonymously or share your dedication, and receive a receipt for every contribution.
            </p>

            <div className="mt-8 max-w-lg">
              <div className="mb-2 flex items-end justify-between">
                <span className="font-sans text-sm text-ink/60 dark:text-ivory/60">Annual impact fund</span>
                <span className="font-display text-xl font-semibold text-accent-deep dark:text-accent-soft">
                  <AnimatedCounter target={pct} suffix="%" />
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink/10 dark:bg-ivory/10">
                <motion.div
                  className="h-full rounded-full bg-accent"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-3 flex justify-between font-sans text-xs text-ink/45 dark:text-ivory/45">
                <span>$<AnimatedCounter target={raised} /></span>
                <span>Goal $<AnimatedCounter target={goal} /></span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/donate" className="btn-gold">
                <Heart className="h-4 w-4" /> Donate Now
              </Link>
              <Link to="/donate" className="btn-outline">
                View campaigns <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="card-lux p-6">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-luxury text-ink/50 dark:text-ivory/50">
                Recent donations
              </p>
              <div className="space-y-4">
                {DONORS.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between border-b border-ink/5 pb-4 last:border-0 last:pb-0 dark:border-ivory/5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-display text-sm font-semibold text-accent-deep dark:text-accent-soft">
                        {d.name[0]}
                      </span>
                      <div>
                        <p className="font-sans text-sm font-semibold">{d.name}</p>
                        <p className="text-xs text-ink/45 dark:text-ivory/45">just now</p>
                      </div>
                    </div>
                    <span className="font-display text-lg font-semibold text-accent-deep dark:text-accent-soft">
                      ${d.amount.toLocaleString()}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="card-lux flex items-center gap-4 p-6">
              <ShieldCheck className="h-8 w-8 shrink-0 text-accent" />
              <p className="text-sm text-ink/60 dark:text-ivory/60">
                Every donation is verified and delivered with a receipt. Donate anonymously in full confidence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
