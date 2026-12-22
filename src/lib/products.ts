import { PDF_CATALOGUE } from "@/lib/pdf-catalogue";

export type Category = string;

export interface Product {
  slug: string;
  name: string;
  category: Category;
  short: string;
  description: string;
  applications: string[];
  images: { src: string; alt: string }[];
  /** Availability wording shown on the card and page. Never a stock guarantee. */
  availability: string;
  /** Uncertain stock: shown with a "subject to confirmation" badge. */
  confirmAvailability?: boolean;
  /** Only verified variants from the business brief. */
  variants?: { label: string; note?: string }[];
  features: string[];
  specifications?: { label: string; value: string }[];
  grades?: string[];
  designSlug?: string;
}

export const PRODUCTS: Product[] = PDF_CATALOGUE.map(item => ({
  slug: item.slug, name: item.name, category: item.category, short: item.description,
  description: item.description, images: item.images.map(src => ({src, alt: item.name})),
  variants: item.sizes.map(label => ({label})), grades: item.variants,
  specifications: item.specifications, applications: [], features: [],
  availability: "Enquire for current availability", confirmAvailability: true,
}));
export const CATEGORIES = [...new Set(PRODUCTS.map(product => product.category))];
export const ROOFING_PRODUCTS = PRODUCTS.filter(product => product.category === "Roofing Tiles");
export const CATALOGUE_PRODUCTS = PRODUCTS;
export function searchCatalogue(query: string, category = "All") {
  const term = query.trim().toLowerCase();
  return PRODUCTS.filter(product => (category === "All" || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(term));
}
export const LEGACY_SLUGS: Record<string, string> = { "roofing-tiles-kavelu": "roofing-tiles", "cover-blocks": "4-in-1-block" };
export function getProduct(slug: string) { return PRODUCTS.find(product => product.slug === slug); }
