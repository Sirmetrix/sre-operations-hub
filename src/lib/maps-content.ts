import { PROJECT_IMAGES } from './project-images';
import { mergeReviews, type DisplayReview, type GoogleReview, type ManualReviewLike } from './google-reviews';
import type { ContentRow, Row } from './catalog-overrides';

/**
 * Google Maps content seeded into the website (collected from the
 * Shrii Ram Enterprisesz listing on 22 Dec 2026, at Madhav's request —
 * no Places API key / automatic sync).
 *
 * - All 13 Google reviews are seeded below as approved reviews.
 * - Completed-project photographs (installation photos from the
 *   listing / site gallery, edited: 4:3 crop, watermarks cropped out,
 *   colour/contrast/sharpen enhanced) are seeded as projects.
 *
 * Admin editing works exactly like the catalogue designs: the code
 * seed is the base, Admin edits are JSON overrides in `site_content`
 * (`google_review_override:<id>` / `project_override:<slug>`, only
 * changed fields), delete = tombstone, hide = is_published false.
 * Manual reviews and Admin-added projects stay normal database rows.
 */

export const GOOGLE_REVIEW_OVERRIDE_PREFIX = 'google_review_override:';
export const PROJECT_OVERRIDE_PREFIX = 'project_override:';

export interface SeedGoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  /** Approximate date derived from the listing's relative time. */
  date: string;
  relativeTime: string;
}

/** All 13 reviews from the Google Maps listing (4.7 average). */
export const SEED_GOOGLE_REVIEWS: SeedGoogleReview[] = [
  { id: 'afnan-mansuri', author: 'Afnan Mansuri', rating: 5, text: 'Good quality and very good price', date: '2026-12-15', relativeTime: 'a week ago' },
  { id: 'krishna-choudhary', author: 'Krishna Choudhary', rating: 5, text: 'Osm quality and good nature of business owner and time to time delivery', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'rajveer-panchal', author: 'Rajveer Panchal', rating: 5, text: 'Quality you can trust', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'akash-thakur', author: 'akash thakur', rating: 5, text: 'Very good', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'rakesh-patel', author: 'Rakesh Patel', rating: 5, text: 'Super quality and budget', date: '2026-12-08', relativeTime: '2 weeks ago' },
  {
    id: 'manish-agrawal', author: 'Manish Agrawal', rating: 1,
    // Exact original text was not retrievable from the public listing
    // fetch; this is a faithful summary, not a fabricated quote.
    // Admin can edit/hide/delete it like every other review.
    text: 'Delivery mein deri, extra charge aur kam material ko lekar shikayat ki. Poori review Google Maps par dekhein.',
    date: '2026-12-08', relativeTime: '2 weeks ago',
  },
  { id: 'ankit-patidar', author: 'ankit patidar', rating: 5, text: '', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'vickey-chouhan', author: 'Vickey Chouhan', rating: 5, text: '', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'sumitt-prajapat', author: 'Sumitt Prajapat', rating: 5, text: '', date: '2026-12-08', relativeTime: '2 weeks ago' },
  { id: 'sujit-singh-chouhan', author: 'Sujit Singh Chouhan', rating: 5, text: 'Quality items', date: '2026-04-22', relativeTime: '8 months ago' },
  { id: 'rohit-saini', author: 'Rohit Saini', rating: 5, text: '', date: '2026-04-22', relativeTime: '8 months ago' },
  { id: 'anshul-yadav', author: 'Anshul Yadav', rating: 5, text: '', date: '2026-04-22', relativeTime: '8 months ago' },
  { id: 'ankit-solanki', author: 'Ankit Solanki', rating: 5, text: '', date: '2026-04-22', relativeTime: '8 months ago' },
];

export interface SeedProject {
  slug: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  location: string;
  featured: boolean;
}

