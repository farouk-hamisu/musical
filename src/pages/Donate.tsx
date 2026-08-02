import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Copy, Heart, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { Link, useParams } from 'react-router-dom';
import { z } from 'zod';
import { SEO } from '@/lib/seo.tsx';
import { supabase, isSupabaseConfigured, getPublicUrl } from '@/lib/supabase';
import { useCelebrities, useCryptoWallets, usePaymentMethods } from '@/hooks/useContent';
import { Field, Input, Select, Textarea, Toggle } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatCurrency, uid } from '@/lib/utils';

const PRESETS = [100, 500, 1000, 5000, 10000];

const schema = z.object({
  amount: z.coerce.number().min(1, 'Enter a valid amount'),
  celebrity_id: z.string().optional(),
  donor_name: z.string().optional(),
  email: z.string().email('Enter a valid email'),
  message: z.string().optional(),
  is_anonymous: z.boolean().optional(),
  payment_method_id: z.string().min(1, 'Select a payment method'),
});

type DonateForm = z.infer<typeof schema>;

export default function Donate() {
  const { celebritySlug } = useParams();
  const { data: celebrities } = useCelebrities();
  const { data: wallets } = useCryptoWallets();
  const { data: paymentMethods } = usePaymentMethods();
  const [customAmount, setCustomAmount] = useState<number | null>(null);
  const [proof, setProof] = useState<File | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCelebrity = useMemo(() => celebrities?.find((c) => c.slug === celebritySlug), [celebrities, celebritySlug]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<DonateForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      celebrity_id: selectedCelebrity?.id ?? '',
      is_anonymous: false,
    },
  });

  const selectedMethod = watch('payment_method_id');
  const isAnonymous = watch('is_anonymous');
  const selectedAmount = watch('amount') || customAmount || 0;

  const cryptoMethods = useMemo(
    () => (paymentMethods ?? []).filter((m) => m.type === 'crypto'),
    [paymentMethods],
  );
  const bankMethods = useMemo(
    () => (paymentMethods ?? []).filter((m) => m.type !== 'crypto'),
    [paymentMethods],
  );

  const selectedWallet = useMemo(() => {
    const method = cryptoMethods.find((m) => m.id === selectedMethod);
    if (!method) return null;
    return wallets?.find((w) => w.network === method.slug);
  }, [cryptoMethods, wallets, selectedMethod]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'], 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 8 * 1024 * 1024,
    onDrop: (files) => setProof(files[0] ?? null),
  });

  const copyAddress = async () => {
    if (!selectedWallet) return;
    await navigator.clipboard?.writeText(selectedWallet.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: DonateForm) => {
    try {
      let donationNumber = `DON-${Date.now().toString().slice(-6)}`;
      if (isSupabaseConfigured) {
        const { data: result, error } = await supabase.functions.invoke('create-donation', {
          body: {
            ...data,
            amount: customAmount ?? data.amount,
            payment_proof_url: proof ? await uploadProof(proof) : null,
          },
        });
        if (error) throw error;
        donationNumber = result?.donation_number ?? donationNumber;
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
      setConfirmation(donationNumber);
      window.scrollTo({ top: 0 });
    } catch (e) {
      console.error(e);
    }
  };

  const uploadProof = async (file: File) => {
    const ext = file.name.split('.').pop();
    const path = `proofs/${uid('proof-')}.${ext}`;
    const { error } = await supabase.storage.from('payment-proofs').upload(path, file);
    if (error) throw error;
    return getPublicUrl('payment-proofs', path);
  };

  if (confirmation) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center dark:bg-primary">
        <CheckCircle2 className="h-20 w-20 text-success" />
        <h1 className="mt-6 font-display text-display-md font-medium">Thank You for Your Generosity</h1>
        <p className="mt-3 max-w-md text-ink/60 dark:text-ivory/60">
          Your donation has been recorded. A receipt will be sent to your email once your payment is verified.
        </p>
        <p className="mt-6 rounded-full border border-accent/40 bg-accent/10 px-6 py-3 font-display text-xl font-semibold text-accent-deep dark:text-accent-soft">
          {confirmation}
        </p>
        <Button to="/celebrities" variant="gold" className="mt-8">
          Continue exploring
        </Button>
      </section>
    );
  }

  return (
    <>
      <SEO title="Donate" description="Support your favorite celebrities. Donate anonymously, add a dedication, and receive a receipt." url="/donate" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Give back</p>
          <h1 className="font-display text-display-lg font-medium">Support Your Icons</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Donations power the causes closest to our artists. Choose an amount, add a dedication, and upload your
            payment proof — we handle verification and receipts.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux grid gap-10 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-lux p-6 md:p-10">
            <h2 className="font-display text-xl font-semibold">Donation</h2>

            <div className="mt-8 grid gap-6">
              <Field label="Beneficiary" className="sm:col-span-2">
                <Select {...register('celebrity_id')} defaultValue={selectedCelebrity?.id ?? ''}>
                  <option value="">General fund — support all artists</option>
                  {(celebrities ?? []).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                {selectedCelebrity && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-4">
                    <LazyImage src={selectedCelebrity.profile_image_url} alt={selectedCelebrity.name} className="h-14 w-14 rounded-xl" />
                    <div>
                      <p className="font-display font-semibold">Donating to {selectedCelebrity.name}</p>
                      <p className="text-xs text-ink/55 dark:text-ivory/55">100% of your donation goes to the artist's chosen causes.</p>
                    </div>
                  </div>
                )}
              </Field>

              <Field label="Amount" error={errors.amount?.message} required>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setCustomAmount(p)}
                      className={`rounded-full border px-5 py-2.5 font-sans text-sm font-semibold transition-all ${
                        customAmount === p
                          ? 'border-accent bg-accent/10 text-accent-deep dark:text-accent-soft'
                          : 'border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60'
                      }`}
                    >
                      {formatCurrency(p)}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="Custom amount" hint="Enter any amount in USD.">
                <Input
                  type="number"
                  min={1}
                  placeholder="Custom amount"
                  value={customAmount ?? ''}
                  onChange={(e) => setCustomAmount(Number(e.target.value) || null)}
                  onFocus={() => setCustomAmount(null)}
                  aria-label="Custom donation amount"
                />
              </Field>

              <Field label="Name" error={errors.donor_name?.message}>
                <Input placeholder="Your name (optional)" {...register('donor_name')} disabled={isAnonymous} />
              </Field>
              <Field label="Email" error={errors.email?.message} required>
                <Input type="email" placeholder="you@example.com" {...register('email')} />
              </Field>
              <Field label="Dedication" error={errors.message?.message}>
                <Textarea placeholder="Write a dedication or thank-you message…" {...register('message')} />
              </Field>

              <div className="flex items-center justify-between rounded-2xl border border-ink/10 p-5 dark:border-ivory/10">
                <div>
                  <p className="font-sans text-sm font-semibold">Donate anonymously</p>
                  <p className="text-xs text-ink/50 dark:text-ivory/50">Your identity will never be displayed publicly.</p>
                </div>
                <Toggle checked={!!isAnonymous} onChange={(v) => setValue('is_anonymous', v)} label="Donate anonymously" />
              </div>
            </div>

            <h3 className="mt-10 font-display text-lg font-semibold">Payment Method</h3>
            <div className="mt-4">
              <Field label="How would you like to pay?" error={errors.payment_method_id?.message} required>
                <Select {...register('payment_method_id')} defaultValue="">
                  <option value="" disabled>
                    Select a payment method
                  </option>
                  <optgroup label="Bank">
                    {bankMethods.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Crypto">
                    {cryptoMethods.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                </Select>
              </Field>

              {selectedWallet && (
                <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/5 p-5">
                  <p className="font-sans text-xs font-bold uppercase tracking-widest text-accent-deep dark:text-accent-soft">
                    {selectedWallet.network_label} wallet
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <code className="flex-1 break-all rounded-lg bg-black/5 p-3 font-mono text-xs dark:bg-black/40">
                      {selectedWallet.address}
                    </code>
                    <Button type="button" variant="outline" size="sm" onClick={copyAddress}>
                      <Copy className="h-3.5 w-3.5" /> {copied ? 'Copied' : 'Copy'}
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-ink/50 dark:text-ivory/50">
                    Send <span className="font-bold">{formatCurrency(selectedAmount || 0)}</span> to this address, then upload your proof below.
                  </p>
                </div>
              )}

              <div {...getRootProps()} className="mt-4 cursor-pointer rounded-2xl border-2 border-dashed border-ink/15 p-8 text-center transition-colors hover:border-accent dark:border-ivory/15">
                <input {...getInputProps()} aria-label="Upload payment proof" />
                <ShieldCheck className="mx-auto h-8 w-8 text-accent" />
                <p className="mt-3 text-sm font-medium">{proof ? proof.name : 'Upload proof of payment'}</p>
                <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">Screenshot of transfer or deposit slip.</p>
              </div>
            </div>

            <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="mt-8 w-full">
              <Heart className="h-4 w-4" /> Donate {selectedAmount > 0 ? formatCurrency(selectedAmount) : ''}
            </Button>
          </form>

          <aside className="space-y-6">
            <div className="card-lux p-7">
              <h3 className="font-display text-lg font-semibold">Your impact</h3>
              <div className="mt-5 space-y-4 text-sm text-ink/65 dark:text-ivory/65">
                <p>🎓 <span className="font-semibold">$1,000</span> funds a year of school for a student.</p>
                <p>🏥 <span className="font-semibold">$5,000</span> equips a rural health clinic.</p>
                <p>🌍 <span className="font-semibold">$10,000+</span> sponsors an entire community program.</p>
              </div>
            </div>
            <div className="card-lux p-7">
              <h3 className="font-display text-lg font-semibold">Receipts & verification</h3>
              <p className="mt-3 text-sm text-ink/55 dark:text-ivory/55">
                Every donation is verified by our team and comes with an official receipt. Prefer another channel?
              </p>
              <Link to="/contact" className="btn-outline mt-5 w-full">
                Contact us
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
