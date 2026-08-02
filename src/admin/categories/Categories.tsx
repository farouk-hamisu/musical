import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';

export default function Categories() {
  return (
    <>
      <SEO title="Categories" noindex />
      <GenericCrud
        table="categories"
        title="Categories"
        description="Manage celebrity categories shown across the site."
        createLabel="New Category"
        fields={[
          { name: 'name', label: 'Name', required: true },
          { name: 'slug', label: 'Slug', required: true, placeholder: 'e.g. actors' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'image_url', label: 'Image URL', type: 'image' },
          { name: 'icon', label: 'Icon', placeholder: 'e.g. clapperboard, music, trophy' },
          { name: 'color', label: 'Color', placeholder: '#D4AF37' },
          { name: 'sort_order', label: 'Sort Order', type: 'number' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['name', 'slug', 'description']}
        csvColumns={[
          { key: 'name', label: 'Name' },
          { key: 'slug', label: 'Slug' },
          { key: 'description', label: 'Description' },
          { key: 'sort_order', label: 'Sort Order' },
          { key: 'is_active', label: 'Active' },
        ]}
        rowLabel={(row) => (row as { name?: string }).name ?? 'Category'}
        columns={[
          {
            key: 'name',
            label: 'Category',
            sortable: true,
            render: (r) => {
              const row = r as { name: string; slug: string; image_url: string | null };
              return (
                <div className="flex items-center gap-3">
                  <LazyImage src={row.image_url} alt={row.name} className="h-10 w-10 rounded-lg" />
                  <div>
                    <p className="font-medium">{row.name}</p>
                    <p className="font-mono text-xs text-ink/40 dark:text-ivory/40">/{row.slug}</p>
                  </div>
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
