import { useConfiguredWhatsApp } from "@/hooks/use-configured-whatsapp";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index, tall = false, coverImage }: { product: Product; index: number; tall?: boolean; coverImage?: string }) {
  const wa = useConfiguredWhatsApp();
  const rawImage = product.images[0];
  const img = coverImage && rawImage ? { ...rawImage, src: coverImage } : rawImage;
  const destination = product.designSlug ? "/terracotta-studio/$design" : "/products/$slug";
  const params = product.designSlug ? { design: product.designSlug } : { slug: product.slug };
  const name = product.name;
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-shadow duration-500 hover:shadow-elegant">
      <Link to={destination} params={params} className={cn("relative block overflow-hidden", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
        {img && <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className={cn("h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105", product.specifications ? "object-contain bg-card p-5" : "object-cover")} />}
        <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 font-display text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-muted-foreground">{product.category}</p>
        <h3 className="mt-2 text-xl font-bold">
          <Link to={destination} params={params} className="hover:text-primary">{name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.short}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4 text-sm font-semibold">
          <Link to={destination} params={params} className="inline-flex items-center gap-1.5 text-foreground hover:text-primary">
            View Details <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a href={wa.product(product.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-whatsapp hover:underline">
            <WhatsAppIcon className="size-4" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
