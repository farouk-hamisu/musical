import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Sends a welcome email to a new newsletter subscriber.
// Body: { subscriber_id }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { subscriber_id } = await req.json();
    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase.from('newsletter_subscribers').select('*').eq('id', subscriber_id).single();
    if (err || !data) return error('Subscriber not found', 404);

    const body = shell(
      'Welcome to the inner circle',
      `<p>Hello${data.name ? ' ' + escape(data.name) : ''},</p>
       <p>You are now on the MUSICAL list — first access to tour announcements, fan card drops and exclusive experiences.</p>
       <p style="margin-top:24px;color:#6B6B6B;font-size:13px">Welcome to the club.<br/>The MUSICAL Team</p>`,
    );

    await sendMail({ to: data.email, subject: 'Welcome to MUSICAL', html: body });
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