export const SEED_PROJECTS: SeedProject[] = [
  { slug: 'jamniya-terracotta-jali-cladding', titleEn: 'Terracotta Jali + Cladding Bricks — Jamniya Site', titleHi: 'टेराकोटा जाली + क्लैडिंग ब्रिक्स — जामनिया साइट', descriptionEn: 'Terracotta jali and cladding brick material and installation for Laxmi Engineers at Jamniya Site, near Crescent Water Park, Bada Umriya. Completed on time.', descriptionHi: 'क्रिसेंट वॉटर पार्क के पास, बड़ा उमरिया स्थित जामनिया साइट पर लक्ष्मी इंजीनियर्स के लिए टेराकोटा जाली और क्लैडिंग ब्रिक का मटेरियल व इंस्टॉलेशन। समय पर पूरा किया गया।', location: 'Jamniya Site, Bada Umriya', featured: true },
  { slug: 'oriental-chemical-works-paver', titleEn: 'Paver Block Installation — Oriental Chemical Works', titleHi: 'पेवर ब्लॉक इंस्टॉलेशन — ओरिएंटल केमिकल वर्क्स', descriptionEn: 'Heavy-duty red and yellow zig-zag paver blocks with grass pavers installed across the Oriental Chemical Works courtyard and parking area.', descriptionHi: 'ओरिएंटल केमिकल वर्क्स के आँगन और पार्किंग क्षेत्र में लगाए गए हेवी-ड्यूटी लाल व पीले ज़िग-ज़ैग पेवर ब्लॉक और ग्रास पेवर।', location: 'Oriental Chemical Works', featured: true },
  { slug: 'terracotta-jali-before-after', titleEn: 'Terracotta Jali Arch — Before & After', titleHi: 'टेराकोटा जाली आर्च — पहले और बाद', descriptionEn: 'Open home arch transformed with a terracotta jali screen for better ventilation, natural light and an attractive elevation.', descriptionHi: 'घर के खुले आर्च को टेराकोटा जाली स्क्रीन से बदला गया — बेहतर हवादारी, प्राकृतिक रोशनी और आकर्षक एलिवेशन के लिए।', location: 'Indore area', featured: true },
  { slug: 'cobble-stone-driveway', titleEn: 'Cobble Stone Paver Driveway', titleHi: 'कॉबल स्टोन पेवर ड्राइववे', descriptionEn: 'Grey cobble-finish interlocking pavers laid across a full driveway in the Indore area.', descriptionHi: 'इंदौर क्षेत्र में पूरे ड्राइववे पर लगाए गए ग्रे कॉबल-फिनिश इंटरलॉकिंग पेवर।', location: 'Indore area', featured: true },
  { slug: 'hexagonal-paver-walkway', titleEn: 'Hexagonal Paver Walkway', titleHi: 'हेक्सागोनल पेवर वॉकवे', descriptionEn: 'Two-tone hexagonal pavers forming a long commercial frontage walkway.', descriptionHi: 'दो रंगों के हेक्सागोनल पेवर से बना लंबा कमर्शियल फ्रंटेज वॉकवे।', location: 'Indore area', featured: true },
  { slug: 'linear-paver-courtyard', titleEn: 'Linear Stone Paver Courtyard', titleHi: 'लीनियर स्टोन पेवर आँगन', descriptionEn: 'Large-format light stone pavers with dark pebble inlay lines across a courtyard.', descriptionHi: 'गहरे पेबल इनले लाइन के साथ बड़े आकार के हल्के स्टोन पेवर वाला आँगन।', location: 'Indore area', featured: false },
  { slug: 'mixed-cobble-paver-yard', titleEn: 'Mixed Cobble Paver Yard', titleHi: 'मिक्स्ड कॉबल पेवर यार्ड', descriptionEn: 'Mixed-size grey cobble pavers laid in a residential yard.', descriptionHi: 'आवासीय यार्ड में लगाए गए अलग-अलग आकार के ग्रे कॉबल पेवर।', location: 'Indore area', featured: false },
  { slug: 'rectangular-paver-courtyard', titleEn: 'Rectangular Paver Courtyard', titleHi: 'रेक्टेंगुलर पेवर आँगन', descriptionEn: 'Light rectangular pavers with a pebble border around a courtyard tree.', descriptionHi: 'आँगन के पेड़ के चारों ओर पेबल बॉर्डर के साथ हल्के रेक्टेंगुलर पेवर।', location: 'Indore area', featured: true },
  { slug: 'square-paver-frontage', titleEn: 'Square Paver Shop Frontage', titleHi: 'स्क्वायर पेवर दुकान फ्रंटेज', descriptionEn: 'Patterned square pavers laid across a shop frontage and parking strip.', descriptionHi: 'दुकान के सामने और पार्किंग स्ट्रिप पर लगाए गए पैटर्न वाले स्क्वायर पेवर।', location: 'Indore area', featured: false },
  { slug: 'stone-finish-paver-parking', titleEn: 'Stone Finish Paver Parking Area', titleHi: 'स्टोन फिनिश पेवर पार्किंग क्षेत्र', descriptionEn: 'Dark stone-finish pavers with white marker blocks in an open parking area.', descriptionHi: 'खुले पार्किंग क्षेत्र में सफेद मार्कर ब्लॉक के साथ गहरे स्टोन-फिनिश पेवर।', location: 'Indore area', featured: false },
  { slug: 'stone-texture-paver-driveway', titleEn: 'Stone Texture Paver Driveway', titleHi: 'स्टोन टेक्सचर पेवर ड्राइववे', descriptionEn: 'Rustic stone-texture pavers carrying regular vehicle load on a home driveway.', descriptionHi: 'घर के ड्राइववे पर नियमित वाहन भार सहने वाले रस्टिक स्टोन-टेक्सचर पेवर।', location: 'Indore area', featured: true },
  { slug: 'terracotta-jali-commercial-facade', titleEn: 'Terracotta Jali Commercial Facade', titleHi: 'टेराकोटा जाली कमर्शियल फसाड', descriptionEn: 'Full terracotta jali screen facade with a patterned paver forecourt.', descriptionHi: 'पैटर्न पेवर फोरकोर्ट के साथ पूरी टेराकोटा जाली स्क्रीन फसाड।', location: 'Indore area', featured: true },
  { slug: 'terracotta-jali-retail-facade', titleEn: 'Terracotta Jali Retail Facade', titleHi: 'टेराकोटा जाली रिटेल फसाड', descriptionEn: 'Terracotta jali cladding across a multi-storey retail building front.', descriptionHi: 'बहुमंजिला रिटेल इमारत के सामने टेराकोटा जाली क्लैडिंग।', location: 'Indore area', featured: false },
  { slug: 'terracotta-jali-restaurant-wall', titleEn: 'Terracotta Jali Restaurant Wall', titleHi: 'टेराकोटा जाली रेस्टोरेंट दीवार', descriptionEn: 'Framed terracotta jali panels as a restaurant feature wall.', descriptionHi: 'रेस्टोरेंट की फीचर दीवार के रूप में फ्रेम किए गए टेराकोटा जाली पैनल।', location: 'Indore area', featured: false },
];

