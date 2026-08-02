import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { DataTable, DateCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';

export default function Logs() {
  const { data, isLoading } = useCrud('activity_logs');

  return (
    <>
      <SEO title="Activity Logs" noindex />
      <PageHeader title="Activity Logs" description="A live record of platform activity — bookings, donations, content changes and more." />
      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No activity recorded" description="Activity will appear here automatically as the platform is used." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['entity', 'action', 'description']}
            columns={[
              {
                key: 'entity',
                label: 'Entity',
                sortable: true,
                render: (r) => {
                  const row = r as { entity: string; entity_id: string | null };
                  return (
                    <div>
                      <p className="font-medium capitalize">{row.entity}</p>
                      {row.entity_id && <p className="font-mono text-[0.65rem] text-ink/40 dark:text-ivory/40">{row.entity_id}</p>}
                    </div>
                  );
                },
              },
              { key: 'action', label: 'Action', sortable: true },
              {
                key: 'description',
                label: 'Description',
                render: (r) => <span className="max-w-md truncate">{(r as { description: string | null }).description ?? '—'}</span>,
              },
              {
                key: 'created_at',
                label: 'Time',
                render: (r) => <DateCell value={(r as { created_at: string }).created_at} />,
              },
            ]}
          />
        )}
      </div>
    </>
  );
}
