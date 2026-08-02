import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { SEO } from '@/lib/seo.tsx';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { Field, Input, Select, Textarea } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  subject: z.string().min(3, 'Enter a subject'),
  message: z.string().min(10, 'Tell us a little more (at least 10 characters)'),
});

type ContactForm = z.infer<typeof schema>;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactForm) => {
    setError(null);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.functions.invoke('contact-form', { body: data });
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 700));
      }
      setSent(true);
      reset();
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <SEO title="Contact" description="Contact the MUSICAL management team. Available 24/7 for bookings, partnerships and support." url="/contact" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">We're listening</p>
          <h1 className="font-display text-display-lg font-medium">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Bookings, partnerships, press or support — our team responds within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="card-lux p-6 md:p-10">
            {sent ? (
              <div className="flex flex-col items-center py-16 text-center">
                <CheckCircle2 className="h-16 w-16 text-success" />
                <h2 className="mt-5 font-display text-2xl font-semibold">Message sent</h2>
                <p className="mt-2 max-w-sm text-sm text-ink/55 dark:text-ivory/55">
                  Thank you for reaching out. A member of our team will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Name" error={errors.name?.message} required>
                    <Input placeholder="Your name" autoComplete="name" {...register('name')} />
                  </Field>
                  <Field label="Email" error={errors.email?.message} required>
                    <Input type="email" placeholder="you@example.com" autoComplete="email" {...register('email')} />
                  </Field>
                  <Field label="Subject" error={errors.subject?.message} required className="sm:col-span-2">
                    <Select {...register('subject')} defaultValue="">
                      <option value="" disabled>
                        What is this regarding?
                      </option>
                      <option value="Booking Inquiry">Booking Inquiry</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Press & Media">Press & Media</option>
                      <option value="Donations">Donations</option>
                      <option value="Support">Support</option>
                      <option value="Other">Other</option>
                    </Select>
                  </Field>
                  <Field label="Message" error={errors.message?.message} required className="sm:col-span-2">
                    <Textarea placeholder="How can we help?" {...register('message')} />
                  </Field>
                </div>
                {error && <p className="mt-4 text-sm text-danger">{error}</p>}
                <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="mt-6">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            {[
              { icon: Mail, title: 'Email', lines: ['bookings@musical.com', 'press@musical.com'] },
              { icon: Phone, title: 'Phone', lines: ['+1 (555) 012-3456', '24/7 concierge line'] },
              { icon: MapPin, title: 'Office', lines: ['Beverly Hills, California', 'United States'] },
              { icon: Clock, title: 'Hours', lines: ['Mon – Fri · 9am – 9pm PT', 'Concierge · 24/7'] },
            ].map((item) => (
              <div key={item.title} className="card-lux flex items-start gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-deep dark:text-accent-soft">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold">{item.title}</p>
                  {item.lines.map((l) => (
                    <p key={l} className="mt-0.5 text-sm text-ink/55 dark:text-ivory/55">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
