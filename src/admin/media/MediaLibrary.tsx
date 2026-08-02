import { Plus, Trash2, Upload } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { LazyImage } from '@/components/ui/LazyImage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Form';
import { Modal } from '@/components/ui/Modal';
import { supabase, isSupabaseConfigured, getPublicUrl } from '@/lib/supabase';
import { uid } from '@/lib/utils';

type Asset = Record<string, unknown> & { id: string };

const FOLDERS = ['celebrities', 'gallery', 'events', 'news', 'hero-images', 'sponsors', 'partners'];

export default function MediaLibrary() {
  const { data, isLoading, create, remove } = useCrud('media_assets');
  const { toast } = useToast();
  const [folder, setFolder] = useState('gallery');
  const [search, setSearch] = useState('');
  const [addUrlOpen, setAddUrlOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<Asset | null>(null);

  const assets = useMemo(() => {
    let list = (data ?? []) as Asset[];
    if (folder !== 'all') list = list.filter((a) => a.folder === folder);
    if (search) list = list.filter((a) => String(a.name ?? '').toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [data, folder, search]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'] },
    maxFiles: 10,
    maxSize: 12 * 1024 * 1024,
    onDrop: (files) => uploadFiles(files),
  });

  const uploadFiles = async (files: File[]) => {
    if (!isSupabaseConfigured) {
      toast('Connect Supabase to upload files. You can still add image URLs.', 'error');
      return;
    }
    setUploading(true);
    try {
      for (const file of files) {
        const ext = file.name.split('.').pop();
        const path = `${folder}/${uid('asset-')}.${ext}`;
        const bucket = 'gallery';
        const { error } = await supabase.storage.from(bucket).upload(path, file);
        if (error) throw error;
        await create.mutateAsync({
          name: file.name,
          type: 'image',
          url: getPublicUrl(bucket, path),
          bucket,
          folder,
          file_size: file.size,
          mime_type: file.type,
        });
      }
      toast(`${files.length} file(s) uploaded`);
    } catch {
      toast('Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const addByUrl = async () => {
    if (!urlInput.trim()) return;
    await create.mutateAsync({ name: urlInput.split('/').pop() ?? 'asset', type: 'image', url: urlInput.trim(), bucket: 'gallery', folder });
    setUrlInput('');
    setAddUrlOpen(false);
    toast('Asset added');
  };

  return (
    <>
      <SEO title="Media Library" noindex />
      <PageHeader
        title="Media Library"
        description="Upload, organize and manage every image used across the platform."
        action={{ label: 'Add by URL', onClick: () => setAddUrlOpen(true), icon: <Plus className="h-4 w-4" /> }}
      />

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {['all', ...FOLDERS].map((f) => (
            <button
              key={f}
              onClick={() => setFolder(f)}
              className={`rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider transition-all ${
                folder === f ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft' : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="md:ml-auto md:w-64">
          <Input placeholder="Search assets…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search assets" />
        </div>
      </div>

      <div
        {...getRootProps()}
        className="mt-6 cursor-pointer rounded-2xl border-2 border-dashed border-ink/15 p-8 text-center transition-colors hover:border-accent dark:border-ivory/15"
      >
        <input {...getInputProps()} aria-label="Upload files" />
        <Upload className="mx-auto h-8 w-8 text-accent" />
        <p className="mt-2 text-sm font-medium">{uploading ? 'Uploading…' : 'Drop images here or click to upload'}</p>
        <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">PNG, JPG, WEBP, GIF · up to 12 MB · uploads to the {folder} folder</p>
      </div>

      <div className="mt-8">
        {isLoading ? (
          <p className="py-12 text-center text-ink/45 dark:text-ivory/45">Loading…</p>
        ) : assets.length === 0 ? (
          <EmptyState title="No assets here" description="Upload files or add an image URL to get started." />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {assets.map((asset) => (
              <div key={asset.id} className="group relative overflow-hidden rounded-xl border border-ink/8 dark:border-ivory/8">
                <button onClick={() => setPreview(asset)} className="block w-full" aria-label={`Preview ${asset.name as string}`}>
                  <LazyImage src={asset.url as string} alt={(asset.alt_text as string) ?? (asset.name as string)} className="aspect-[4/3] w-full" />
                </button>
                <div className="absolute inset-0 flex items-end justify-between bg-black/60 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="line-clamp-1 text-xs font-medium text-white">{asset.name as string}</span>
                  <button
                    onClick={async () => {
                      await remove.mutateAsync(asset.id);
                      toast('Asset deleted', 'error');
                    }}
                    className="rounded-lg bg-white/20 p-1.5 text-white hover:bg-danger"
                    aria-label="Delete asset"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 font-mono text-[0.55rem] uppercase text-white backdrop-blur-sm">
                  {asset.folder as string}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={addUrlOpen} onClose={() => setAddUrlOpen(false)} title="Add Asset by URL">
        <p className="mb-4 text-sm text-ink/55 dark:text-ivory/55">Paste a direct image URL. It will be added to the <strong>{folder}</strong> folder.</p>
        <Input value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="https://example.com/image.jpg" aria-label="Image URL" />
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setAddUrlOpen(false)}>Cancel</Button>
          <Button variant="gold" onClick={addByUrl}>Add Asset</Button>
        </div>
      </Modal>

      <Modal open={!!preview} onClose={() => setPreview(null)} title="Asset Preview" size="xl">
        {preview && (
          <div>
            <LazyImage src={preview.url as string} alt={preview.name as string} className="max-h-[60vh] w-full rounded-xl" />
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink/55 dark:text-ivory/55">
              <span><strong>Name:</strong> {preview.name as string}</span>
              <span><strong>Folder:</strong> {preview.folder as string}</span>
              <span><strong>Type:</strong> {preview.mime_type as string}</span>
              <span><strong>Size:</strong> {preview.file_size ? `${Math.round((preview.file_size as number) / 1024)} KB` : '—'}</span>
            </div>
            <div className="mt-4">
              <p className="mb-1 font-sans text-xs font-semibold uppercase tracking-widest text-ink/45 dark:text-ivory/45">URL</p>
              <code className="block break-all rounded-lg bg-ink/5 p-3 font-mono text-xs dark:bg-ivory/10">{preview.url as string}</code>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
