import { Eye, Mail, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, StatusCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

type Message = Record<string, unknown> & { id: string };

export default function Messages() {
  const { data, isLoading, update, remove } = useCrud('contact_messages');
  const { toast } = useToast();
  const [viewing, setViewing] = useState<Message | null>(null);

  const markStatus = async (row: Message, status: string) => {
    await update.mutateAsync({ id: row.id, input: { status } });
    toast('Message updated');
    setViewing((v) => (v && v.id === row.id ? { ...v, status } : v));
  };

  return (
    <>
      <SEO title="Contact Messages" noindex />
      <PageHeader title="Contact Messages" description="Messages sent through the contact form." />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState title="No messages yet" description="Contact form submissions will appear here." />
        ) : (
          <DataTable
            loading={isLoading}
            rows={data as never[]}
            searchKeys={['name', 'email', 'subject', 'message', 'status']}
            csvColumns={[
              { key: 'name', label: 'Name' },
              { key: 'email', label: 'Email' },
              { key: 'subject', label: 'Subject' },
              { key: 'status', label: 'Status' },
              { key: 'created_at', label: 'Received' },
            ]}
            csvFilename="contact-messages.csv"
            columns={[
              {
                key: 'name',
                label: 'From',
                sortable: true,
                render: (r) => {
                  const row = r as Message;
                  return (
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 font-display text-sm font-semibold text-accent-deep dark:text-accent-soft">
                        {(row.name as string)[0]}
                      </span>
                      <div>
                        <p className="font-medium">{row.name as string}</p>
                        <p className="text-xs text-ink/45 dark:text-ivory/45">{row.email as string}</p>
                      </div>
                    </div>
                  );
                },
              },
              {
                key: 'subject',
                label: 'Subject',
                render: (r) => <span className="max-w-xs truncate">{(r as Message).subject as string}</span>,
              },
              {
                key: 'status',
                label: 'Status',
                render: (r) => <StatusCell value={(r as Message).status as string} />,
              },
            ]}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                <button
                  onClick={() => {
                    if ((row as Message).status === 'new') markStatus(row as Message, 'read');
                    setViewing(row as Message);
                  }}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="Read message"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  onClick={async () => {
                    await remove.mutateAsync((row as Message).id);
                    toast('Message deleted', 'error');
                  }}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                  aria-label="Delete message"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          />
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Message" size="lg">
        {viewing && (
          <div>
            <div className="flex items-center gap-3 border-b border-ink/5 pb-4 dark:border-ivory/5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-display font-semibold text-accent-deep dark:text-accent-soft">
                {(viewing.name as string)[0]}
              </span>
              <div>
                <p className="font-medium">{viewing.name as string}</p>
                <a href={`mailto:${viewing.email as string}`} className="inline-flex items-center gap-1 text-sm text-accent-deep underline dark:text-accent-soft">
                  <Mail className="h-3.5 w-3.5" /> {viewing.email as string}
                </a>
              </div>
              <div className="ml-auto">
                <StatusCell value={viewing.status as string} />
              </div>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{viewing.subject as string}</h3>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink/70 dark:text-ivory/70">{viewing.message as string}</p>
            <div className="mt-6 flex gap-2">
              <Button size="sm" variant="success" onClick={() => markStatus(viewing, 'replied')}>Mark replied</Button>
              <Button size="sm" variant="outline" onClick={() => markStatus(viewing, 'archived')}>Archive</Button>
              <a href={`mailto:${viewing.email}?subject=Re: ${viewing.subject}`} className="btn btn-primary btn-sm px-4 py-2 text-xs">
                Reply by email
              </a>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
