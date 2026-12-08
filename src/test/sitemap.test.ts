import { describe, expect, it } from "vitest";
import { readAllPublishedProducts } from "@/lib/sitemap-content";
import { sitemapXML } from "@/lib/sitemap";

describe("Sitemap content", () => {
  it("reads every published product across multiple pages", async () => {
    const calls: number[][] = [];
    const products = await readAllPublishedProducts(async (from, to) => {
      calls.push([from, to]);
      return {
        data: from === 0
          ? [{ slug: "aac-blocks", updated_at: null }, { slug: "paver-blocks", updated_at: null }]
          : [{ slug: "double-bamboo", updated_at: null }],
        error: null,
      };
    }, 2);
    expect(products.map(product => product.slug)).toEqual(["aac-blocks", "paver-blocks", "double-bamboo"]);
    expect(calls).toEqual([[0, 1], [2, 3]]);
  });

  it("fails instead of returning a partial sitemap when a later page fails", async () => {
    await expect(readAllPublishedProducts(async from => from === 0
      ? { data: [{ slug: "aac-blocks", updated_at: null }, { slug: "paver-blocks", updated_at: null }], error: null }
      : { data: null, error: { message: "Later page unavailable" } }, 2)).rejects.toThrow("Later page unavailable");
  });

  it("uses whichever public host serves the sitemap", () => {
    const entries = [{ path: "/products/aac-blocks" }];
    expect(sitemapXML("https://sre-trial.netlify.app", entries)).toContain("https://sre-trial.netlify.app/products/aac-blocks");
    expect(sitemapXML("https://shriiramenterprisesz.com", entries)).toContain("https://shriiramenterprisesz.com/products/aac-blocks");
  });
});
