// Minimal Resend email helper for MUSICAL Edge Functions.
// Requires the RESEND_API_KEY environment variable.

export interface MailArgs {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
}

export async function sendMail({ to, subject, html, from }: MailArgs): Promise<void> {
  const key = Deno.env.get('RESEND_API_KEY');
  const domain = Deno.env.get('MAIL_FROM_DOMAIN') ?? 'musical.example';
  const sender = Deno.env.get('MAIL_FROM') ?? `MUSICAL <no-reply@${domain}>`;
  if (!key) {
    console.warn('[sendMail] RESEND_API_KEY not set — skipping email');
    return;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: from ?? sender, to: Array.isArray(to) ? to : [to], subject, html }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend error ${res.status}: ${body}`);
  }
}

const escapeHtml = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function shell(title: string, body: string): string {
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#FAF8F4;font-family:Arial,Helvetica,sans-serif;color:#0A0A0A">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px">
    <div style="text-align:center;margin-bottom:24px">
      <div style="font-size:20px;letter-spacing:6px;color:#D4AF37;font-weight:bold">MUSICAL</div>
    </div>
    <div style="background:#ffffff;border:1px solid rgba(10,10,10,0.08);border-radius:16px;padding:32px">
      <h1 style="font-size:20px;margin:0 0 16px;color:#0A0A0A">${escapeHtml(title)}</h1>
      ${body}
    </div>
    <p style="text-align:center;font-size:11px;color:#6B6B6B;margin-top:24px">
      © ${new Date().getFullYear()} MUSICAL · Luxury Celebrity Booking Platform
    </p>
  </div>
</body></html>`;
}
