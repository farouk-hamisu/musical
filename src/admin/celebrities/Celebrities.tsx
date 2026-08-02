import { Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatCurrency, formatCompact } from '@/lib/utils';

export default function Celebrities() {
  const { data, isLoading, remove, bulkRemove, toggle } = useCrud('celebrities');
  const { toast } = useToast();
  const navigate = useNavigate();

  return (
    <>
      <SEO title="Celebrities" noindex />
      <PageHeader
        title="Celebrities"
        description="Manage the talent roster — profiles, pricing, availability and media."
        action={{ label: 'Add Celebrity', to: '/admin/celebrities/new', icon: <Plus className="h-4 w-4" /> }}
      />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState
            title="No celebrities yet"
            description="Add your first celebrity to start building the roster."
            action={
              <Button to="/admin/celebrities/new" variant="gold">
                <Plus className="h-4 w-4" /> Add Celebrity
              </Button>
            }
          />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['name', 'slug', 'country', 'genres', 'tagline']}
            csvColumns={[
              { key: 'name', label: 'Name' },
              { key: 'category_id', label: 'Category' },
              { key: 'country', label: 'Country' },
              { key: 'price_per_event', label: 'Price' },
              { key: 'popularity', label: 'Popularity' },
              { key: 'booking_count', label: 'Bookings' },
              { key: 'is_available', label: 'Available' },
            ]}
            csvFilename="celebrities.csv"
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button
                size="sm"
                variant="danger"
                onClick={async () => {
                  if (!confirm(`Delete ${ids.length} celebrities?`)) return;
                  await bulkRemove.mutateAsync(ids);
                  toast(`${ids.length} celebrities deleted`, 'error');
                }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </Button>
            )}
            columns={[
              {
                key: 'name',
                label: 'Celebrity',
                sortable: true,
                render: (r) => {
                  const row = r as { name: string; profile_image_url: string | null; category?: { name: string } | null; tagline: string | null };
                  return (
                    <div className="flex items-center gap-3">
                      <LazyImage src={row.profile_image_url} alt={row.name} className="h-11 w-11 rounded-xl" />
                      <div className="min-w-0">
                        <p className="font-medium">{row.name}</p>
                        <p className="truncate text-xs text-ink/45 dark:text-ivory/45">{row.category?.name ?? '—'}</p>
                      </div>
                    </div>
                  );
                },
              },
              {
                key: 'country',
                label: 'Country',
                render: (r) => <span className="whitespace-nowrap">{(r as { country: string | null }).country ?? '—'}</span>,
              },
              {
                key: 'price_per_event',
                label: 'Price',
                sortable: true,
                render: (r) => {
                  const row = r as { price_per_event: number; currency: string };
                  return <span className="whitespace-nowrap">{formatCurrency(row.price_per_event, row.currency)}</span>;
                },
              },
              {
                key: 'popularity',
                label: 'Popularity',
                sortable: true,
                render: (r) => {
                  const p = (r as { popularity: number }).popularity;
                  return (
                    <span className="inline-flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {p}%
                    </span>
                  );
                },
              },
              {
                key: 'booking_count',
                label: 'Bookings',
                sortable: true,
                render: (r) => formatCompact((r as { booking_count: number }).booking_count),
              },
              {
                key: 'is_available',
                label: 'Available',
                render: (r) => {
                  const row = r as { id: string; is_available: boolean };
                  return (
                    <button
                      onClick={async () => {
                        await toggle.mutateAsync({ id: row.id, field: 'is_available' });
                        toast('Availability updated');
                      }}
                      role="switch"
                      aria-checked={row.is_available}
                      aria-label="Toggle availability"
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${row.is_available ? 'bg-success' : 'bg-ink/15 dark:bg-ivory/20'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${row.is_available ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  );
                },
              },
              {
                key: 'is_featured',
                label: 'Featured',
                render: (r) => {
                  const row = r as { id: string; is_featured: boolean };
                  return (
                    <button
                      onClick={async () => {
                        await toggle.mutateAsync({ id: row.id, field: 'is_featured' });
                        toast('Featured status updated');
                      }}
                      role="switch"
                      aria-checked={row.is_featured}
                      aria-label="Toggle featured"
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${row.is_featured ? 'bg-accent' : 'bg-ink/15 dark:bg-ivory/20'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${row.is_featured ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  );
                },
              },
              {
                key: 'status',
                label: 'Status',
                render: (r) => <StatusBadge status={(r as { is_trending: boolean }).is_trending ? 'trending' : 'active'} />,
              },
            ]}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                <button
                  onClick={() => navigate(`/admin/celebrities/${(row as { id: string }).id}/edit`)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="Edit celebrity"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={async () => {
                    if (!confirm('Delete this celebrity?')) return;
                    await remove.mutateAsync((row as { id: string }).id);
                    toast('Celebrity deleted', 'error');
                  }}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                  aria-label="Delete celebrity"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          />
        )}
      </div>
    </>
  );
}
