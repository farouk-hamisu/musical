import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'gold' | 'neutral' | 'success' | 'danger' | 'warning' | 'info';

const tones: Record<Tone, string> = {
  gold: 'border-accent/30 bg-accent/10 text-accent-deep dark:text-accent-soft',
  neutral: 'border-ink/10 bg-ink/5 text-ink/70 dark:border-ivory/15 dark:bg-ivory/5 dark:text-ivory/70',
  success: 'border-success/30 bg-success-soft text-success dark:bg-success/10',
  danger: 'border-danger/30 bg-danger-soft text-danger dark:bg-danger/10',
  warning: 'border-warning/30 bg-warning-soft text-warning dark:bg-warning/10',
  info: 'border-info/30 bg-info-soft text-info dark:bg-info/10',
};

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return <span className={cn('badge-lux', tones[tone], className)}>{children}</span>;
}

const STATUS_TONE: Record<string, Tone> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
  completed: 'info',
  cancelled: 'neutral',
  active: 'success',
  expired: 'neutral',
  verified: 'success',
  published: 'success',
  draft: 'neutral',
  archived: 'neutral',
  new: 'info',
  read: 'neutral',
  replied: 'success',
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge tone={STATUS_TONE[status] ?? 'neutral'} className={className}>
      {status}
    </Badge>
  );
}
