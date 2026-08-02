import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { DataTable, DateCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';

export default function AuditLogs() {
  const { data, isLoading } = useCrud('audit_logs');

  return (
    <>
      <SEO title="Audit Logs" noindex />
      <PageHeader title="Audit Logs" description="Security-focused record of admin actions for accountability." />
      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No audit records" description="Admin actions are recorded here for compliance and security." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['action', 'entity', 'admin_id', 'ip_address']}
            csvColumns={[
              { key: 'admin_id', label: 'Admin' },
              { key: 'action', label: 'Action' },
              { key: 'entity', label: 'Entity' },
              { key: 'ip_address', label: 'IP Address' },
              { key: 'created_at', label: 'Time' },
            ]}
            csvFilename="audit-logs.csv"
            columns={[
              {
                key: 'admin_id',
                label: 'Admin',
                render: (r) => <span className="font-mono text-xs">{(r as { admin_id: string | null }).admin_id ?? 'system'}</span>,
              },
              { key: 'action', label: 'Action', sortable: true },
              { key: 'entity', label: 'Entity', sortable: true },
              {
                key: 'details',
                label: 'Details',
                render: (r) => <code className="max-w-xs truncate rounded bg-ink/5 px-2 py-1 font-mono text-xs dark:bg-ivory/10">{JSON.stringify((r as { details: unknown }).details)}</code>,
              },
              { key: 'ip_address', label: 'IP' },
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
