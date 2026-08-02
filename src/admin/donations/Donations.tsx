import { Check, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, StatusCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';

type Donation = Record<string, unknown> & { id: string };

export default function Donations() {
  const { data, isLoading, update } = useCrud('donations');
  const { toast } = useToast();
  const [viewing, setViewing] = useState<Donation | null>(null);

  const setStatus = async (row: Donation, status: string) => {
    await update.mutateAsync({ id: row.id, input: { status } });
    toast(`Donation ${row.donation_number} ${status}`);
    setViewing((v) => (v && v.id === row.id ? { ...v, status } : v));
  };

  return (
    <>
      <SEO title="Donations" noindex />
      <PageHeader title="Donations" description="Approve donations, verify payments and manage receipts." />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No donations yet" description="Visitor donations will appear here for verification." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['donation_number', 'donor_name', 'email', 'status']}
            csvColumns={[
              { key: 'donation_number', label: 'Number' },
              { key: 'donor_name', label: 'Donor' },
              { key: 'email', label: 'Email' },
              { key: 'amount', label: 'Amount' },
              { key: 'is_anonymous', label: 'Anonymous' },
              { key: 'status', label: 'Status' },
              { key: 'created_at', label: 'Created' },
            ]}
            csvFilename="donations.csv"
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button size="sm" variant="success" onClick={async () => {
                for (const id of ids) await update.mutateAsync({ id, input: { status: 'approved' } });
                toast(`${ids.length} donations approved`);
              }}>
                <Check className="h-3.5 w-3.5" /> Approve
              </Button>
            )}
            columns={[
              {
                key: 'donation_number',
                label: 'Donation',
                sortable: true,
                render: (r) => {
                  const row = r as Donation;
                  return (
                    <div>
                      <p className="font-mono text-xs font-semibold text-accent-deep dark:text-accent-soft">{row.donation_number as string}</p>
                      <p className="text-xs text-ink/45 dark:text-ivory/45">{row.is_anonymous ? 'Anonymous' : (row.donor_name as string)}</p>
                    </div>
                  );
                },
              },
              {
                key: 'amount',
                label: 'Amount',
                sortable: true,
                render: (r) => {
                  const row = r as Donation;
                  return <span className="font-semibold">{formatCurrency(row.amount as number)}</span>;
                },
              },
              { key: 'email', label: 'Email' },
              {
                key: 'status',
                label: 'Status',
                render: (r) => <StatusCell value={(r as Donation).status as string} />,
              },
            ]}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                <button
                  onClick={() => setViewing(row as Donation)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="View donation"
                >
                  <Eye className="h-4 w-4" />
                </button>
                {(row as Donation).status === 'pending' && (
                  <>
                    <button
                      onClick={() => setStatus(row as Donation, 'approved')}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:text-success dark:text-ivory/50"
                      aria-label="Approve donation"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setStatus(row as Donation, 'rejected')}
                      className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                      aria-label="Reject donation"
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

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={`Donation ${viewing?.donation_number ?? ''}`} size="lg">
        {viewing && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <StatusCell value={viewing.status as string} />
              <div className="flex gap-2">
                <Button size="sm" variant="success" onClick={() => setStatus(viewing, 'approved')}>Approve</Button>
                <Button size="sm" variant="danger" onClick={() => setStatus(viewing, 'rejected')}>Reject</Button>
              </div>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                ['Donor', viewing.is_anonymous ? 'Anonymous' : (viewing.donor_name as string)],
                ['Email', viewing.email as string],
                ['Amount', formatCurrency(viewing.amount as number)],
                ['Reference', viewing.transaction_ref as string],
                ['Submitted', new Date(viewing.created_at as string).toLocaleString()],
                ['Payment Method', (viewing.payment_method as { name?: string } | undefined)?.name ?? '—'],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-ink/5 pb-2 dark:border-ivory/5">
                  <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">{label}</dt>
                  <dd className="mt-1 text-sm">{value ?? '—'}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Dedication</dt>
                <dd className="mt-1 text-sm italic">"{(viewing.message as string) ?? '—'}"</dd>
              </div>
              {!!viewing.payment_proof_url && (
                <div className="sm:col-span-2">
                  <dt className="mb-2 font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Payment Proof</dt>
                  <dd>
                    <a href={viewing.payment_proof_url as string} target="_blank" rel="noopener noreferrer" className="text-accent-deep underline dark:text-accent-soft">
                      View uploaded proof
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </Modal>
    </>
  );
}
