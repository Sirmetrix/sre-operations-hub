import { describe, expect, it } from "vitest";
import { getProduct, CATALOGUE_PRODUCTS } from "@/lib/products";

describe("Supplied product dimensions", () => {
  it("offers the three specified AAC block sizes", () => {
    expect(getProduct("aac-blocks")?.variants?.map(v => v.label)).toEqual(["24 x 8 x 4 inches", "24 x 8 x 6 inches", "24 x 8 x 8 inches"]);
  });
  it("old paver design is replaced by the Paver.pdf designs with dimension options", () => {
    expect(getProduct("paver-blocks")).toBeUndefined();
    expect(getProduct("rock-10x5")?.category).toBe("Paver Blocks");
    expect(getProduct("rock-10x5")?.variants?.map(v => v.label)).toEqual(['10" × 5"']);
    expect(getProduct("flex-stone")?.variants?.map(v => v.label)).toEqual(['5" × 4"', '5" × 6"', '5" × 8"']);
    expect(getProduct("diamond-paver")?.grades).toContain("Red");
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
