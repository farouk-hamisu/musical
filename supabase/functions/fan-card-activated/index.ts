import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Admin action: email a member their activated fan card details.
// Body: { order_id }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { order_id } = await req.json();
    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase
      .from('fan_card_orders')
      .select('*, fan_card:fan_cards(tier, name, price)')
      .eq('id', order_id)
      .single();
    if (err || !data) return error('Order not found', 404);

    const card = data.fan_card as { tier?: string; name?: string } | null;
    const body = shell(
      'Your fan card is ready',
      `<p>Congratulations ${escape(data.full_name)},</p>
       <p>Your <strong>${escape(card?.name ?? 'MUSICAL Fan Card')}</strong> membership is now active.</p>
       <ul>
         <li>Card number: <strong>${escape(data.card_number)}</strong></li>
         <li>Valid until: ${escape(String(data.expires_at).slice(0, 10))}</li>
       </ul>
       <p>You can scan the QR code on your card page for verified member access at events and perks.</p>
       <p style="margin-top:24px;color:#6B6B6B;font-size:13px">Welcome to the inner circle,<br/>The MUSICAL Team</p>`,
    );

    await sendMail({ to: data.email, subject: 'Your MUSICAL Fan Card is Active', html: body });
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
