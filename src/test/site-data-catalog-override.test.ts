import { describe, expect, it } from "vitest";
import { mapSiteProducts } from "@/lib/site-data";

// Minimal database-shaped fixture: old paver/cladding rows plus one
// untouched family. Public mapping must replace the old designs with the
// new catalogue designs without any Admin database sync.
const category = (id: string, name_en: string) => ({
  id,
  name_en,
  name_hi: "",
  slug: name_en.toLowerCase().replaceAll(" ", "-"),
  category_type: "product",
  description_en: null,
  description_hi: null,
  image_url: null,
  sort_order: 0,
  is_active: true,
  created_at: "",
  updated_at: "",
});
const product = (slug: string, name_en: string, category_id: string) => ({
  id: slug,
  name_en,
  name_hi: "",
  slug,
  category_id,
  description_en: "Old database design",
  description_hi: "",
  image_url: "/images/products/pdf-catalogue/page-17.jpg",
  gallery_urls: [],
  sizes: [],
  variants: [],
  specifications: [],
  sort_order: 0,
  is_published: true,
  is_featured: false,
  created_at: "",
  updated_at: "",
});

const data = {
  categories: [
    category("cat-paver", "Paver Blocks"),
    category("cat-cladding", "Cladding Bricks"),
    category("cat-aac", "AAC Blocks"),
  ],
  products: [
    product("paver-blocks", "DD paver Block", "cat-paver"),
    product("cladding-bricks", "Wirecut Clay Cladding Brick", "cat-cladding"),
    product("aac-blocks", "AAC Blocks", "cat-aac"),
  ],
  projects: [],
  reviews: [],
  content: [],
} as never;

describe("public catalogue override for paver/cladding update", () => {
  it("replaces old database paver and cladding designs with the new ones", () => {
    const products = mapSiteProducts(data);
    const pavers = products.filter(p => p.category === "Paver Blocks");
    const cladding = products.filter(p => p.category === "Cladding Bricks");
    expect(pavers).toHaveLength(16);
    expect(cladding).toHaveLength(7);
    expect(products.map(p => p.slug)).not.toContain("paver-blocks");
    expect(products.map(p => p.slug)).not.toContain("cladding-bricks");
    expect(pavers[0]?.name).toContain("New Catalogue Design A");
    expect(cladding.map(p => p.name)).toContain("Heritage Cladding Brick");
    // Untouched families stay database-backed.
    expect(products.filter(p => p.category === "AAC Blocks")).toHaveLength(1);
    // Every new design shows its real photograph from the published
    // Lovable project, which Netlify pages can load directly.
    for (const item of [...pavers, ...cladding]) {
      expect(item.images[0]?.src).toMatch(
        /^https:\/\/sre-operations-compass\.lovable\.app\/__l5e\/assets-v1\//,
      );
    }
  });

  it("returns nothing before site data loads (hydration behaviour preserved)", () => {
    expect(mapSiteProducts(null)).toEqual([]);
  });
});
