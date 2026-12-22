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

  it("serves the real new photographs from the published Lovable project", () => {
    for (const item of [...PAVER_CATALOG_UPDATE, ...CLADDING_CATALOG_UPDATE]) {
      const assetPath = resolve("src/assets/catalog", item.assetFile);
      expect(existsSync(assetPath)).toBe(true);
      const asset = JSON.parse(readFileSync(assetPath, "utf8")) as { url: string };
      expect(asset.url).toBe(item.assetUrl);
      expect(item.image).toBe(
        `https://sre-operations-compass.lovable.app${item.assetUrl}`,
      );
      expect(item.localImage).toBe(
        `/images/catalog/${item.assetFile.replace(".asset.json", "")}`,
      );
    }
    const coverPath = resolve("src/assets/catalog", TERRACOTTA_JALI_COVER_UPDATE.assetFile);
    expect(existsSync(coverPath)).toBe(true);
    expect(TERRACOTTA_JALI_COVER_UPDATE.image).toBe(
      `https://sre-operations-compass.lovable.app${TERRACOTTA_JALI_COVER_UPDATE.assetUrl}`,
    );
    expect(TERRACOTTA_JALI_COVER_UPDATE.localImage).toBe(
      "/images/catalog/terracotta-jali-cover.png",
    );
  });

  it("replaces the old paver/cladding designs in the catalogue", () => {
    const slugs = PDF_CATALOGUE.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const item of [...PAVER_CATALOG_UPDATE, ...CLADDING_CATALOG_UPDATE]) {
      const entry = PDF_CATALOGUE.find((product) => product.slug === item.slug);
      expect(entry?.category).toBe(item.category);
      expect(entry?.images).toEqual([item.image]);
      expect(entry?.nameHi.length).toBeGreaterThan(0);
      expect(entry?.descriptionHi.length).toBeGreaterThan(0);
    }
    // Old paver/cladding designs are removed; only the new ones remain.
    expect(slugs).not.toContain("paver-blocks");
    expect(slugs).not.toContain("cladding-bricks");
    expect(PDF_CATALOGUE.filter((item) => item.category === "Paver Blocks")).toHaveLength(16);
    expect(PDF_CATALOGUE.filter((item) => item.category === "Cladding Bricks")).toHaveLength(7);
    // Other families are untouched.
    expect(PDF_CATALOGUE.filter((item) => item.category === "Terracotta Products")).toHaveLength(27);
  });
});
