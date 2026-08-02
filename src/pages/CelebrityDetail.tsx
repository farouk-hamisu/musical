import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  ChevronRight,
  Globe2,
  Heart,
  Instagram,
  Languages,
  Music2,
  Share2,
  Star,
  Trophy,
  Twitter,
  Youtube,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useCelebrity, useCelebrities, useEvents, useGallery, useVideos } from '@/hooks/useContent';
import { CelebrityCard } from '@/components/celebrity/CelebrityCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { PageLoader } from '@/components/ui/Skeleton';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { Lightbox } from '@/components/ui/Lightbox';
import { Modal } from '@/components/ui/Modal';
import { formatCurrency, formatDate, formatNumber } from '@/lib/utils';
import type { CareerMilestone, SocialMedia } from '@/types';

function Timeline({ timeline }: { timeline: unknown }) {
  const items = (timeline as CareerMilestone[]) ?? [];
  if (items.length === 0) return null;
  return (
    <div className="relative space-y-8 pl-8 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-ink/10 dark:before:bg-ivory/10">
      {items.map((item, i) => (
        <RevealItem key={i} className="relative">
          <span className="absolute -left-8 top-1 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 border-accent bg-ivory dark:bg-primary">
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
          <p className="font-sans text-xs font-bold uppercase tracking-luxury text-accent-deep dark:text-accent-soft">{item.year}</p>
          <h4 className="mt-1 font-display text-lg font-semibold">{item.title}</h4>
          {item.description && <p className="mt-1 text-sm leading-relaxed text-ink/55 dark:text-ivory/55">{item.description}</p>}
        </RevealItem>
      ))}
    </div>
  );
}

