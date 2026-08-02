import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';

export default function Faqs() {
  return (
    <>
      <SEO title="FAQs" noindex />
      <GenericCrud
        table="faqs"
        title="FAQs"
        description="Frequently asked questions shown on the FAQ page."
        createLabel="New FAQ"
        fields={[
          { name: 'question', label: 'Question', required: true },
          { name: 'answer', label: 'Answer', type: 'textarea', required: true },
          { name: 'category', label: 'Category', type: 'select', options: ['Booking', 'Payments', 'Trust', 'Fan Cards', 'Donations', 'General'] },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['question', 'answer', 'category']}
        csvColumns={[
          { key: 'question', label: 'Question' },
          { key: 'category', label: 'Category' },
          { key: 'is_active', label: 'Active' },
        ]}
        rowLabel={(row) => (row as { question?: string }).question ?? 'FAQ'}
        columns={[
          {
            key: 'question',
            label: 'Question',
            sortable: true,
            render: (r) => {
              const row = r as { question: string; category: string | null };
              return (
                <div>
                  <p className="max-w-md font-medium">{row.question}</p>
                  <p className="text-xs text-ink/45 dark:text-ivory/45">{row.category ?? 'General'}</p>
                </div>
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
