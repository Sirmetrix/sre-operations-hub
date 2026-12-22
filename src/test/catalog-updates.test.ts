import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  CLADDING_CATALOG_UPDATE,
  PAVER_CATALOG_UPDATE,
  TERRACOTTA_JALI_COVER_UPDATE,
} from "@/lib/catalog-updates";
import { PDF_CATALOGUE } from "@/lib/pdf-catalogue";

describe("paver/cladding catalogue update from ch7nces/sre-operations-hub", () => {
  it("ports 16 paver and 7 cladding designs plus the terracotta jali cover", () => {
    expect(PAVER_CATALOG_UPDATE).toHaveLength(16);
    expect(CLADDING_CATALOG_UPDATE).toHaveLength(7);
    expect(TERRACOTTA_JALI_COVER_UPDATE.assetFile).toBe(
      "terracotta-jali-cover.png.asset.json",
    );
  });

  it("keeps every ported asset reference and a working local fallback photo", () => {
    for (const item of [...PAVER_CATALOG_UPDATE, ...CLADDING_CATALOG_UPDATE]) {
      const assetPath = resolve("src/assets/catalog", item.assetFile);
      expect(existsSync(assetPath)).toBe(true);
      const asset = JSON.parse(readFileSync(assetPath, "utf8")) as { url: string };
      expect(asset.url).toBe(item.assetUrl);
      expect(existsSync(resolve("public", item.fallbackImage.slice(1)))).toBe(true);
    }
    const coverPath = resolve("src/assets/catalog", TERRACOTTA_JALI_COVER_UPDATE.assetFile);
    expect(existsSync(coverPath)).toBe(true);
    expect(
      existsSync(resolve("public", TERRACOTTA_JALI_COVER_UPDATE.fallbackImage.slice(1))),
    ).toBe(true);
  });

  it("adds the designs to the catalogue without removing existing entries", () => {
    const slugs = PDF_CATALOGUE.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const item of [...PAVER_CATALOG_UPDATE, ...CLADDING_CATALOG_UPDATE]) {
      const entry = PDF_CATALOGUE.find((product) => product.slug === item.slug);
      expect(entry?.category).toBe(item.category);
      expect(entry?.images).toEqual([item.fallbackImage]);
      expect(entry?.nameHi.length).toBeGreaterThan(0);
      expect(entry?.descriptionHi.length).toBeGreaterThan(0);
    }
    // Pre-existing catalogue entries are preserved.
    expect(slugs).toContain("paver-blocks");
    expect(slugs).toContain("cladding-bricks");
    expect(PDF_CATALOGUE.filter((item) => item.category === "Paver Blocks")).toHaveLength(31);
    expect(PDF_CATALOGUE.filter((item) => item.category === "Cladding Bricks")).toHaveLength(12);
  });
});
