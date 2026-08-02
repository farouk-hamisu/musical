import { ArrowLeft, Save } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { SEO } from '@/lib/seo.tsx';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { Field, Input, Select, Textarea, Toggle } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';

export default function CelebrityForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: celebrities, create, update } = useCrud('celebrities');
  const { data: categories } = useCrud('categories');

  const editing = isEdit ? celebrities?.find((c) => (c as { id: string }).id === id) : null;

  const { register, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    if (editing) reset(editing as Record<string, unknown>);
  }, [editing, reset]);

  const onSubmit = async (values: Record<string, unknown>) => {
    const payload: Record<string, unknown> = { ...values };
    if (typeof payload.languages === 'string') payload.languages = (payload.languages as string).split(',').map((s) => s.trim()).filter(Boolean);
    if (typeof payload.genres === 'string') payload.genres = (payload.genres as string).split(',').map((s) => s.trim()).filter(Boolean);
    if (typeof payload.awards === 'string') payload.awards = (payload.awards as string).split('\n').map((s) => s.trim()).filter(Boolean);
    if (typeof payload.achievements === 'string') payload.achievements = (payload.achievements as string).split('\n').map((s) => s.trim()).filter(Boolean);
    if (typeof payload.gallery === 'string') payload.gallery = (payload.gallery as string).split('\n').map((s) => s.trim()).filter(Boolean);

    if (isEdit) {
      await update.mutateAsync({ id: id!, input: payload });
      toast('Celebrity updated');
    } else {
      const created = await create.mutateAsync(payload);
      toast('Celebrity created');
      navigate(`/admin/celebrities/${(created as { id: string }).id}/edit`);
    }
  };

  const image = watch('profile_image_url') as string | undefined;

  return (
    <>
      <SEO title={isEdit ? 'Edit Celebrity' : 'Add Celebrity'} noindex />
      <Link to="/admin/celebrities" className="mb-6 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-ink/50 hover:text-accent dark:text-ivory/50">
        <ArrowLeft className="h-4 w-4" /> Back to celebrities
      </Link>

      <h1 className="font-display text-2xl font-semibold md:text-3xl">{isEdit ? 'Edit Celebrity' : 'Add Celebrity'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 max-w-4xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Name" required>
            <Input placeholder="Full name" {...register('name', { required: true })} />
          </Field>
          <Field label="Slug" hint="URL identifier, e.g. amara-okafor">
            <Input placeholder="amara-okafor" {...register('slug')} />
          </Field>
          <Field label="Category" className="sm:col-span-2">
            <Select {...register('category_id')} defaultValue="">
              <option value="">None</option>
              {(categories as never[] ?? []).map((c) => (
                <option key={(c as { id: string }).id} value={(c as { id: string }).id}>
                  {(c as { name: string }).name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Tagline" className="sm:col-span-2">
            <Input placeholder="Short headline, e.g. Grammy-nominated vocalist" {...register('tagline')} />
          </Field>
          <Field label="Biography" className="sm:col-span-2">
            <Textarea placeholder="Full biography (blank line separates paragraphs)" {...register('biography')} />
          </Field>
          <Field label="Country">
            <Input {...register('country')} />
          </Field>
          <Field label="City">
            <Input {...register('city')} />
          </Field>
          <Field label="Languages (comma separated)">
            <Input placeholder="English, French" {...register('languages')} />
          </Field>
          <Field label="Genres (comma separated)">
            <Input placeholder="Afro-fusion, Pop" {...register('genres')} />
          </Field>
          <Field label="Price per event" required>
            <Input type="number" {...register('price_per_event', { valueAsNumber: true })} />
          </Field>
          <Field label="Currency">
            <Input placeholder="USD" {...register('currency')} />
          </Field>
          <Field label="Popularity (%)">
            <Input type="number" {...register('popularity', { valueAsNumber: true })} />
          </Field>
          <Field label="Booking count">
            <Input type="number" {...register('booking_count', { valueAsNumber: true })} />
          </Field>
          <Field label="Followers">
            <Input type="number" {...register('followers_count', { valueAsNumber: true })} />
          </Field>
          <Field label="Management">
            <Input {...register('management')} />
          </Field>

          <Field label="Profile image URL" className="sm:col-span-2">
            <Input placeholder="https://…" {...register('profile_image_url')} />
            {image && <LazyImage src={image} alt="Preview" className="mt-2 h-28 w-24 rounded-xl" />}
          </Field>
          <Field label="Cover image URL" className="sm:col-span-2">
            <Input placeholder="https://…" {...register('cover_image_url')} />
          </Field>
          <Field label="Gallery URLs (one per line)" className="sm:col-span-2">
            <Textarea placeholder="https://…&#10;https://…" {...register('gallery')} />
          </Field>
          <Field label="Awards (one per line)" className="sm:col-span-2">
            <Textarea placeholder="Grammy Award — Best Album" {...register('awards')} />
          </Field>
          <Field label="Achievements (one per line)" className="sm:col-span-2">
            <Textarea placeholder="Sold-out world tour" {...register('achievements')} />
          </Field>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl border border-ink/10 p-5 dark:border-ivory/10">
            <span className="text-sm font-semibold">Available</span>
            <Toggle checked={!!watch('is_available')} onChange={(v) => setValue('is_available', v)} label="Available" />
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-ink/10 p-5 dark:border-ivory/10">
            <span className="text-sm font-semibold">Featured</span>
            <Toggle checked={!!watch('is_featured')} onChange={(v) => setValue('is_featured', v)} label="Featured" />
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-ink/10 p-5 dark:border-ivory/10">
            <span className="text-sm font-semibold">Trending</span>
            <Toggle checked={!!watch('is_trending')} onChange={(v) => setValue('is_trending', v)} label="Trending" />
          </div>
        </div>

        <div className="mt-10 flex gap-3">
          <Button type="submit" variant="gold" loading={create.isPending || update.isPending}>
            <Save className="h-4 w-4" /> {isEdit ? 'Save Changes' : 'Create Celebrity'}
          </Button>
          <Link to="/admin/celebrities" className="btn-outline">
            Cancel
          </Link>
        </div>
      </form>
    </>
  );
}
