import { Trash2 } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, DateCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

type Subscriber = Record<string, unknown> & { id: string };

export default function Subscribers() {
  const { data, isLoading, update, remove, bulkRemove } = useCrud('newsletter_subscribers');
  const { toast } = useToast();

  return (
    <>
      <SEO title="Newsletter Subscribers" noindex />
      <PageHeader title="Newsletter Subscribers" description="Everyone subscribed to the MUSICAL newsletter." />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No subscribers yet" description="Newsletter signups will appear here." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['email', 'name']}
            csvColumns={[
              { key: 'email', label: 'Email' },
              { key: 'name', label: 'Name' },
              { key: 'subscribed_at', label: 'Subscribed' },
              { key: 'is_active', label: 'Active' },
            ]}
            csvFilename="subscribers.csv"
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button size="sm" variant="danger" onClick={async () => {
                await bulkRemove.mutateAsync(ids);
                toast(`${ids.length} subscribers removed`, 'error');
              }}>
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </Button>
            )}
            columns={[
              {
                key: 'email',
                label: 'Email',
                sortable: true,
                render: (r) => <span className="font-medium">{(r as Subscriber).email as string}</span>,
              },
              { key: 'name', label: 'Name' },
              {
                key: 'subscribed_at',
                label: 'Subscribed',
                render: (r) => <DateCell value={(r as Subscriber).subscribed_at as string} />,
              },
              {
                key: 'is_active',
                label: 'Status',
                render: (r) => {
                  const row = r as Subscriber;
                  return (
                    <button
                      onClick={async () => {
                        await update.mutateAsync({ id: row.id, input: { is_active: !row.is_active } });
                        toast('Subscriber status updated');
                      }}
                      className="inline-flex"
                      aria-label="Toggle subscription"
                    >
                      <StatusBadge status={row.is_active ? 'active' : 'cancelled'} />
                    </button>
                  );
                },
              },
            ]}
            rowActions={(row) => (
              <button
                onClick={async () => {
                  await remove.mutateAsync((row as Subscriber).id);
                  toast('Subscriber removed', 'error');
                }}
                className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                aria-label="Remove subscriber"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          />
        )}
      </div>
    </>
  );
}
