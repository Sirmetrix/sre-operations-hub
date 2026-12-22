import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  CLADDING_CATALOG_UPDATE,
  COVER_BLOCK_CATALOG_UPDATE,
  PAVER_CATALOG_UPDATE,
  TERRACOTTA_JALI_COVER_UPDATE,
} from "@/lib/catalog-updates";
import { PDF_CATALOGUE } from "@/lib/pdf-catalogue";

describe("paver catalogue rebuilt from Paver.pdf", () => {
  it("has the 16 real designs with catalogue names, no placeholders", () => {
    expect(PAVER_CATALOG_UPDATE.map((item) => item.name)).toEqual([
      "Rock 10×5",
      "Diamond Paver",
      "Parallux Stone",
      "Squareout Stone",
      "Rock 10×15",
      "Zigzag Stone",
      "Cornish Paver",
      "Rock 16×16",
      "Grass Paver",
      "Rock 12×18",
      "S-Paver Stone",
      "Rock 10×10",
      "Flex Stone",
      "Arrow Paver",
      "Pebble Stone",
      "Kerb Stone",
    ]);
    for (const item of PAVER_CATALOG_UPDATE) {
      expect(item.name).not.toContain("New Catalogue Design");
      expect(item.nameHi.length).toBeGreaterThan(0);
      expect(item.descriptionHi.length).toBeGreaterThan(0);
    }
  });

  it("carries the dimensions and colours printed in the PDF", () => {
    const bySlug = new Map(PAVER_CATALOG_UPDATE.map((item) => [item.slug, item]));
    expect(bySlug.get("rock-10x5")?.dimensions).toEqual(['10" × 5"']);
    expect(bySlug.get("parallux-stone")?.dimensions).toEqual(['10" × 10"']);
    expect(bySlug.get("squareout-stone")?.dimensions).toEqual(['12" × 12"']);
    expect(bySlug.get("rock-10x15")?.dimensions).toEqual(['15" × 10"']);
    expect(bySlug.get("cornish-paver")?.dimensions).toEqual(['16" × 16"']);
    expect(bySlug.get("rock-12x18")?.dimensions).toEqual(['18" × 12"']);
    expect(bySlug.get("s-paver-stone")?.dimensions).toEqual(['16" × 16"']);
    expect(bySlug.get("s-paver-stone")?.coverage).toBe("2 pieces / sq ft");
    expect(bySlug.get("flex-stone")?.dimensions).toEqual(['5" × 4"', '5" × 6"', '5" × 8"']);
    expect(bySlug.get("pebble-stone")?.dimensions).toEqual(['8" × 4"']);
    expect(bySlug.get("kerb-stone")?.dimensions).toEqual(['12" × 12"']);
    // Coverage-only designs keep the printed pieces-per-sq-ft as the option.
    expect(bySlug.get("diamond-paver")?.dimensions).toEqual(["2.85 pieces / sq ft"]);
    expect(bySlug.get("zigzag-stone")?.dimensions).toEqual(["2.88 pieces / sq ft"]);
    expect(bySlug.get("arrow-paver")?.dimensions).toEqual(["3.6 pieces / sq ft"]);
    expect(bySlug.get("diamond-paver")?.colours).toContain("Red");
    expect(bySlug.get("arrow-paver")?.colours).toContain("Yellow");
    for (const item of PAVER_CATALOG_UPDATE) {
      expect(item.dimensions?.length).toBeGreaterThan(0);
      expect(item.colours).toContain("Customised");
    }
  });

  it("serves PDF-cropped photos as data URIs with local JPEG copies", () => {
    for (const item of PAVER_CATALOG_UPDATE) {
      expect(item.image).toMatch(/^data:image\/webp;base64,/);
      expect(item.tileImage).toMatch(/^data:image\/webp;base64,/);
      expect(existsSync(resolve("public", item.localImage.slice(1)))).toBe(true);
      expect(existsSync(resolve("public", item.localTileImage!.slice(1)))).toBe(true);
    }
  });
});

