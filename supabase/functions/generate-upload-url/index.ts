import { corsHeaders, json, error, handleOptions, createClient } from '../_shared/cors.ts';

// Issues a signed upload URL for a proof file so visitors never need
// storage keys. Body: { bucket?: 'proofs'|'gallery'|'media'|'avatars', path, content_type, max_size? }
Deno.serve(async (req: Request) => {
  const pre = handleOptions(req);
  if (pre) return pre;
  if (req.method !== 'POST') return error('Method not allowed', 405);
  try {
    const { bucket = 'proofs', path, content_type = 'image/png', max_size = 12 * 1024 * 1024 } = await req.json();
    if (!path) return error('Missing path');
    if (!['proofs', 'gallery', 'media', 'avatars'].includes(bucket)) return error('Invalid bucket');

    const supabase = createClient(req, { admin: true });
    const { data, error: err } = await supabase.storage.from(bucket).createSignedUploadUrl(path);
    if (err) throw err;
    return json({ signed_url: data?.signedUrl, token: data?.token, path, max_size });
  } catch (e) {
    return error((e as Error).message, 500);
  }
});
