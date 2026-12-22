import { TERRACOTTA_JALI_COVER_UPDATE } from './catalog-updates';
import { CLADDING_BRICKS_COVER } from './cladding-cover';
import { PAVER_BLOCKS_COVER } from './paver-cover';

/** Stable search names keep existing category bookmarks compatible. */
export const PRODUCT_FAMILIES = [
  { name: 'AAC Blocks', label: 'AAC Blocks', nameHi: 'एएसी ब्लॉक्स', slug: 'aac-blocks' },
  { name: 'Terracotta Products', label: 'Terracotta Jali', nameHi: 'टेराकोटा जाली', slug: 'terracotta-products' },
  { name: 'Cladding Bricks', label: 'Cladding Bricks', nameHi: 'क्लैडिंग ब्रिक्स', slug: 'cladding-bricks' },
  { name: 'Paver Blocks', label: 'Paver Blocks', nameHi: 'पेवर ब्लॉक्स', slug: 'paver-blocks' },
  { name: 'Red Bricks', label: 'Red Bricks', nameHi: 'लाल ईंटें', slug: 'red-bricks' },
  { name: 'Fly Ash Bricks', label: 'Fly Ash Bricks', nameHi: 'फ्लाई ऐश ब्रिक्स', slug: 'fly-ash-bricks' },
  { name: 'Cover Blocks', label: 'Cover Blocks', nameHi: 'कवर ब्लॉक्स', slug: 'cover-blocks' },
  { name: 'Roofing Tiles', label: 'Roofing Tiles (Kavelu)', nameHi: 'रूफिंग टाइल्स (कवेलू)', slug: 'roofing-tiles' },
  { name: 'Aggregates', label: 'Aggregates', nameHi: 'एग्रीगेट्स', slug: 'aggregates' },
  { name: 'Construction Adhesives', label: 'Construction Adhesives', nameHi: 'निर्माण एडहेसिव', slug: 'construction-adhesives' },
] as const;

export function familyLabel(name: string) {
  return PRODUCT_FAMILIES.find(family => family.name === name)?.label ?? name;
}

/** Code-owned family covers. Terracotta/Paver intentionally differ from the
 * old database category image_url so the catalogue update is visible on
 * Netlify without a manual Admin database sync. Terracotta uses the real
 * new cover photograph (see src/lib/catalog-updates.ts); Paver Blocks uses
 * a studio product shot matching the other family covers, separate from
 * the catalogue design photographs (embedded in src/lib/paver-cover.ts);
 * Cladding Bricks uses Madhav's AI-enhanced facade photograph (embedded in
 * src/lib/cladding-cover.ts). */
export function familyCover(name: string) {
  // Real new terracotta jali cover photograph from the catalogue update.
  if (name === 'Terracotta Products') return TERRACOTTA_JALI_COVER_UPDATE.image;
  // Paver Blocks cover: studio shot like the other family covers, not a
  // catalogue design photograph from inside the category.
  if (name === 'Paver Blocks') return PAVER_BLOCKS_COVER;
  // Cladding Bricks cover: Madhav's AI-enhanced brick-cladding facade photo.
  if (name === 'Cladding Bricks') return CLADDING_BRICKS_COVER;
  const family = PRODUCT_FAMILIES.find(item => item.name === name);
  return family ? `/images/products/category-covers/${family.slug}${['cover-blocks', 'fly-ash-bricks'].includes(family.slug) ? '-photo' : ''}.jpg` : undefined;
}

export function normalizeFamily(name: string) {
  return PRODUCT_FAMILIES.find(family => family.label === name || family.slug === name)?.name ?? name;
}