export interface SitemapProduct {
  slug: string;
  updated_at: string | null;
}

type ProductPage = {
  data: SitemapProduct[] | null;
  error: { message: string } | null;
};

export async function readAllPublishedProducts(
  readPage: (from: number, to: number) => Promise<ProductPage>,
  pageSize = 1000,
): Promise<SitemapProduct[]> {
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new Error("Invalid sitemap page size");
  const products: SitemapProduct[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await readPage(offset, offset + pageSize - 1);
    if (error) throw new Error(error.message);
    if (!data) throw new Error("The product sitemap query returned no result");
    products.push(...data);
    if (data.length < pageSize) return products;
  }
}
