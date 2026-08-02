import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function Events() {
  return (
    <>
      <SEO title="Events" noindex />
      <GenericCrud
        table="events"
        title="Events"
        description="Concerts, tours and live shows featured across the platform."
        createLabel="New Event"
        fields={[
          { name: 'title', label: 'Title', required: true },
          { name: 'slug', label: 'Slug', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'image_url', label: 'Cover Image', type: 'image' },
          { name: 'venue', label: 'Venue' },
          { name: 'location', label: 'Location' },
          { name: 'city', label: 'City' },
          { name: 'country', label: 'Country' },
          { name: 'starts_at', label: 'Starts At', type: 'text', placeholder: '2026-01-01T19:00:00Z' },
          { name: 'ends_at', label: 'Ends At', type: 'text', placeholder: '2026-01-01T23:00:00Z' },
          { name: 'ticket_price', label: 'Ticket Price', type: 'number' },
          { name: 'currency', label: 'Currency' },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['title', 'slug', 'city', 'country', 'venue']}
        csvColumns={[
          { key: 'title', label: 'Title' },
          { key: 'city', label: 'City' },
          { key: 'country', label: 'Country' },
          { key: 'starts_at', label: 'Starts At' },
          { key: 'ticket_price', label: 'Ticket Price' },
          { key: 'is_active', label: 'Active' },
        ]}
        rowLabel={(row) => (row as { title?: string }).title ?? 'Event'}
        columns={[
          {
            key: 'title',
            label: 'Event',
            sortable: true,
            render: (r) => {
              const row = r as { title: string; image_url: string | null; city: string | null; country: string | null };
              return (
                <div className="flex items-center gap-3">
                  <LazyImage src={row.image_url} alt={row.title} className="h-10 w-14 rounded-lg" />
                  <div>
                    <p className="max-w-xs font-medium">{row.title}</p>
                    <p className="text-xs text-ink/45 dark:text-ivory/45">{row.city}, {row.country}</p>
                  </div>
                </div>
              );
            },
          },
          {
            key: 'starts_at',
            label: 'Date',
            sortable: true,
            render: (r) => <span className="whitespace-nowrap">{formatDate((r as { starts_at: string }).starts_at)}</span>,
          },
          {
            key: 'ticket_price',
            label: 'Tickets',
            render: (r) => {
              const row = r as { ticket_price: number | null; currency: string };
              return row.ticket_price != null ? formatCurrency(row.ticket_price, row.currency) : '—';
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