export default function CelebrityDetail() {
  const { slug = '' } = useParams();
  const { data: celebrity, isLoading } = useCelebrity(slug);
  const { data: allCelebrities } = useCelebrities();
  const { data: events } = useEvents();
  const { data: gallery } = useGallery();
  const { data: videos } = useVideos();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    if (celebrity) window.scrollTo({ top: 0 });
  }, [slug, celebrity]);

  const galleryImages = useMemo(() => {
    const own = gallery?.filter((g) => g.celebrity_id === celebrity?.id) ?? [];
    const featured = own.length > 0 ? own : (celebrity?.gallery ?? []).map((src, i) => ({ id: `${i}`, image_url: src, title: celebrity?.name ?? 'Celebrity', alt_text: `${celebrity?.name ?? 'Celebrity'} photo ${i + 1}`, tags: [], sort_order: i, is_active: true, is_featured: false, created_at: '', updated_at: '', folder: null, width: null, height: null, category_id: null, celebrity_id: celebrity?.id }));
    return featured.map((g) => ({ src: g.image_url, alt: g.alt_text ?? g.title ?? `${celebrity?.name} photo` }));
  }, [gallery, celebrity]);

  const related = useMemo(
    () => (allCelebrities ?? []).filter((c) => c.category_id === celebrity?.category_id && c.id !== celebrity?.id).slice(0, 4),
    [allCelebrities, celebrity],
  );

  const upcomingEvents = (events ?? []).filter((e) => e.is_active && new Date(e.starts_at) > new Date()).slice(0, 3);

  if (isLoading) return <PageLoader />;

  if (!celebrity) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ivory text-center dark:bg-primary">
        <p className="font-display text-2xl">Celebrity not found</p>
        <p className="mt-2 text-sm text-ink/50 dark:text-ivory/50">The profile you're looking for doesn't exist.</p>
        <Button to="/celebrities" variant="gold" className="mt-6">
          Back to celebrities
        </Button>
      </div>
    );
  }

  const socials: SocialMedia = (celebrity.social_media ?? {}) as SocialMedia;
  const socialLinks = [
    { icon: Instagram, href: socials.instagram, label: 'Instagram' },
    { icon: Twitter, href: socials.twitter, label: 'Twitter' },
    { icon: Youtube, href: socials.youtube, label: 'YouTube' },
  ].filter((s) => s.href);

  const bio = celebrity.biography?.split('\n\n') ?? [];

  return (
    <>
      <SEO
        title={celebrity.meta_title ?? celebrity.name}
        description={celebrity.meta_description ?? celebrity.tagline ?? `Book ${celebrity.name} for your event.`}
        url={`/celebrities/${celebrity.slug}`}
        type="profile"
        image={celebrity.profile_image_url ?? undefined}
        jsonLd={[
          {
            '@type': 'Person',
            name: celebrity.name,
            jobTitle: celebrity.category?.name,
            description: celebrity.tagline,
            country: celebrity.country,
            image: celebrity.profile_image_url,
            url: `/celebrities/${celebrity.slug}`,
            sameAs: socialLinks.map((s) => s.href),
          },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[72vh] overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <LazyImage src={celebrity.cover_image_url} alt="" eager className="h-full w-full" />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="container-lux relative z-10 flex min-h-[72vh] flex-col justify-end pb-16 pt-36">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-[280px_1fr]"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mx-auto h-64 w-64 overflow-hidden rounded-3xl border-4 border-white/20 shadow-lux md:h-72 md:w-72"
              >
                <LazyImage src={celebrity.profile_image_url} alt={celebrity.name} eager />
              </motion.div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/celebrities?category=${celebrity.category?.slug ?? ''}`}
                  className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-luxury text-accent-soft"
                >
                  {celebrity.category?.name ?? 'Talent'}
                </Link>
                {celebrity.is_available && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-widest text-success">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Available for booking
                  </span>
                )}
              </div>
              <h1 className="mt-5 font-display text-display-lg font-medium text-white">{celebrity.name}</h1>
              <p className="mt-2 font-display text-xl italic text-accent-soft">{celebrity.tagline}</p>

              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/70">
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-accent-soft" /> {celebrity.country}{celebrity.city ? ` · ${celebrity.city}` : ''}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Languages className="h-4 w-4 text-accent-soft" /> {celebrity.languages.join(', ')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Music2 className="h-4 w-4 text-accent-soft" /> {celebrity.genres.join(', ')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent-soft" /> {celebrity.popularity}% popularity
                </span>
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-accent-soft" /> {formatNumber(celebrity.followers_count)} followers
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="mr-2">
                  <p className="font-sans text-xs uppercase tracking-luxury text-white/50">Booking from</p>
                  <p className="font-display text-3xl font-semibold text-accent-soft">
                    {formatCurrency(celebrity.price_per_event, celebrity.currency)}
                  </p>
                </div>
                <Button to={`/booking/${celebrity.slug}`} variant="gold" size="lg">
                  <Calendar className="h-4 w-4" /> Book Now
                </Button>
                <Button to={`/donate/${celebrity.slug}`} variant="outline" size="lg" className="border-white/25 text-white hover:bg-white hover:text-primary">
                  <Heart className="h-4 w-4" /> Donate
                </Button>
                <Button to="/fan-cards" variant="ghost" size="lg" className="text-white/75 hover:text-white">
                  Fan Cards
                </Button>
                <button
                  onClick={() => setShareOpen(true)}
                  className="rounded-full border border-white/20 p-3.5 text-white/70 transition-colors hover:border-accent hover:text-accent"
                  aria-label="Share profile"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-6 flex gap-3">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="rounded-full border border-white/20 p-2.5 text-white/70 transition-all hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                  {socials.website && (
                    <a
                      href={socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Official website"
                      className="rounded-full border border-white/20 p-2.5 text-white/70 transition-all hover:border-accent hover:text-accent"
                    >
                      <Globe2 className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Biography & info */}
      <section className="section-pad bg-ivory dark:bg-primary">
        <div className="container-lux grid gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Biography</p>
              <h2 className="font-display text-display-sm font-medium">The Story</h2>
              <div className="mt-6 space-y-5 text-base leading-loose text-ink/70 dark:text-ivory/70">
                {(bio.length > 1 ? bio : [celebrity.biography ?? '']).map((para, i) => (
                  <p key={i} className={i === 0 ? 'drop-cap text-pretty' : 'text-pretty'}>
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {celebrity.career_timeline && (
              <Reveal className="mt-16">
                <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Career</p>
                <h2 className="font-display text-display-sm font-medium">Timeline</h2>
                <div className="mt-8">
                  <Timeline timeline={celebrity.career_timeline} />
                </div>
              </Reveal>
            )}

            {(celebrity.awards.length > 0 || celebrity.achievements.length > 0) && (
              <div className="mt-16 grid gap-8 sm:grid-cols-2">
                {celebrity.awards.length > 0 && (
                  <Reveal>
                    <div className="card-lux h-full p-7">
                      <div className="mb-5 flex items-center gap-3">
                        <Trophy className="h-5 w-5 text-accent" />
                        <h3 className="font-display text-lg font-semibold">Awards</h3>
                      </div>
                      <ul className="space-y-3">
                        {celebrity.awards.map((award) => (
                          <li key={award} className="flex items-start gap-3 text-sm text-ink/70 dark:text-ivory/70">
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            {award}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )}
                {celebrity.achievements.length > 0 && (
                  <Reveal>
                    <div className="card-lux h-full p-7">
                      <div className="mb-5 flex items-center gap-3">
                        <Star className="h-5 w-5 text-accent" />
                        <h3 className="font-display text-lg font-semibold">Achievements</h3>
                      </div>
                      <ul className="space-y-3">
                        {celebrity.achievements.map((achievement) => (
                          <li key={achievement} className="flex items-start gap-3 text-sm text-ink/70 dark:text-ivory/70">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )}
              </div>
            )}

            {/* Gallery */}
            {galleryImages.length > 0 && (
              <Reveal className="mt-16">
                <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Moments</p>
                <h2 className="font-display text-display-sm font-medium">Gallery</h2>
                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {galleryImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setLightboxIndex(i)}
                      className="group relative aspect-square overflow-hidden rounded-xl"
                      aria-label={`Open image ${i + 1}`}
                    >
                      <LazyImage
                        src={img.src}
                        alt={img.alt}
                        imgClassName="transition-transform duration-700 group-hover:scale-110"
                      />
                    </button>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <aside>
            <Reveal className="sticky top-28 space-y-6">
              <div className="card-lux p-7">
                <h3 className="font-display text-lg font-semibold">Booking Information</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-ink/50 dark:text-ivory/50">Starting price</dt>
                    <dd className="font-semibold">{formatCurrency(celebrity.price_per_event, celebrity.currency)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink/50 dark:text-ivory/50">Status</dt>
                    <dd>
                      <Badge tone={celebrity.is_available ? 'success' : 'neutral'}>{celebrity.is_available ? 'Available' : 'On request'}</Badge>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink/50 dark:text-ivory/50">Bookings</dt>
                    <dd className="font-semibold">{formatNumber(celebrity.booking_count)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink/50 dark:text-ivory/50">Management</dt>
                    <dd className="max-w-[55%] text-right">{celebrity.management ?? 'MUSICAL Talent'}</dd>
                  </div>
                </dl>
                <Button to={`/booking/${celebrity.slug}`} variant="gold" className="mt-6 w-full">
                  <Calendar className="h-4 w-4" /> Book {celebrity.name.split(' ')[0]}
                </Button>
                <Button to={`/donate/${celebrity.slug}`} variant="outline" className="mt-3 w-full">
                  <Heart className="h-4 w-4" /> Support {celebrity.name.split(' ')[0]}
                </Button>
              </div>

              {upcomingEvents.length > 0 && (
                <div className="card-lux p-7">
                  <h3 className="font-display text-lg font-semibold">Upcoming Events</h3>
                  <ul className="mt-4 space-y-3">
                    {upcomingEvents.map((event) => (
                      <li key={event.id}>
                        <Link to={`/events/${event.slug}`} className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5">
                          <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-accent/10 text-accent-deep dark:text-accent-soft">
                            <span className="font-display text-sm font-bold leading-none">{formatDate(event.starts_at).split(' ')[0]}</span>
                            <span className="text-[0.6rem] uppercase">{formatDate(event.starts_at).split(' ')[1]}</span>
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-sans text-sm font-semibold">{event.title}</span>
                            <span className="block text-xs text-ink/50 dark:text-ivory/50">{event.city}, {event.country}</span>
                          </span>
                          <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {videos?.some((v) => v.celebrity_id === celebrity.id) && (
                <div className="card-lux p-7">
                  <h3 className="font-display text-lg font-semibold">Videos</h3>
                  <ul className="mt-4 space-y-2">
                    {videos
                      .filter((v) => v.celebrity_id === celebrity.id)
                      .slice(0, 3)
                      .map((v) => (
                        <li key={v.id}>
                          <Link to="/videos" className="block rounded-xl p-2 text-sm transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5">
                            {v.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-pad bg-surface-muted dark:bg-primary-soft">
          <div className="container-lux">
            <p className="eyebrow mb-4 text-center text-accent-deep dark:text-accent-soft">You may also like</p>
            <h2 className="text-center font-display text-display-md font-medium">Related Celebrities</h2>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((c, i) => (
                <CelebrityCard key={c.id} celebrity={c} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {lightboxIndex !== null && (
        <Lightbox images={galleryImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}

      <Modal open={shareOpen} onClose={() => setShareOpen(false)} title="Share this profile">
        <p className="text-sm text-ink/60 dark:text-ivory/60">
          Copy the link to share {celebrity.name}'s profile with friends and event planners.
        </p>
        <div className="mt-4 flex items-center gap-2">
          <input readOnly value={typeof window !== 'undefined' ? window.location.href : ''} className="input-lux" aria-label="Profile URL" />
          <Button
            variant="gold"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              setShareOpen(false);
            }}
          >
            Copy
          </Button>
        </div>
      </Modal>
    </>
  );
}
