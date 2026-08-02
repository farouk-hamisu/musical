import { Play } from 'lucide-react';
import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatCompact } from '@/lib/utils';

export default function Videos() {
  return (
    <>
      <SEO title="Videos" noindex />
      <GenericCrud
        table="videos"
        title="Videos"
        description="Video content across interviews, music videos, trailers, behind-the-scenes and performances."
        createLabel="Add Video"
        fields={[
          { name: 'title', label: 'Title', required: true },
          { name: 'slug', label: 'Slug', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'video_url', label: 'Video URL', required: true, placeholder: 'https://…mp4 or hosted URL' },
          { name: 'thumbnail_url', label: 'Thumbnail URL', type: 'image' },
          { name: 'video_type', label: 'Type', type: 'select', options: ['interview', 'music_video', 'behind_the_scenes', 'trailer', 'performance'] },
          { name: 'duration_seconds', label: 'Duration (seconds)', type: 'number' },
          { name: 'is_featured', label: 'Featured', type: 'toggle' },
          { name: 'is_active', label: 'Active', type: 'toggle' },
        ]}
        searchKeys={['title', 'slug', 'description', 'video_type']}
        rowLabel={(row) => (row as { title?: string }).title ?? 'Video'}
        columns={[
          {
            key: 'title',
            label: 'Video',
            sortable: true,
            render: (r) => {
              const row = r as { title: string; thumbnail_url: string | null; video_type: string };
              return (
                <div className="flex items-center gap-3">
                  <span className="relative block h-10 w-14 shrink-0 overflow-hidden rounded-lg">
                    <LazyImage src={row.thumbnail_url} alt="" className="h-full w-full" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30"><Play className="h-3 w-3 text-white" /></span>
                  </span>
                  <div className="min-w-0">
                    <p className="max-w-xs truncate font-medium">{row.title}</p>
                    <p className="text-xs uppercase text-ink/45 dark:text-ivory/45">{row.video_type.replace(/_/g, ' ')}</p>
                  </div>
                </div>
              );
            },
          },
          {
            key: 'views',
            label: 'Views',
            render: (r) => formatCompact((r as { views: number }).views),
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
