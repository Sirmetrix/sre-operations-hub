import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from '@/lib/i18n';
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { aggregates as hero } from "@/lib/images";
import { useSiteData, useSiteProducts } from "@/lib/site-data";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { QuickActions } from "@/components/site/Sections";
import { FinalCta } from "@/components/site/FinalCta";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/products/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { category?: string } => typeof search['category'] === "string" ? { category: search['category'] } : {},
  head: () => ({
    meta: [
      { title: "Product Studio — Blocks, Terracotta & Roofing | SHRII RAM ENTERPRISESZ" },
      { name: "description", content: "Browse AAC blocks, terracotta jali, cladding bricks, paver blocks, red bricks, fly ash bricks, cover blocks, kavelu, aggregates and adhesives in Indore." },
      { property: "og:title", content: "Product Studio — SHRII RAM ENTERPRISESZ" },
      { property: "og:description", content: "AAC, cover, paver, footing, round, terracotta and roofing products together in one catalogue." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/products" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(hero.url.startsWith("https://") ? [{ property: "og:image", content: hero.url }, { name: "twitter:image", content: hero.url }] : []),
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

function Products() {
  const [q, setQ] = useState("");
  const {language}=useLanguage();
  const categoryLabel=(name:string)=>language==='hi'?(data?.categories.find(c=>c.name_en===name)?.name_hi||name):name;
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const cat = category ?? "All";
  const data = useSiteData();
  const products = useSiteProducts();
  const categories = data?.categories.filter(c => c.category_type === "product").map(c => c.name_en) ?? [];
  const list = useMemo(() => products.filter(p => (cat === "All" || p.category === cat) && `${p.name} ${p.description}`.toLowerCase().includes(q.trim().toLowerCase())), [products, q, cat]);
  return (
    <>
      <PageHero eyebrow="Construction materials" title="Product Studio" intro="AAC, cover, paver, footing, round, terracotta and roofing products — explore the complete range." image={hero.url} />
      <section className="py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {["All", ...categories].map((c) => (
                <Button key={c} onClick={() => navigate({ search: c === "All" ? {} : { category: c }, replace: true })} aria-pressed={c === cat} variant={c === cat ? "default" : "outline"} className="h-auto whitespace-normal py-2.5">{c==='All'?(language==='hi'?'सभी':'All'):categoryLabel(c)} <span className="text-xs opacity-70">{c === "All" ? products.length : products.filter(p => p.category === c).length}</span></Button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search products</span>
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="w-full border border-input bg-card py-3 pl-11 pr-4 outline-hidden focus:border-primary" />
            </label>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.slug} product={p} index={products.indexOf(p)} />)}
          </div>
          {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No products match your search. Try another word or ask us on WhatsApp.</p>}
          <div className="mt-16"><QuickActions /></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
