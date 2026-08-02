import { ExternalLink } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';

export default function Sponsors() {
  return (
    <>
      <SEO title="Sponsors & Partners" noindex />
      <div className="space-y-8">
        <GenericCrud
          table="sponsors"
          title="Sponsors"
          description="Brand sponsors displayed in the logo marquee."
          createLabel="New Sponsor"
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'slug', label: 'Slug', required: true },
            { name: 'logo_url', label: 'Logo URL', type: 'image' },
            { name: 'website_url', label: 'Website URL' },
            { name: 'sort_order', label: 'Sort Order', type: 'number' },
            { name: 'is_active', label: 'Active', type: 'toggle' },
          ]}
          searchKeys={['name', 'slug']}
          rowLabel={(row) => (row as { name?: string }).name ?? 'Sponsor'}
          columns={[
            {
              key: 'name',
              label: 'Sponsor',
              sortable: true,
              render: (r) => {
                const row = r as { name: string; logo_url: string | null; website_url: string | null };
                return (
                  <div className="flex items-center gap-3">
                    <LazyImage src={row.logo_url} alt={row.name} className="h-9 w-16 rounded-lg object-contain" />
                    <div>
                      <p className="font-medium">{row.name}</p>
                      {row.website_url && (
                        <a href={row.website_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent-deep dark:text-accent-soft">
                          Visit <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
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
        <GenericCrud
          table="partners"
          title="Partners"
          description="Partner organizations displayed alongside sponsors."
          createLabel="New Partner"
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'slug', label: 'Slug', required: true },
            { name: 'logo_url', label: 'Logo URL', type: 'image' },
            { name: 'website_url', label: 'Website URL' },
            { name: 'sort_order', label: 'Sort Order', type: 'number' },
            { name: 'is_active', label: 'Active', type: 'toggle' },
          ]}
          searchKeys={['name', 'slug']}
          rowLabel={(row) => (row as { name?: string }).name ?? 'Partner'}
          columns={[
            {
              key: 'name',
              label: 'Partner',
              sortable: true,
              render: (r) => {
                const row = r as { name: string; logo_url: string | null };
                return (
                  <div className="flex items-center gap-3">
                    <LazyImage src={row.logo_url} alt={row.name} className="h-9 w-16 rounded-lg object-contain" />
                    <p className="font-medium">{row.name}</p>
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
      </div>
    </>
  );
}
