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
  });
  it("uses recognizable paver shape names instead of design numbers", () => {
    expect(filterStudio("", "Paver Blocks").map(product => product.name)).toEqual(["Zigzag Unipaver Block", "Hexagon Paver Block", "Stone-Texture Rectangular Paver", "Designer Paver Sample Collection", "Interlocking Paver Design Collection", "Square & Rectangular Paver Blocks", "Cosmic Paver Block"]);
  });
  it("uses descriptive jali pattern names instead of mismatched catalogue labels", () => {
    expect(filterStudio("", "Terracotta Products").map(product => product.name)).toEqual(["Triangle Terracotta Jali", "Sunflower Terracotta Jali", "Starflower Terracotta Jali", "Circle Petal Terracotta Jali", "Diagonal Stripe Terracotta Jali", "Square Grid Terracotta Jali", "Geometric Maze Terracotta Jali", "Crescent Arch Terracotta Jali", "Vertical Triangle Terracotta Jali"]);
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
