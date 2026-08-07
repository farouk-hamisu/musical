import { Ban, Check, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, DateCell, StatusCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';

type Booking = Record<string, unknown> & { id: string };

export default function Bookings() {
  const { data, isLoading, update } = useCrud('bookings');
  const { toast } = useToast();
  const [viewing, setViewing] = useState<Booking | null>(null);

  const setStatus = async (row: Booking, status: string) => {
    await update.mutateAsync({ id: row.id, input: { status } });
    toast(`Booking ${row.booking_number} marked ${status}`);
    setViewing((v) => (v && v.id === row.id ? { ...v, status } : v));
  };

  return (
    <>
      <SEO title="Bookings" noindex />
      <PageHeader
        title="Bookings"
        description="Review, approve and manage celebrity booking requests."
      />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No bookings yet" description="Booking requests from visitors will appear here." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['booking_number', 'full_name', 'email', 'event_type', 'city', 'country', 'status']}
            csvColumns={[
              { key: 'booking_number', label: 'Number' },
              { key: 'full_name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'event_type', label: 'Event Type' },
              { key: 'event_date', label: 'Event Date' },
              { key: 'budget', label: 'Budget' },
              { key: 'status', label: 'Status' },
              { key: 'created_at', label: 'Created' },
            ]}
            csvFilename="bookings.csv"
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button size="sm" variant="success" onClick={async () => {
                for (const id of ids) await update.mutateAsync({ id, input: { status: 'approved' } });
                toast(`${ids.length} bookings approved`);
              }}>
                <Check className="h-3.5 w-3.5" /> Approve
              </Button>
            )}
            columns={[
              {
                key: 'booking_number',
                label: 'Booking',
                sortable: true,
                render: (r) => {
                  const row = r as Booking;
                  return (
                    <div>
                      <p className="font-mono text-xs font-semibold text-accent-deep dark:text-accent-soft">{row.booking_number as string}</p>
                      <p className="text-xs text-ink/45 dark:text-ivory/45">{row.full_name as string}</p>
                    </div>
                  );
                },
              },
              {
                key: 'celebrity',
                label: 'Celebrity',
                render: (r) => {
                  const row = r as Booking;
                  return (row.celebrity as { name?: string } | undefined)?.name ?? '—';
                },
              },
              { key: 'event_type', label: 'Event', sortable: true },
              {
                key: 'event_date',
                label: 'Event Date',
                render: (r) => <DateCell value={(r as Booking).event_date as string | null} />,
              },
              {
                key: 'budget',
                label: 'Budget',
                sortable: true,
                render: (r) => {
                  const row = r as Booking;
                  return row.budget != null ? formatCurrency(row.budget as number) : '—';
                },
              },
              {
                key: 'status',
                label: 'Status',
                render: (r) => <StatusCell value={(r as Booking).status as string} />,
              },
            ]}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                <button
                  onClick={() => setViewing(row as Booking)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="View booking"
                >
                  <Eye className="h-4 w-4" />
                </button>
                {(row as Booking).status === 'pending' && (
                  <>
                    <button
                      onClick={() => setStatus(row as Booking, 'approved')}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:text-success dark:text-ivory/50"
                      aria-label="Approve booking"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setStatus(row as Booking, 'rejected')}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                      aria-label="Reject booking"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            )}
          />
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={`Booking ${viewing?.booking_number ?? ''}`} size="lg">
        {viewing && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <StatusCell value={viewing.status as string} />
              <div className="flex gap-2">
                <Button size="sm" variant="success" onClick={() => setStatus(viewing, 'approved')}>Approve</Button>
                <Button size="sm" variant="danger" onClick={() => setStatus(viewing, 'rejected')}>Reject</Button>
                <Button size="sm" variant="outline" onClick={() => setStatus(viewing, 'cancelled')}>
                  <Ban className="h-3.5 w-3.5" /> Cancel
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setStatus(viewing, 'completed')}>Complete</Button>
              </div>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                ['Client', viewing.full_name as string],
                ['Email', viewing.email as string],
                ['Phone', viewing.phone as string],
                ['Country / City', `${viewing.country ?? ''}${viewing.city ? ` / ${viewing.city}` : ''}`],
                ['Event Type', viewing.event_type as string],
                ['Event Date', viewing.event_date ? formatDate(viewing.event_date as string) : '—'],
                ['Venue', viewing.venue as string],
                ['Budget', viewing.budget != null ? formatCurrency(viewing.budget as number) : '—'],
                ['Preferred Contact', viewing.preferred_contact_method as string],
                ['WhatsApp Number', viewing.whatsapp_number as string],
                ['Submitted', formatDate(viewing.created_at as string)],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-ink/5 pb-2 dark:border-ivory/5">
                  <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">{label}</dt>
                  <dd className="mt-1 text-sm">{value ?? '—'}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Notes</dt>
                <dd className="mt-1 text-sm">{(viewing.notes as string) ?? '—'}</dd>
              </div>
              {!!viewing.attachment_url && (
                <div className="sm:col-span-2">
                  <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Attachment</dt>
                  <dd>
                    <a href={viewing.attachment_url as string} target="_blank" rel="noopener noreferrer" className="text-accent-deep underline dark:text-accent-soft">
                      Open attachment
                    </a>
                  </dd>
                </div>
              )}
              {!!viewing.payment_proof_url && (
                <div className="sm:col-span-2">
                  <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Payment Proof</dt>
                  <dd>
                    <a href={viewing.payment_proof_url as string} target="_blank" rel="noopener noreferrer" className="text-accent-deep underline dark:text-accent-soft">
                      Open payment proof
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            <div className="mt-6 flex items-center gap-2 text-xs text-ink/45 dark:text-ivory/45">
              <Badge tone="info">Automatic email notifications are sent on status changes.</Badge>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
