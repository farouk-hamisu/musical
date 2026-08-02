import { BadgeCheck, Globe2, Headphones, Lock, Sparkles, Zap, Users } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';

const FEATURES = [
  { icon: Zap, title: 'Fast Booking', description: 'Submit in minutes. Confirmations within 48 hours.' },
  { icon: BadgeCheck, title: 'Verified Talent', description: 'Every celebrity identity and representation is rigorously verified.' },
  { icon: Globe2, title: 'Worldwide Reach', description: 'Bookings across 65+ countries with seamless coordination.' },
  { icon: Lock, title: 'Secure Payments', description: 'Bank and crypto payments protected at every step.' },
  { icon: Users, title: 'Professional Management', description: 'Dedicated managers handle every detail end-to-end.' },
  { icon: Headphones, title: '24/7 Support', description: 'A concierge team available around the clock.' },
];

export function WhyChoose() {
  return (
    <section className="section-pad bg-surface-muted dark:bg-primary-soft" aria-labelledby="why-heading">
      <div className="container-lux">
        <SectionHeader
          eyebrow="The MUSICAL Standard"
          title="Why Choose MUSICAL"
          description="A platform engineered for trust, luxury and flawless execution — from first inquiry to final applause."
        />

        <div id="why-heading" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <RevealItem key={feature.title}>
              <div className="group card-lux h-full p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-deep transition-transform duration-500 group-hover:scale-110 dark:text-accent-soft">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55 dark:text-ivory/55">{feature.description}</p>
              </div>
            </RevealItem>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-luxury text-accent-deep dark:text-accent-soft">
            <Sparkles className="h-4 w-4" /> Trusted by Fortune 500 brands & global event houses
          </span>
        </div>
      </div>
    </section>
  );
}