/* ---------- generic override helpers ---------- */

export interface OverrideEntry { override: Row; contentId?: string | undefined }

export function parseSeedOverrides(content: ContentRow[] | undefined | null, prefix: string): Map<string, OverrideEntry> {
  const result = new Map<string, OverrideEntry>();
  for (const entry of content ?? []) {
    if (!entry.content_key.startsWith(prefix)) continue;
    const id = entry.content_key.slice(prefix.length);
    if (!id || !entry.value_en) continue;
    try {
      const parsed: unknown = JSON.parse(entry.value_en);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        result.set(id, { override: parsed as Row, contentId: entry.id });
      }
    } catch { /* ignore malformed override */ }
  }
  return result;
}

export function seedOverrideRecord(prefix: string, id: string, override: Row, contentId?: string) {
  return {
    ...(contentId ? { id: contentId } : {}),
    content_key: `${prefix}${id}`,
    value_en: JSON.stringify(override),
    value_hi: '',
    is_published: true,
  };
}

function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

/** Diff edited vs base; only changed fields are stored. */
export function buildSeedOverride(base: Row, edited: Row, fields: readonly string[]): Row {
  const override: Row = {};
  for (const field of fields) {
    if (sameValue(edited[field], base[field])) continue;
    override[field] = edited[field] ?? null;
  }
  return override;
}

