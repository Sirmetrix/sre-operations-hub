import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { useSiteData, useSiteProducts } from '@/lib/site-data';
import { useLanguage } from '@/lib/i18n';
import { familyCover, familyLabel } from '@/lib/product-families';

export function ProductFamilyCards({ eager = false }: { eager?: boolean }) {
  const data = useSiteData();
  const products = useSiteProducts();
  const { language } = useLanguage();
  const categories = data?.categories.filter(category => category.category_type === 'product') ?? [];
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-testid="product-families">
    {categories.map(category => {
      const label = language === 'hi' ? category.name_hi || familyLabel(category.name_en) : familyLabel(category.name_en);
      // Updated families use the code-owned cover so the new catalogue is
      // visible without a manual Admin database sync; other families keep
      // their admin-editable database cover.
      const codeCover = ['Terracotta Products', 'Paver Blocks', 'Cladding Bricks'].includes(category.name_en)
        ? familyCover(category.name_en)
        : undefined;
      const image = codeCover || category.image_url || familyCover(category.name_en);
      const count = products.filter(product => product.category === category.name_en).length;
      return <article key={category.id} className="overflow-hidden border border-border bg-card">
        <Link to="/products" search={{ category: category.name_en }} aria-label={label} className="group block h-full">
          <div className="aspect-[4/3] overflow-hidden bg-muted">{image && <img src={image} alt={label} loading={eager ? 'eager' : 'lazy'} decoding="async" width={1000} height={750} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}</div>
          <div className="flex items-center justify-between gap-3 p-5"><div className="min-w-0"><h2 className="text-xl font-bold">{label}</h2><p className="mt-2 text-sm text-muted-foreground">{count} {language === 'hi' ? 'कैटलॉग विकल्प' : 'catalogue options'}</p></div><ArrowUpRight className="size-5 shrink-0 text-primary" /></div>
        </Link>
      </article>;
    })}
  </div>;
}