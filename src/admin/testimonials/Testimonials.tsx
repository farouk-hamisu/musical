import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Testimonials() {
  return (
    <>
      <SEO title="Testimonials" noindex />
      <GenericCrud
        table="testimonials"
        title="Testimonials"
        description="Client testimonials displayed on the homepage carousel."
        createLabel="New Testimonial"
        fields={[
          { name: 'client_name', label: 'Client Name', required: true },
          { name: 'client_role', label: 'Role' },
          { name: 'company', label: 'Company' },
          { name: 'quote', label: 'Quote', type: 'textarea', required: true },
          { name: 'avatar_url', label: 'Avatar URL', type: 'image' },
          { name: 'rating', label: 'Rating (1-5)', type: 'number' },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['client_name', 'company', 'quote']}
        csvColumns={[
          { key: 'client_name', label: 'Client Name' },
          { key: 'company', label: 'Company' },
          { key: 'rating', label: 'Rating' },
          { key: 'is_active', label: 'Active' },
        ]}
        rowLabel={(row) => (row as { client_name?: string }).client_name ?? 'Testimonial'}
        columns={[
          {
            key: 'client_name',
            label: 'Client',
            sortable: true,
            render: (r) => {
              const row = r as { client_name: string; company: string | null; quote: string };
              return (
                <div>
                  <p className="font-medium">{row.client_name}</p>
                  <p className="text-xs text-ink/45 dark:text-ivory/45">{row.company ?? '—'}</p>
                  <p className="mt-0.5 max-w-xs truncate text-xs text-ink/40 dark:text-ivory/40">"{row.quote}"</p>
                </div>
              );
            },
          },
          {
            key: 'rating',
            label: 'Rating',
            render: (r) => {
              const rating = (r as { rating: number }).rating;
              return (
                <span className="flex gap-0.5" aria-label={`${rating} stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn('h-3.5 w-3.5', i < rating ? 'fill-accent text-accent' : 'text-ink/15 dark:text-ivory/15')} />
                  ))}
                </span>
              );
            },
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
