import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatDate, formatCompact } from '@/lib/utils';

export default function News() {
  return (
    <>
      <SEO title="News" noindex />
      <GenericCrud
        table="news"
        title="News & Articles"
        description="Editorial content for the news section. Set status to Published to go live."
        createLabel="New Article"
        fields={[
          { name: 'title', label: 'Title', required: true },
          { name: 'slug', label: 'Slug', required: true },
          { name: 'excerpt', label: 'Excerpt', type: 'textarea' },
          { name: 'content', label: 'Content (paragraphs separated by blank lines)', type: 'textarea' },
          { name: 'cover_image_url', label: 'Cover Image', type: 'image' },
          { name: 'author', label: 'Author' },
          { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published', 'archived'] },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
        ]}
        searchKeys={['title', 'slug', 'excerpt', 'author']}
        csvColumns={[
          { key: 'title', label: 'Title' },
          { key: 'author', label: 'Author' },
          { key: 'status', label: 'Status' },
          { key: 'published_at', label: 'Published At' },
        ]}
        rowLabel={(row) => (row as { title?: string }).title ?? 'Article'}
        columns={[
          {
            key: 'title',
            label: 'Article',
            sortable: true,
            render: (r) => {
              const row = r as { title: string; cover_image_url: string | null; author: string | null };
              return (
                <div className="flex items-center gap-3">
                  <LazyImage src={row.cover_image_url} alt={row.title} className="h-10 w-14 rounded-lg" />
                  <div className="min-w-0">
                    <p className="max-w-xs truncate font-medium">{row.title}</p>
                    <p className="text-xs text-ink/45 dark:text-ivory/45">{row.author ?? 'MUSICAL Editorial'}</p>
                  </div>
                </div>
              );
            },
          },
          {
            key: 'published_at',
            label: 'Published',
            sortable: true,
            render: (r) => <span className="whitespace-nowrap">{formatDate((r as { published_at: string | null }).published_at)}</span>,
          },
          {
            key: 'view_count',
            label: 'Views',
            render: (r) => formatCompact((r as { view_count: number }).view_count),
          },
          {
            key: 'status',
            label: 'Status',
            render: (r) => <StatusBadge status={(r as { status: string }).status} />,
          },
        ]}
      />
    </>
  );
}
