import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Stores a contact message from a visitor.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;
    if (!name || !email || !subject || !message) {
      return error('Missing required message fields');
    }

    const supabase = createClient(req, { admin: true });
    const { data, error: insertError } = await supabase
      .from('contact_messages')
      .insert({ name, email, subject, message })
      .select('id')
      .single();

    if (insertError) throw insertError;

    return json({ ok: true, id: data?.id });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});