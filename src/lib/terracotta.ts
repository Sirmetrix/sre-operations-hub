import { PDF_CATALOGUE } from "@/lib/pdf-catalogue";
export type Series = "Terracotta" | "White";
export interface JaliDesign { slug: string; name: string; series: Series; images: {src: string; alt: string}[]; }
export const JALI_DESIGNS: JaliDesign[] = PDF_CATALOGUE.filter(item => item.category === "Terracotta Products").map(item => ({
  slug: item.slug.replace(/^jali-/, ""), name: item.name.replace(" Terracotta Jali", ""), series: "Terracotta",
  images: item.images.map(src => ({src, alt: item.name})),
}));
export const JALI_APPLICATIONS = ["Balcony screens", "Exterior elevations", "Interior partitions", "Boundary walls", "Decorative facades", "Ventilation screens"];
export function getDesign(slug: string) { return JALI_DESIGNS.find(design => design.slug === slug); }
