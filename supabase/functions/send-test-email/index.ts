import { corsHeaders, json, error, handleOptions } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Sends a test email to verify the mail configuration.
// Body: { to }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { to } = await req.json();
    if (!to) return error('Missing recipient email');
    await sendMail({ to, subject: 'MUSICAL — Test email', html: shell('Test email', '<p>Your MUSICAL email configuration is working.</p>') });
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
