import { Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useVideos } from '@/hooks/useContent';
import { LazyImage } from '@/components/ui/LazyImage';
import { Modal } from '@/components/ui/Modal';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCompact } from '@/lib/utils';
import { cn } from '@/lib/utils';

const TYPES = ['all', 'interview', 'music_video', 'behind_the_scenes', 'trailer', 'performance'];

export default function Videos() {
  const { data, isLoading } = useVideos();
  const [type, setType] = useState('all');
  const [playing, setPlaying] = useState<string | null>(null);

  const filtered = useMemo(() => (data ?? []).filter((v) => type === 'all' || v.video_type === type), [data, type]);

  return (
    <>
      <SEO title="Videos" description="Watch celebrity interviews, music videos, trailers, behind-the-scenes and performances." url="/videos" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Watch</p>
          <h1 className="font-display text-display-lg font-medium">Video Showcase</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Interviews, performances and behind-the-scenes moments from the world's most celebrated names.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  'rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all',
                  type === t
                    ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                    : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
              >
                {t.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="aspect-video rounded-2xl" />)
            : filtered.map((video) => (
                <button
                  key={video.id}
                  onClick={() => setPlaying(video.video_url)}
                  className="group relative block overflow-hidden rounded-2xl text-left"
                  aria-label={`Play ${video.title}`}
                >
                  <div className="relative aspect-video overflow-hidden bg-ink/5 dark:bg-ivory/5">
                    <LazyImage
                      src={video.thumbnail_url}
                      alt={video.title}
                      imgClassName="transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/20" />
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary transition-transform duration-500 group-hover:scale-110">
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                    </span>
                    <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 font-sans text-[0.6rem] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                      {video.video_type.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-2 font-display text-base font-semibold">{video.title}</h3>
                    <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">{formatCompact(video.views)} views</p>
                  </div>
                </button>
              ))}
        </div>

        {!isLoading && filtered.length === 0 && (
          <p className="py-20 text-center text-ink/50 dark:text-ivory/50">No videos in this category yet.</p>
        )}
      </section>

      <Modal open={!!playing} onClose={() => setPlaying(null)} title="Video Player" size="xl">
        {playing && (
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
            <video src={playing} className="h-full w-full" controls autoPlay playsInline />
          </div>
        )}
      </Modal>
    </>
  );
}
