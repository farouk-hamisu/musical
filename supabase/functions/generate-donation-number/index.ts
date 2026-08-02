import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeCode(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

// Generates a unique donation number like DN-2026-Q4LRX.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const supabase = createClient(req, { admin: true });
    for (let i = 0; i < 10; i++) {
      const donation_number = makeCode('DN');
      const { data } = await supabase.from('donations').select('id').eq('donation_number', donation_number).maybeSingle();
      if (!data) return json({ donation_number });
    }
    return error('Could not generate a unique donation number', 500);
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
