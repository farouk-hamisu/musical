import { Save } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { Field, Input, Textarea, Toggle } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/admin/components/PageHeader';

type SeoRow = Record<string, unknown> & { id: string; page_path: string };

export default function SeoSettings() {
  const { data, update, create } = useCrud('seo_settings');
  const { toast } = useToast();
  const { register, handleSubmit, setValue, watch } = useForm();

  const rows = useMemo(() => (data ?? []) as SeoRow[], [data]);

  useEffect(() => {
    if (rows.length > 0) {
      rows.forEach((row) => {
        setValue(`title_${row.id}`, row.title ?? '');
        setValue(`description_${row.id}`, row.description ?? '');
        setValue(`noindex_${row.id}`, !!row.is_noindex);
      });
    }
  }, [rows, setValue]);

  const onSubmit = async () => {
    for (const row of rows) {
      await update.mutateAsync({
        id: row.id,
        input: {
          title: watch(`title_${row.id}`) as string,
          description: watch(`description_${row.id}`) as string,
          is_noindex: !!watch(`noindex_${row.id}`),
        },
      });
    }
    toast('SEO settings saved');
  };

  const addPage = async () => {
    const path = prompt('Enter the page path, e.g. /celebrities');
    if (!path) return;
    await create.mutateAsync({ page_path: path });
    toast('SEO record added');
  };

  return (
    <>
      <SEO title="SEO Settings" noindex />
      <PageHeader title="SEO Settings" description="Per-page meta titles, descriptions and index rules." action={{ label: 'Add Page', onClick: addPage }} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-6">
        {rows.map((row) => (
          <div key={row.id} className="card-lux p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-sm font-semibold text-accent-deep dark:text-accent-soft">{row.page_path}</p>
              <Toggle checked={!!watch(`noindex_${row.id}`)} onChange={(v) => setValue(`noindex_${row.id}`, v)} label={`Noindex ${row.page_path}`} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Meta Title">
                <Input {...register(`title_${row.id}`)} />
              </Field>
              <Field label="Meta Description">
                <Textarea className="min-h-16" {...register(`description_${row.id}`)} />
              </Field>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="py-10 text-center text-ink/45 dark:text-ivory/45">No SEO records yet. Add a page to begin.</p>}
        {rows.length > 0 && (
          <Button type="submit" variant="gold">
            <Save className="h-4 w-4" /> Save All
          </Button>
        )}
      </form>
    </>
  );
}
