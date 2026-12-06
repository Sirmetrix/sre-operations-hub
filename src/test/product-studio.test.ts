import { describe, expect, it } from "vitest";
import { STUDIO_CATEGORIES, filterStudio } from "@/lib/product-studio";

describe("Unified Product Studio", () => {
  it("contains all eight requested categories", () => {
    expect(STUDIO_CATEGORIES).toEqual(["AAC Blocks", "Cover Blocks", "Paver Blocks", "Footing Blocks", "Round Products", "Terracotta Products", "Roofing Tiles", "Other Products"]);
    for (const category of STUDIO_CATEGORIES) expect(filterStudio("", category).length).toBeGreaterThan(0);
  });
  it("keeps cover blocks separate from footing blocks", () => {
    expect(filterStudio("", "Cover Blocks").map(p => p.slug)).toEqual(["cover-blocks", "cover-block-grades"]);
    expect(filterStudio("", "Footing Blocks").map(p => p.slug)).toEqual(["footing-blocks"]);
    expect(filterStudio("", "Paver Blocks").map(p => p.slug)).toEqual(["paver-blocks"]);
  });
  it("retains the 28 PDF designs and Kavelu in one roofing category", () => {
    expect(filterStudio("", "Roofing Tiles")).toHaveLength(29);
    expect(filterStudio("Double Bamboo", "Roofing Tiles").map(p => p.slug)).toEqual(["double-bamboo"]);
  });
  it("retains the 19 jali designs and original terracotta product", () => {
    expect(filterStudio("", "Terracotta Products")).toHaveLength(20);
    expect(filterStudio("Zebra", "Cover Blocks")).toEqual([]);
  });
});