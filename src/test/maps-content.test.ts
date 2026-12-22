import { describe, expect, it } from 'vitest';
import {
  GOOGLE_REVIEW_OVERRIDE_PREFIX,
  PROJECT_OVERRIDE_PREFIX,
  SEED_GOOGLE_REVIEWS,
  SEED_PROJECTS,
  adminProjectRows,
  adminReviewRows,
  googleRatingSummary,
  mergeAllReviews,
  mergedSeedProjectRows,
  mergedSeedReviewRows,
  publicProjects,
  seedOverrideRecord,
} from '@/lib/maps-content';
import { PROJECT_IMAGES } from '@/lib/project-images';

const content = (prefix: string, id: string, override: Record<string, unknown>) => [
  { ...seedOverrideRecord(prefix, id, override), id: 'content-1' },
];

describe('seeded Google reviews', () => {
  it('includes all 13 Maps reviews with a truthful 4.7 summary', () => {
    expect(SEED_GOOGLE_REVIEWS).toHaveLength(13);
    expect(SEED_GOOGLE_REVIEWS.filter(r => r.rating === 1)).toHaveLength(1);
    expect(googleRatingSummary(null)).toEqual({ rating: 4.7, count: 13 });
    const merged = mergeAllReviews([], null);
    expect(merged).toHaveLength(13);
    expect(merged.every(r => r.source === 'google')).toBe(true);
  });

  it('admin hide/delete/edit overrides apply publicly and to the summary', () => {
    const hidden = content(GOOGLE_REVIEW_OVERRIDE_PREFIX, 'manish-agrawal', { is_published: false });
    expect(mergedSeedReviewRows(hidden)).toHaveLength(12);
    expect(mergedSeedReviewRows(hidden, { includeUnpublished: true })).toHaveLength(13);
    expect(googleRatingSummary(hidden)).toEqual({ rating: 5, count: 12 });

    const deleted = content(GOOGLE_REVIEW_OVERRIDE_PREFIX, 'manish-agrawal', { deleted: true });
    expect(mergedSeedReviewRows(deleted, { includeUnpublished: true })).toHaveLength(12);

    const edited = content(GOOGLE_REVIEW_OVERRIDE_PREFIX, 'krishna-choudhary', { review_en: 'Edited text' });
    expect(mergeAllReviews([], edited).find(r => r.author === 'Krishna Choudhary')?.text).toBe('Edited text');
  });

  it('manual reviews merge and win duplicates', () => {
    const manual = [{
      id: 'm1', reviewer_name: 'Afnan Mansuri', rating: 5,
      review_en: 'Good quality and very good price', is_verified: true,
      product_name: null, photo_urls: [], created_at: '2026-12-20T00:00:00Z',
    }];
    const merged = mergeAllReviews(manual, null);
    expect(merged).toHaveLength(13);
    expect(merged.find(r => r.author === 'Afnan Mansuri')?.source).toBe('website');
    expect(adminReviewRows(manual as never[], null)).toHaveLength(14);
  });
});

describe('seeded completed projects', () => {
  it('has edited embedded photos for every project', () => {
    expect(SEED_PROJECTS.length).toBeGreaterThanOrEqual(10);
    for (const project of SEED_PROJECTS) {
      expect(PROJECT_IMAGES[project.slug]).toMatch(/^data:image\/webp;base64,/);
    }
    expect(mergedSeedProjectRows(null)).toHaveLength(SEED_PROJECTS.length);
  });

  it('admin overrides hide/delete/edit and db projects are added without duplicates', () => {
    const hidden = content(PROJECT_OVERRIDE_PREFIX, 'cobble-stone-driveway', { is_published: false });
    expect(mergedSeedProjectRows(hidden)).toHaveLength(SEED_PROJECTS.length - 1);
    expect(adminProjectRows([], hidden)).toHaveLength(SEED_PROJECTS.length);

    const deleted = content(PROJECT_OVERRIDE_PREFIX, 'cobble-stone-driveway', { deleted: true });
    expect(adminProjectRows([], deleted)).toHaveLength(SEED_PROJECTS.length - 1);

    const edited = content(PROJECT_OVERRIDE_PREFIX, 'cobble-stone-driveway', { title_en: 'New Title' });
    expect(mergedSeedProjectRows(edited).find(r => r.slug === 'cobble-stone-driveway')?.['title_en']).toBe('New Title');

    const db = [
      { id: 'p1', slug: 'admin-added', title_en: 'Admin Added', sort_order: 50, is_published: true },
      { id: 'p2', slug: 'cobble-stone-driveway', title_en: 'Duplicate', sort_order: 51, is_published: true },
    ];
    const pub = publicProjects(db as never[], null);
    expect(pub).toHaveLength(SEED_PROJECTS.length + 1);
    expect(pub.some(p => p['title_en'] === 'Duplicate')).toBe(false);
  });
});
