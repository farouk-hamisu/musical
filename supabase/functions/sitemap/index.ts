import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Generates a sitemap.xml from live database content.
// Response content type: application/xml
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'GET') return error('Method not allowed', 405);
  try {
    const base = Deno.env.get('PUBLIC_SITE_URL') ?? 'https://musical.example.com';
    const supabase = createClient(req, { admin: true });

    const [celebrities, events, news, categories] = await Promise.all([
      supabase.from('celebrities').select('slug, updated_at').eq('is_active', true),
      supabase.from('events').select('slug, updated_at').eq('is_active', true),
      supabase.from('news').select('slug, published_at').eq('status', 'published'),
      supabase.from('categories').select('slug').eq('is_active', true),
    ]);

    const staticRoutes = ['', '/celebrities', '/events', '/news', '/gallery', '/videos', '/fan-cards', '/donate', '/about', '/contact', '/faq', '/how-it-works'];

    const urls: string[] = [];
    for (const r of staticRoutes) urls.push(`  <url><loc>${base}${r}</loc></url>`);
    for (const c of celebrities.data ?? []) urls.push(`  <url><loc>${base}/celebrities/${c.slug}</loc><lastmod>${(c.updated_at as string).slice(0, 10)}</lastmod></url>`);
    for (const e of events.data ?? []) urls.push(`  <url><loc>${base}/events/${e.slug}</loc></url>`);
    for (const n of news.data ?? []) urls.push(`  <url><loc>${base}/news/${n.slug}</loc></url>`);
    for (const cat of categories.data ?? []) urls.push(`  <url><loc>${base}/celebrities?category=${cat.slug}</loc></url>`);

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

    return new Response(xml, { headers: { 'Content-Type': 'application/xml', ...corsHeaders } });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
