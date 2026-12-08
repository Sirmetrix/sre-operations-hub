import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { readAllPublishedProducts } from "@/lib/sitemap-content";
import type { Database } from "@/integrations/supabase/types";

const PRODUCT_ROUTE_ID = "/products/$slug";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map(path => ({ path }));

        if (isSitemapRouteIncluded(router.routesById[PRODUCT_ROUTE_ID])) {
          const { createClient } = await import("@supabase/supabase-js");
          const url = process.env["SUPABASE_URL"];
          const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
          if (!url || !key) throw new Error("The public sitemap database connection is not configured");
          const supabase = createClient<Database>(url, key, {
            auth: { persistSession: false, autoRefreshToken: false },
            global: { fetch: (input, init) => {
              const headers = new Headers(init?.headers);
              if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
              headers.set("apikey", key);
              return fetch(input, { ...init, headers });
            } },
          });
          const products = await readAllPublishedProducts(async (from, to) =>
            await supabase.from("products").select("slug,updated_at").eq("is_published", true).order("id").range(from, to),
          );
          for (const product of products) {
            const location = router.buildLocation({
              to: PRODUCT_ROUTE_ID,
              params: { slug: product.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, PRODUCT_ROUTE_ID);
            if (path) entries.push({ path, ...(product.updated_at ? { lastmod: product.updated_at } : {}) });
          }
        }

        if (entries.length === 0) {
          return new Response("No public pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }

        // The request origin keeps the same sitemap correct on the Netlify trial
        // address and on shriiramenterprisesz.com after the domain is connected.
        const baseURL = new URL(getRequest().url).origin;
        return new Response(sitemapXML(baseURL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
