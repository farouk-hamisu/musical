import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeNumber(): string {
  const chunks = [4, 4, 4, 4].map(() => {
    let s = '';
    for (let i = 0; i < 4; i++) s += Math.floor(Math.random() * 10);
    return s;
  });
  return chunks.join(' ');
}

// Generates a unique 16-digit fan card number (grouped).
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const supabase = createClient(req, { admin: true });
    for (let i = 0; i < 20; i++) {
      const card_number = makeNumber();
      const { data } = await supabase.from('fan_card_orders').select('id').eq('card_number', card_number).maybeSingle();
      if (!data) return json({ card_number });
    }
    return error('Could not generate a unique card number', 500);
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
