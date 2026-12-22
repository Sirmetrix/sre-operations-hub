import { describe, expect, it } from "vitest";
import { STUDIO_CATEGORIES, filterStudio, studioGroups, STUDIO_PRODUCTS } from "@/lib/product-studio";
import { PDF_CATALOGUE, PDF_CATEGORIES } from "@/lib/pdf-catalogue";
describe("PDF Product Studio", () => {
  it("shows only the seven PDF product families", () => {
    expect(STUDIO_CATEGORIES).toEqual(["AAC Blocks", "Cover Blocks", "Paver Blocks", "Cladding Bricks", "Terracotta Products", "Roofing Tiles", "Fly Ash Bricks"]);
    expect(studioGroups(STUDIO_PRODUCTS).map(group => group.category).sort()).toEqual([...STUDIO_CATEGORIES].sort());
  });
  it("groups all paver photos inside Paver Blocks", () => {
    expect(filterStudio("", "Paver Blocks")).toHaveLength(16);
    expect(PDF_CATALOGUE.filter(item => item.category === "Paver Blocks").flatMap(item => item.sourcePages)).toEqual([]);
  });
  it("groups all cladding photos inside Cladding Bricks", () => {
    expect(filterStudio("", "Cladding Bricks")).toHaveLength(7);
  });
  it("shows the four screenshot cover blocks inside Cover Blocks", () => {
    expect(filterStudio("", "Cover Blocks").map(product => product.slug)).toEqual(["footing-blocks", "round-cover-blocks", "cover-block-grades", "4-in-1-block"]);
    expect(filterStudio("", "Cover Blocks").map(product => product.name)).toEqual(["Footing Block", "Round Cover Block", "20/25 mm Cover Block", "4 in 1 Block"]);
    expect(filterStudio("", "Footing Blocks")).toEqual([]);
  });
  it("keeps the eight Kavelu photos in one roofing family", () => {
    expect(filterStudio("", "Roofing Tiles")).toHaveLength(8);
  });
  it("shows only the new paver catalogue designs, old ones removed", () => {
    const names = filterStudio("", "Paver Blocks").map(product => product.name);
    expect(names).toHaveLength(16);
    expect(names[0]).toBe("Rock 10×5");
    expect(names).toContain("Diamond Paver");
    expect(names.every(name => !name.includes("New Catalogue Design"))).toBe(true);
    expect(names).not.toContain("Zigzag Unipaver Block");
  });
  it("uses recognizable clay roofing profile names", () => {
    expect(filterStudio("", "Roofing Tiles").map(product => product.name)).toEqual(["Double-Groove Mangalore Tile", "Double-Channel Kavelu Tile", "Six-Bamboo Clay Roofing Tile", "Round Ridge Clay Tile", "Mission Barrel Clay Roofing Tile", "Double-Bamboo Clay Roofing Tile", "Four-Bamboo Clay Roofing Tile", "M-Channel Clay Roofing Tile"]);
  });
  it("has no numbered product display names", () => {
    expect(PDF_CATALOGUE.filter(item => /(?:—|-)\s*\d+$/.test(item.name)).map(item => item.name)).toEqual([]);
  });
  it("keeps clean covers separate from every original studio photograph", () => {
    for (const category of PDF_CATEGORIES) {
      expect(category.cover).toMatch(/^\/images\/products\//);
      expect(PDF_CATALOGUE.filter(item => item.category === category.name).flatMap(item => item.images)).not.toContain(category.cover);
    }
  });
});
