import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Admin action: email the client when their booking is confirmed/completed.
// Body: { booking_id }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { booking_id } = await req.json();
    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase
      .from('bookings')
      .select('*, celebrity:celebrities(name)')
      .eq('id', booking_id)
      .single();
    if (err || !data) return error('Booking not found', 404);

    const status = data.status as string;
    const celebrity = (data.celebrity as { name?: string } | null)?.name ?? 'your requested celebrity';
    const body = shell(
      status === 'approved' ? 'Your booking is confirmed' : 'Booking update',
      `
      <p>Dear ${escape(data.full_name)},</p>
      <p>Your booking <strong>${escape(data.booking_number)}</strong> with <strong>${escape(celebrity)}</strong> has been <strong>${escape(status)}</strong>.</p>
      <p>Event: ${escape(data.event_type)}${data.event_date ? ` on ${escape(String(data.event_date))}` : ''}</p>
      <p>Our concierge team will be in touch shortly with the next steps.</p>
      <p style="margin-top:24px;color:#6B6B6B;font-size:13px">With luxury,<br/>The MUSICAL Concierge</p>`,
    );

    await sendMail({ to: data.email, subject: `Your MUSICAL Booking ${status.toUpperCase()}`, html: body });
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
