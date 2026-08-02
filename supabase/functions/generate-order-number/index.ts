import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

// Generates a unique fan card order number like FC-2026-TH5WN.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const supabase = createClient(req, { admin: true });
    for (let i = 0; i < 10; i++) {
      const order_number = makeCode('FC');
      const { data } = await supabase.from('fan_card_orders').select('id').eq('order_number', order_number).maybeSingle();
      if (!data) return json({ order_number });
    }
    return error('Could not generate a unique order number', 500);
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
