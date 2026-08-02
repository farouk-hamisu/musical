import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';
import { sendMail, shell } from '../_shared/resend.ts';

// Admin action: reply to a contact message by email.
// Body: { message_id, reply }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { message_id, reply } = await req.json();
    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase.from('contact_messages').select('*').eq('id', message_id).single();
    if (err || !data) return error('Message not found', 404);

    const body = shell(
      'Re: ' + data.subject,
      `<p>Dear ${escape(data.name)},</p>
       <p style="border-left:3px solid #D4AF37;padding-left:12px;color:#333">“${escape(data.message)}”</p>
       <p>${escape(reply ?? '')}</p>
       <p style="margin-top:24px;color:#6B6B6B;font-size:13px">Warm regards,<br/>The MUSICAL Team</p>`,
    );

    await sendMail({ to: data.email, subject: `Re: ${data.subject}`, html: body });
    await supabase.from('contact_messages').update({ status: 'replied' }).eq('id', message_id);
    return json({ ok: true });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});

const escape = (s: unknown) => String(s ?? '');
