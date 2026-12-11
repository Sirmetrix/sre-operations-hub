import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { JALI_DESIGNS } from '@/lib/terracotta';
import { ROOFING_CATALOGUE } from '@/lib/roofing-catalogue';
import { LOCAL_IMAGE_URLS, localizeWebsiteImages } from '@/lib/local-images';

describe('portable website images', () => {
  it('bundles every registered original as a real project image', () => {
    expect(Object.keys(LOCAL_IMAGE_URLS).length).toBe(55);
    for (const url of Object.values(LOCAL_IMAGE_URLS)) {
      expect(url).toMatch(/^\/images\/.+\.(jpg|jpeg|png)$/);
      expect(existsSync(resolve('public', url.slice(1)))).toBe(true);
    }
  });

  it('uses local originals for the nine PDF jali and original roofing reference images', () => {
    expect(JALI_DESIGNS).toHaveLength(9);
    expect(ROOFING_CATALOGUE).toHaveLength(28);
    for (const url of [
      ...JALI_DESIGNS.flatMap(design => design.images.map(image => image.src)),
      ...ROOFING_CATALOGUE.map(product => product.image),
    ]) {
      expect(url.startsWith('/images/products/')).toBe(true);
      expect(existsSync(resolve('public', url.slice(1)))).toBe(true);
    }
  });

  it('resolves original database image links in galleries and content', () => {
    const old = '/__l5e/assets-v1/0c417b80-b009-4a7a-a064-14b385f56b85/jali-zebra-illustrative.jpg';
    const result = localizeWebsiteImages({ image_url: old, gallery_urls: [old], content: { value_en: old } });
    expect(result.image_url).toBe('/images/products/terracotta-jali/jali-zebra-illustrative.jpg');
    expect(result.gallery_urls).toEqual([result.image_url]);
    expect(result.content.value_en).toBe(result.image_url);
  });

  it('preserves new admin replacements and private signed review URLs', () => {
    const replacement = 'https://example.supabase.co/storage/v1/object/public/site-media/new/jali-zebra-illustrative.jpg';
    const privatePhoto = 'https://example.supabase.co/storage/v1/object/sign/review-photos/pending.jpg?token=example';
    expect(localizeWebsiteImages({ image_url: replacement, photo_urls: [privatePhoto], empty: null })).toEqual({ image_url: replacement, photo_urls: [privatePhoto], empty: null });
  });
});