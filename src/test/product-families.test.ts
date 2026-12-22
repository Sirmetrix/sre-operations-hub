import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { PRODUCT_FAMILIES, familyCover, familyLabel, normalizeFamily } from '@/lib/product-families';
import { PDF_CATALOGUE } from '@/lib/pdf-catalogue';
import { TERRACOTTA_JALI_COVER } from '@/lib/terracotta-cover';
import { CLADDING_BRICKS_COVER } from '@/lib/cladding-cover';
import { PAVER_BLOCKS_COVER } from '@/lib/paver-cover';
import { PAVER_IMAGES } from '@/lib/paver-images';

describe('major product families', () => {
  it('contains exactly the ten requested major categories in order', () => {
    expect(PRODUCT_FAMILIES.map(family => family.label)).toEqual(['AAC Blocks', 'Terracotta Jali', 'Cladding Bricks', 'Paver Blocks', 'Red Bricks', 'Fly Ash Bricks', 'Cover Blocks', 'Roofing Tiles (Kavelu)', 'Aggregates', 'Construction Adhesives']);
  });

  it('provides ten covers; terracotta uses the showroom display-wall photo, paver a studio cover, cladding the enhanced facade photo', () => {
    for (const family of PRODUCT_FAMILIES) {
      const cover = familyCover(family.name);
      if (!cover) throw new Error('Missing family cover');
      if (family.name === 'Terracotta Products') {
        // Madhav's showroom display-wall photograph, embedded like the
        // paver/cladding covers; must not reuse a catalogue design photo.
        expect(cover).toBe(TERRACOTTA_JALI_COVER);
        expect(cover).toMatch(/^data:image\/webp;base64,/);
        expect(PDF_CATALOGUE.flatMap(product => product.images)).not.toContain(cover);
      } else if (family.name === 'Paver Blocks') {
        // Studio cover matching the other families; must not reuse any
        // catalogue design photograph from inside the category.
        expect(cover).toBe(PAVER_BLOCKS_COVER);
        expect(cover).toMatch(/^data:image\/webp;base64,/);
        for (const design of Object.values(PAVER_IMAGES)) {
          expect(cover).not.toBe(design.install);
          expect(cover).not.toBe(design.tile);
        }
      } else if (family.name === 'Cladding Bricks') {
        // Madhav's AI-enhanced facade photograph, embedded like the paver
        // cover; must not reuse a catalogue design photograph.
        expect(cover).toBe(CLADDING_BRICKS_COVER);
        expect(cover).toMatch(/^data:image\/webp;base64,/);
        expect(PDF_CATALOGUE.flatMap(product => product.images)).not.toContain(cover);
      } else {
        expect(cover).toMatch(/^\/images\/products\/category-covers\/.+\.jpg$/);
        expect(existsSync(resolve('public', cover.slice(1)))).toBe(true);
        expect(PDF_CATALOGUE.flatMap(product => product.images)).not.toContain(cover);
      }
    }
  });

  it('keeps original designs in untouched families and only new paver/cladding/cover-block designs', () => {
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