import { CATALOG_UPDATE_ITEMS, type CatalogUpdateItem } from './catalog-updates';
import { familyCover } from './product-families';

/**
 * Admin editing for the catalogue designs (16 Paver Blocks +
 * 7 Cladding Bricks + 4 Cover Blocks) without a schema migration.
 *
 * Why not just rows in `products`? The paver photographs are embedded
 * WebP data URIs (tens of KB each); `products.image_url` is validated
 * as an https/site URL of at most 2000 chars, so the catalogue photos
 * cannot be stored there, and a "sync catalogue to database" would
 * either lose the photos or need schema changes (which Lovable owns).
 *
 * Instead, inside the existing schema:
 * - The code catalogue (src/lib/catalog-updates.ts) stays the base.
 * - Admin edits to a catalogue design are stored as a JSON override in
 *   `site_content` under `catalogue_override:<slug>` (published row, so
 *   the public read sees it). Only fields that differ from the base are
 *   stored; an unchanged embedded photo is never copied into the DB.
 *   Delete = override with `deleted: true` (tombstone), unpublish =
 *   override with `is_published: false`.
 * - Brand-new products Admin adds to these categories are normal
 *   `products` rows carrying a hidden marker specification
 *   (`__catalogue_added`), which distinguishes them from the legacy
 *   pre-update database rows. Legacy rows have no marker and never
 *   reappear on the public site or in Admin.
 * - Category covers for Paver/Cladding/Cover Blocks/Terracotta work the same way:
 *   code cover by default, Admin cover edit stored under
 *   `catalogue_cover:<category-slug>` and wins publicly.
 *
 * Merge precedence for a catalogue design:
 * tombstone/unpublished > Admin override fields > code base.
 */

export const CATALOGUE_CATEGORIES = ['Paver Blocks', 'Cladding Bricks', 'Cover Blocks'] as const;
export const CATALOGUE_COVER_CATEGORIES = ['Terracotta Products', 'Paver Blocks', 'Cladding Bricks', 'Cover Blocks'] as const;

export const OVERRIDE_KEY_PREFIX = 'catalogue_override:';
export const COVER_KEY_PREFIX = 'catalogue_cover:';
export const CATALOGUE_ADDED_MARKER = '__catalogue_added';
/** Placeholder for the embedded single-tile photo inside a stored gallery. */
export const TILE_IMAGE_TOKEN = '__catalogue_tile_image__';

export type Row = Record<string, unknown>;

export interface ContentRow {
  id?: string;
  content_key: string;
  value_en: string | null;
  value_hi?: string | null;
  is_published?: boolean;
}

export interface CatalogueOverride {
  name_en?: string;
  name_hi?: string;
  slug?: string;
  category_id?: string | null;
  description_en?: string | null;
  description_hi?: string | null;
  sizes?: string[];
  variants?: string[];
  specifications?: { label: string; value: string }[];
  image_url?: string | null;
  gallery_urls?: string[];
  sort_order?: number;
  is_published?: boolean;
  is_featured?: boolean;
  deleted?: boolean;
}

export function isCatalogueCategoryName(name: unknown): boolean {
  return (CATALOGUE_CATEGORIES as readonly string[]).includes(String(name));
}

export function isCatalogueCoverCategoryName(name: unknown): boolean {
  return (CATALOGUE_COVER_CATEGORIES as readonly string[]).includes(String(name));
}

export function isInternalContentKey(key: unknown): boolean {
  const value = String(key ?? '');
  return value.startsWith(OVERRIDE_KEY_PREFIX) || value.startsWith(COVER_KEY_PREFIX) || value.startsWith('google_review_override:') || value.startsWith('project_override:') || value === 'google_reviews_cache';
}

function parseJsonObject(value: string | null | undefined): Row | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Row)
      : null;
  } catch {
    return null;
  }
}

export interface OverrideEntry {
  override: CatalogueOverride;
  contentId?: string | undefined;
}

