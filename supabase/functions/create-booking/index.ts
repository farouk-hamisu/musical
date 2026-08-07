import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

function makeBookingNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `BK-${year}-${rand}`;
}

// Creates a public booking request from a visitor.
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const body = await req.json();
    const supabase = createClient(req);

    const { full_name, email, phone, celebrity_id, event_type } = body;
    if (!full_name || !email || !phone || !event_type) {
      return error('Missing required booking fields');
    }

    let booking_number = makeBookingNumber();
    for (let i = 0; i < 10; i++) {
      const { data: exists } = await supabase
        .from('bookings')
        .select('id')
        .eq('booking_number', booking_number)
        .maybeSingle();
      if (!exists) break;
      booking_number = makeBookingNumber();
    }

    const { data, error: insertError } = await supabase
      .from('bookings')
      .insert({
        booking_number,
        celebrity_id: celebrity_id || null,
        full_name,
        email,
        phone,
        country: body.country ?? null,
        city: body.city ?? null,
        event_type,
        event_date: body.event_date ?? null,
        venue: body.venue ?? null,
        budget: body.budget ?? null,
        notes: body.notes ?? null,
        preferred_contact_method: body.preferred_contact_method ?? null,
        attachment_url: body.attachment_url ?? null,
      })
      .select('booking_number')
      .single();

    if (insertError) throw insertError;

    const { error: notifyError } = await supabase.functions.invoke('notify-admins', {
      body: { entity: 'booking', entity_id: data?.id ?? null, summary: `New booking from ${full_name}` },
    }).catch(() => ({ error: null }));

    return json({ booking_number, id: data?.id, notify: notifyError ? 'failed' : 'sent' });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
