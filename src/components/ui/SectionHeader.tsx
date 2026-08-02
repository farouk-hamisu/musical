import { cn } from '@/lib/utils';
import { Reveal } from '@/components/ui/Reveal';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({ eyebrow, title, description, align = 'center', light, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left', className)}>
      {eyebrow && (
        <p className={cn('eyebrow mb-4', light ? 'text-accent-soft' : 'text-accent-deep dark:text-accent-soft')}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn('font-display text-display-md font-medium text-balance', light ? 'text-ivory' : 'text-ink dark:text-ivory')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-5 text-base leading-relaxed text-pretty md:text-lg', light ? 'text-ivory/70' : 'text-ink/60 dark:text-ivory/60')}>
          {description}
        </p>
      )}
      <div className={cn('divider-gold mt-8', align === 'center' && 'mx-auto')} />
    </Reveal>
  );
}
