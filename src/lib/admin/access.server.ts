import type { SupabaseClient } from '@supabase/supabase-js';
import { getRequest } from '@tanstack/react-start/server';
import { mustChangePassword } from './password-policy';
import type { Database } from '@/integrations/supabase/types';

export async function assertAdminAccess(db: SupabaseClient<Database>) {
  const token = getRequest().headers.get('authorization')?.replace(/^Bearer /, '');
  if (!token) throw new Error('Administrator access required');
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) throw new Error('Administrator access required');
  const role = await db.rpc('is_admin');
  if (role.error || !role.data) throw new Error('Administrator access required');
  if (mustChangePassword(data.user)) throw new Error('Change your temporary password before managing the website');
}