import { useContent } from '@/lib/site-data';
import { SITE,WA } from '@/lib/site';
export function useConfiguredWhatsApp(){const number=useContent('whatsapp_number',SITE.whatsappNumber).replace(/[^0-9]/g,'');const rewrite=(href:string)=>href.replace(/https:\/\/wa\.me\/[^?]+/,`https://wa.me/${number}`);return {general:rewrite(WA.general),price:rewrite(WA.price),visit:rewrite(WA.visit),product:(name:string)=>rewrite(WA.product(name)),number};}
