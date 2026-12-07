import { describe, expect, it } from 'vitest';
import { matchesImageType, pendingReviewState, reviewPhotosSchema } from '@/lib/admin/review-photos';
import { mustChangePassword, newAdminPassword } from '@/lib/admin/password-policy';

describe('Review photo safeguards', () => {
  const photo = { type: 'image/jpeg', size: 1024 };
  it('allows up to three photographs and rejects a fourth', () => {
    expect(reviewPhotosSchema.safeParse([photo, photo, photo]).success).toBe(true);
    expect(reviewPhotosSchema.safeParse([photo, photo, photo, photo]).success).toBe(false);
  });
  it('limits each photograph to 5 MB', () => {
    expect(reviewPhotosSchema.safeParse([{ ...photo, size: 5 * 1024 * 1024 }]).success).toBe(true);
    expect(reviewPhotosSchema.safeParse([{ ...photo, size: 5 * 1024 * 1024 + 1 }]).success).toBe(false);
  });
  it('rejects SVG, empty files and mismatched image contents', () => {
    expect(reviewPhotosSchema.safeParse([{ type: 'image/svg+xml', size: 1024 }]).success).toBe(false);
    expect(reviewPhotosSchema.safeParse([{ ...photo, size: 0 }]).success).toBe(false);
    expect(matchesImageType(new Uint8Array([255, 216, 255]), 'image/jpeg')).toBe(true);
    expect(matchesImageType(new TextEncoder().encode('<script>'), 'image/jpeg')).toBe(false);
  });
  it('public submissions are pending', () => expect(pendingReviewState.moderation_status).toBe('pending'));
  it('public submissions are not verified', () => expect(pendingReviewState.is_verified).toBe(false));
  it('public submissions are not published', () => expect(pendingReviewState.is_published).toBe(false));
});

describe('Flagged administrator passwords', () => {
  it('requires a change for a must_change_password flag', () => expect(mustChangePassword({ user_metadata: { must_change_password: true } })).toBe(true));
  it('requires a change for a temporary_password flag', () => expect(mustChangePassword({ user_metadata: { temporary_password: true } })).toBe(true));
  it('leaves unflagged existing accounts unchanged', () => expect(mustChangePassword({ user_metadata: {} })).toBe(false));
  it('requires a strong replacement password', () => {
    expect(newAdminPassword.safeParse('short').success).toBe(false);
    expect(newAdminPassword.safeParse('longbutalllowercase').success).toBe(false);
    expect(newAdminPassword.safeParse('Strong-test-42!').success).toBe(true);
  });
});