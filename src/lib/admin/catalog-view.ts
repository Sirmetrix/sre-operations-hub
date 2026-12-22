import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_COVER_CATEGORIES,
  isCatalogueAddedRow,
  isCatalogueCategoryName,
  isCatalogueCoverCategoryName,
  mergedCatalogueRows,
  parseCatalogueCovers,
  resolveCategoryCover,
  stripCatalogueMarker,
  type ContentRow,
  type Row,
} from '../catalog-overrides';

/**
 * Admin view of the catalogue.
 *
 * Paver Blocks, Cladding Bricks and Cover Blocks designs come from the code
 * catalogue (src/lib/catalog-updates.ts) merged with Admin overrides
 * stored in site_content (see src/lib/catalog-overrides.ts). Admin
 * shows exactly what the public site shows — including unpublished
 * designs, which Admin can publish again — and every design is fully
 * editable/deletable there; edits are saved as overrides and reflect
 * publicly. Products Admin adds to these categories are database rows
 * with a hidden marker; legacy pre-update database rows (no marker)
 * are hidden everywhere and never reappear.
 */

export const CODE_OWNED_ADMIN_CATEGORIES = CATALOGUE_CATEGORIES;
export const CODE_OWNED_COVER_CATEGORIES = CATALOGUE_COVER_CATEGORIES;

export type AdminRow = Row;

export function isCodeOwnedCategoryName(name: unknown): boolean {
  return isCatalogueCategoryName(name);
}

export function isCodeOwnedCoverCategoryName(name: unknown): boolean {
  return isCatalogueCoverCategoryName(name);
}

/** True for the catalogue designs (editable via overrides). */
export function isCodeOwnedAdminRow(row: AdminRow): boolean {
  return row['__codeOwned'] === true;
}

export const isCatalogueAdminRow = isCodeOwnedAdminRow;

/** Catalogue designs as admin product rows for one category (merged). */
export function catalogAdminRows(
  categoryName: string,
  categoryId: unknown,
  content?: ContentRow[] | null,
): AdminRow[] {
  return mergedCatalogueRows(categoryName, categoryId, content, { includeUnpublished: true });
}

function bySortOrder(rows: AdminRow[]): AdminRow[] {
  return rows
    .map((row, index) => ({ row, index }))
    .sort((a, b) =>
      (Number(a.row['sort_order'] ?? 0) - Number(b.row['sort_order'] ?? 0)) || (a.index - b.index))
    .map(entry => entry.row);
}

/**
 * Product rows for Admin: database rows for normal families; for
 * catalogue categories, merged catalogue designs plus products Admin added
 * (marker rows), in display order. Legacy rows are excluded.
 */
export function adminProductRows(
  products: AdminRow[],
  categories: AdminRow[],
  content?: ContentRow[] | null,
): AdminRow[] {
  const categoryById = new Map(categories.map(category => [String(category['id']), category]));
  const blockFor = (category: AdminRow): AdminRow[] => {
    const name = String(category['name_en']);
    const catalogue = catalogAdminRows(name, category['id'], content);
    const added = products
      .filter(product =>
        String(product['category_id']) === String(category['id']) && isCatalogueAddedRow(product))
      .map(product => ({
        ...product,
        specifications: stripCatalogueMarker(product['specifications']),
        __catalogueAdded: true,
        __categoryName: name,
      }));
    return bySortOrder([...catalogue, ...added]);
  };

  const result: AdminRow[] = [];
  const inserted = new Set<string>();
  for (const product of products) {
    const category = categoryById.get(String(product['category_id']));
    if (category && isCatalogueCategoryName(category['name_en'])) {
      const name = String(category['name_en']);
      if (!inserted.has(name)) {
        result.push(...blockFor(category));
        inserted.add(name);
      }
      continue;
    }
    result.push(product);
  }
  for (const category of categories) {
    if (!isCatalogueCategoryName(category['name_en'])) continue;
    const name = String(category['name_en']);
    if (!inserted.has(name)) {
      result.push(...blockFor(category));
      inserted.add(name);
    }
  }
  return result;
}

/**
 * Category rows for Admin with the cover image the public site shows
 * (Admin cover override, else code cover, else database cover).
 * Saving a catalogue-cover category keeps the stable English name and
 * slug; the cover edit is stored as an override (see AdminWorkspace).
 */
export function adminCategoryRows(categories: AdminRow[], content?: ContentRow[] | null): AdminRow[] {
  const covers = parseCatalogueCovers(content);
  return categories.map(category => {
    if (!isCatalogueCoverCategoryName(category['name_en'])) return category;
    const cover = resolveCategoryCover(
      {
        name_en: String(category['name_en']),
        slug: typeof category['slug'] === 'string' ? category['slug'] : undefined,
        image_url: typeof category['image_url'] === 'string' ? category['image_url'] : null,
      },
      content,
    );
    return {
      ...category,
      image_url: cover ?? category['image_url'],
      __coverCodeOwned: true,
      __codeOwnedCategory: isCatalogueCategoryName(category['name_en']),
      __dbNameEn: category['name_en'],
      __dbSlug: category['slug'],
      __dbImageUrl: category['image_url'] ?? null,
      __displayCover: cover ?? null,
      __coverContentId: covers.get(String(category['slug']))?.contentId ?? null,
    };
  });
}
