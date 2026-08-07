import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Subscribes an email to the newsletter.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const body = await req.json();
    const email = (body?.email ?? '').toString().trim().toLowerCase();
    if (!email || !email.includes('@')) return error('A valid email is required');

    const supabase = createClient(req, { admin: true });
    const { data, error: insertError } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email, is_active: true }, { onConflict: 'email', ignoreDuplicates: false })
      .select('id')
      .single();

    if (insertError) throw insertError;

    return json({ ok: true, id: data?.id });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});