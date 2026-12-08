import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/roofing-tiles-studio")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/products", search: { category: "Roofing Tiles" }, statusCode: 301 }); },
  head: () => ({ meta: [
    { title: "Roofing Collection — Product Studio | SHRII RAM ENTERPRISESZ" },
    { name: "description", content: "Roofing tiles are part of the unified SRE Product Studio." },
    { property: "og:title", content: "Roofing Collection — SRE Product Studio" },
    { property: "og:description", content: "Explore roofing products in the unified Product Studio." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
});