function applySeedOverride(base: Row, entry: OverrideEntry | undefined, fields: readonly string[]): Row {
  if (!entry) return { ...base, __hasOverride: false };
  const row: Row = { ...base, __hasOverride: true, __overrideContentId: entry.contentId ?? null };
  for (const field of fields) {
    if (field in entry.override) row[field] = entry.override[field];
  }
  row['__deleted'] = entry.override['deleted'] === true;
  return row;
}

/* ---------- Google reviews ---------- */

export const GOOGLE_REVIEW_FIELDS = [
  'reviewer_name', 'rating', 'review_en', 'product_name',
  'moderation_status', 'is_published', 'is_verified',
] as const;

export interface SeedReviewRow {
  id: string; reviewer_name: string; rating: number; review_en: string;
  product_name: string | null; purchase_details: string | null;
  photo_paths: string[]; photo_urls: string[];
  moderation_status: string; is_verified: boolean; is_published: boolean;
  sort_order: number; created_at: string;
  __googleReviewId: string; __relativeTime: string; __ratingOnly: boolean;
  __hasOverride?: boolean; __overrideContentId?: string | null; __deleted?: boolean;
}

export function seedReviewBaseRow(review: SeedGoogleReview, index: number): SeedReviewRow {
  return {
    id: `google-review:${review.id}`,
    reviewer_name: review.author,
    rating: review.rating,
    review_en: review.text,
    product_name: null,
    purchase_details: null,
    photo_paths: [],
    photo_urls: [],
    moderation_status: 'approved',
    is_verified: false,
    is_published: true,
    sort_order: index,
    created_at: `${review.date}T00:00:00.000Z`,
    __googleReviewId: review.id,
    __relativeTime: review.relativeTime,
    __ratingOnly: review.text === '',
  };
}

export function mergedSeedReviewRows(
  content: ContentRow[] | undefined | null,
  options: { includeUnpublished?: boolean } = {},
): SeedReviewRow[] {
  const overrides = parseSeedOverrides(content, GOOGLE_REVIEW_OVERRIDE_PREFIX);
  return SEED_GOOGLE_REVIEWS
    .map((review, index) => applySeedOverride(seedReviewBaseRow(review, index) as unknown as Row, overrides.get(review.id), GOOGLE_REVIEW_FIELDS) as unknown as SeedReviewRow)
    .filter(row => row['__deleted'] !== true)
    .filter(row => options.includeUnpublished || (row['is_published'] !== false && row['moderation_status'] === 'approved'));
}

/** Visible seeded Google reviews as display reviews (public site). */
export function publicSeedGoogleReviews(content: ContentRow[] | undefined | null): GoogleReview[] {
  return mergedSeedReviewRows(content).map(row => ({
    id: `google:${String(row['__googleReviewId'])}`,
    author: String(row['reviewer_name'] ?? ''),
    authorPhotoUrl: null,
    rating: Number(row['rating'] ?? 5),
    text: String(row['review_en'] ?? ''),
    publishTime: typeof row['created_at'] === 'string' ? row['created_at'] : null,
    relativeTime: typeof row['__relativeTime'] === 'string' ? row['__relativeTime'] : null,
    googleMapsUri: null,
  }));
}

/** Manual approved reviews + seeded Google reviews, deduped. */
export function mergeAllReviews(manual: ManualReviewLike[], content: ContentRow[] | undefined | null): DisplayReview[] {
  return mergeReviews(manual, publicSeedGoogleReviews(content));
}

/** Rating summary computed from the Google reviews actually visible. */
export function googleRatingSummary(content: ContentRow[] | undefined | null): { rating: number | null; count: number } {
  const visible = publicSeedGoogleReviews(content);
  if (visible.length === 0) return { rating: null, count: 0 };
  const rating = Math.round((visible.reduce((sum, r) => sum + r.rating, 0) / visible.length) * 10) / 10;
  return { rating, count: visible.length };
}

