import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { SEO } from '@/lib/seo.tsx';
import { useAdminAuth } from '@/admin/lib/auth';
import { Field, Input } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { isSupabaseConfigured } from '@/lib/supabase';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof schema>;

export default function Login() {
  const { signIn } = useAdminAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: LoginForm) => {
    setError(null);
    try {
      await signIn(data.email, data.password);
      navigate('/admin');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed');
    }
  };

  return (
    <>
      <SEO title="Admin Login" noindex />
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md rounded-3xl border border-ivory/10 bg-ivory/[0.03] p-8 backdrop-blur-xl md:p-10"
        >
          <div className="mb-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent font-display text-2xl font-bold text-primary">
              M
            </span>
            <h1 className="mt-5 font-display text-2xl font-semibold text-white">MUSICAL Admin</h1>
            <p className="mt-1 text-sm text-ivory/50">Sign in to manage the platform</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Field label="Email" error={errors.email?.message} required>
              <Input type="email" placeholder="admin@musical.com" className="border-ivory/15 bg-ivory/5 text-ivory placeholder:text-ivory/30" {...register('email')} />
            </Field>
            <Field label="Password" error={errors.password?.message} required>
              <Input type="password" placeholder="••••••••" className="border-ivory/15 bg-ivory/5 text-ivory placeholder:text-ivory/30" {...register('password')} />
            </Field>
            {error && <p className="text-sm text-danger">{error}</p>}
            <Button type="submit" variant="gold" size="lg" loading={isSubmitting} className="w-full">
              <Lock className="h-4 w-4" /> Sign In
            </Button>
          </form>

          {!isSupabaseConfigured && (
            <div className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-4 text-center text-xs text-accent-soft">
              Demo mode — sign in with <strong>admin@musical.com</strong> / <strong>admin123</strong>
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
