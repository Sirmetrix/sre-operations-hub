import { describe, expect, it } from 'vitest';
import { mapSiteProducts } from '@/lib/site-data';
import { adminCategoryRows, adminProductRows, type AdminRow } from '@/lib/admin/catalog-view';
import {
  buildCatalogueOverride,
  catalogueBaseRow,
  catalogueCoverRecord,
  catalogueOverrideRecord,
  resolveCategoryCover,
  TILE_IMAGE_TOKEN,
  withCatalogueMarker,
  type ContentRow,
} from '@/lib/catalog-overrides';
import { CATALOG_UPDATE_ITEMS } from '@/lib/catalog-updates';
import { validateRecord } from '@/lib/admin/schemas';
import { familyCover } from '@/lib/product-families';

const category = (id: string, name_en: string, slug: string) => ({
  id, name_en, name_hi: '', slug, category_type: 'product',
  description_en: null, description_hi: null, image_url: '/images/old-cover.jpg',
  sort_order: 0, is_active: true, created_at: '', updated_at: '',
});
const dbProduct = (slug: string, name_en: string, category_id: string, extra: AdminRow = {}) => ({
  id: `db-${slug}`, name_en, name_hi: '', slug, category_id,
  description_en: 'Database design', description_hi: '',
  image_url: 'https://example.com/photo.jpg', gallery_urls: [],
  sizes: [], variants: [], specifications: [], sort_order: 0,
  is_published: true, is_featured: false, created_at: '', updated_at: '',
  ...extra,
});

const categories = [
  category('cat-paver', 'Paver Blocks', 'paver-blocks'),
  category('cat-cladding', 'Cladding Bricks', 'cladding-bricks'),
  category('cat-aac', 'AAC Blocks', 'aac-blocks'),
];
const legacyAndAdded = [
  dbProduct('old-dd-paver', 'Old DD Paver', 'cat-paver'),
  dbProduct('old-wirecut', 'Old Wirecut Cladding', 'cat-cladding'),
  dbProduct('new-admin-paver', 'Admin Added Paver', 'cat-paver', {
    specifications: withCatalogueMarker([{ label: 'Finish', value: 'Matte' }]),
    sizes: ['12" × 6"'], variants: ['Grey'], sort_order: 99,
  }),
  dbProduct('aac-block', 'AAC Block', 'cat-aac'),
];

function siteData(content: ContentRow[]) {
  return {
    categories, products: legacyAndAdded, projects: [], reviews: [], content,
  } as never;
}

