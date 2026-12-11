import { PRODUCTS, type Product } from "@/lib/products";
import { PDF_CATEGORIES } from "@/lib/pdf-catalogue";
export const STUDIO_CATEGORIES = PDF_CATEGORIES.map(category => category.name);
export function studioCategory(product: Product): string { return product.category; }
export const STUDIO_PRODUCTS = PRODUCTS;
export function filterStudio(query: string, category = "All") {
  const term = query.trim().toLowerCase();
  return STUDIO_PRODUCTS.filter(product => (category === "All" || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(term));
}
export function studioGroups(products: Product[]) {
  return [...new Set(products.map(product => product.category))].map(category => ({
    category, products: products.filter(product => product.category === category),
  }));
}
