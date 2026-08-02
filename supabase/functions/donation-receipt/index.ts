import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Admin action: email a receipt when a donation is approved.
// Body: { donation_id }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { donation_id } = await req.json();
    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase.from('donations').select('*').eq('id', donation_id).single();
    if (err || !data) return error('Donation not found', 404);

    const body = shell(
      'Your donation receipt',
      `<p>Dear ${data.is_anonymous ? 'Friend' : escape(data.donor_name ?? 'Friend')},</p>
       <p>Thank you for your generous donation of <strong>${escape(data.currency)} ${escape(String(data.amount))}</strong>.</p>
       <p>Reference: <strong>${escape(data.donation_number)}</strong></p>
       <p>This email serves as your official receipt for ${escape(String(new Date(data.created_at).toISOString().slice(0, 10)))}.</p>
       <p style="margin-top:24px;color:#6B6B6B;font-size:13px">With gratitude,<br/>The MUSICAL Team</p>`,
    );

    await sendMail({ to: data.email, subject: `Your MUSICAL Donation Receipt`, html: body });
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
