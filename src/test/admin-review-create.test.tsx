import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminWorkspace } from '@/components/site/AdminWorkspace';

const mocks = vi.hoisted(() => ({
  save: vi.fn(async (_input: unknown) => ({ ok: true })),
  saveReview: vi.fn(async (_input: unknown) => ({ ok: true, id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' })),
  invalidate: vi.fn(async () => {}),
  data: { products: [], categories: [], projects: [], reviews: [] as Record<string, unknown>[], enquiries: [], site_content: [], media_library: [], activity: [] },
}));
vi.mock('@tanstack/react-query', () => ({ useQuery: () => ({ data: mocks.data, error: null, isLoading: false }), useQueryClient: () => ({ invalidateQueries: mocks.invalidate }) }));
vi.mock('@tanstack/react-start', () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock('@/lib/admin/functions', () => ({ adminRead: vi.fn(), adminSave: mocks.save, adminSaveReview: mocks.saveReview, adminDelete: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

describe('admin review creation', () => {
  beforeEach(() => { vi.clearAllMocks(); mocks.data.reviews = []; });
  afterEach(cleanup);

  it('creates an actual entered review as pending, unpublished and unverified', async () => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /^Customer Reviews$/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Add review$/ }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText('reviewer name'), { target: { value: 'Test customer' } });
    fireEvent.change(dialog.getByLabelText('Written review'), { target: { value: 'Materials were supplied as requested.' } });
    fireEvent.change(dialog.getByLabelText('Star rating'), { target: { value: '4' } });
    fireEvent.change(dialog.getByLabelText('product name'), { target: { value: 'AAC Blocks' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: 'reviews', record: expect.objectContaining({ reviewer_name: 'Test customer', rating: 4, review_en: 'Materials were supplied as requested.', product_name: 'AAC Blocks', moderation_status: 'pending', is_published: false, is_verified: false }) } }));
    await waitFor(() => expect(mocks.invalidate).toHaveBeenCalledWith({ queryKey: ['public-site'] }));
  });

  it('allows explicit admin approval and publication without automatic verification', async () => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /^Add review$/ }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText('reviewer name'), { target: { value: 'Test customer' } });
    fireEvent.change(dialog.getByLabelText('Written review'), { target: { value: 'Good quality paver blocks.' } });
    fireEvent.change(dialog.getByLabelText('moderation status'), { target: { value: 'approved' } });
    fireEvent.click(dialog.getByLabelText('Published'));
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: 'reviews', record: expect.objectContaining({ rating: 5, moderation_status: 'approved', is_published: true, is_verified: false }) } }));
  });
});