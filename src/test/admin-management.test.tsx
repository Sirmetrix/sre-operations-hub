import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminWorkspace } from '@/components/site/AdminWorkspace';

const mocks = vi.hoisted(() => ({
  save: vi.fn(async (_input: unknown) => ({ ok: true })),
  remove: vi.fn(async (_input: unknown) => ({ ok: true })),
  upload: vi.fn(async (_path: string, _file: File) => ({ error: null })),
  storageRemove: vi.fn(async (_paths: string[]) => ({ error: null })),
  invalidate: vi.fn(async () => {}),
  data: {
    products: [{ id: '11111111-1111-4111-8111-111111111111', name_en: 'AAC Blocks', name_hi: '', slug: 'aac-blocks', category_id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', image_url: '/images/products/pdf-catalogue/page-09.jpg', gallery_urls: [], sizes: [], variants: [], specifications: [], sort_order: 0, is_published: true, is_featured: false }],
    categories: [{ id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', name_en: 'AAC Blocks', name_hi: '', slug: 'aac-blocks', category_type: 'product', image_url: '/images/products/category-covers/aac-blocks.jpg', sort_order: 0, is_active: true }],
    projects: [{ id: '22222222-2222-4222-8222-222222222222', title_en: 'Completed facade', title_hi: '', slug: 'completed-facade', cover_image: '/images/projects/original.jpg', gallery_urls: [], sort_order: 0, is_published: true, is_featured: false }],
    reviews: [], enquiries: [], site_content: [], media_library: [], activity: [],
  },
}));

vi.mock('@tanstack/react-query', () => ({ useQuery: () => ({ data: mocks.data, error: null, isLoading: false }), useQueryClient: () => ({ invalidateQueries: mocks.invalidate }) }));
vi.mock('@tanstack/react-start', () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock('@/lib/admin/functions', () => ({ adminRead: vi.fn(), adminSave: mocks.save, adminDelete: mocks.remove, adminSaveReview: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    storage: {
      from: (bucket: string) => ({
        upload: mocks.upload,
        remove: mocks.storageRemove,
        getPublicUrl: (path: string) => ({ data: { publicUrl: `https://media.example.test/${bucket}/${path}` } }),
      }),
    },
  },
}));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

function photo(name: string) {
  return new File(['photograph'], name, { type: 'image/jpeg' });
}

async function uploadAndSave(dialog: ReturnType<typeof within>, section: string, name: string) {
  const input = dialog.getByLabelText('Upload / replace');
  fireEvent.change(input, { target: { files: [photo(`${section}.jpg`)] } });
  await waitFor(() => expect(mocks.upload).toHaveBeenCalledWith(expect.stringMatching(new RegExp(`^${section}/`)), expect.any(File)));
  await waitFor(() => expect(dialog.getByAltText('Image preview')).toHaveAttribute('src', expect.stringContaining('https://media.example.test/')));
  fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
  await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: section === 'projects' ? 'projects' : section, record: expect.objectContaining({ name_en: section === 'projects' ? undefined : name }) } }));
}

describe('administrator catalogue and project management', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it.each([
    { section: 'Products', add: 'Add product', table: 'products', title: 'Name (English)', value: 'New AAC Blocks' },
    { section: 'Product Categories', add: 'Add category', table: 'categories', title: 'Name (English)', value: 'New category' },
    { section: 'Completed Projects', add: 'Add project', table: 'projects', title: 'Title (English)', value: 'New completed project' },
  ])('adds a valid $table record', async ({ section, add, table, title, value }) => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: section, exact: true }));
    fireEvent.click(screen.getByRole('button', { name: add, exact: true }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText(title), { target: { value } });
    fireEvent.change(dialog.getByLabelText('slug'), { target: { value: 'new-managed-record' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table, record: expect.objectContaining({ slug: 'new-managed-record' }) } }));
  });

  it('edits a product name and main photo, then deletes the product with confirmation', async () => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Products', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Edit', exact: true }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText('Name (English)'), { target: { value: 'AAC Blocks Updated' } });
    fireEvent.change(dialog.getByLabelText('Upload / replace'), { target: { files: [photo('aac.jpg')] } });
    await waitFor(() => expect(mocks.upload).toHaveBeenCalledWith(expect.stringMatching(/^products\//), expect.any(File)));
    await waitFor(() => expect(dialog.getByAltText('Image preview')).toHaveAttribute('src', expect.stringContaining('https://media.example.test/site-media/products/')));
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: 'products', record: expect.objectContaining({ name_en: 'AAC Blocks Updated', image_url: expect.stringContaining('/products/') }) } }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete', exact: true }));
    await waitFor(() => expect(mocks.remove).toHaveBeenCalledWith({ data: { table: 'products', id: '11111111-1111-4111-8111-111111111111' } }));
  });

  it('edits a category cover and deletes the category', async () => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Product Categories', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Edit', exact: true }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText('Name (English)'), { target: { value: 'AAC Blocks Family' } });
    fireEvent.change(dialog.getByLabelText('Upload / replace'), { target: { files: [photo('category.jpg')] } });
    await waitFor(() => expect(mocks.upload).toHaveBeenCalledWith(expect.stringMatching(/^categories\//), expect.any(File)));
    await waitFor(() => expect(dialog.getByAltText('Image preview')).toHaveAttribute('src', expect.stringContaining('/categories/')));
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: 'categories', record: expect.objectContaining({ name_en: 'AAC Blocks Family', image_url: expect.stringContaining('/categories/') }) } }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete', exact: true }));
    await waitFor(() => expect(mocks.remove).toHaveBeenCalledWith({ data: { table: 'categories', id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' } }));
  });

  it('adds completed-project cover and gallery photos and deletes the project', async () => {
    render(<AdminWorkspace email="admin@example.test" onLogout={async () => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Completed Projects', exact: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Edit', exact: true }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.change(dialog.getByLabelText('Title (English)'), { target: { value: 'Verified completed facade' } });
    fireEvent.change(dialog.getByLabelText('Upload / replace'), { target: { files: [photo('cover.jpg')] } });
    await waitFor(() => expect(dialog.getAllByAltText('Image preview')[0]).toHaveAttribute('src', expect.stringContaining('/projects/')));
    fireEvent.change(dialog.getByLabelText('Add photographs'), { target: { files: [photo('gallery.jpg')] } });
    await waitFor(() => expect(mocks.upload).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(dialog.getAllByAltText('Image preview')).toHaveLength(2));
    fireEvent.click(dialog.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ data: { table: 'projects', record: expect.objectContaining({ title_en: 'Verified completed facade', cover_image: expect.stringContaining('/projects/'), gallery_urls: [expect.stringContaining('/projects/')] }) } }));
    expect(mocks.upload.mock.calls.every(call => String(call[0]).startsWith('projects/'))).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Delete', exact: true }));
    await waitFor(() => expect(mocks.remove).toHaveBeenCalledWith({ data: { table: 'projects', id: '22222222-2222-4222-8222-222222222222' } }));
  });
});
