import { motion } from 'framer-motion';
import { Heart, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatCurrency } from '@/lib/utils';
import type { CelebrityWithCategory } from '@/types';

interface CelebrityCardProps {
  celebrity: CelebrityWithCategory;
  index?: number;
}

export function CelebrityCard({ celebrity, index = 0 }: CelebrityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl"
    >
      <Link to={`/celebrities/${celebrity.slug}`} className="block" aria-label={`View ${celebrity.name}'s profile`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-ink/5 dark:bg-ivory/5">
          <LazyImage
            src={celebrity.profile_image_url}
            alt={celebrity.name}
            imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-accent/0 mix-blend-overlay transition-colors duration-700 group-hover:bg-accent/20" />

          {celebrity.popularity >= 90 && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 font-sans text-[0.65rem] font-bold uppercase tracking-widest text-primary">
              <Star className="h-3 w-3 fill-current" /> Icon
            </span>
          )}

          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-black/30 p-2.5 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-accent hover:text-primary focus-visible:opacity-100 group-hover:opacity-100"
            aria-label={`Save ${celebrity.name}`}
          >
            <Heart className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="mb-1 font-sans text-[0.65rem] font-semibold uppercase tracking-luxury text-accent-soft">
              {celebrity.category?.name ?? 'Talent'}
            </p>
            <h3 className="font-display text-xl font-semibold text-white md:text-2xl">{celebrity.name}</h3>
            <p className="mt-1 line-clamp-1 text-sm text-white/70">{celebrity.tagline}</p>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[0.7rem] text-white/80">
                {celebrity.country && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {celebrity.country}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 text-accent-soft" /> {celebrity.booking_count} bookings
                </span>
              </div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-sans text-[0.7rem] font-semibold text-white backdrop-blur-md">
                from {formatCurrency(celebrity.price_per_event, celebrity.currency)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
