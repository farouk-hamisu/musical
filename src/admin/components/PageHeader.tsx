import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: { label: string; to?: string; onClick?: () => void; icon?: ReactNode };
  children?: ReactNode;
}

export function PageHeader({ title, description, action, children }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold md:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-xl text-sm text-ink/55 dark:text-ivory/55">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        {children}
        {action &&
          (action.to ? (
            <Button to={action.to} variant="gold">
              {action.icon}
              {action.label}
            </Button>
          ) : (
            <Button onClick={action.onClick} variant="gold">
              {action.icon}
              {action.label}
            </Button>
          ))}
      </div>
    </div>
  );
}

export function StatCard({ label, value, icon, trend, tone = 'gold' }: { label: string; value: string; icon: ReactNode; trend?: string; tone?: 'gold' | 'success' | 'info' | 'warning' }) {
  const tones = {
    gold: 'bg-accent/10 text-accent-deep dark:text-accent-soft',
    success: 'bg-success-soft text-success dark:bg-success/10',
    info: 'bg-info-soft text-info dark:bg-info/10',
    warning: 'bg-warning-soft text-warning dark:bg-warning/10',
  };
  return (
    <div className={cn('card-lux flex items-start justify-between p-6')}>
      <div>
        <p className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">{label}</p>
        <p className="mt-2 font-display text-3xl font-semibold">{value}</p>
        {trend && <p className="mt-1 text-xs font-medium text-success">{trend}</p>}
      </div>
      <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl', tones[tone])}>{icon}</span>
    </div>
  );
}

export function BadgePill({ active, label, onToggle }: { active: boolean; label?: string; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={active}
      aria-label={label ?? 'Toggle active'}
      className={cn(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
        active ? 'bg-success' : 'bg-ink/15 dark:bg-ivory/20',
      )}
    >
      <span className={cn('inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform', active ? 'translate-x-6' : 'translate-x-1')} />
    </button>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-ink/50 dark:text-ivory/50">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
