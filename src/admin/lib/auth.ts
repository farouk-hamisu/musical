import { useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export interface AdminSession {
  email: string;
  name: string;
}

const DEMO_CREDENTIALS = { email: 'admin@musical.com', password: 'admin123' };

export async function adminSignIn(email: string, password: string): Promise<AdminSession> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return {
      email: data.user?.email ?? email,
      name: (data.user?.user_metadata?.full_name as string | undefined) ?? email,
    };
  }
  if (email.toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
    return { email: DEMO_CREDENTIALS.email, name: 'Demo Admin' };
  }
  throw new Error('Invalid credentials. Demo login: admin@musical.com / admin123');
}

export async function adminSignOut() {
  if (isSupabaseConfigured) {
    await supabase.auth.signOut();
  }
}

export function useAdminAuth() {
  const [session, setSession, clearSession] = useLocalStorage<AdminSession | null>('musical-admin-session', null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) return;
      setSession({ email: data.session.user.email ?? '', name: (data.session.user.user_metadata?.full_name as string) ?? '' });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') clearSession();
      if (session) setSession({ email: session.user.email ?? '', name: (session.user.user_metadata?.full_name as string) ?? '' });
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    session,
    isAuthenticated: Boolean(session),
    signIn: async (email: string, password: string) => {
      const s = await adminSignIn(email, password);
      setSession(s);
      return s;
    },
    signOut: async () => {
      await adminSignOut();
      clearSession();
    },
  };
}
