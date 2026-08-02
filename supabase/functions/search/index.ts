import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Full-text search across celebrities, news, and events.
// Query param: ?q=query&limit=10
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'GET') return error('Method not allowed', 405);
  try {
    const url = new URL(req.url);
    const q = (url.searchParams.get('q') ?? '').trim();
    const limit = Math.min(Number(url.searchParams.get('limit') ?? 8), 20);
    if (!q) return json({ celebrities: [], news: [], events: [] });

    const supabase = createClient(req, { admin: true });
    const pattern = `%${q}%`;

    const [celebs, news, events] = await Promise.all([
      supabase
        .from('celebrities')
        .select('id, name, slug, tagline, profile_image_url, price_per_event, currency, category:categories(name)')
        .or(`name.ilike.${pattern},tagline.ilike.${pattern},genres.cs.{${q}}`)
        .eq('is_active', true)
        .limit(limit),
      supabase
        .from('news')
        .select('id, title, slug, excerpt, cover_image_url, published_at')
        .or(`title.ilike.${pattern},excerpt.ilike.${pattern}`)
        .eq('status', 'published')
        .limit(limit),
      supabase
        .from('events')
        .select('id, title, slug, venue, city, starts_at, image_url')
        .or(`title.ilike.${pattern},venue.ilike.${pattern},city.ilike.${pattern}`)
        .eq('is_active', true)
        .limit(limit),
    ]);

    return json({
      celebrities: celebs.data ?? [],
      news: news.data ?? [],
      events: events.data ?? [],
    });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
