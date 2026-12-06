import { PRODUCTS, type Product } from "@/lib/products";
import { JALI_DESIGNS, JALI_APPLICATIONS } from "@/lib/terracotta";

export const STUDIO_CATEGORIES = ["AAC Blocks", "Cover Blocks", "Paver Blocks", "Footing Blocks", "Round Products", "Terracotta Products", "Roofing Tiles", "Other Products"] as const;

export function studioCategory(product: Product): string {
  if (product.slug === "aac-blocks") return "AAC Blocks";
  if (product.slug === "cover-blocks" || product.slug === "cover-block-grades") return "Cover Blocks";
  if (product.slug === "paver-blocks") return "Paver Blocks";
  if (product.slug === "footing-blocks") return "Footing Blocks";
  if (product.slug === "round-cover-blocks") return "Round Products";
  if (product.slug === "terracotta-jali" || product.designSlug) return "Terracotta Products";
  if (product.category === "Roofing") return "Roofing Tiles";
  return "Other Products";
}

export const STUDIO_PRODUCTS: Product[] = [
  ...PRODUCTS.map(p => ({ ...p, category: studioCategory(p) })),
  ...JALI_DESIGNS.map(d => ({
    slug: `jali-${d.slug}`, designSlug: d.slug, name: `${d.name} Terracotta Jali`, category: "Terracotta Products",
    short: "AI-generated illustrative design · 8 x 8 x 2.5 inches",
    description: "Illustrative design interpretation. Confirm the actual pattern, colour and availability before purchase.",
    images: d.images, variants: [{ label: "8 x 8 x 2.5 inches" }], applications: JALI_APPLICATIONS,
    features: [], availability: "Confirm actual design and availability", confirmAvailability: true,
    specifications: [{ label: "Size option", value: "8 x 8 x 2.5 inches" }],
  })),
];

export function filterStudio(query: string, category = "All") {
  const term = query.trim().toLowerCase();
  return STUDIO_PRODUCTS.filter(p => (category === "All" || p.category === category) && `${p.name} ${p.short} ${p.description}`.toLowerCase().includes(term));
}