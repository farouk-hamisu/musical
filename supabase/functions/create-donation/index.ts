import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeDonationNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `DN-${year}-${rand}`;
}

// Records a donation from a visitor.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const body = await req.json();
    const supabase = createClient(req);

    const { email, amount } = body;
    if (!email || !amount || Number(amount) <= 0) {
      return error('Missing or invalid donation fields');
    }

    let donation_number = makeDonationNumber();
    for (let i = 0; i < 10; i++) {
      const { data: exists } = await supabase
        .from('donations')
        .select('id')
        .eq('donation_number', donation_number)
        .maybeSingle();
      if (!exists) break;
      donation_number = makeDonationNumber();
    }

    const { data, error: insertError } = await supabase
      .from('donations')
      .insert({
        donation_number,
        celebrity_id: body.celebrity_id ?? null,
        donor_name: body.donor_name ?? null,
        email,
        amount: Number(amount),
        message: body.message ?? null,
        is_anonymous: body.is_anonymous ?? false,
        payment_method_id: body.payment_method_id ?? null,
        payment_proof_url: body.payment_proof_url ?? null,
      })
      .select('donation_number, id')
      .single();

    if (insertError) throw insertError;

    return json({ donation_number, id: data?.id });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});