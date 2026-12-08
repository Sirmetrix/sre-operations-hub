import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/terracotta-studio/")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/products", search: { category: "Terracotta Products" }, statusCode: 301 }); },
  head: () => ({ meta: [
    { title: "Terracotta Collection — Product Studio | SHRII RAM ENTERPRISESZ" },
    { name: "description", content: "All SRE terracotta designs are now part of the unified Product Studio." },
    { property: "og:title", content: "Terracotta Collection — SRE Product Studio" },
    { property: "og:description", content: "Explore terracotta products in the unified Product Studio." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
});