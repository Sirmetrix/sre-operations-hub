/**
 * Google Maps reviews (Places API New) — pure helpers.
 *
 * The server fetch lives in google-reviews.server.ts; everything here is
 * side-effect free so it can be unit tested with mocked Google responses.
 * No API key ever reaches this module or the browser.
 */

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/3N7HtH95McnykXkw6?g_st=ic';
export const GOOGLE_PLACE_QUERY = 'Shrii ram enterprisesz, AB Rd, Rau, Indore, Madhya Pradesh 453331';
export const GOOGLE_REVIEWS_CACHE_KEY = 'google_reviews_cache';
/** Refresh Google reviews at most twice a day to limit Places API cost. */
export const GOOGLE_REVIEWS_TTL_MS = 12 * 60 * 60 * 1000;
/** After a failed fetch, wait before retrying so quota is not hammered. */
export const GOOGLE_REVIEWS_RETRY_MS = 60 * 60 * 1000;

export interface GoogleReview {
  id: string;
  author: string;
  authorPhotoUrl: string | null;
  rating: number;
  text: string;
  publishTime: string | null;
  relativeTime: string | null;
  googleMapsUri: string | null;
}

export interface GoogleReviewsCache {
  placeId: string | null;
  fetchedAt: string;
  rating: number | null;
  userRatingCount: number | null;
  reviews: GoogleReview[];
  lastError: string | null;
  retryAfter: string | null;
}

export type GoogleReviewsStatus = 'connected' | 'not_connected' | 'error';

export interface GoogleReviewsResult {
  status: GoogleReviewsStatus;
  reviews: GoogleReview[];
  rating: number | null;
  userRatingCount: number | null;
  lastSyncedAt: string | null;
  error: string | null;
}

export interface ManualReviewLike {
  id: string;
  reviewer_name: string;
  rating: number;
  review_en: string;
  is_verified: boolean;
  product_name: string | null;
  photo_urls: string[];
  created_at?: string | null;
}

export interface DisplayReview {
  id: string;
  source: 'website' | 'google';
  author: string;
  authorPhotoUrl: string | null;
  rating: number;
  text: string;
  isVerified: boolean;
  productName: string | null;
  photoUrls: string[];
  date: string | null;
  relativeTime: string | null;
  googleMapsUri: string | null;
}

function cleanText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function httpsUrl(value: unknown): string | null {
  const url = cleanText(value, 2000);
  return url.startsWith('https://') ? url : null;
}

function clampRating(value: unknown): number {
  const rating = typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : 5;
  return Math.min(5, Math.max(1, rating));
}

/** Parse a Places API (New) Place Details response into safe review objects. */
export function parseGooglePlaceReviews(payload: unknown): GoogleReview[] {
  if (!payload || typeof payload !== 'object') return [];
  const reviews = (payload as { reviews?: unknown }).reviews;
  if (!Array.isArray(reviews)) return [];
  const parsed: GoogleReview[] = [];
  for (const entry of reviews.slice(0, 5)) {
    if (!entry || typeof entry !== 'object') continue;
    const review = entry as Record<string, unknown>;
    const attribution = (review['authorAttribution'] ?? {}) as Record<string, unknown>;
    const author = cleanText(attribution['displayName'], 200) || 'Google user';
    const textObject = (review['text'] ?? review['originalText'] ?? {}) as Record<string, unknown>;
    const text = cleanText(textObject['text'], 4000);
    const publishTime = cleanText(review['publishTime'], 64) || null;
    parsed.push({
      id: cleanText(review['name'], 300) || `google-${author}-${publishTime ?? parsed.length}`,
      author,
      authorPhotoUrl: httpsUrl(attribution['photoUri']),
      rating: clampRating(review['rating']),
      text,
      publishTime: publishTime && !Number.isNaN(Date.parse(publishTime)) ? publishTime : null,
      relativeTime: cleanText(review['relativePublishTimeDescription'], 100) || null,
      googleMapsUri: httpsUrl(review['googleMapsUri']),
    });
  }
  return parsed;
}

export function parseGoogleReviewsCache(value: string | null | undefined): GoogleReviewsCache | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object') return null;
    const cache = parsed as Partial<GoogleReviewsCache>;
    if (typeof cache.fetchedAt !== 'string' || Number.isNaN(Date.parse(cache.fetchedAt))) return null;
    return {
      placeId: typeof cache.placeId === 'string' ? cache.placeId : null,
      fetchedAt: cache.fetchedAt,
      rating: typeof cache.rating === 'number' ? cache.rating : null,
      userRatingCount: typeof cache.userRatingCount === 'number' ? cache.userRatingCount : null,
      reviews: Array.isArray(cache.reviews) ? cache.reviews.filter(r => r && typeof r === 'object' && typeof r.author === 'string') : [],
      lastError: typeof cache.lastError === 'string' ? cache.lastError : null,
      retryAfter: typeof cache.retryAfter === 'string' ? cache.retryAfter : null,
    };
  } catch {
    return null;
  }
}

export function isGoogleCacheFresh(cache: GoogleReviewsCache | null, now = Date.now()): boolean {
  if (!cache) return false;
  if (cache.retryAfter && Date.parse(cache.retryAfter) > now) return true;
  return now - Date.parse(cache.fetchedAt) < GOOGLE_REVIEWS_TTL_MS;
}

function dedupeKey(author: string, text: string): string {
  return `${author.toLowerCase().replace(/\s+/g, ' ').trim()}|${text.toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 120)}`;
}

/**
 * Merge approved website (manual) reviews with Google reviews.
 * Manual reviews win on duplicates (same author + same text), newest first.
 */
export function mergeReviews(manual: ManualReviewLike[], google: GoogleReview[]): DisplayReview[] {
  const seen = new Set<string>();
  const merged: DisplayReview[] = [];
  for (const review of manual) {
    seen.add(dedupeKey(review.reviewer_name, review.review_en));
    merged.push({
      id: review.id,
      source: 'website',
      author: review.reviewer_name,
      authorPhotoUrl: null,
      rating: clampRating(review.rating),
      text: review.review_en,
      isVerified: Boolean(review.is_verified),
      productName: review.product_name ?? null,
      photoUrls: review.photo_urls ?? [],
      date: review.created_at ?? null,
      relativeTime: null,
      googleMapsUri: null,
    });
  }
  for (const review of google) {
    const key = dedupeKey(review.author, review.text);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push({
      id: review.id,
      source: 'google',
      author: review.author,
      authorPhotoUrl: review.authorPhotoUrl,
      rating: review.rating,
      text: review.text,
      isVerified: false,
      productName: null,
      photoUrls: [],
      date: review.publishTime,
      relativeTime: review.relativeTime,
      googleMapsUri: review.googleMapsUri,
    });
  }
  return merged.sort((a, b) => {
    const aTime = a.date ? Date.parse(a.date) : NaN;
    const bTime = b.date ? Date.parse(b.date) : NaN;
    if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0;
    if (Number.isNaN(aTime)) return 1;
    if (Number.isNaN(bTime)) return -1;
    return bTime - aTime;
  });
}
