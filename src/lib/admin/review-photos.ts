import { z } from 'zod';

export const MAX_REVIEW_PHOTOS = 3;
export const MAX_REVIEW_PHOTO_BYTES = 5 * 1024 * 1024;
export const reviewPhotoSchema = z.object({
  type: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  size: z.number().int().min(1).max(MAX_REVIEW_PHOTO_BYTES),
});
export const reviewPhotosSchema = z.array(reviewPhotoSchema).max(MAX_REVIEW_PHOTOS);
export const pendingReviewState = { moderation_status: 'pending', is_verified: false, is_published: false } as const;

export function assertReviewPhotoTotal(existing: number, additional: number) {
  if (existing + additional > MAX_REVIEW_PHOTOS) throw new Error(`A review can contain up to ${MAX_REVIEW_PHOTOS} photographs`);
}

export function matchesImageType(bytes: Uint8Array, type: string) {
  if (type === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (type === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((value, i) => bytes[i] === value);
  if (type === 'image/webp') return new TextDecoder().decode(bytes.slice(0, 4)) === 'RIFF' && new TextDecoder().decode(bytes.slice(8, 12)) === 'WEBP';
  return false;
}