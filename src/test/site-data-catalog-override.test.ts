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
    category("cat-cover", "Cover Blocks"),
  ],
  products: [
    product("paver-blocks", "DD paver Block", "cat-paver"),
    product("cladding-bricks", "Wirecut Clay Cladding Brick", "cat-cladding"),
    product("aac-blocks", "AAC Blocks", "cat-aac"),
    product("cover-blocks", "Cover Blocks", "cat-cover"),
    product("footing-blocks", "Tapered Cover Blocks", "cat-cover"),
  ],
  projects: [],
  reviews: [],
  content: [],
} as never;

describe("public catalogue override for paver/cladding/cover-block update", () => {
  it("replaces old database paver, cladding and cover-block designs with the new ones", () => {
    const products = mapSiteProducts(data);
    const pavers = products.filter(p => p.category === "Paver Blocks");
    const cladding = products.filter(p => p.category === "Cladding Bricks");
    const coverBlocks = products.filter(p => p.category === "Cover Blocks");
    expect(pavers).toHaveLength(16);
    expect(cladding).toHaveLength(7);
    expect(products.map(p => p.slug)).not.toContain("paver-blocks");
    expect(products.map(p => p.slug)).not.toContain("cladding-bricks");
    expect(pavers[0]?.name).toBe("Rock 10×5");
    expect(pavers.map(p => p.name)).toContain("Diamond Paver");
    expect(pavers.every(p => !p.name.includes("New Catalogue Design"))).toBe(true);
    expect(cladding.map(p => p.name)).toContain("Heritage Cladding Brick");
    expect(coverBlocks.map(p => p.name)).toEqual(["Footing Block", "Round Cover Block", "20/25 mm Cover Block", "4 in 1 Block"]);
    expect(products.map(p => p.slug)).not.toContain("cover-blocks");
    expect(coverBlocks.find(p => p.slug === "footing-blocks")?.variants?.map(v => v.label)).toEqual(["50 mm", "75 mm", "100 mm"]);
    expect(coverBlocks.find(p => p.slug === "4-in-1-block")?.variants?.map(v => v.label)).toEqual(["20 mm", "25 mm", "40 mm", "50 mm"]);
    const graded = coverBlocks.find(p => p.slug === "cover-block-grades");
    expect(graded?.variants?.map(v => v.label)).toEqual(["20 mm", "25 mm"]);
    expect(graded?.grades).toEqual(["Small", "Medium", "Heavy"]);
    for (const item of coverBlocks) expect(item.images[0]?.src).toMatch(/^data:image\/webp;base64,/);
    // Untouched families stay database-backed.
    expect(products.filter(p => p.category === "AAC Blocks")).toHaveLength(1);
    // Paver photos are cropped from Paver.pdf and embedded as data URIs
    // (live on Netlify without binary pushes); cladding photos load from
    // the published Lovable project.
    for (const item of pavers) {
      expect(item.images[0]?.src).toMatch(/^data:image\/webp;base64,/);
      expect(item.images).toHaveLength(2);
      // Dimension + colour options are selectable on the product page.
      expect(item.variants?.length).toBeGreaterThan(0);
      expect(item.grades).toContain("Customised");
    }
    const flex = pavers.find(p => p.slug === "flex-stone");
    expect(flex?.variants?.map(v => v.label)).toEqual(['5" × 4"', '5" × 6"', '5" × 8"']);
    for (const item of cladding) {
      expect(item.images[0]?.src).toMatch(
        /^https:\/\/sre-operations-compass\.lovable\.app\/__l5e\/assets-v1\//,
      );
    }
  });

  it("returns nothing before site data loads (hydration behaviour preserved)", () => {
    expect(mapSiteProducts(null)).toEqual([]);
  });
});
