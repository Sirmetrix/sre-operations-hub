import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { PDF_CATALOGUE } from '@/lib/pdf-catalogue';

describe('latest supplied catalogue', () => {
  it('includes every jali design with the PDF name and Hindi name', () => {
    const designs = PDF_CATALOGUE.filter(p => p.category === 'Terracotta Products');
    expect(designs.map(p => p.name)).toEqual(['Opal Jali','Amber Jali','Arrow Jali','Cubiq Jali','Diamond Jali','Lily Jali','Slice Jali','Zibra 2 Jali','Pearl Jali','Four Petal Jali','Square Jali','Lotus Jali','Camp Jali','Vastu Cube Jali','Swastic Jali','Quadra Jali','Star Jali','Kitkat Jali','Triangle Jali','Florenza Jali','Pluto Jali','Vista Jali','Crystal Jali','Matrix Jali','Nexus Jali','Edan Jali','I Jali']);
    for (const p of designs) { expect(p.nameHi).toMatch(/जाली$/); expect(existsSync(`public${p.images[0]}`)).toBe(true); }
  });
  it('new paver designs use their real photographs without invented dimensions', () => {
    const photos = PDF_CATALOGUE.filter(p => p.category === 'Paver Blocks');
    expect(photos).toHaveLength(16);
    for (const p of photos) {
      expect(p.specifications).toEqual([]);
      expect(p.sizes).toEqual([]);
      expect(p.images[0]).toMatch(/^https:\/\/sre-operations-compass\.lovable\.app\/__l5e\/assets-v1\/.+\/paver-\d+\.jpg$/);
    }
  });
  it('uses the new PDF dimensions for nonstandard designs', () => {
    const specs = (name: string) => PDF_CATALOGUE.find(p => p.name === name)?.specifications;
    expect(specs('Triangle Jali')).toContainEqual({ label: 'Weight', value: '1 kg' });
    expect(specs('Vista Jali')).toContainEqual({ label: 'Dimensions', value: '300 x 100 mm' });
    expect(specs('Edan Jali')).toContainEqual({ label: 'Weight', value: '4.5 kg' });
    expect(specs('I Jali')).toContainEqual({ label: 'Thickness', value: '100 mm' });
  });
});