describe("cladding/terracotta update from ch7nces/sre-operations-hub", () => {
  it("ports 7 cladding designs plus the terracotta jali cover", () => {
    expect(CLADDING_CATALOG_UPDATE).toHaveLength(7);
    expect(TERRACOTTA_JALI_COVER_UPDATE.assetFile).toBe(
      "terracotta-jali-cover.png.asset.json",
    );
  });

  it("serves the real photographs from the published Lovable project", () => {
    for (const item of CLADDING_CATALOG_UPDATE) {
      const assetPath = resolve("src/assets/catalog", item.assetFile!);
      expect(existsSync(assetPath)).toBe(true);
      const asset = JSON.parse(readFileSync(assetPath, "utf8")) as { url: string };
      expect(asset.url).toBe(item.assetUrl);
      expect(item.image).toBe(
        `https://sre-operations-compass.lovable.app${item.assetUrl}`,
      );
      expect(item.localImage).toBe(
        `/images/catalog/${item.assetFile!.replace(".asset.json", "")}`,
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

  it("replaces the old paver/cladding/cover-block designs in the catalogue", () => {
    const slugs = PDF_CATALOGUE.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const item of [...PAVER_CATALOG_UPDATE, ...CLADDING_CATALOG_UPDATE, ...COVER_BLOCK_CATALOG_UPDATE]) {
      const entry = PDF_CATALOGUE.find((product) => product.slug === item.slug);
      expect(entry?.category).toBe(item.category);
      expect(entry?.images[0]).toBe(item.image);
      expect(entry?.nameHi.length).toBeGreaterThan(0);
      expect(entry?.descriptionHi.length).toBeGreaterThan(0);
    }
    // Paver entries carry dimension + colour options into the catalogue.
    const flex = PDF_CATALOGUE.find((item) => item.slug === "flex-stone");
    expect(flex?.sizes).toEqual(['5" × 4"', '5" × 6"', '5" × 8"']);
    expect(flex?.variants).toContain("Black");
    expect(flex?.images).toHaveLength(2);
    // Old paver/cladding designs are removed; only the new ones remain.
    expect(slugs).not.toContain("paver-blocks");
    expect(slugs).not.toContain("cladding-bricks");
    expect(PDF_CATALOGUE.filter((item) => item.category === "Paver Blocks")).toHaveLength(16);
    expect(PDF_CATALOGUE.filter((item) => item.category === "Cladding Bricks")).toHaveLength(7);
    expect(PDF_CATALOGUE.filter((item) => item.category === "Cover Blocks")).toHaveLength(4);
    expect(slugs).not.toContain("cover-blocks");
    // Other families are untouched.
    expect(PDF_CATALOGUE.filter((item) => item.category === "Terracotta Products")).toHaveLength(27);
  });
});

describe("cover blocks rebuilt from Madhav's WhatsApp screenshots", () => {
  it("has the 4 real names with screenshot size/grade options", () => {
    expect(COVER_BLOCK_CATALOG_UPDATE.map((item) => item.name)).toEqual([
      "Footing Block",
      "Round Cover Block",
      "20/25 mm Cover Block",
      "4 in 1 Block",
    ]);
    const bySlug = new Map(COVER_BLOCK_CATALOG_UPDATE.map((item) => [item.slug, item]));
    expect(bySlug.get("footing-blocks")?.dimensions).toEqual(["50 mm", "75 mm", "100 mm"]);
    expect(bySlug.get("round-cover-blocks")?.dimensions).toEqual(["25 mm", "50 mm", "75 mm", "100 mm"]);
    expect(bySlug.get("cover-block-grades")?.dimensions).toEqual(["20 mm", "25 mm"]);
    expect(bySlug.get("cover-block-grades")?.grades).toEqual(["Small", "Medium", "Heavy"]);
    expect(bySlug.get("4-in-1-block")?.dimensions).toEqual(["20 mm", "25 mm", "40 mm", "50 mm"]);
    for (const item of COVER_BLOCK_CATALOG_UPDATE) {
      expect(item.nameHi.length).toBeGreaterThan(0);
      expect(item.descriptionHi.length).toBeGreaterThan(0);
      expect(item.image).toMatch(/^data:image\/webp;base64,/);
      expect(existsSync(resolve("public", item.localImage.slice(1)))).toBe(true);
    }
    const grades = PDF_CATALOGUE.find((item) => item.slug === "cover-block-grades");
    expect(grades?.sizes).toEqual(["20 mm", "25 mm"]);
    expect(grades?.variants).toEqual(["Small", "Medium", "Heavy"]);
  });
});
