import { describe, expect, it } from "vitest";
import { getProduct, CATALOGUE_PRODUCTS } from "@/lib/products";

describe("Supplied product dimensions", () => {
  it("offers the three specified AAC block sizes", () => {
    expect(getProduct("aac-blocks")?.variants?.map(v => v.label)).toEqual(["24 x 8 x 4 inches", "24 x 8 x 6 inches", "24 x 8 x 8 inches"]);
  });
  it("preserves the eight standard jali sizes", () => {
    expect(CATALOGUE_PRODUCTS.filter(p => p.category === "Terracotta Products" && p.slug !== "jali-w")).toHaveLength(8);
    for (const p of CATALOGUE_PRODUCTS.filter(p => p.category === "Terracotta Products" && p.slug !== "jali-w")) expect(p.variants?.map(v => v.label)).toEqual(["8 x 8 x 2.5 inches"]);
  });
  it("uses the PDF's distinct W design size, weight and coverage", () => {
    expect(getProduct("jali-w")?.variants?.map(v => v.label)).toEqual(["12.5 x 8 x 3 inches"]);
    expect(getProduct("jali-w")?.specifications).toEqual([{label:"Dimensions",value:"12.5 x 8 inches"},{label:"Thickness",value:"3 inches"},{label:"Weight",value:"4.2 kg"},{label:"Pieces per box",value:"3"},{label:"Pieces per sq ft",value:"1.5"}]);
  });
  it("offers the specified paver size", () => {
    expect(getProduct("paver-blocks")?.variants?.map(v => v.label)).toEqual(["9 x 3 inches"]);
  });
  it("offers the three specified footing block sizes", () => {
    expect(getProduct("footing-blocks")?.variants?.map(v => v.label)).toEqual(["50 mm", "75 mm", "100 mm"]);
  });
  it("offers the four specified round product sizes", () => {
    expect(getProduct("round-cover-blocks")?.variants?.map(v => v.label)).toEqual(["25 mm", "50 mm", "75 mm", "100 mm"]);
  });
  it("offers only the supplied thicknesses for the multi-block photograph", () => {
    expect(getProduct("cover-block-grades")?.variants?.map(v => v.label)).toEqual(["20 mm", "25 mm"]);
  });
  it("offers the supplied small, medium and heavy grades", () => {
    expect(getProduct("cover-block-grades")?.grades).toEqual(["Small", "Medium", "Heavy"]);
  });
});