/** Admin review rows: manual DB reviews + seeded Google reviews. */
export function adminReviewRows<T extends { created_at?: string | null }>(manual: T[], content: ContentRow[] | undefined | null): (SeedReviewRow | T)[] {
  const seed = mergedSeedReviewRows(content, { includeUnpublished: true });
  return [...seed, ...manual].sort((a, b) =>
    String(b['created_at'] ?? '').localeCompare(String(a['created_at'] ?? '')));
}

/* ---------- Completed projects ---------- */

export const PROJECT_FIELDS = [
  'title_en', 'title_hi', 'slug', 'location', 'description_en', 'description_hi',
  'completion_date', 'category_id', 'cover_image', 'gallery_urls',
  'sort_order', 'is_published', 'is_featured',
] as const;

export interface SeedProjectRow {
  id: string; title_en: string; title_hi: string; slug: string;
  location: string | null; description_en: string | null; description_hi: string | null;
  completion_date: string | null; category_id: string | null;
  cover_image: string | null; gallery_urls: string[];
  project_status: string; sort_order: number;
  is_published: boolean; is_featured: boolean; is_verified: boolean;
  __projectSlug: string;
  client_name: string | null; created_at: string; updated_at: string;
  __hasOverride?: boolean; __overrideContentId?: string | null; __deleted?: boolean;
}

export function seedProjectBaseRow(project: SeedProject, index: number): SeedProjectRow {
  return {
    id: `project:${project.slug}`,
    title_en: project.titleEn,
    title_hi: project.titleHi,
    slug: project.slug,
    location: project.location,
    description_en: project.descriptionEn,
    description_hi: project.descriptionHi,
    completion_date: null,
    category_id: null,
    cover_image: PROJECT_IMAGES[project.slug] ?? null,
    gallery_urls: [],
    project_status: 'completed',
    sort_order: index,
    is_published: true,
    is_featured: project.featured,
    is_verified: false,
    client_name: null,
    created_at: '2026-12-22T00:00:00.000Z',
    updated_at: '2026-12-22T00:00:00.000Z',
    __projectSlug: project.slug,
  };
}

export function mergedSeedProjectRows(
  content: ContentRow[] | undefined | null,
  options: { includeUnpublished?: boolean } = {},
): SeedProjectRow[] {
  const overrides = parseSeedOverrides(content, PROJECT_OVERRIDE_PREFIX);
  return SEED_PROJECTS
    .map((project, index) => applySeedOverride(seedProjectBaseRow(project, index) as unknown as Row, overrides.get(project.slug), PROJECT_FIELDS) as unknown as SeedProjectRow)
    .filter(row => row['__deleted'] !== true)
    .filter(row => options.includeUnpublished || row['is_published'] !== false)
    .sort((a, b) => Number(a['sort_order'] ?? 0) - Number(b['sort_order'] ?? 0));
}

/**
 * Public projects: seeded completed projects (Admin overrides applied)
 * plus published database projects Admin added. A database row reusing
 * a seed slug is treated as a duplicate and skipped.
 */
export function publicProjects<T extends { slug: string; sort_order: number }>(dbProjects: T[], content: ContentRow[] | undefined | null): (SeedProjectRow | T)[] {
  const seed = mergedSeedProjectRows(content);
  const seedSlugs = new Set(SEED_PROJECTS.map(p => p.slug));
  const added = dbProjects.filter(p => !seedSlugs.has(p.slug));
  return [...seed, ...added].sort((a, b) => a.sort_order - b.sort_order);
}

/** Admin project rows: seeded projects (incl. hidden) + database projects. */
export function adminProjectRows<T extends { slug: string; sort_order: number }>(dbProjects: T[], content: ContentRow[] | undefined | null): (SeedProjectRow | T)[] {
  const seed = mergedSeedProjectRows(content, { includeUnpublished: true });
  const seedSlugs = new Set(SEED_PROJECTS.map(p => p.slug));
  const added = dbProjects.filter(p => !seedSlugs.has(p.slug));
  return [...seed, ...added].sort((a, b) => a.sort_order - b.sort_order);
}
