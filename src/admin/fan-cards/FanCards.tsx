import { Crown } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

const TIER_STYLES: Record<string, string> = {
  silver: 'text-[#A8A8A8]',
  gold: 'text-accent-soft',
  platinum: 'text-[#D8DDE3]',
  diamond: 'text-[#CFE3F5]',
  vip_elite: 'text-accent-soft',
};

export default function FanCards() {
  return (
    <>
      <SEO title="Fan Cards" noindex />
      <GenericCrud
        table="fan_cards"
        title="Fan Card Tiers"
        description="Membership tiers with pricing, duration and benefits."
        createLabel="New Tier"
        fields={[
          { name: 'tier', label: 'Tier Key', type: 'select', options: ['silver', 'gold', 'platinum', 'diamond', 'vip_elite'], required: true },
          { name: 'name', label: 'Display Name', required: true },
          { name: 'price', label: 'Price', type: 'number', required: true },
          { name: 'currency', label: 'Currency' },
          { name: 'duration_months', label: 'Duration (months)', type: 'number' },
          { name: 'badge_color', label: 'Badge Color' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
          { name: 'benefits', label: 'Benefits (JSON array)', type: 'textarea', placeholder: '["Benefit one", "Benefit two"]' },
        ]}
        searchKeys={['name', 'tier']}
        csvColumns={[
          { key: 'name', label: 'Name' },
          { key: 'tier', label: 'Tier' },
          { key: 'price', label: 'Price' },
          { key: 'duration_months', label: 'Months' },
          { key: 'is_active', label: 'Active' },
        ]}
        rowLabel={(row) => (row as { name?: string }).name ?? 'Tier'}
        columns={[
          {
            key: 'name',
            label: 'Tier',
            sortable: true,
            render: (r) => {
              const row = r as { name: string; tier: string; is_featured: boolean };
              return (
                <div className="flex items-center gap-3">
                  <span className={cn('font-display text-lg font-semibold', TIER_STYLES[row.tier] ?? '')}>{row.name}</span>
                  {row.is_featured && <Crown className="h-4 w-4 text-accent" />}
                </div>
              );
            },
          },
          {
            key: 'price',
            label: 'Price',
            sortable: true,
            render: (r) => {
              const row = r as { price: number; currency: string };
              return <span className="font-semibold">{formatCurrency(row.price, row.currency)}</span>;
            },
          },
          {
            key: 'duration_months',
            label: 'Duration',
            render: (r) => <span>{((r as { duration_months: number }).duration_months)} months</span>,
          },
          {
            key: 'is_active',
            label: 'Status',
            render: (r) => <StatusBadge status={(r as { is_active: boolean }).is_active ? 'active' : 'archived'} />,
          },
        ]}
      />
    </>
  );
}
