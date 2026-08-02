import { motion } from 'framer-motion';
import { ArrowRight, Building2, Cake, CalendarCheck, Clapperboard, Music, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealItem } from '@/components/ui/Reveal';

const EXPERIENCES = [
  {
    icon: Building2,
    title: 'Private Events',
    description: 'Intimate gatherings with the icons your guests revere.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: CalendarCheck,
    title: 'Corporate Events',
    description: 'Headline keynotes and appearances that elevate brand moments.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Cake,
    title: 'Birthday Wishes',
    description: 'A personal video message from your favorite star.',
    image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Video,
    title: 'Video Messages',
    description: 'Personalized greetings for milestones and special occasions.',
    image: 'https://images.unsplash.com/photo-1536421469767-cd057dce8e14?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Music,
    title: 'Concert Appearances',
    description: 'Live performances and surprise guest slots.',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop',
  },
  {
    icon: Clapperboard,
    title: 'VIP Experiences',
    description: 'Red carpets, premieres and backstage access.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
  },
];

export function Experiences() {
  return (
    <section className="section-pad bg-ivory dark:bg-primary" aria-labelledby="experiences-heading">
      <div className="container-lux">
        <SectionHeader
          eyebrow="Beyond the Stage"
          title="Exclusive Experiences"
          description="From private dinners to birthday wishes, access the moments money can't usually buy — orchestrated to perfection."
        />

        <div id="experiences-heading" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp) => (
            <RevealItem key={exp.title}>
              <motion.div
                whileHover="hover"
                className="group relative h-80 overflow-hidden rounded-2xl"
              >
                <motion.img
                  src={exp.image}
                  alt=""
                  aria-hidden
                  className="h-full w-full object-cover"
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/90 text-primary shadow-glow">
                    <exp.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">{exp.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{exp.description}</p>
                  <Link
                    to="/booking"
                    className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-accent-soft opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    Request this experience <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </div>
      </div>
    </section>
  );
}
