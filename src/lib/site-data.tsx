import { createContext, useContext, type ReactNode } from 'react';
import { useHydrated } from '@tanstack/react-router';
import { useLanguage } from './i18n';
import { useQuery, queryOptions } from '@tanstack/react-query';
import { readPublic } from './admin/functions';
import type { Product } from './products';
export const publicQuery = queryOptions({queryKey:['public-site'],queryFn:()=>readPublic(),staleTime:0,refetchInterval:15000,refetchOnWindowFocus:true});
type SiteData = Awaited<ReturnType<typeof readPublic>>;
const Context=createContext<SiteData|null>(null);
export function SiteDataProvider({children}:{children:ReactNode}) { const hydrated=useHydrated();const {data}=useQuery({...publicQuery,enabled:hydrated});return <Context.Provider value={hydrated?(data??null):null}>{children}</Context.Provider>; }
export function useSiteData(){return useContext(Context);}
export function useContent(key:string,fallback=''){const data=useSiteData();const {language}=useLanguage();const entry=data?.content.find(c=>c.content_key===key);return (language==='hi'?(entry?.value_hi||entry?.value_en):entry?.value_en)||fallback;}
export function mapSiteProducts(data: SiteData | null, language: 'en' | 'hi' = 'en'):Product[]{return (data?.products??[]).map(p=>({slug:p.slug,name:language==='hi'?(p.name_hi||p.name_en):p.name_en,category:data?.categories.find(c=>c.id===p.category_id)?.name_en??'Other Products',short:(language==='hi'?(p.description_hi||p.description_en):p.description_en)?.split('\n')[0]??'',description:(language==='hi'?(p.description_hi||p.description_en):p.description_en)??'',images:[p.image_url,...p.gallery_urls].filter((v):v is string=>Boolean(v)).map(src=>({src,alt:p.name_en})),variants:p.sizes.map(label=>({label})),grades:p.variants,applications:[],features:[],availability:'Enquire for current availability',specifications:Array.isArray(p.specifications)?p.specifications.filter((v):v is {label:string;value:string}=>typeof v==='object'&&v!==null&&!Array.isArray(v)&&typeof v['label']==='string'&&typeof v['value']==='string').map(v=>({label:v.label,value:v.value})):[]}));}

export function useSiteProducts(){const {language}=useLanguage();return mapSiteProducts(useSiteData(),language);}
