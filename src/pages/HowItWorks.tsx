import { motion } from 'framer-motion';
import { CalendarCheck, CalendarPlus, CreditCard, PartyPopper, Search, UserCheck, Wallet } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Newsletter } from '@/components/home/Newsletter';

const STEPS = [
  {
    icon: Search,
    title: '1. Choose Your Celebrity',
    description: 'Browse the verified roster, filter by category and price, and select the icon who fits your occasion. Every profile shows pricing, availability and management details.',
  },
  {
    icon: CalendarPlus,
    title: '2. Submit Your Booking',
    description: 'Complete the short booking form — event type, date, venue, budget and notes. No account required, no hidden steps.',
  },
  {
    icon: Wallet,
    title: '3. Make Payment',
    description: 'Pay by bank transfer or crypto (BTC, ETH, USDT, USDC, BNB, SOL). Upload proof of payment securely; our team verifies it promptly.',
  },
  {
    icon: UserCheck,
    title: '4. Management Confirms',
    description: 'A dedicated manager reviews your request, confirms the celebrity, and coordinates every detail of the engagement.',
  },
  {
    icon: CreditCard,
    title: '5. Fan Cards & Extras',
    description: 'Optional: become a member with a Fan Card for perks, or make a donation to the celebrity\'s causes — each with receipts.',
  },
  {
    icon: PartyPopper,
    title: '6. The Moment',
    description: 'Your celebrity attends, performs, or delivers their message. You enjoy the applause — we handle everything else.',
  },
];

export default function HowItWorks() {
  return (
    <>
      <SEO title="How It Works" description="From choosing a celebrity to the final applause — learn how MUSICAL orchestrates every booking." url="/how-it-works" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">The process</p>
          <h1 className="font-display text-display-lg font-medium">How It Works</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            A refined six-step process designed so the extraordinary feels effortless.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux">
          <div className="relative space-y-8 before:absolute before:left-6 before:top-6 before:hidden before:h-[calc(100%-3rem)] before:w-px before:bg-ink/10 lg:before:block dark:before:bg-ivory/10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.06 }}
                className="card-lux relative lg:ml-16 lg:pl-0"
              >
                <div className="flex flex-col gap-6 p-8 md:flex-row md:items-start">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent-deep lg:absolute lg:-left-16 dark:text-accent-soft">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-semibold">{step.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60 dark:text-ivory/60">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <SectionHeader eyebrow="Ready when you are" title="Begin Your Booking Today" />
            <a href="/booking" className="btn-gold mt-8 inline-flex">
              <CalendarCheck className="h-4 w-4" /> Start a Booking
            </a>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
