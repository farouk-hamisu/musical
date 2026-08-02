import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Admin utility: record an audit log entry from the dashboard.
// Body: { action, entity, entity_id?, details?, ip_address? }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { action, entity, entity_id, details, ip_address } = await req.json();
    if (!action || !entity) return error('Missing action or entity');
    const supabase = createClient(req, { admin: true });
    const { error: err } = await supabase.from('audit_logs').insert({
      admin_id: null,
      action,
      entity,
      entity_id,
      details: details ?? {},
      ip_address: ip_address ?? null,
    });
    if (err) throw err;
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
