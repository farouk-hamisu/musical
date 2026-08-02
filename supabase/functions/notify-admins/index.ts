import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Notifies admin(s) when a new submission arrives.
// Body: { entity: 'booking' | 'donation' | 'fan_card_order' | 'contact_message' | 'newsletter', entity_id, summary? }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { entity, entity_id, summary } = await req.json();
    const supabase = createClient(req, { admin: true });

    const { data: admins } = await supabase.from('admins').select('email').eq('is_active', true);
    const recipients = (admins ?? []).map((a) => a.email as string);
    if (recipients.length === 0) return json({ ok: true, skipped: 'no admins' });

    const labels: Record<string, string> = {
      booking: 'New Booking Request',
      donation: 'New Donation',
      fan_card_order: 'New Fan Card Order',
      contact_message: 'New Contact Message',
      newsletter: 'New Newsletter Subscriber',
    };

    await sendMail({
      to: recipients,
      subject: `MUSICAL · ${labels[entity] ?? 'New Activity'}`,
      html: shell(labels[entity] ?? 'New Activity', `<p>A new <strong>${entity}</strong> submission arrived (${escape(entity_id)}).</p><p>${escape(summary ?? 'Log in to the admin dashboard for details.')}</p>`),
    });

    return json({ ok: true, notified: recipients.length });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
