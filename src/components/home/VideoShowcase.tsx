import { Play } from 'lucide-react';
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmblaCarousel } from '@/components/ui/EmblaCarousel';
import { LazyImage } from '@/components/ui/LazyImage';
import { Modal } from '@/components/ui/Modal';
import { useVideos } from '@/hooks/useContent';
import { formatCompact } from '@/lib/utils';

export function VideoShowcase() {
  const { data } = useVideos();
  const featured = (data ?? []).slice(0, 6);
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section className="section-pad bg-surface-muted dark:bg-primary-soft" aria-labelledby="video-heading">
      <div className="container-lux">
        <SectionHeader
          eyebrow="Watch"
          title="Video Showcase"
          description="Interviews, music videos, behind-the-scenes and performances — go inside the world of your favorite icons."
        />

        <div id="video-heading" className="mt-14">
          <EmblaCarousel autoplay autoplayInterval={5000} slidesClassName="[&>*]:w-[85%] sm:[&>*]:w-[65%] lg:[&>*]:w-[48%]">
            {featured.map((video) => (
              <div key={video.id} className="relative shrink-0">
                <button
                  onClick={() => setPlaying(video.video_url)}
                  className="group relative block w-full overflow-hidden rounded-2xl text-left"
                  aria-label={`Play ${video.title}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <LazyImage
                      src={video.thumbnail_url}
                      alt={video.title}
                      imgClassName="transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/20" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-glow transition-transform duration-500 group-hover:scale-110">
                      <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                    </span>
                    <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 font-sans text-[0.65rem] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                      {video.video_type.replace(/_/g, ' ')}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-lg font-semibold text-white md:text-xl">{video.title}</h3>
                      <p className="mt-1 text-sm text-white/65">{formatCompact(video.views)} views</p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </EmblaCarousel>
        </div>

        <Modal open={!!playing} onClose={() => setPlaying(null)} title="Video Player" size="xl">
          {playing && (
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <video src={playing} className="h-full w-full" controls autoPlay playsInline />
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
