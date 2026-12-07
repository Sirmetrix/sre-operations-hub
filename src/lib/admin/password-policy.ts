import { z } from 'zod';

export const newAdminPassword = z.string().min(12, 'Use at least 12 characters').max(128)
  .regex(/[a-z]/, 'Include a lowercase letter')
  .regex(/[A-Z]/, 'Include an uppercase letter')
  .regex(/[0-9]/, 'Include a number')
  .regex(/[^a-zA-Z0-9]/, 'Include a symbol');

export function mustChangePassword(user: { user_metadata?: Record<string, unknown>; app_metadata?: Record<string, unknown> }) {
  return [user.user_metadata, user.app_metadata].some(metadata => metadata?.['must_change_password'] === true || metadata?.['temporary_password'] === true);
}