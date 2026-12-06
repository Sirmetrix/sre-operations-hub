import { describe, expect, it } from "vitest";
import { getProduct, CATALOGUE_PRODUCTS, ROOFING_PRODUCTS, searchCatalogue } from "@/lib/products";
import { ROOFING_CATALOGUE } from "@/lib/roofing-catalogue";

describe("Supplied product dimensions", () => {
  it("groups roofing into one main catalogue entry while retaining all 28 studio designs", () => {
    expect(CATALOGUE_PRODUCTS.filter(p => p.category === "Roofing").map(p => p.slug)).toEqual(["roofing-tiles"]);
    expect(ROOFING_PRODUCTS.filter(p => p.slug !== "roofing-tiles").map(p => p.slug)).toEqual(ROOFING_CATALOGUE.map(p => p.slug));
    expect(ROOFING_CATALOGUE).toHaveLength(28);
  });
  it("finds the roofing studio when searching for an individual roofing design", () => {
    expect(searchCatalogue("Double Bamboo").map(p => p.slug)).toEqual(["roofing-tiles"]);
  });
  it("offers the three specified AAC block sizes", () => {
    expect(getProduct("aac-blocks")?.variants?.map(v => v.label)).toEqual(["24 x 8 x 4 inches", "24 x 8 x 6 inches", "24 x 8 x 8 inches"]);
  });
  it("offers the specified terracotta dimensions", () => {
    expect(getProduct("terracotta-jali")?.variants?.map(v => v.label)).toEqual(["8 x 8 x 2.5 inches"]);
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
  it("preserves the PDF's distinct roofing tile dimensions and original weights", () => {
    expect(ROOFING_CATALOGUE.find(p => p.slug === "roofing-tiles-15x9")).toMatchObject({ size: "15 x 9 inches", weight: "2.000 kg", piecesPer100SqFt: 145 });
    expect(ROOFING_CATALOGUE.find(p => p.slug === "roofing-tiles-8x5")).toMatchObject({ size: "8 x 5 inches", weight: "500 g", piecesPer100SqFt: 500 });
  });
});