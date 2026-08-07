import { corsHeaders, json, error, handleOptions, createClient, opt } from '../_shared/cors.ts';

function makeOrderNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `FC-${year}-${rand}`;
}

// Generates a fan card order from a visitor.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const body = await req.json();
    const supabase = createClient(req, { admin: true });

    const { full_name, email, tier, card_number } = body;
    if (!full_name || !email || !tier || !card_number) {
      return error('Missing required fan card fields');
    }

    const { data: card } = await supabase
      .from('fan_cards')
      .select('id, duration_months')
      .eq('tier', tier)
      .eq('is_active', true)
      .maybeSingle();
    if (!card) return error('Fan card tier not found', 404);

    const expires_at = new Date();
    expires_at.setMonth(expires_at.getMonth() + (card.duration_months || 12));

    let order_number = makeOrderNumber();
    for (let i = 0; i < 10; i++) {
      const { data: exists } = await supabase
        .from('fan_card_orders')
        .select('id')
        .eq('order_number', order_number)
        .maybeSingle();
      if (!exists) break;
      order_number = makeOrderNumber();
    }

    const { data, error: insertError } = await supabase
      .from('fan_card_orders')
      .insert({
        order_number,
        fan_card_id: card.id,
        full_name,
        email,
        phone: opt(body.phone),
        card_number,
        status: 'pending',
        expires_at: expires_at.toISOString(),
        payment_method_id: opt(body.payment_method_id),
        payment_proof_url: opt(body.payment_proof_url),
      })
      .select('order_number, id')
      .single();

    if (insertError) throw insertError;

    return json({ order_number, id: data?.id });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});