export function parseCatalogueOverrides(content: ContentRow[] | undefined | null): Map<string, OverrideEntry> {
  const result = new Map<string, OverrideEntry>();
  for (const entry of content ?? []) {
    if (!entry.content_key.startsWith(OVERRIDE_KEY_PREFIX)) continue;
    const slug = entry.content_key.slice(OVERRIDE_KEY_PREFIX.length);
    const parsed = parseJsonObject(entry.value_en);
    if (slug && parsed) result.set(slug, { override: parsed as CatalogueOverride, contentId: entry.id });
  }
  return result;
}

export interface CoverEntry {
  imageUrl: string | null;
  contentId?: string | undefined;
}

export function parseCatalogueCovers(content: ContentRow[] | undefined | null): Map<string, CoverEntry> {
  const result = new Map<string, CoverEntry>();
  for (const entry of content ?? []) {
    if (!entry.content_key.startsWith(COVER_KEY_PREFIX)) continue;
    const slug = entry.content_key.slice(COVER_KEY_PREFIX.length);
    const parsed = parseJsonObject(entry.value_en);
    if (slug && parsed && 'image_url' in parsed) {
      result.set(slug, {
        imageUrl: typeof parsed['image_url'] === 'string' ? parsed['image_url'] : null,
        contentId: entry.id,
      });
    }
  }
  return result;
}

/** site_content record that stores one catalogue design override. */
export function catalogueOverrideRecord(slug: string, override: CatalogueOverride, contentId?: string) {
  return {
    ...(contentId ? { id: contentId } : {}),
    content_key: `${OVERRIDE_KEY_PREFIX}${slug}`,
    value_en: JSON.stringify(override),
    value_hi: '',
    is_published: true,
  };
}

/** site_content record that stores one category cover override. */
export function catalogueCoverRecord(categorySlug: string, imageUrl: string | null, contentId?: string) {
  return {
    ...(contentId ? { id: contentId } : {}),
    content_key: `${COVER_KEY_PREFIX}${categorySlug}`,
    value_en: JSON.stringify({ image_url: imageUrl }),
    value_hi: '',
    is_published: true,
  };
}

/** Base admin-shaped row for one catalogue design (before overrides). */
export function catalogueBaseRow(item: CatalogUpdateItem, categoryId: unknown, index: number): Row {
  return {
    id: `catalogue:${item.slug}`,
    name_en: item.name,
    name_hi: item.nameHi,
    slug: item.slug,
    category_id: categoryId ?? null,
    description_en: item.description,
    description_hi: item.descriptionHi,
    sizes: item.dimensions ?? [],
    variants: item.colours ?? item.grades ?? [],
    specifications: [
      ...(item.dimensions?.length ? [{ label: 'Size', value: item.dimensions.join(', ') }] : []),
      ...(item.coverage ? [{ label: 'Coverage', value: item.coverage }] : []),
      ...(item.colours?.length ? [{ label: 'Colour options', value: item.colours.join(', ') }] : []),
      ...(item.grades?.length ? [{ label: 'Grade options', value: item.grades.join(', ') }] : []),
    ],
    image_url: item.image,
    gallery_urls: item.tileImage ? [item.tileImage] : [],
    sort_order: index,
    is_published: true,
    is_featured: false,
    __codeOwned: true,
    __catalogueSlug: item.slug,
    __categoryName: item.category,
    __tagline: item.tagline ?? null,
    __coverage: item.coverage ?? null,
    __variantsAreGrades: Boolean(item.grades?.length),
  };
}

const OVERRIDE_FIELDS = [
  'name_en', 'name_hi', 'slug', 'category_id', 'description_en', 'description_hi',
  'sizes', 'variants', 'specifications', 'image_url', 'gallery_urls',
  'sort_order', 'is_published', 'is_featured',
] as const;

function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

/**
 * Diff an edited catalogue row against its code base. Only changed
 * fields are stored, so embedded data-URI photos never enter the DB.
 * A gallery that still contains the embedded tile photo stores a
 * token in its place, expanded back on read.
 */
