import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { PRODUCT_FAMILIES, familyCover, familyLabel, normalizeFamily } from '@/lib/product-families';
import { PDF_CATALOGUE } from '@/lib/pdf-catalogue';

describe('major product families', () => {
  it('contains exactly the ten requested major categories in order', () => {
    expect(PRODUCT_FAMILIES.map(family => family.label)).toEqual(['AAC Blocks', 'Terracotta Jali', 'Cladding Bricks', 'Paver Blocks', 'Red Bricks', 'Fly Ash Bricks', 'Cover Blocks', 'Roofing Tiles (Kavelu)', 'Aggregates', 'Construction Adhesives']);
  });

  it('provides ten real local covers separate from original design photos', () => {
    for (const family of PRODUCT_FAMILIES) {
      const cover = familyCover(family.name);
      expect(cover).toMatch(/^\/images\/products\/category-covers\/.+\.jpg$/);
      if (!cover) throw new Error('Missing family cover');
      expect(existsSync(resolve('public', cover.slice(1)))).toBe(true);
      expect(PDF_CATALOGUE.flatMap(product => product.images)).not.toContain(cover);
    }
  });

  it('keeps original designs in untouched families and only new paver/cladding designs', () => {
    expect(PDF_CATALOGUE.filter(product => product.category === 'Terracotta Products')).toHaveLength(27);
    expect(PDF_CATALOGUE.filter(product => product.category === 'Cover Blocks')).toHaveLength(4);
    expect(PDF_CATALOGUE.filter(product => product.category === 'Paver Blocks')).toHaveLength(16);
    expect(PDF_CATALOGUE.filter(product => product.category === 'Cladding Bricks')).toHaveLength(7);
    expect(PDF_CATALOGUE.filter(product => product.category === 'Roofing Tiles')).toHaveLength(8);
  });

  it('keeps legacy bookmarks and current family names compatible', () => {
    expect(normalizeFamily('Terracotta Jali')).toBe('Terracotta Products');
    expect(normalizeFamily('Terracotta Products')).toBe('Terracotta Products');
    expect(normalizeFamily('Roofing Tiles (Kavelu)')).toBe('Roofing Tiles');
    expect(familyLabel('Terracotta Products')).toBe('Terracotta Jali');
  });
});