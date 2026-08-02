import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Admin action: verify a payment proof and promote the related submission.
// Body: { proof_id, status: 'verified' | 'rejected', notes? }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { proof_id, status, notes } = await req.json();
    if (!['verified', 'rejected'].includes(status)) return error('Invalid status');

    const supabase = createClient(req, { admin: true });
    const { data: proof, error: err } = await supabase.from('payment_proofs').select('*').eq('id', proof_id).single();
    if (err || !proof) return error('Proof not found', 404);

    await supabase.from('payment_proofs').update({ status, notes }).eq('id', proof_id);

    // Promote the linked submission when verified.
    if (status === 'verified') {
      if (proof.booking_id) {
        await supabase.from('bookings').update({ status: 'approved' }).eq('id', proof.booking_id);
      }
      if (proof.donation_id) {
        await supabase.from('donations').update({ status: 'approved' }).eq('id', proof.donation_id);
      }
      if (proof.fan_card_order_id) {
        await supabase.from('fan_card_orders').update({ status: 'active' }).eq('id', proof.fan_card_order_id);
      }
    }

    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
