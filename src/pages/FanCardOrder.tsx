import { zodResolver } from '@hookform/resolvers/zod';
import { Download, ShieldCheck } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDropzone } from 'react-dropzone';
import { Link, useParams } from 'react-router-dom';
import { z } from 'zod';
import { SEO } from '@/lib/seo.tsx';
import { supabase, isSupabaseConfigured, getPublicUrl } from '@/lib/supabase';
import { useFanCards } from '@/hooks/useContent';
import { Field, Input } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { formatCurrency, uid } from '@/lib/utils';
import { cn } from '@/lib/utils';

const schema = z.object({
  full_name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
});

type OrderForm = z.infer<typeof schema>;

const CARD_STYLES: Record<string, { label: string; bg: string; ring: string }> = {
  silver: { label: 'Silver', bg: 'bg-zinc-500', ring: 'ring-zinc-300' },
  gold: { label: 'Gold', bg: 'bg-yellow-700', ring: 'ring-accent' },
  platinum: { label: 'Platinum', bg: 'bg-slate-400', ring: 'ring-slate-300' },
  diamond: { label: 'Diamond', bg: 'bg-cyan-600', ring: 'ring-cyan-300' },
  vip_elite: { label: 'VIP Elite', bg: 'bg-zinc-800', ring: 'ring-accent' },
};

