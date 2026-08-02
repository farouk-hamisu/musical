import { Check, Eye } from 'lucide-react';
import { useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, DateCell, StatusCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { QRCodeCanvas } from 'qrcode.react';
import { formatDate } from '@/lib/utils';

type Order = Record<string, unknown> & { id: string };

export default function FanCardOrders() {
  const { data, isLoading, update } = useCrud('fan_card_orders');
  const { toast } = useToast();
  const [viewing, setViewing] = useState<Order | null>(null);

  const activate = async (row: Order) => {
    await update.mutateAsync({ id: row.id, input: { status: 'active' } });
    toast(`Order ${row.order_number} activated`);
    setViewing((v) => (v && v.id === row.id ? { ...v, status: 'active' } : v));
  };

  return (
    <>
      <SEO title="Fan Card Orders" noindex />
      <PageHeader title="Fan Card Orders" description="Approve and manage fan card purchases." />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No fan card orders yet" description="Purchases from visitors will appear here for activation." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['order_number', 'full_name', 'email', 'card_number', 'status']}
            csvColumns={[
              { key: 'order_number', label: 'Order' },
              { key: 'full_name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'card_number', label: 'Card Number' },
              { key: 'status', label: 'Status' },
              { key: 'expires_at', label: 'Expires' },
            ]}
            csvFilename="fan-card-orders.csv"
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button size="sm" variant="success" onClick={async () => {
                for (const id of ids) await update.mutateAsync({ id, input: { status: 'active' } });
                toast(`${ids.length} orders activated`);
              }}>
                <Check className="h-3.5 w-3.5" /> Activate
              </Button>
            )}
            columns={[
              {
                key: 'order_number',
                label: 'Order',
                sortable: true,
                render: (r) => {
                  const row = r as Order;
                  return (
                    <div>
                      <p className="font-mono text-xs font-semibold text-accent-deep dark:text-accent-soft">{row.order_number as string}</p>
                      <p className="text-xs text-ink/45 dark:text-ivory/45">{(row.fan_card as { name?: string } | undefined)?.name ?? '—'}</p>
                    </div>
                  );
                },
              },
              { key: 'full_name', label: 'Member', sortable: true },
              {
                key: 'card_number',
                label: 'Card Number',
                render: (r) => <span className="font-mono text-xs">{(r as Order).card_number as string}</span>,
              },
              {
                key: 'expires_at',
                label: 'Expires',
                render: (r) => <DateCell value={(r as Order).expires_at as string} />,
              },
              {
                key: 'status',
                label: 'Status',
                render: (r) => <StatusCell value={(r as Order).status as string} />,
              },
            ]}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                <button
                  onClick={() => setViewing(row as Order)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="View order"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            )}
          />
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={`Order ${viewing?.order_number ?? ''}`}>
        {viewing && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <StatusCell value={viewing.status as string} />
              {(viewing.status as string) === 'pending' && (
                <Button size="sm" variant="success" onClick={() => activate(viewing)}>
                  <Check className="h-3.5 w-3.5" /> Activate Card
                </Button>
              )}
            </div>
            <div className="flex items-center justify-between gap-6">
              <dl className="flex-1 space-y-3 text-sm">
                {[
                  ['Member', viewing.full_name as string],
                  ['Email', viewing.email as string],
                  ['Card Number', viewing.card_number as string],
                  ['Purchased', formatDate(viewing.purchased_at as string)],
                  ['Expires', formatDate(viewing.expires_at as string)],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-ink/5 pb-2 dark:border-ivory/5">
                    <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">{label}</dt>
                    <dd className="mt-1 font-mono text-xs">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="rounded-xl bg-white p-3 shadow-card">
                <QRCodeCanvas value={JSON.stringify({ type: 'musical-fan-card', number: viewing.card_number, member: viewing.full_name })} size={120} />
              </div>
            </div>
            {!!viewing.payment_proof_url && (
              <a href={viewing.payment_proof_url as string} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-accent-deep underline dark:text-accent-soft">
                View payment proof
              </a>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
