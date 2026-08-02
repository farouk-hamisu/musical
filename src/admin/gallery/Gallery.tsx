import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { cn } from '@/lib/utils';

export default function Gallery() {
  return (
    <>
      <SEO title="Gallery" noindex />
      <GenericCrud
        table="gallery_images"
        title="Gallery"
        description="Images shown in the public gallery and on celebrity profiles."
        createLabel="Add Image"
        fields={[
          { name: 'title', label: 'Title' },
          { name: 'image_url', label: 'Image URL', type: 'image', required: true },
          { name: 'alt_text', label: 'Alt Text' },
          { name: 'folder', label: 'Folder' },
          { name: 'tags', label: 'Tags (comma separated)' },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['title', 'alt_text', 'folder', 'tags']}
        rowLabel={(row) => (row as { title?: string }).title ?? 'Image'}
        columns={[
          {
            key: 'image_url',
            label: 'Image',
            render: (r) => {
              const row = r as { image_url: string; title: string | null; alt_text: string | null };
              return (
                <div className="flex items-center gap-3">
                  <LazyImage src={row.image_url} alt={row.alt_text ?? row.title ?? 'Image'} className="h-12 w-16 rounded-lg" />
                  <p className="max-w-xs font-medium">{row.title ?? 'Untitled'}</p>
                </div>
              );
            },
          },
          {
            key: 'folder',
            label: 'Folder',
            render: (r) => <span className="rounded-full bg-ink/5 px-2.5 py-1 font-mono text-xs dark:bg-ivory/10">{(r as { folder: string | null }).folder ?? '—'}</span>,
          },
          {
            key: 'tags',
            label: 'Tags',
            render: (r) => {
              const tags = (r as { tags: string[] }).tags ?? [];
              return (
                <span className="flex flex-wrap gap-1">
                  {tags.slice(0, 3).map((t) => (
                    <span key={t} className={cn('rounded-full bg-accent/10 px-2 py-0.5 font-sans text-[0.6rem] uppercase text-accent-deep dark:text-accent-soft')}>{t}</span>
                  ))}
                  {tags.length > 3 && <span className="text-xs text-ink/40 dark:text-ivory/40">+{tags.length - 3}</span>}
                </span>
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
