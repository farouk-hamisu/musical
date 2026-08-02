import { motion } from 'framer-motion';
import { CalendarCheck, PartyPopper, Search, UserCheck, Wallet } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';

const STEPS = [
  { icon: Search, step: '01', title: 'Choose a Celebrity', description: 'Browse verified talent and select the icon for your occasion.' },
  { icon: CalendarCheck, step: '02', title: 'Submit Your Booking', description: 'Share event details, budget and preferences in minutes.' },
  { icon: Wallet, step: '03', title: 'Make Payment', description: 'Pay by bank transfer or crypto and upload proof securely.' },
  { icon: UserCheck, step: '04', title: 'Management Confirms', description: 'Our team verifies and confirms your booking with you directly.' },
  { icon: PartyPopper, step: '05', title: 'Celebrity Attends', description: 'Your event becomes an unforgettable headline moment.' },
];

export function HowItWorks() {
  return (
    <section className="section-pad bg-primary text-ivory" aria-labelledby="how-heading">
      <div className="container-lux">
        <SectionHeader
          light
          eyebrow="Effortless"
          title="How It Works"
          description="A refined five-step process designed so the extraordinary feels effortless."
        />

        <div id="how-heading" className="mt-16 grid gap-10 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <RevealItem key={step.title}>
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, type: 'spring', bounce: 0.4 }}
                  className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10"
                >
                  <step.icon className="h-6 w-6 text-accent-soft" />
                </motion.div>
                <span className="absolute left-16 top-1 font-display text-4xl font-semibold text-white/10">{step.step}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/55">{step.description}</p>
                {i < STEPS.length - 1 && (
                  <span className="absolute -right-5 top-8 hidden h-px w-10 bg-accent/60 lg:block" aria-hidden />
                )}
              </div>
            </RevealItem>
          ))}
        </div>
      </div>
    </section>
  );
}
