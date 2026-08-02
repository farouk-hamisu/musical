import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useHomepageSections } from '@/hooks/useContent';

const stats = [
  { value: 1200, suffix: '+', label: 'Verified Celebrities' },
  { value: 8500, suffix: '+', label: 'Bookings Delivered' },
  { value: 65, suffix: '+', label: 'Countries Served' },
];

export function Hero() {
  const { data: sections } = useHomepageSections();
  const hero = sections?.find((s) => s.key === 'hero');
  const title = hero?.title ?? 'Where the World Meets Its Icons';
  const description =
    hero?.description ?? 'Book the most celebrated names in entertainment. Curated, verified, and managed with uncompromising luxury.';

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-primary" aria-label="Introduction">
      <div className="absolute inset-0">
        <motion.img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop"
          alt=""
          aria-hidden
          className="h-full w-full object-cover opacity-60"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="container-lux relative z-10 pb-28 pt-32">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-display-xl font-medium text-balance text-white"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to="/booking" variant="gold" size="lg">
              <Calendar className="h-4 w-4" /> Book a Celebrity
            </Button>
            <Button to="/celebrities" variant="outline" size="lg" className="border-white/25 text-white hover:bg-white hover:text-primary">
              Explore Celebrities <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/fan-cards" variant="ghost" size="lg" className="text-white/80 hover:text-white">
              <Play className="h-4 w-4 text-accent-soft" /> Become a Fan
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-3xl font-semibold text-white md:text-4xl"
                />
                <p className="mt-1 font-sans text-[0.65rem] uppercase tracking-widest text-white/55">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-hidden
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <div className="h-2 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
