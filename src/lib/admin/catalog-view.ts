import { CATALOG_UPDATE_ITEMS } from '../catalog-updates';
import { familyCover } from '../product-families';

/**
 * Admin view of the catalogue.
 *
 * Paver Blocks and Cladding Bricks are code-owned on the public site
 * (see mapSiteProducts in src/lib/site-data.tsx): the database still
 * holds the old designs, but visitors see the new catalogue designs
 * from src/lib/catalog-updates.ts. The Admin panel must show the same
 * reality, otherwise it lists old designs that are no longer live and
 * edits there silently do nothing on the website.
 *
 * These helpers transform raw database rows into what Admin displays:
 * - old Paver/Cladding database products are replaced by the 16 + 7
 *   catalogue designs, marked `__codeOwned` so the UI can badge them
 *   and disable edit/delete/publish actions that would be misleading;
 * - Paver/Cladding/Terracotta category covers are replaced by the
 *   code-owned covers the public site actually shows, marked
 *   `__coverCodeOwned` so the UI can warn that the cover is managed
 *   by the catalogue, not by the category image field.
 * Every other row passes through unchanged and stays fully editable.
 */

export const CODE_OWNED_ADMIN_CATEGORIES = ['Paver Blocks', 'Cladding Bricks'] as const;
export const CODE_OWNED_COVER_CATEGORIES = ['Terracotta Products', 'Paver Blocks', 'Cladding Bricks'] as const;

export type AdminRow = Record<string, unknown>;

export function isCodeOwnedCategoryName(name: unknown): boolean {
  return (CODE_OWNED_ADMIN_CATEGORIES as readonly string[]).includes(String(name));
}

export function isCodeOwnedCoverCategoryName(name: unknown): boolean {
  return (CODE_OWNED_COVER_CATEGORIES as readonly string[]).includes(String(name));
}

export function isCodeOwnedAdminRow(row: AdminRow): boolean {
  return row['__codeOwned'] === true;
}

/** Catalogue designs as admin product rows for one code-owned category. */
export function catalogAdminRows(categoryName: string, categoryId: unknown): AdminRow[] {
  return CATALOG_UPDATE_ITEMS.filter(item => item.category === categoryName).map((item, index) => ({
    id: `catalogue:${item.slug}`,
    name_en: item.name,
    name_hi: item.nameHi,
    slug: item.slug,
    category_id: categoryId ?? null,
    description_en: item.description,
    description_hi: item.descriptionHi,
    sizes: item.dimensions ?? [],
    variants: item.colours ?? [],
    specifications: [
      ...(item.dimensions?.length ? [{ label: 'Size', value: item.dimensions.join(', ') }] : []),
      ...(item.coverage ? [{ label: 'Coverage', value: item.coverage }] : []),
      ...(item.colours?.length ? [{ label: 'Colour options', value: item.colours.join(', ') }] : []),
    ],
    image_url: item.image,
    gallery_urls: item.tileImage ? [item.tileImage] : [],
    sort_order: index,
    is_published: true,
    is_featured: false,
    __codeOwned: true,
    __categoryName: item.category,
  }));
}

/**
 * Product rows for Admin: database rows for normal families, catalogue
 * designs in place of the old database rows for code-owned families.
 * Catalogue rows are only inserted when the category itself exists in
 * the database (the public category tile also comes from there).
 */
export function adminProductRows(products: AdminRow[], categories: AdminRow[]): AdminRow[] {
  const categoryById = new Map(categories.map(category => [String(category['id']), category]));
  const codeOwnedCategories = categories.filter(category => isCodeOwnedCategoryName(category['name_en']));
  const result: AdminRow[] = [];
  const inserted = new Set<string>();
  for (const product of products) {
    const category = categoryById.get(String(product['category_id']));
    if (category && isCodeOwnedCategoryName(category['name_en'])) {
      const name = String(category['name_en']);
      if (!inserted.has(name)) {
        result.push(...catalogAdminRows(name, category['id']));
        inserted.add(name);
      }
      continue;
    }
    result.push(product);
  }
  for (const category of codeOwnedCategories) {
    const name = String(category['name_en']);
    if (!inserted.has(name)) {
      result.push(...catalogAdminRows(name, category['id']));
      inserted.add(name);
    }
  }
  return result;
}

/**
 * Category rows for Admin with the cover image the public site shows.
 * For code-owned covers the database image_url is stale, so it is
 * replaced for display and flagged; saving such a category must keep
 * the original database name/image (see AdminWorkspace write guard).
 */
export function adminCategoryRows(categories: AdminRow[]): AdminRow[] {
  return categories.map(category => {
    if (!isCodeOwnedCoverCategoryName(category['name_en'])) return category;
    return {
      ...category,
      image_url: familyCover(String(category['name_en'])) ?? category['image_url'],
      __coverCodeOwned: true,
      __codeOwnedCategory: isCodeOwnedCategoryName(category['name_en']),
      __dbNameEn: category['name_en'],
      __dbImageUrl: category['image_url'] ?? null,
    };
  });
}
