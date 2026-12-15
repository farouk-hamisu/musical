// Shared helpers for MUSICAL Edge Functions.
import { createClient as createSupabaseClient } from 'jsr:@supabase/supabase-js@2';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-application-name',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
};

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders, ...headers },
  });
}

export function error(message: string, status = 400): Response {
  return json({ error: message }, status);
}

// Normalize form submissions: empty strings become null so optional DB
// columns (timestamps, numerics, uuids) don't reject them.
export function opt(value: unknown): string | number | null {
  if (typeof value !== 'string') return (value as string | number | null) ?? null;
  const trimmed = value.trim();
  return trimmed === '' ? null : trimmed;
}

export function handleOptions(request: Request): Response | null {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  return null;
}

export function createClient(request: Request, options?: { admin?: boolean }) {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  if (options?.admin) {
    return createSupabaseClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
  }
  const authHeader = request.headers.get('Authorization') ?? '';
  return createSupabaseClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: { headers: { Authorization: authHeader } },
  });
}

export function requireAdmin(authHeader: string | null) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) throw new Error('Missing authorization header');
  // The JWT is validated by Supabase when the client calls with a user token;
  // the admin check is enforced via RLS. This helper just signals intent.
}
