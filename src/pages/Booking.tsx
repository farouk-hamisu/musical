import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, FileUp, Mail, Phone, Send } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import { SEO } from '@/lib/seo.tsx';
import { supabase, isSupabaseConfigured, getPublicUrl } from '@/lib/supabase';
import { useCelebrities } from '@/hooks/useContent';
import { Field, Input, Select, Textarea } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import { PaymentSection } from '@/components/payments/PaymentSection';
import { uid } from '@/lib/utils';

const EVENT_TYPES = [
  'Corporate Event',
  'Private Party',
  'Birthday Wish',
  'Video Message',
  'Meet & Greet',
  'Concert Appearance',
  'VIP Experience',
  'Wedding',
  'Award Ceremony',
  'Charity Gala',
  'Other',
];

const CONTACT_METHODS = ['WhatsApp', 'Management Representative', 'Customer Support Live Chat'];

const schema = z.object({
  full_name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  country: z.string().min(2, 'Country is required'),
  city: z.string().optional(),
  celebrity_id: z.string().optional(),
  event_type: z.string().min(2, 'Please select an event type'),
  event_date: z.string().optional(),
  venue: z.string().optional(),
  budget: z.coerce.number().positive('Enter a valid budget').optional(),
  notes: z.string().optional(),
  preferred_contact_method: z.string().optional(),
  whatsapp_number: z.string().optional(),
  payment_method_id: z.string().optional(),
  payment_proof_url: z.string().optional(),
});

type BookingForm = z.infer<typeof schema>;

