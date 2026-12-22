import { describe, expect, it } from 'vitest';
import {
  adminCategoryRows,
  adminProductRows,
  isCodeOwnedAdminRow,
  type AdminRow,
} from '@/lib/admin/catalog-view';
import { familyCover } from '@/lib/product-families';

const categories: AdminRow[] = [
  { id: 'cat-aac', name_en: 'AAC Blocks', image_url: '/images/products/category-covers/aac-blocks.jpg', category_type: 'product', is_active: true },
  { id: 'cat-paver', name_en: 'Paver Blocks', image_url: '/images/old-paver-cover.jpg', category_type: 'product', is_active: true },
  { id: 'cat-cladding', name_en: 'Cladding Bricks', image_url: '/images/old-cladding-cover.jpg', category_type: 'product', is_active: true },
  { id: 'cat-terracotta', name_en: 'Terracotta Products', image_url: '/images/old-terracotta-cover.jpg', category_type: 'product', is_active: true },
];

// Old database rows, as still stored in Supabase.
const dbProducts: AdminRow[] = [
  { id: 'db-aac-1', name_en: 'AAC Block 600x200', slug: 'aac-block', category_id: 'cat-aac', image_url: '/images/aac.jpg', is_published: true },
  { id: 'db-old-paver-1', name_en: 'Old DD Paver', slug: 'old-dd-paver', category_id: 'cat-paver', image_url: '/images/old-dd.jpg', is_published: true },
  { id: 'db-old-paver-2', name_en: 'Old Hexagon Paver', slug: 'old-hexagon-paver', category_id: 'cat-paver', image_url: '/images/old-hex.jpg', is_published: true },
  { id: 'db-old-cladding-1', name_en: 'Old Wirecut Cladding', slug: 'old-wirecut', category_id: 'cat-cladding', image_url: '/images/old-wirecut.jpg', is_published: true },
  { id: 'db-terracotta-1', name_en: 'Terracotta Jali Classic', slug: 'terracotta-jali-classic', category_id: 'cat-terracotta', image_url: '/images/jali.jpg', is_published: true },
];

describe('admin catalogue view', () => {
  it('shows the 16 new paver designs with real PDF names instead of old database rows', () => {
    const rows = adminProductRows(dbProducts, categories);
    const pavers = rows.filter(row => row['category_id'] === 'cat-paver');
    expect(pavers).toHaveLength(16);
    expect(pavers.map(row => row['name_en'])).toEqual([
      'Rock 10×5', 'Diamond Paver', 'Parallux Stone', 'Squareout Stone',
      'Rock 10×15', 'Zigzag Stone', 'Cornish Paver', 'Rock 16×16',
      'Grass Paver', 'Rock 12×18', 'S-Paver Stone', 'Rock 10×10',
      'Flex Stone', 'Arrow Paver', 'Pebble Stone', 'Kerb Stone',
    ]);
    expect(rows.some(row => String(row['name_en']).includes('Old'))).toBe(false);
    expect(rows.some(row => String(row['name_en']).includes('New Catalogue Design'))).toBe(false);
  });

  it('shows the 7 new cladding designs instead of old database rows', () => {
    const rows = adminProductRows(dbProducts, categories);
    const cladding = rows.filter(row => row['category_id'] === 'cat-cladding');
    expect(cladding).toHaveLength(7);
    expect(cladding.map(row => row['name_en'])).toEqual([
      'Classic Cladding Brick', 'Dotted Cladding Brick', 'Earthtone Cladding Brick',
      'Edge Cladding Brick', 'Heritage Cladding Brick', 'Stonerot Cladding Brick',
      'Wooden Cladding Brick',
    ]);
  });

  it('marks catalogue designs code-owned with photos and dimension/colour options', () => {
    const rows = adminProductRows(dbProducts, categories);
    const catalogue = rows.filter(isCodeOwnedAdminRow);
    expect(catalogue).toHaveLength(23);
    for (const row of catalogue) {
      expect(String(row['image_url'])).not.toBe('');
      expect(row['is_published']).toBe(true);
    }
    const flex = rows.find(row => row['slug'] === 'flex-stone');
    expect(flex?.['sizes']).toEqual(['5" × 4"', '5" × 6"', '5" × 8"']);
    expect(flex?.['variants']).toContain('Black');
    const rock = rows.find(row => row['slug'] === 'rock-10x5');
    expect(String(rock?.['image_url'])).toMatch(/^data:image\//);
    expect((rock?.['gallery_urls'] as string[]).length).toBe(1);
  });

  it('keeps other families as editable database rows', () => {
    const rows = adminProductRows(dbProducts, categories);
    const aac = rows.find(row => row['id'] === 'db-aac-1');
    const terracotta = rows.find(row => row['id'] === 'db-terracotta-1');
    expect(aac).toBeDefined();
    expect(terracotta).toBeDefined();
    expect(isCodeOwnedAdminRow(aac!)).toBe(false);
    expect(isCodeOwnedAdminRow(terracotta!)).toBe(false);
    expect(rows).toHaveLength(2 + 23);
  });

  it('shows public code-owned covers for paver, cladding and terracotta categories', () => {
    const rows = adminCategoryRows(categories);
    const byName = new Map(rows.map(row => [String(row['name_en']), row]));
    expect(byName.get('Paver Blocks')?.['image_url']).toBe(familyCover('Paver Blocks'));
    expect(byName.get('Cladding Bricks')?.['image_url']).toBe(familyCover('Cladding Bricks'));
    expect(byName.get('Terracotta Products')?.['image_url']).toBe(familyCover('Terracotta Products'));
    expect(byName.get('Paver Blocks')?.['__coverCodeOwned']).toBe(true);
    expect(byName.get('Paver Blocks')?.['__dbImageUrl']).toBe('/images/old-paver-cover.jpg');
    expect(byName.get('AAC Blocks')?.['image_url']).toBe('/images/products/category-covers/aac-blocks.jpg');
    expect(byName.get('AAC Blocks')?.['__coverCodeOwned']).toBeUndefined();
  });
});