export function buildCatalogueOverride(base: Row, edited: Row): CatalogueOverride {
  const override: CatalogueOverride = {};
  for (const field of OVERRIDE_FIELDS) {
    let value = edited[field];
    if (field === 'gallery_urls' && Array.isArray(value)) {
      const tile = Array.isArray(base['gallery_urls']) ? base['gallery_urls'][0] : undefined;
      value = value.map(entry => (tile && entry === tile ? TILE_IMAGE_TOKEN : entry));
      const baseGallery = (Array.isArray(base['gallery_urls']) ? base['gallery_urls'] : [])
        .map(entry => (tile && entry === tile ? TILE_IMAGE_TOKEN : entry));
      if (sameValue(value, baseGallery)) continue;
      override.gallery_urls = value as string[];
      continue;
    }
    if (sameValue(value, base[field])) continue;
    (override as Row)[field] = value ?? null;
  }
  return override;
}

/** Apply a stored override on top of a catalogue base row. */
export function applyCatalogueOverride(base: Row, entry: OverrideEntry | undefined): Row {
  if (!entry) return { ...base, __hasOverride: false };
  const { override, contentId } = entry;
  const row: Row = { ...base, __hasOverride: true, __overrideContentId: contentId ?? null };
  for (const field of OVERRIDE_FIELDS) {
    if (!(field in override)) continue;
    let value: unknown = override[field];
    if (field === 'gallery_urls' && Array.isArray(value)) {
      const tile = Array.isArray(base['gallery_urls']) ? base['gallery_urls'][0] : undefined;
      value = value
        .map(entryValue => (entryValue === TILE_IMAGE_TOKEN ? tile : entryValue))
        .filter((entryValue): entryValue is string => typeof entryValue === 'string' && entryValue.length > 0);
    }
    row[field] = value;
  }
  row['__deleted'] = override.deleted === true;
  row['__descriptionOverridden'] = 'description_en' in override || 'description_hi' in override;
  return row;
}

/**
 * Merged catalogue rows for one category: code base + Admin overrides.
 * Deleted designs are excluded unless `includeDeleted`; unpublished
 * designs are excluded unless `includeUnpublished` (Admin list).
 */
export function mergedCatalogueRows(
  categoryName: string,
  categoryId: unknown,
  content: ContentRow[] | undefined | null,
  options: { includeDeleted?: boolean; includeUnpublished?: boolean } = {},
): Row[] {
  const overrides = parseCatalogueOverrides(content);
  return CATALOG_UPDATE_ITEMS
    .filter(item => item.category === categoryName)
    .map((item, index) => applyCatalogueOverride(catalogueBaseRow(item, categoryId, index), overrides.get(item.slug)))
    .filter(row => options.includeDeleted || row['__deleted'] !== true)
    .filter(row => options.includeUnpublished || row['is_published'] !== false);
}

/** True for products Admin added to a catalogue category (marker specification). */
export function isCatalogueAddedRow(product: Row): boolean {
  const specs = product['specifications'];
  return Array.isArray(specs) && specs.some(spec =>
    typeof spec === 'object' && spec !== null &&
    (spec as Row)['label'] === CATALOGUE_ADDED_MARKER);
}

export function withCatalogueMarker(specifications: unknown): { label: string; value: string }[] {
  const specs = stripCatalogueMarker(specifications);
  return [...specs, { label: CATALOGUE_ADDED_MARKER, value: '1' }];
}

export function stripCatalogueMarker(specifications: unknown): { label: string; value: string }[] {
  if (!Array.isArray(specifications)) return [];
  return specifications.filter((spec): spec is { label: string; value: string } =>
    typeof spec === 'object' && spec !== null && !Array.isArray(spec) &&
    typeof (spec as Row)['label'] === 'string' && typeof (spec as Row)['value'] === 'string' &&
    (spec as Row)['label'] !== CATALOGUE_ADDED_MARKER);
}

/**
 * Cover image the public site shows for a category: Admin cover
 * override wins, then the code cover for updated families, then the
 * database cover for every other family.
 */
export function resolveCategoryCover(
  category: { name_en: string; slug?: string | undefined; image_url?: string | null | undefined },
  content: ContentRow[] | undefined | null,
): string | undefined {
  const covers = parseCatalogueCovers(content);
  const override = category.slug ? covers.get(category.slug) : undefined;
  if (override) return override.imageUrl ?? familyCover(category.name_en);
  if (isCatalogueCoverCategoryName(category.name_en)) return familyCover(category.name_en);
  return category.image_url ?? familyCover(category.name_en);
}