export default function FanCardOrder() {
  const { tier = 'gold' } = useParams();
  const { data } = useFanCards();
  const card = (data ?? []).find((c) => c.tier === tier);
  const style = CARD_STYLES[tier] ?? CARD_STYLES.gold;
  const [proof, setProof] = useState<File | null>(null);
  const [issued, setIssued] = useState<{ number: string; name: string; email: string } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const generatedNumber = useMemo(() => `MC-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderForm>({ resolver: zodResolver(schema) });

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'], 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 8 * 1024 * 1024,
    onDrop: (files) => setProof(files[0] ?? null),
  });

  if (!card) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-ivory dark:bg-primary">
        <p className="text-ink/50 dark:text-ivory/50">Membership tier not found.</p>
      </section>
    );
  }

  const onSubmit = async (data: OrderForm) => {
    try {
      if (isSupabaseConfigured) {
        const proofUrl = proof ? await uploadProof(proof) : null;
        const { error } = await supabase.functions.invoke('generate-fan-card', {
          body: { ...data, tier, card_number: generatedNumber, payment_proof_url: proofUrl },
        });
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 1100));
      }
      setIssued({ number: generatedNumber, name: data.full_name, email: data.email });
      window.scrollTo({ top: 0 });
    } catch (e) {
      console.error(e);
    }
  };

  const uploadProof = async (file: File) => {
    const ext = file.name.split('.').pop();
    const path = `fan-cards/proofs/${uid('proof-')}.${ext}`;
    const { error } = await supabase.storage.from('payment-proofs').upload(path, file);
    if (error) throw error;
    return getPublicUrl('payment-proofs', path);
  };

  const downloadCard = () => {
    const node = cardRef.current;
    if (!node) return;
    const svg = node.querySelector('svg');
    const qrCanvas = svg ? svgToCanvas(svg) : null;
    const canvas = document.createElement('canvas');
    canvas.width = node.offsetWidth * 2;
    canvas.height = node.offsetHeight * 2;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = node.getBoundingClientRect();
    const gradient = ctx.createLinearGradient(0, 0, rect.width * 2, rect.height * 2);
    gradient.addColorStop(0, '#111');
    gradient.addColorStop(1, '#333');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(0, 0, canvas.width, 6);
    ctx.fillRect(0, canvas.height - 6, canvas.width, 6);
    ctx.fillStyle = '#fff';
    ctx.font = '600 72px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MUSICAL', canvas.width / 2, 140);
    ctx.font = '500 44px Georgia, serif';
    ctx.fillText(style.label.toUpperCase(), canvas.width / 2, 230);
    if (qrCanvas) {
      const size = 220;
      ctx.drawImage(qrCanvas, 60, canvas.height - 300, size, size);
    }
    ctx.font = '500 34px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fff';
    ctx.fillText(issued?.name ?? 'Member', 340, canvas.height - 220);
    ctx.fillStyle = '#999';
    ctx.font = '300 26px Inter, sans-serif';
    ctx.fillText(issued?.number ?? '', 340, canvas.height - 160);
    const a = document.createElement('a');
    a.download = `musical-${tier}-card.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  const svgToCanvas = (svg: SVGElement): HTMLCanvasElement => {
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, 200, 200);
      URL.revokeObjectURL(url);
    };
    img.src = url;
    return canvas;
  };

  if (issued) {
    return (
      <section className="bg-primary px-6 py-28 text-center text-ivory">
        <SEO title={`${style.label} Fan Card`} />
        <ShieldCheck className="mx-auto h-16 w-16 text-success" />
        <h1 className="mt-5 font-display text-display-md font-medium text-white">Welcome to {style.label}</h1>
        <p className="mx-auto mt-3 max-w-md text-ivory/60">
          Your digital fan card is ready. Your payment is pending verification — we'll activate it by email within 48 hours.
        </p>

        <div ref={cardRef} className={cn('mx-auto mt-12 w-full max-w-md overflow-hidden rounded-3xl p-1 shadow-lux ring-2', style.bg, style.ring)}>
          <div className="rounded-[22px] bg-black/30 p-8 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-widest text-white">MUSICAL</span>
              <span className="rounded-full bg-accent px-3 py-1 font-sans text-[0.6rem] font-bold uppercase tracking-widest text-primary">
                {style.label}
              </span>
            </div>
            <p className="mt-8 text-left font-display text-lg italic text-white/80">{issued.name}</p>
            <div className="mt-8 flex items-end justify-between">
              <div className="text-left">
                <p className="font-mono text-sm tracking-widest text-white/70">{issued.number}</p>
                <p className="mt-2 font-sans text-[0.6rem] uppercase tracking-widest text-white/40">Exclusive member</p>
              </div>
              <div className="rounded-xl bg-white p-2">
                <QRCodeCanvas value={JSON.stringify({ type: 'musical-fan-card', tier, number: issued.number, name: issued.name })} size={86} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button variant="gold" onClick={downloadCard}>
            <Download className="h-4 w-4" /> Download Card
          </Button>
          <Button to="/celebrities" variant="outline" className="border-ivory/25 text-ivory hover:bg-ivory hover:text-primary">
            Explore celebrities
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO title={`Order ${style.label} Fan Card`} description={`Join the ${style.label} tier and unlock exclusive celebrity experiences.`} />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Membership · {style.label}</p>
          <h1 className="font-display text-display-md font-medium">Order Your {style.label} Fan Card</h1>
          <p className="mt-3 max-w-xl text-ink/60 dark:text-ivory/60">
            {formatCurrency(card.price, card.currency)} / year · {card.duration_months} months of exclusive perks.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux grid gap-10 lg:grid-cols-2">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="card-lux p-6 md:p-10">
            <h2 className="font-display text-xl font-semibold">Your details</h2>
            <div className="mt-6 space-y-6">
              <Field label="Full name" error={errors.full_name?.message} required>
                <Input placeholder="Name on card" {...register('full_name')} />
              </Field>
              <Field label="Email" error={errors.email?.message} required>
                <Input type="email" placeholder="you@example.com" {...register('email')} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <Input type="tel" placeholder="Optional" {...register('phone')} />
              </Field>
            </div>

            <h3 className="mt-8 font-display text-lg font-semibold">Payment</h3>
            <div {...getRootProps()} className="mt-4 cursor-pointer rounded-2xl border-2 border-dashed border-ink/15 p-8 text-center transition-colors hover:border-accent dark:border-ivory/15">
              <input {...getInputProps()} aria-label="Upload payment proof" />
              <p className="text-sm font-medium">{proof ? proof.name : 'Upload proof of payment'}</p>
              <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">Bank transfer or crypto. Instructions sent after order.</p>
            </div>

            <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="mt-8 w-full">
              {isSubmitting ? 'Processing…' : `Order ${style.label} for ${formatCurrency(card.price, card.currency)}`}
            </Button>
            <p className="mt-4 text-center text-xs text-ink/45 dark:text-ivory/45">
              Your card activates once payment is verified by our team.
            </p>
          </form>

          <div className="card-lux h-fit p-8">
            <h3 className="font-display text-lg font-semibold">Included benefits</h3>
            <ul className="mt-5 space-y-3">
              {(card.benefits as unknown as string[]).map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink/65 dark:text-ivory/65">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> {b}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-accent/10 p-4 text-xs text-accent-deep dark:text-accent-soft">
              After ordering, a unique card number and QR code are generated for your exclusive digital card.
            </div>
            <Link to="/fan-cards" className="btn-outline mt-6 w-full">
              Back to all tiers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
