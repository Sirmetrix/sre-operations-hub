import { createContext, useContext, type ReactNode } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { useLanguage } from './i18n';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { readPublic } from './admin/functions';
import type { Product } from './products';
import { CATALOG_UPDATE_ITEMS } from './catalog-updates';
import {
  isCatalogueAddedRow,
  isCatalogueCategoryName,
  mergedCatalogueRows,
  stripCatalogueMarker,
  type Row,
} from './catalog-overrides';
export const publicQuery = queryOptions({queryKey:['public-site'],queryFn:()=>readPublic(),staleTime:0,refetchInterval:15000,refetchOnWindowFocus:true});
type SiteData = Awaited<ReturnType<typeof readPublic>>;
const Context=createContext<SiteData|null>(null);
export function SiteDataProvider({children}:{children:ReactNode}) { const hydrated=useHydrated();const {data}=useQuery({...publicQuery,enabled:hydrated});return <Context.Provider value={hydrated?(data??null):null}>{children}</Context.Provider>; }
export function useSiteData(){return useContext(Context);}
export function useContent(key:string,fallback=''){const data=useSiteData();const {language}=useLanguage();const entry=data?.content.find(c=>c.content_key===key);return (language==='hi'?(entry?.value_hi||entry?.value_en):entry?.value_en)||fallback;}

/**
 * Paver Blocks / Cladding Bricks / Cover Blocks designs come from the code catalogue
 * (src/lib/catalog-updates.ts) merged with Admin overrides stored in
 * site_content, plus any products Admin added to those categories
 * (marker rows in `products`). See src/lib/catalog-overrides.ts.
 * Legacy pre-update database rows for these families are excluded and
 * never reappear. Every other family stays database-backed.
 */
export const CODE_OWNED_CATEGORIES = ['Paver Blocks', 'Cladding Bricks', 'Cover Blocks'] as const;

const COLOUR_HI: Record<string, string> = {
  Black: 'काला', Grey: 'ग्रे', Red: 'लाल', Yellow: 'पीला', Customised: 'कस्टमाइज़्ड',
};

function text(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.length > 0) : [];
}

/** Convert one merged catalogue row (base + Admin override) to a Product. */
function catalogueRowToProduct(row: Row, categoryName: string, language: 'en' | 'hi'): Product {
  const nameEn = text(row['name_en']);
  const description = language === 'hi'
    ? (text(row['description_hi']) || text(row['description_en']))
    : text(row['description_en']);
  const sizes = stringList(row['sizes']);
  const colours = stringList(row['variants']);
  const images = [row['image_url'], ...stringList(row['gallery_urls'])]
    .filter((v): v is string => typeof v === 'string' && v.length > 0)
    .map(src => ({ src, alt: nameEn }));
  // Size / Colour option specs always follow the selectable options, so
  // an Admin dimension/colour edit updates the specifications too.
  const otherSpecs = stripCatalogueMarker(row['specifications'])
    .filter(spec => spec.label !== 'Size' && spec.label !== 'Colour options' && spec.label !== 'Grade options');
  return {
    slug: text(row['slug']),
    name: language === 'hi' ? (text(row['name_hi']) || nameEn) : nameEn,
    category: categoryName,
    short: row['__descriptionOverridden']
      ? (description.split('\n')[0] ?? '')
      : (text(row['__tagline']) || (description.split('\n')[0] ?? '')),
    description,
    images,
    variants: sizes.map(label => ({ label })),
    grades: colours.map(colour => (language === 'hi' ? COLOUR_HI[colour] ?? colour : colour)),
    applications: categoryName === 'Paver Blocks'
      ? ['Garden pathways', 'Walkways & landscapes', 'Commercial spaces', 'Residential projects']
      : categoryName === 'Cover Blocks'
        ? ['Footing & foundation work', 'Columns, beams & slabs', 'Reinforcement cover']
        : [],
    features: text(row['__tagline']) && !row['__descriptionOverridden'] ? [text(row['__tagline'])] : [],
    availability: 'Enquire for current availability',
    confirmAvailability: true,
    specifications: [
      ...(sizes.length ? [{ label: 'Size', value: sizes.join(', ') }] : []),
      ...otherSpecs,
      ...(colours.length ? [{ label: row['__variantsAreGrades'] ? 'Grade options' : 'Colour options', value: colours.join(', ') }] : []),
    ],
  };
}

export function catalogUpdateProducts(language: 'en' | 'hi' = 'en'): Product[] {
  return CATALOG_UPDATE_ITEMS.map(item => {
    const rows = mergedCatalogueRows(item.category, null, null);
    const row = rows.find(entry => entry['__catalogueSlug'] === item.slug);
    return catalogueRowToProduct(row ?? {}, item.category, language);
  });
}

export function mapSiteProducts(data: SiteData | null, language: 'en' | 'hi' = 'en'): Product[] {
  if (!data) return [];
  const categoryById = new Map(data.categories.map(c => [c.id, c]));

  const dbProductToProduct = (p: SiteData['products'][number]): Product => ({
    slug: p.slug,
    name: language === 'hi' ? (p.name_hi || p.name_en) : p.name_en,
    category: categoryById.get(p.category_id ?? '')?.name_en ?? 'Other Products',
    short: (language === 'hi' ? (p.description_hi || p.description_en) : p.description_en)?.split('\n')[0] ?? '',
    description: (language === 'hi' ? (p.description_hi || p.description_en) : p.description_en) ?? '',
    images: [p.image_url, ...p.gallery_urls].filter((v): v is string => Boolean(v)).map(src => ({ src, alt: p.name_en })),
    variants: p.sizes.map(label => ({ label })),
    grades: p.variants,
    applications: [],
    features: [],
    availability: 'Enquire for current availability',
    specifications: stripCatalogueMarker(p.specifications),
  });

  // One display block per catalogue family: merged catalogue designs
  // (Admin overrides applied, deleted/unpublished excluded) plus
  // products Admin added to the family, in display order.
  const blockFor = (category: SiteData['categories'][number]): Product[] => {
    const catalogue = mergedCatalogueRows(category.name_en, category.id, data.content)
      .map(row => {
        const resolved = categoryById.get(String(row['category_id'] ?? ''));
        return {
          sort: Number(row['sort_order'] ?? 0),
          product: catalogueRowToProduct(row, resolved?.name_en ?? category.name_en, language),
        };
      });
    const added = data.products
      .filter(p => p.category_id === category.id && isCatalogueAddedRow(p as unknown as Row))
      .map(p => ({ sort: p.sort_order, product: dbProductToProduct(p) }));
    return [...catalogue, ...added]
      .map((entry, index) => ({ ...entry, index }))
      .sort((a, b) => (a.sort - b.sort) || (a.index - b.index))
      .map(entry => entry.product);
  };

  const result: Product[] = [];
  const inserted = new Set<string>();
  for (const p of data.products) {
    const category = categoryById.get(p.category_id ?? '');
    if (category && isCatalogueCategoryName(category.name_en)) {
      if (!inserted.has(category.name_en)) {
        result.push(...blockFor(category));
        inserted.add(category.name_en);
      }
      continue; // legacy rows and added rows are handled inside the block
    }
    result.push(dbProductToProduct(p));
  }
  // If the database has no rows for a catalogue family yet, still show it.
  for (const category of data.categories) {
    if (isCatalogueCategoryName(category.name_en) && !inserted.has(category.name_en)) {
      result.push(...blockFor(category));
      inserted.add(category.name_en);
    }
  }
  return result;
}

export function useSiteProducts(){const {language}=useLanguage();return mapSiteProducts(useSiteData(),language);}
