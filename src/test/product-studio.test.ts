import { describe, expect, it } from "vitest";
import { STUDIO_CATEGORIES, filterStudio, studioGroups, STUDIO_PRODUCTS } from "@/lib/product-studio";
import { PDF_CATALOGUE, PDF_CATEGORIES } from "@/lib/pdf-catalogue";
describe("PDF Product Studio", () => {
  it("shows only the seven PDF product families", () => {
    expect(STUDIO_CATEGORIES).toEqual(["AAC Blocks", "Cover Blocks", "Paver Blocks", "Cladding Bricks", "Terracotta Products", "Roofing Tiles", "Fly Ash Bricks"]);
    expect(studioGroups(STUDIO_PRODUCTS).map(group => group.category).sort()).toEqual([...STUDIO_CATEGORIES].sort());
  });
  it("groups all seven paver photos inside Paver Blocks", () => {
    expect(filterStudio("", "Paver Blocks")).toHaveLength(7);
    expect(PDF_CATALOGUE.filter(item => item.category === "Paver Blocks").flatMap(item => item.sourcePages)).toEqual([17,18,19,20,21,22,23]);
  });
  it("groups five cladding photos inside Cladding Bricks", () => {
    expect(filterStudio("", "Cladding Bricks")).toHaveLength(5);
  });
  it("keeps round and tapered spacers inside Cover Blocks", () => {
    expect(filterStudio("", "Cover Blocks").map(product => product.slug)).toEqual(["cover-blocks", "round-cover-blocks", "footing-blocks", "cover-block-grades"]);
    expect(filterStudio("", "Footing Blocks")).toEqual([]);
  });
  it("keeps only the nine PDF jali designs, not extra illustrations", () => {
    expect(filterStudio("", "Terracotta Products").map(product => product.slug)).toEqual(["jali-camp", "jali-four-petal", "jali-amber", "jali-opel", "jali-zebra", "jali-square", "jali-pearl", "jali-lotus", "jali-w"]);
    expect(filterStudio("Swastik")).toEqual([]);
  });
  it("keeps the eight Kavelu photos in one roofing family", () => {
    expect(filterStudio("", "Roofing Tiles")).toHaveLength(8);
    expect(filterStudio("Double Bamboo")).toEqual([]);
  });
});
