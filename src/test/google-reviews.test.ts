import { describe, expect, it } from 'vitest';
import { reviewActionState } from '@/lib/admin/review-actions';
import {
  GOOGLE_REVIEWS_TTL_MS,
  isGoogleCacheFresh,
  mergeReviews,
  parseGooglePlaceReviews,
  parseGoogleReviewsCache,
  type GoogleReview,
  type ManualReviewLike,
} from '@/lib/google-reviews';

describe('admin review approve glitch', () => {
  it('shows Approve only when not already approved', () => {
    expect(reviewActionState('pending')).toMatchObject({ showApprove: true, showReject: true });
    expect(reviewActionState('approved')).toMatchObject({ showApprove: false, showReject: true, statusLabel: 'Approved ✓' });
    expect(reviewActionState('rejected')).toMatchObject({ showApprove: true, showReject: false });
    expect(reviewActionState(undefined)).toMatchObject({ status: 'pending', showApprove: true });
  });
});

const googlePayload = {
  rating: 4.8,
  userRatingCount: 42,
  reviews: [
    {
      name: 'places/abc/reviews/1',
      rating: 5,
      text: { text: 'Bahut achha material mila', languageCode: 'hi' },
      authorAttribution: { displayName: 'Ramesh Kumar', photoUri: 'https://lh3.googleusercontent.com/a/photo' },
      publishTime: '2026-12-20T10:00:00Z',
      relativePublishTimeDescription: '2 days ago',
      googleMapsUri: 'https://www.google.com/maps/reviews/1',
    },
    {
      name: 'places/abc/reviews/2',
      rating: 4,
      originalText: { text: 'Good quality pavers' },
      authorAttribution: { displayName: 'Suresh' },
      publishTime: '2026-12-10T10:00:00Z',
      relativePublishTimeDescription: 'a week ago',
    },
  ],
};

describe('google reviews parsing', () => {
  it('parses Places API response safely', () => {
    const reviews = parseGooglePlaceReviews(googlePayload);
    expect(reviews).toHaveLength(2);
    expect(reviews[0]).toMatchObject({ author: 'Ramesh Kumar', rating: 5, text: 'Bahut achha material mila', relativeTime: '2 days ago' });
    expect(reviews[1]?.text).toBe('Good quality pavers');
  });

  it('returns empty list for malformed payloads (fallback)', () => {
    expect(parseGooglePlaceReviews(null)).toEqual([]);
    expect(parseGooglePlaceReviews({})).toEqual([]);
    expect(parseGooglePlaceReviews({ reviews: 'nope' })).toEqual([]);
  });
});

describe('merge manual + google reviews', () => {
  const manual: ManualReviewLike[] = [
    { id: 'm1', reviewer_name: 'Ramesh Kumar', rating: 5, review_en: 'Bahut achha material mila', is_verified: true, product_name: 'Paver Blocks', photo_urls: [], created_at: '2026-12-21T10:00:00Z' },
    { id: 'm2', reviewer_name: 'Anita', rating: 5, review_en: 'Website se order kiya, time par delivery', is_verified: false, product_name: null, photo_urls: [], created_at: '2026-12-15T10:00:00Z' },
  ];

  it('dedupes same author+text, manual wins, newest first', () => {
    const merged = mergeReviews(manual, parseGooglePlaceReviews(googlePayload));
    expect(merged.map(r => r.id)).toEqual(['m1', 'm2', 'places/abc/reviews/2']);
    expect(merged[0]?.source).toBe('website');
    expect(merged[2]?.source).toBe('google');
  });

  it('manual-only fallback when google has no reviews', () => {
    const merged = mergeReviews(manual, [] as GoogleReview[]);
    expect(merged).toHaveLength(2);
    expect(merged.every(r => r.source === 'website')).toBe(true);
  });
});

describe('google reviews cache', () => {
  const now = Date.parse('2026-12-22T12:00:00Z');

  it('fresh within TTL, stale after', () => {
    const fresh = parseGoogleReviewsCache(JSON.stringify({ fetchedAt: new Date(now - 1000).toISOString(), reviews: [] }));
    expect(isGoogleCacheFresh(fresh, now)).toBe(true);
    const stale = parseGoogleReviewsCache(JSON.stringify({ fetchedAt: new Date(now - GOOGLE_REVIEWS_TTL_MS - 1000).toISOString(), reviews: [] }));
    expect(isGoogleCacheFresh(stale, now)).toBe(false);
  });

  it('retryAfter blocks refetch after an error', () => {
    const cache = parseGoogleReviewsCache(JSON.stringify({
      fetchedAt: new Date(now - GOOGLE_REVIEWS_TTL_MS - 1000).toISOString(),
      reviews: [],
      lastError: 'quota',
      retryAfter: new Date(now + 60_000).toISOString(),
    }));
    expect(isGoogleCacheFresh(cache, now)).toBe(true);
  });

  it('invalid cache JSON is ignored', () => {
    expect(parseGoogleReviewsCache('not json')).toBeNull();
    expect(parseGoogleReviewsCache(null)).toBeNull();
    expect(isGoogleCacheFresh(null, now)).toBe(false);
  });
});