export default function Booking() {
  const { celebritySlug } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { data: celebrities } = useCelebrities();
  const [attachment, setAttachment] = useState<File | null>(null);
  const [paymentMethodId, setPaymentMethodId] = useState('');
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const selectedCelebrity = useMemo(
    () => celebrities?.find((c) => c.slug === celebritySlug),
    [celebrities, celebritySlug],
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      celebrity_id: selectedCelebrity?.id ?? params.get('celebrity') ?? '',
    },
  });

  const selectedId = watch('celebrity_id');
  const contactMethod = watch('preferred_contact_method');

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
    maxSize: 8 * 1024 * 1024,
    onDrop: (files) => setAttachment(files[0] ?? null),
  });

  useEffect(() => {
    if (selectedCelebrity) setValue('celebrity_id', selectedCelebrity.id);
  }, [selectedCelebrity, setValue]);

  const uploadAttachment = async (file: File): Promise<string | null> => {
    if (!isSupabaseConfigured) return null;
    const ext = file.name.split('.').pop();
    const path = `attachments/${uid('att-')}.${ext}`;
    const { error } = await supabase.storage.from('documents').upload(path, file);
    if (error) throw error;
    return getPublicUrl('documents', path);
  };

  const uploadProof = async (file: File): Promise<string | null> => {
    if (!isSupabaseConfigured) return null;
    const ext = file.name.split('.').pop();
    const path = `bookings/proofs/${uid('proof-')}.${ext}`;
    const { error } = await supabase.storage.from('payment-proofs').upload(path, file);
    if (error) throw error;
    return getPublicUrl('payment-proofs', path);
  };

  const onSubmit = async (data: BookingForm) => {
    setUploading(!!attachment || !!paymentProof);
    try {
      const attachmentUrl = attachment ? await uploadAttachment(attachment) : null;
      const proofUrl = paymentProof ? await uploadProof(paymentProof) : null;
      let bookingNumber = `MSL-${Date.now().toString().slice(-6)}`;

      if (isSupabaseConfigured) {
        const { data: result, error } = await supabase.functions.invoke('create-booking', {
          body: { ...data, attachment_url: attachmentUrl, payment_method_id: paymentMethodId || null, payment_proof_url: proofUrl },
        });
        if (error) throw error;
        bookingNumber = result?.booking_number ?? bookingNumber;
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }

      setConfirmation(bookingNumber);
      navigate(`/booking-confirmation/${bookingNumber}`, { replace: true });
      window.scrollTo({ top: 0 });
    } catch (e) {
      console.error(e);
    } finally {
      setUploading(false);
    }
  };

  if (confirmation) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center dark:bg-primary">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
          <CheckCircle2 className="mx-auto h-20 w-20 text-success" />
        </motion.div>
        <h1 className="mt-6 font-display text-display-md font-medium">Booking Received</h1>
        <p className="mt-3 max-w-md text-ink/60 dark:text-ivory/60">
          Your booking request has been submitted. Our management team will contact you within 48 hours.
        </p>
        <p className="mt-6 rounded-full border border-accent/40 bg-accent/10 px-6 py-3 font-display text-xl font-semibold text-accent-deep dark:text-accent-soft">
          {confirmation}
        </p>
        <Button to="/celebrities" variant="gold" className="mt-8">
          Explore more celebrities
        </Button>
      </section>
    );
  }

  return (
    <>
      <SEO title="Book a Celebrity" description="Submit a booking request for your favorite celebrity. Fast, secure and managed end-to-end." url="/booking" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Reserve your moment</p>
          <h1 className="font-display text-display-lg font-medium text-balance">Book a Celebrity</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            No account needed. Share the details of your event and our management team will handle the rest.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux grid gap-10 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-lux p-6 md:p-10">
            <h2 className="font-display text-xl font-semibold">Event Details</h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field label="Full name" error={errors.full_name?.message} required className="sm:col-span-2">
                <Input placeholder="Your full name" autoComplete="name" {...register('full_name')} />
              </Field>
              <Field label="Email" error={errors.email?.message} required>
                <Input type="email" placeholder="you@example.com" autoComplete="email" {...register('email')} />
              </Field>
              <Field label="Phone" error={errors.phone?.message} required>
                <Input type="tel" placeholder="+1 555 000 0000" autoComplete="tel" {...register('phone')} />
              </Field>
              <Field label="Country" error={errors.country?.message} required>
                <Input placeholder="Country" {...register('country')} />
              </Field>
              <Field label="City" error={errors.city?.message}>
                <Input placeholder="City" {...register('city')} />
              </Field>
            </div>

            <h3 className="mt-10 font-display text-lg font-semibold">Select Celebrity</h3>
            <div className="mt-4">
              <Select {...register('celebrity_id')} defaultValue={selectedId} aria-label="Select a celebrity">
                <option value="">No preference — recommend me</option>
                {(celebrities ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {c.category?.name}
                  </option>
                ))}
              </Select>
              {selectedCelebrity && (
                <div className="mt-4 flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-4">
                  <LazyImage src={selectedCelebrity.profile_image_url} alt={selectedCelebrity.name} className="h-14 w-14 rounded-xl" />
                  <div>
                    <p className="font-display font-semibold">{selectedCelebrity.name}</p>
                    <p className="text-xs text-ink/55 dark:text-ivory/55">{selectedCelebrity.tagline}</p>
                  </div>
                </div>
              )}
            </div>

            <h3 className="mt-10 font-display text-lg font-semibold">Your Occasion</h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <Field label="Event type" error={errors.event_type?.message} required>
                <Select {...register('event_type')} defaultValue="">
                  <option value="" disabled>
                    Select event type
                  </option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Event date" error={errors.event_date?.message}>
                <Input type="date" {...register('event_date')} />
              </Field>
              <Field label="Venue" error={errors.venue?.message}>
                <Input placeholder="Venue or location" {...register('venue')} />
              </Field>
              <Field label="Budget (USD)" error={errors.budget?.message} hint="Share an indicative budget range.">
                <Input type="number" placeholder="250000" {...register('budget')} />
              </Field>
              <Field label="Preferred contact method" error={errors.preferred_contact_method?.message} className="sm:col-span-2">
                <Select {...register('preferred_contact_method')} defaultValue="">
                  <option value="" disabled>
                    How should we reach you?
                  </option>
                  {CONTACT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </Select>
              </Field>
              {contactMethod === 'WhatsApp' && (
                <Field label="WhatsApp number" error={errors.whatsapp_number?.message} className="sm:col-span-2" hint="We'll use this number to reach you on WhatsApp.">
                  <Input type="tel" placeholder="+1 555 000 0000" {...register('whatsapp_number')} />
                </Field>
              )}
              <Field label="Additional notes" error={errors.notes?.message} className="sm:col-span-2">
                <Textarea placeholder="Tell us about your event, theme, expectations…" {...register('notes')} />
              </Field>
            </div>

            <h3 className="mt-10 font-display text-lg font-semibold">Attachment (optional)</h3>
            <div {...getRootProps()} className="mt-4 cursor-pointer rounded-2xl border-2 border-dashed border-ink/15 p-8 text-center transition-colors hover:border-accent dark:border-ivory/15">
              <input {...getInputProps()} aria-label="Upload attachment" />
              <FileUp className="mx-auto h-8 w-8 text-accent" />
              <p className="mt-3 text-sm font-medium">
                {attachment ? attachment.name : 'Drag & drop a file, or click to browse'}
              </p>
              <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">PDF or image, up to 8 MB — e.g. event brief, venue contract.</p>
            </div>

            <h3 className="mt-10 font-display text-lg font-semibold">Payment</h3>
            <p className="mt-2 text-sm text-ink/55 dark:text-ivory/55">
              Choose how you'd like to pay and upload proof of your transfer. Your booking is confirmed once payment is verified.
            </p>
            <div className="mt-4">
              <PaymentSection
                methodId={paymentMethodId}
                onMethodChange={setPaymentMethodId}
                proof={paymentProof}
                onProofChange={setPaymentProof}
              />
            </div>

            <Button type="submit" variant="gold" size="lg" loading={isSubmitting || uploading} className="mt-8 w-full">
              {isSubmitting || uploading ? 'Submitting…' : <><Send className="h-4 w-4" /> Submit Booking Request</>}
            </Button>
          </form>

          <aside className="space-y-6">
            <div className="card-lux p-7">
              <h3 className="font-display text-lg font-semibold">What happens next?</h3>
              <ol className="mt-5 space-y-4">
                {[
                  { icon: Calendar, text: 'Our team reviews your request within 48 hours.' },
                  { icon: Mail, text: 'You receive a confirmation with next steps by email.' },
                  { icon: Phone, text: 'A dedicated manager coordinates every detail.' },
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-ink/65 dark:text-ivory/65">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-deep dark:text-accent-soft">
                      <step.icon className="h-4 w-4" />
                    </span>
                    {step.text}
                  </li>
                ))}
              </ol>
            </div>
            <div className="card-lux p-7">
              <h3 className="font-display text-lg font-semibold">Need help?</h3>
              <p className="mt-3 text-sm text-ink/55 dark:text-ivory/55">
                Prefer to speak with a human? Our concierge team is available 24/7.
              </p>
              <Link to="/contact" className="btn-outline mt-5 w-full">
                Contact management
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
