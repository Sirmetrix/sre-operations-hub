import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ROOFING_PRODUCTS } from "@/lib/products";
import { roofingTilesKavelu } from "@/lib/images";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { FinalCta } from "@/components/site/FinalCta";

export const Route = createFileRoute("/roofing-tiles-studio")({
  head: () => ({ meta: [
    { title: "Roofing Tiles Studio | SHRII RAM ENTERPRISESZ" },
    { name: "description", content: "Explore the complete roofing tiles collection: bamboo, channel, ridge, floral and flooring designs with original catalogue dimensions and weights." },
    { property: "og:title", content: "Roofing Tiles Studio — SHRII RAM ENTERPRISESZ" },
    { property: "og:description", content: "All roofing tile designs together in one studio, with product photographs, specifications and WhatsApp enquiries." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(roofingTilesKavelu.url.startsWith("https://") ? [{ property: "og:image", content: roofingTilesKavelu.url }, { name: "twitter:image", content: roofingTilesKavelu.url }] : []),
  ] }),
  component: RoofingStudio,
});

function RoofingStudio() {
  const [query, setQuery] = useState("");
  const designs = useMemo(() => ROOFING_PRODUCTS.filter(p => p.slug !== "roofing-tiles" && `${p.name} ${p.short}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  return <>
    <PageHero eyebrow="Roofing collection" title="Roofing Tiles Studio" intro="Bamboo, channel, ridge, floral and flooring designs — original catalogue photographs and specifications, together in one collection." image={roofingTilesKavelu.url} />
    <section className="py-12 md:py-20">
      <div className="container-site">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold">Roofing designs <span className="text-muted-foreground">({designs.length})</span></h2>
          <label className="relative block w-full sm:w-80">
            <span className="sr-only">Search roofing designs</span>
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search roofing designs" className="w-full border border-input bg-card py-3 pl-11 pr-4 outline-hidden focus:border-primary" />
          </label>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{designs.map((p, index) => <ProductCard key={p.slug} product={p} index={index} />)}</div>
        {designs.length === 0 && <p className="py-12 text-center text-muted-foreground">No roofing designs match your search.</p>}
      </div>
    </section>
    <FinalCta />
  </>;
}