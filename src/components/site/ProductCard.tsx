import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index, tall = false }: { product: Product; index: number; tall?: boolean }) {
  const img = product.images[0];
  const studio = product.slug === "roofing-tiles";
  const destination = studio ? "/roofing-tiles-studio" : "/products/$slug";
  const name = studio ? "Roofing Tiles Studio" : product.name;
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-shadow duration-500 hover:shadow-elegant">
      <Link to={destination} params={{ slug: product.slug }} className={cn("relative block overflow-hidden", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
        {img && <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className={cn("h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105", product.specifications ? "object-contain bg-card p-5" : "object-cover")} />}
        <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 font-display text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-muted-foreground">{product.category}</p>
        <h3 className="mt-2 text-xl font-bold">
          <Link to={destination} params={{ slug: product.slug }} className="hover:text-primary">{name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{studio ? "Bamboo, channel, ridge, floral and flooring designs — explore the complete collection." : product.short}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4 text-sm font-semibold">
          <Link to={destination} params={{ slug: product.slug }} className="inline-flex items-center gap-1.5 text-foreground hover:text-primary">
            {studio ? "Explore Studio" : "View Details"} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a href={WA.product(product.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-whatsapp hover:underline">
            <WhatsAppIcon className="size-4" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