describe('admin overrides for catalogue designs', () => {
  it('defaults unchanged, legacy excluded, admin-added product appears', () => {
    const products = mapSiteProducts(siteData([]));
    const pavers = products.filter(p => p.category === 'Paver Blocks');
    expect(pavers).toHaveLength(17); // 16 catalogue + 1 admin-added
    expect(pavers[0]?.name).toBe('Rock 10×5');
    expect(pavers.at(-1)?.name).toBe('Admin Added Paver');
    expect(pavers.at(-1)?.variants?.map(v => v.label)).toEqual(['12" × 6"']);
    // Marker specification is hidden publicly, real specs kept.
    expect(pavers.at(-1)?.specifications).toEqual([{ label: 'Finish', value: 'Matte' }]);
    expect(products.some(p => p.name.startsWith('Old'))).toBe(false);
    expect(products.filter(p => p.category === 'Cladding Bricks')).toHaveLength(7);
  });

  it('override wins publicly: name, dimensions, colours, photo, order', () => {
    const content: ContentRow[] = [{
      id: 'content-1',
      content_key: 'catalogue_override:rock-10x5',
      value_en: JSON.stringify({
        name_en: 'Rock Premium 10×5',
        sizes: ['10" × 5"', '12" × 6"'],
        variants: ['Charcoal'],
        image_url: 'https://example.com/rock-new.jpg',
        sort_order: 50,
      }),
      is_published: true,
    }];
    const pavers = mapSiteProducts(siteData(content)).filter(p => p.category === 'Paver Blocks');
    const rock = pavers.find(p => p.slug === 'rock-10x5');
    expect(rock?.name).toBe('Rock Premium 10×5');
    expect(rock?.variants?.map(v => v.label)).toEqual(['10" × 5"', '12" × 6"']);
    expect(rock?.grades).toEqual(['Charcoal']);
    expect(rock?.images[0]?.src).toBe('https://example.com/rock-new.jpg');
    // Tile gallery photo from the catalogue is still there.
    expect(rock?.images[1]?.src).toMatch(/^data:image\//);
    expect(rock?.specifications).toContainEqual({ label: 'Size', value: '10" × 5", 12" × 6"' });
    // sort_order 50 moves it after the other catalogue designs.
    expect(pavers.findIndex(p => p.slug === 'rock-10x5')).toBe(15);
  });

  it('deleted and unpublished designs hide publicly; admin still sees unpublished', () => {
    const content: ContentRow[] = [
      { content_key: 'catalogue_override:kerb-stone', value_en: JSON.stringify({ deleted: true }), is_published: true },
      { content_key: 'catalogue_override:flex-stone', value_en: JSON.stringify({ is_published: false }), is_published: true },
    ];
    const products = mapSiteProducts(siteData(content));
    expect(products.some(p => p.slug === 'kerb-stone')).toBe(false);
    expect(products.some(p => p.slug === 'flex-stone')).toBe(false);
    expect(products.filter(p => p.category === 'Paver Blocks')).toHaveLength(15);

    const adminRows = adminProductRows(legacyAndAdded as AdminRow[], categories as AdminRow[], content);
    expect(adminRows.some(row => row['slug'] === 'kerb-stone')).toBe(false);
    const flex = adminRows.find(row => row['slug'] === 'flex-stone');
    expect(flex?.['is_published']).toBe(false);
    expect(adminRows.some(row => String(row['name_en']).startsWith('Old'))).toBe(false);
    expect(adminRows.find(row => row['slug'] === 'new-admin-paver')?.['__catalogueAdded']).toBe(true);
  });

  it('buildCatalogueOverride stores only diffs and never the embedded photo', () => {
    const item = CATALOG_UPDATE_ITEMS.find(entry => entry.slug === 'rock-10x5')!;
    const base = catalogueBaseRow(item, 'cat-paver', 0);
    const unchanged = buildCatalogueOverride(base, { ...base });
    expect(unchanged).toEqual({});

    const edited = {
      ...base,
      name_en: 'Rock Premium',
      gallery_urls: [...(base['gallery_urls'] as string[]), 'https://example.com/extra.jpg'],
    };
    const override = buildCatalogueOverride(base, edited);
    expect(override.name_en).toBe('Rock Premium');
    expect(override.image_url).toBeUndefined();
    expect(override.gallery_urls).toEqual([TILE_IMAGE_TOKEN, 'https://example.com/extra.jpg']);
    const record = catalogueOverrideRecord('rock-10x5', override);
    expect(JSON.stringify(record)).not.toContain('data:image');
    expect(() => validateRecord('site_content', record)).not.toThrow();
  });

  it('cover override wins publicly and in admin; default is the code cover', () => {
    const paverCategory = categories[0]!;
    expect(resolveCategoryCover(paverCategory, [])).toBe(familyCover('Paver Blocks'));

    const content: ContentRow[] = [{
      id: 'cover-1',
      content_key: 'catalogue_cover:paver-blocks',
      value_en: JSON.stringify({ image_url: 'https://example.com/new-cover.jpg' }),
      is_published: true,
    }];
    expect(resolveCategoryCover(paverCategory, content)).toBe('https://example.com/new-cover.jpg');
    const adminRows = adminCategoryRows(categories as AdminRow[], content);
    const paver = adminRows.find(row => row['name_en'] === 'Paver Blocks');
    expect(paver?.['image_url']).toBe('https://example.com/new-cover.jpg');
    expect(paver?.['__coverContentId']).toBe('cover-1');
    expect(() => validateRecord('site_content', catalogueCoverRecord('paver-blocks', 'https://example.com/c.jpg'))).not.toThrow();
  });
});
