import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Scheduled job (pg_cron on Supabase) — expires fan cards past their end date.
// Invoke via `pg_net` or a cron. Safe to run repeatedly.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const supabase = createClient(req, { admin: true });
    const now = new Date().toISOString();
    const { data, error: err } = await supabase
      .from('fan_card_orders')
      .update({ status: 'expired' })
      .eq('status', 'active')
      .lt('expires_at', now)
      .select('id');
    if (err) throw err;
    return json({ ok: true, expired: data?.length ?? 0 });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
