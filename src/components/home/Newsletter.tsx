import { CheckCircle2, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Field, Input } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type FormData = z.infer<typeof schema>;

export function Newsletter() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async ({ email }: FormData) => {
    setError(null);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.functions.invoke('newsletter-subscription', { body: { email } });
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      setDone(true);
      reset();
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <section className="relative overflow-hidden section-pad bg-primary text-ivory" aria-labelledby="newsletter-heading">
      <div className="container-lux relative text-center">
        <Mail className="mx-auto mb-6 h-10 w-10 text-accent" aria-hidden />
        <h2 id="newsletter-heading" className="font-display text-display-md font-medium text-balance">
          Enter the Inner Circle
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-ivory/60">
          Join our newsletter for exclusive announcements, presale access and stories from the world of MUSICAL.
        </p>

        {done ? (
          <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-8">
            <CheckCircle2 className="h-10 w-10 text-accent-soft" />
            <p className="font-display text-lg font-semibold">Welcome to the circle</p>
            <p className="text-sm text-ivory/60">Please check your inbox to confirm your subscription.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mx-auto mt-10 max-w-lg" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Field label="Email address" error={errors.email?.message} required className="flex-1 text-left">
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="border-ivory/15 bg-ivory/5 text-ivory placeholder:text-ivory/30"
                  aria-label="Email address"
                  {...register('email')}
                />
              </Field>
              <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="sm:mt-6">
                <Send className="h-4 w-4" /> Subscribe
              </Button>
            </div>
            {error && <p className="mt-3 text-sm text-danger">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
