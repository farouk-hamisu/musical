import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

// Generates a unique booking number like BK-2026-3K9QF.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const supabase = createClient(req, { admin: true });
    for (let i = 0; i < 10; i++) {
      const booking_number = makeCode('BK');
      const { data } = await supabase.from('bookings').select('id').eq('booking_number', booking_number).maybeSingle();
      if (!data) return json({ booking_number });
    }
    return error('Could not generate a unique booking number', 500);
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
