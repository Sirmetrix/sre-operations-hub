import { createContext, useContext, type ReactNode } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { useLanguage } from './i18n';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { readPublic } from './admin/functions';
import type { Product } from './products';
import { CATALOG_UPDATE_ITEMS } from './catalog-updates';
export const publicQuery = queryOptions({queryKey:['public-site'],queryFn:()=>readPublic(),staleTime:0,refetchInterval:15000,refetchOnWindowFocus:true});
type SiteData = Awaited<ReturnType<typeof readPublic>>;
const Context=createContext<SiteData|null>(null);
export function SiteDataProvider({children}:{children:ReactNode}) { const hydrated=useHydrated();const {data}=useQuery({...publicQuery,enabled:hydrated});return <Context.Provider value={hydrated?(data??null):null}>{children}</Context.Provider>; }
export function useSiteData(){return useContext(Context);}
export function useContent(key:string,fallback=''){const data=useSiteData();const {language}=useLanguage();const entry=data?.content.find(c=>c.content_key===key);return (language==='hi'?(entry?.value_hi||entry?.value_en):entry?.value_en)||fallback;}

/**
 * Families whose public catalogue is owned by code, not the database.
 * The paver/cladding update (src/lib/catalog-updates.ts) replaces the old
 * database designs for these families, so the new designs are visible on
 * Netlify immediately after deploy — no manual Admin database sync needed.
 * Every other family stays database-backed and admin-editable as before.
 */
export const CODE_OWNED_CATEGORIES = ['Paver Blocks', 'Cladding Bricks'] as const;

export function catalogUpdateProducts(language: 'en' | 'hi' = 'en'): Product[] {
  return CATALOG_UPDATE_ITEMS.map(item => ({
    slug: item.slug,
    name: language === 'hi' ? item.nameHi : item.name,
    category: item.category,
    short: item.tagline ?? (language === 'hi' ? item.descriptionHi : item.description),
    description: language === 'hi' ? item.descriptionHi : item.description,
    images: [
      { src: item.image, alt: item.name },
      ...(item.tileImage ? [{ src: item.tileImage, alt: `${item.name} single piece` }] : []),
    ],
    // Dimension options from the catalogue become the selectable size
    // chips on the product page; colours become the second option row.
    // Both are included in the WhatsApp enquiry.
    variants: (item.dimensions ?? []).map(label => ({ label })),
    grades: (item.colours ?? []).map(colour =>
      language === 'hi'
        ? ({ Black: 'काला', Grey: 'ग्रे', Red: 'लाल', Yellow: 'पीला', Customised: 'कस्टमाइज़्ड' } as Record<string, string>)[colour] ?? colour
        : colour),
    applications: item.category === 'Paver Blocks'
      ? ['Garden pathways', 'Walkways & landscapes', 'Commercial spaces', 'Residential projects']
      : [],
    features: item.tagline ? [item.tagline] : [],
    availability: 'Enquire for current availability',
    confirmAvailability: true,
    specifications: [
      ...(item.dimensions?.length ? [{ label: 'Size', value: item.dimensions.join(', ') }] : []),
      ...(item.coverage ? [{ label: 'Coverage', value: item.coverage }] : []),
      ...(item.colours?.length ? [{ label: 'Colour options', value: item.colours.join(', ') }] : []),
    ],
  }));
}

export function mapSiteProducts(data: SiteData | null, language: 'en' | 'hi' = 'en'): Product[] {
  if (!data) return [];
  const dbProducts: Product[] = (data.products ?? []).map(p => ({
    slug: p.slug,
    name: language === 'hi' ? (p.name_hi || p.name_en) : p.name_en,
    category: data.categories.find(c => c.id === p.category_id)?.name_en ?? 'Other Products',
    short: (language === 'hi' ? (p.description_hi || p.description_en) : p.description_en)?.split('\n')[0] ?? '',
    description: (language === 'hi' ? (p.description_hi || p.description_en) : p.description_en) ?? '',
    images: [p.image_url, ...p.gallery_urls].filter((v): v is string => Boolean(v)).map(src => ({ src, alt: p.name_en })),
    variants: p.sizes.map(label => ({ label })),
    grades: p.variants,
    applications: [],
    features: [],
    availability: 'Enquire for current availability',
    specifications: Array.isArray(p.specifications)
      ? p.specifications
          .filter((v): v is { label: string; value: string } =>
            typeof v === 'object' && v !== null && !Array.isArray(v) &&
            typeof v['label'] === 'string' && typeof v['value'] === 'string')
          .map(v => ({ label: v.label, value: v.value }))
      : [],
  }));

  // Replace old database Paver Blocks / Cladding Bricks with the new
  // catalogue designs, keeping them at the position the old designs held.
  const replacements = catalogUpdateProducts(language);
  const result: Product[] = [];
  const inserted = new Set<string>();
  for (const product of dbProducts) {
    if ((CODE_OWNED_CATEGORIES as readonly string[]).includes(product.category)) {
      if (!inserted.has(product.category)) {
        result.push(...replacements.filter(item => item.category === product.category));
        inserted.add(product.category);
      }
      continue;
    }
    result.push(product);
  }
  // If the database has no rows for a code-owned family yet, still show it.
  for (const category of CODE_OWNED_CATEGORIES) {
    if (!inserted.has(category)) {
      result.push(...replacements.filter(item => item.category === category));
    }
  }
  return result;
}

export function useSiteProducts(){const {language}=useLanguage();return mapSiteProducts(useSiteData(),language);}
