import { Save } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { Field, Input, Textarea } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/admin/components/PageHeader';

interface SettingsEntry {
  id: string;
  key: string;
  value: string;
}

const SETTINGS_KEYS = ['site_name', 'tagline', 'contact_email', 'contact_phone', 'social_instagram', 'social_twitter', 'social_youtube', 'announcement_banner', 'support_email'];

export default function SiteSettings() {
  const { data, update } = useCrud('site_settings');
  const { toast } = useToast();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (data && data.length > 0) {
      const values: Record<string, string> = {};
      data.forEach((s) => {
        const entry = s as SettingsEntry;
        const v = entry.value;
        values[entry.key] = typeof v === 'string' ? v : JSON.stringify(v ?? '');
      });
      reset(values);
    }
  }, [data, reset]);

  const onSubmit = async (values: Record<string, string>) => {
    for (const [key, value] of Object.entries(values)) {
      const existing = (data ?? []).find((s) => (s as SettingsEntry).key === key) as SettingsEntry | undefined;
      if (existing) {
        await update.mutateAsync({ id: existing.id, input: { value } });
      }
    }
    toast('Site settings saved');
  };

  return (
    <>
      <SEO title="Site Settings" noindex />
      <PageHeader title="Site Settings" description="Global settings that power the entire platform." />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-lux mt-8 max-w-2xl p-8">
        <div className="grid gap-6">
          {SETTINGS_KEYS.map((key) => (
            <Field key={key} label={key.replace(/_/g, ' ')}>
              {key === 'announcement_banner' ? (
                <Textarea placeholder="Banner text (blank to hide)" {...register(key)} />
              ) : (
                <Input placeholder={`Set ${key.replace(/_/g, ' ')}`} {...register(key)} />
              )}
            </Field>
          ))}
        </div>
        <Button type="submit" variant="gold" className="mt-8">
          <Save className="h-4 w-4" /> Save Settings
        </Button>
      </form>
    </>
  );
}
