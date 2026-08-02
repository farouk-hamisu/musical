import { Marquee } from '@/components/ui/Marquee';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useSponsors, usePartners } from '@/hooks/useContent';

export function BrandsAndPartners() {
  const { data: sponsors } = useSponsors();
  const { data: partners } = usePartners();
  const logos = [...(sponsors ?? []), ...(partners ?? [])].slice(0, 10);

  return (
    <section className="section-pad bg-surface-muted dark:bg-primary-soft" aria-labelledby="brands-heading">
      <div className="container-lux">
        <SectionHeader
          eyebrow="In good company"
          title="Brands & Partners"
          description="Proudly working alongside the world's most distinguished names."
        />
      </div>
      <div id="brands-heading" className="mt-14">
        <Marquee>
          {logos.map((logo) => (
            <div key={logo.id} className="flex items-center gap-3 px-4 opacity-50 transition-opacity hover:opacity-100">
              <img
                src={logo.logo_url ?? ''}
                alt={logo.name}
                loading="lazy"
                className="h-10 w-auto object-contain grayscale transition-all duration-500 hover:grayscale-0"
              />
              <span className="font-display text-xl font-semibold uppercase tracking-widest text-ink/40 dark:text-ivory/40">
                {logo.name}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
