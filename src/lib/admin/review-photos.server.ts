const BUCKET = 'review-photos';

// Call only after an approved public read or an authenticated administrator read.
export async function reviewPhotoUrls(paths: string[]) {
  const privatePaths = paths.filter(path => /^reviews\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp)$/.test(path));
  if (!privatePaths.length) return [];
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data, error } = await supabaseAdmin.storage.from(BUCKET).createSignedUrls(privatePaths, 900);
  if (error) throw new Error(error.message);
  const browserBase = import.meta.env['VITE_SUPABASE_URL'];
  return data.map(item => {
    if (item.error || !item.signedUrl) throw new Error(item.error || 'Unable to load review photograph');
    const url = new URL(item.signedUrl);
    return browserBase ? `${browserBase}${url.pathname}${url.search}` : item.signedUrl;
  });
}