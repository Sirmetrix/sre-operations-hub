/**
 * Server-only Google Places reviews sync.
 *
 * GOOGLE_PLACES_API_KEY is read from the server environment only and is
 * never sent to the browser. Reviews are cached in site_content
 * (google_reviews_cache) for 12 hours; an in-memory copy also guards the
 * quota if the cache write is unavailable. Any failure falls back to the
 * last cached reviews (or none) so the website never breaks.
 */
import {
  GOOGLE_PLACE_QUERY,
  GOOGLE_REVIEWS_CACHE_KEY,
  GOOGLE_REVIEWS_RETRY_MS,
  isGoogleCacheFresh,
  parseGooglePlaceReviews,
  parseGoogleReviewsCache,
  type GoogleReviewsCache,
  type GoogleReviewsResult,
} from './google-reviews';

let memoryCache: GoogleReviewsCache | null = null;

function resultFromCache(cache: GoogleReviewsCache | null, status: GoogleReviewsResult['status'], error: string | null = null): GoogleReviewsResult {
  return {
    status,
    reviews: cache?.reviews ?? [],
    rating: cache?.rating ?? null,
    userRatingCount: cache?.userRatingCount ?? null,
    lastSyncedAt: cache?.fetchedAt ?? null,
    error,
  };
}

async function writeCache(cache: GoogleReviewsCache): Promise<void> {
  memoryCache = cache;
  try {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    await supabaseAdmin
      .from('site_content')
      .upsert(
        { content_key: GOOGLE_REVIEWS_CACHE_KEY, value_en: JSON.stringify(cache), value_hi: null, is_published: true },
        { onConflict: 'content_key' },
      );
  } catch {
    // Cache persistence is best-effort; the in-memory copy still applies.
  }
}

async function fetchFromGoogle(apiKey: string, knownPlaceId: string | null): Promise<GoogleReviewsCache> {
  let placeId = knownPlaceId;
  if (!placeId) {
    const search = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress',
      },
      body: JSON.stringify({ textQuery: GOOGLE_PLACE_QUERY, languageCode: 'en', regionCode: 'IN' }),
    });
    if (!search.ok) throw new Error(`Google Places search failed (${search.status})`);
    const payload = (await search.json()) as { places?: Array<{ id?: string }> };
    placeId = payload.places?.[0]?.id ?? null;
    if (!placeId) throw new Error('Google par business listing nahi mili');
  }
  const details = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,googleMapsUri,reviews',
    },
  });
  if (!details.ok) throw new Error(`Google Places details failed (${details.status})`);
  const place = (await details.json()) as { rating?: number; userRatingCount?: number };
  return {
    placeId,
    fetchedAt: new Date().toISOString(),
    rating: typeof place.rating === 'number' ? place.rating : null,
    userRatingCount: typeof place.userRatingCount === 'number' ? place.userRatingCount : null,
    reviews: parseGooglePlaceReviews(place),
    lastError: null,
    retryAfter: null,
  };
}

/**
 * @param cachedValue value_en of the google_reviews_cache site_content row, if already loaded.
 */
export async function getGoogleReviews(cachedValue?: string | null): Promise<GoogleReviewsResult> {
  const dbCache = parseGoogleReviewsCache(cachedValue);
  const cache = memoryCache && (!dbCache || Date.parse(memoryCache.fetchedAt) >= Date.parse(dbCache.fetchedAt)) ? memoryCache : dbCache;
  const apiKey = process.env['GOOGLE_PLACES_API_KEY'];
  if (!apiKey) {
    return resultFromCache(cache, 'not_connected');
  }
  if (isGoogleCacheFresh(cache)) {
    return resultFromCache(cache, cache?.lastError ? 'error' : 'connected', cache?.lastError ?? null);
  }
  try {
    const fresh = await fetchFromGoogle(apiKey, cache?.placeId ?? null);
    await writeCache(fresh);
    return resultFromCache(fresh, 'connected');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Google reviews sync failed';
    const stale: GoogleReviewsCache = {
      placeId: cache?.placeId ?? null,
      fetchedAt: cache?.fetchedAt ?? new Date().toISOString(),
      rating: cache?.rating ?? null,
      userRatingCount: cache?.userRatingCount ?? null,
      reviews: cache?.reviews ?? [],
      lastError: message,
      retryAfter: new Date(Date.now() + GOOGLE_REVIEWS_RETRY_MS).toISOString(),
    };
    await writeCache(stale);
    return resultFromCache(stale, 'error', message);
  }
}
