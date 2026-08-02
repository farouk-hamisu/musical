import { Globe2, Gem, Handshake, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Newsletter } from '@/components/home/Newsletter';

const VALUES = [
  { icon: Gem, title: 'Uncompromising Luxury', description: 'Every booking is curated to the highest standard of excellence.' },
  { icon: ShieldCheck, title: 'Absolute Trust', description: 'Verification, security and discretion are non-negotiable.' },
  { icon: Sparkles, title: 'Extraordinary Access', description: 'We open doors that simply do not exist anywhere else.' },
  { icon: Handshake, title: 'True Partnership', description: 'We work side-by-side with clients and talent alike.' },
  { icon: Globe2, title: 'Global Excellence', description: 'A seamless experience across 65+ countries and time zones.' },
  { icon: Target, title: 'Perfection in Detail', description: 'From first call to final applause, no detail goes unnoticed.' },
];

export default function About() {
  return (
    <>
      <SEO title="About Us" description="MUSICAL is the world's premier celebrity booking platform — trusted, luxurious and globally connected." url="/about" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Our story</p>
          <h1 className="max-w-3xl font-display text-display-lg font-medium text-balance">
            The world's most trusted bridge between icons and the moments that matter.
          </h1>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1400&auto=format&fit=crop"
                alt="An elegant stage performance"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-base leading-loose text-ink/70 dark:text-ivory/70">
                MUSICAL was founded on a simple conviction: booking a world-class celebrity should feel as
                extraordinary as the event itself. Too often it is a maze of agents, emails and uncertainty.
              </p>
              <p className="mt-5 text-base leading-loose text-ink/70 dark:text-ivory/70">
                We built a platform where verified talent, transparent pricing and white-glove management come
                together. Every celebrity on our roster is confirmed against official representation. Every booking
                is handled by a dedicated manager. Every detail is orchestrated until the final applause.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8 dark:border-ivory/10">
                {[
                  { value: 1200, suffix: '+', label: 'Celebrities' },
                  { value: 8500, suffix: '+', label: 'Bookings' },
                  { value: 98, suffix: '%', label: 'Satisfaction' },
                ].map((s) => (
                  <div key={s.label}>
                    <AnimatedCounter target={s.value} suffix={s.suffix} className="font-display text-3xl font-semibold text-accent-deep dark:text-accent-soft" />
                    <p className="mt-1 font-sans text-xs uppercase tracking-widest text-ink/45 dark:text-ivory/45">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-muted dark:bg-primary-soft">
        <div className="container-lux">
          <SectionHeader eyebrow="What we stand for" title="Our Values" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <RevealItem key={v.title}>
                <div className="card-lux h-full p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-deep dark:text-accent-soft">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55 dark:text-ivory/55">{v.description}</p>
                </div>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
