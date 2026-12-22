import { localizeWebsiteImages } from '@/lib/local-images';
import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { tableName, tableSchemas, validateRecord, reviewSubmission } from './schemas';
import type { Database } from '@/integrations/supabase/types';
import { assertReviewPhotoTotal, matchesImageType, pendingReviewState, reviewPhotosSchema } from './review-photos';
import { GOOGLE_REVIEWS_CACHE_KEY } from '@/lib/google-reviews';
import { adminProjectRows, adminReviewRows, googleRatingSummary, mergeAllReviews, publicProjects } from '@/lib/maps-content';

export const readPublic = createServerFn({method:'GET'}).handler(async () => {
 const url = 'https://jtreixtzgpteaiihoulm.supabase.co';
 const key = 'sb_publishable_AMi8bC-koI05Ohg4xM0dYw_Mzx56Sbv';
 const db = createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [products,categories,projects,reviews,content] = await Promise.all([
 db.from('products').select('*').eq('is_published',true).order('sort_order'),
 db.from('categories').select('*').eq('is_active',true).order('sort_order'),
 db.from('projects').select('*').eq('is_published',true).order('sort_order'),
 db.from('reviews').select('id,reviewer_name,rating,review_en,is_verified,photo_paths,product_name,created_at').eq('moderation_status','approved').eq('is_published',true).order('created_at',{ascending:false}),
 db.from('site_content').select('*').eq('is_published',true),
 ]);
 for(const result of [products,categories,projects,reviews,content])if(result.error)throw new Error(result.error.message);
  const {reviewPhotoUrls}=await import('./review-photos.server');
  const approvedReviews=await Promise.all((reviews.data??[]).map(async review=>({...review,photo_urls:await reviewPhotoUrls(review.photo_paths)})));
  const mergedReviews=mergeAllReviews(approvedReviews,content.data??[]);
  const googleSummary=googleRatingSummary(content.data??[]);
  return localizeWebsiteImages({products:products.data??[],categories:categories.data??[],projects:publicProjects(projects.data??[],content.data??[]),reviews:mergedReviews,googleReviews:{status:'connected',rating:googleSummary.rating,userRatingCount:googleSummary.count,lastSyncedAt:null},content:(content.data??[]).filter(c=>c.content_key!==GOOGLE_REVIEWS_CACHE_KEY)});
});
export const adminRead = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
 const {assertAdminAccess}=await import('./access.server');await assertAdminAccess(context.supabase);
 const [products,categories,projects,reviews,enquiries,content,media,activity]=await Promise.all([
 context.supabase.from('products').select('*').order('sort_order'),context.supabase.from('categories').select('*').order('sort_order'),context.supabase.from('projects').select('*').order('sort_order'),context.supabase.from('reviews').select('*').order('created_at',{ascending:false}),context.supabase.from('enquiries').select('*').order('created_at',{ascending:false}),context.supabase.from('site_content').select('*'),context.supabase.from('media_library').select('*').order('created_at',{ascending:false}),context.supabase.from('admin_activity').select('*').order('created_at',{ascending:false}).limit(30)]);
 for(const r of [products,categories,projects,reviews,enquiries,content,media,activity])if(r.error)throw new Error(r.error.message);
 const {reviewPhotoUrls}=await import('./review-photos.server');
 const adminReviews=await Promise.all((reviews.data??[]).map(async review=>({...review,photo_urls:await reviewPhotoUrls(review.photo_paths)})));
 const googleSummary=googleRatingSummary(content.data??[]);
 return localizeWebsiteImages({products:products.data??[],categories:categories.data??[],projects:adminProjectRows(projects.data??[],content.data??[]),reviews:adminReviewRows(adminReviews,content.data??[]),googleReviews:{status:'connected',rating:googleSummary.rating,userRatingCount:googleSummary.count,lastSyncedAt:null,reviews:[]},enquiries:enquiries.data??[],site_content:content.data??[],media_library:media.data??[],activity:activity.data??[]});
});
export const adminSave = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:tableName,record:z.unknown()}).parse(v)).handler(async({context,data})=>{
 const {assertAdminAccess}=await import('./access.server');await assertAdminAccess(context.supabase);
 const record=validateRecord(data.table,data.record);
 // Each member is validated by its matching table schema; database permissions enforce the second boundary.
 const {error}=await context.supabase.from(data.table).upsert(record as never);if(error)throw new Error(error.message);return {ok:true};
});
export const adminDelete = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:tableName,id:z.string().uuid()}).parse(v)).handler(async({context,data})=>{
 const {assertAdminAccess}=await import('./access.server');await assertAdminAccess(context.supabase);
 const {error}=await context.supabase.from(data.table).delete().eq('id',data.id);if(error)throw new Error(error.message);return {ok:true};
});
export const adminSaveReview = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((value:unknown)=>{
 if(!(value instanceof FormData))throw new Error('Invalid review submission');
 for(const key of value.keys())if(!['record','photos'].includes(key))throw new Error('Unsupported review field');
 const raw=value.get('record');if(typeof raw!=='string')throw new Error('Missing review');
 let input:unknown;try{input=JSON.parse(raw);}catch{throw new Error('Invalid review');}
 const record=tableSchemas.reviews.parse(input);
 const photos=value.getAll('photos');
 if(photos.some(photo=>!(photo instanceof File)))throw new Error('Invalid photograph');
 const files=photos.filter((photo):photo is File=>photo instanceof File);
 reviewPhotosSchema.parse(files.map(file=>({type:file.type,size:file.size})));
 assertReviewPhotoTotal(record.photo_paths.length,files.length);
 return {record,files};
}).handler(async({context,data})=>{
 const {assertAdminAccess}=await import('./access.server');await assertAdminAccess(context.supabase);
 const buffers=await Promise.all(data.files.map(async file=>{const bytes=new Uint8Array(await file.arrayBuffer());if(!matchesImageType(bytes,file.type))throw new Error('Photograph contents do not match the image type');return bytes;}));
 const isNew=!data.record.id;
 const {data:saved,error}=await context.supabase.from('reviews').upsert(data.record as Database['public']['Tables']['reviews']['Insert']).select('id').single();
 if(error)throw new Error(error.message);
 const reviewId=saved?.id;if(!reviewId)throw new Error('Unable to save review');
 const paths:string[]=[];
 try{
  for(const [index,file] of data.files.entries()){
   const bytes=buffers[index];if(!bytes)throw new Error('Missing photograph');
   const extension=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp';
   const path=`reviews/${reviewId}/${crypto.randomUUID()}.${extension}`;
   const result=await context.supabase.storage.from('review-photos').upload(path,bytes,{contentType:file.type,upsert:false});
   if(result.error)throw new Error(result.error.message);paths.push(path);
  }
  if(paths.length){const {error:updateError}=await context.supabase.from('reviews').update({photo_paths:[...data.record.photo_paths,...paths]}).eq('id',reviewId);if(updateError)throw new Error(updateError.message);}
  return {ok:true,id:reviewId};
 }catch(error){
  if(paths.length)await context.supabase.storage.from('review-photos').remove(paths);
  if(isNew)await context.supabase.from('reviews').delete().eq('id',reviewId);
  throw error;
 }
});
export const submitReview = createServerFn({method:'POST'}).inputValidator((v:unknown)=>reviewSubmission.parse(v)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('reviews').insert({...data,...pendingReviewState,photo_paths:[]});
 if(error)throw new Error(error.message);return {ok:true};
});
export const submitPhotoReview = createServerFn({method:'POST'})
 .inputValidator((value:unknown)=>{
  if(!(value instanceof FormData))throw new Error('Invalid review submission');
  const allowed=['reviewer_name','rating','review_en','product_name','purchase_details','photos'];
  for(const key of value.keys())if(!allowed.includes(key))throw new Error('Unsupported review field');
  const review=reviewSubmission.parse({reviewer_name:value.get('reviewer_name'),rating:Number(value.get('rating')),review_en:value.get('review_en'),product_name:value.get('product_name'),purchase_details:value.get('purchase_details')??''});
  const photos=value.getAll('photos');
  if(photos.some(photo=>!(photo instanceof File)))throw new Error('Invalid photograph');
  const files=photos.filter((photo):photo is File=>photo instanceof File);
  reviewPhotosSchema.parse(files.map(file=>({type:file.type,size:file.size})));
  return {review,files};
 })
 .handler(async({data})=>{
  const buffers=await Promise.all(data.files.map(async file=>{const bytes=new Uint8Array(await file.arrayBuffer());if(!matchesImageType(bytes,file.type))throw new Error('Photograph contents do not match the image type');return bytes;}));
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const id=crypto.randomUUID();const paths:string[]=[];
  try{
   for(const [index,file] of data.files.entries()){
    const bytes=buffers[index];if(!bytes)throw new Error('Missing photograph');
    const extension=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp';
    const path=`reviews/${id}/${crypto.randomUUID()}.${extension}`;
    const result=await supabaseAdmin.storage.from('review-photos').upload(path,bytes,{contentType:file.type,upsert:false});
    if(result.error)throw new Error(result.error.message);paths.push(path);
   }
   const {error}=await supabaseAdmin.from('reviews').insert({id,...data.review,...pendingReviewState,photo_paths:paths});
   if(error)throw new Error(error.message);
   return {ok:true};
  }catch(error){if(paths.length)await supabaseAdmin.storage.from('review-photos').remove(paths);throw error;}
 });
export const submitEnquiry = createServerFn({method:'POST'}).inputValidator((v:unknown)=>z.object({customer_name:z.string().max(100).optional(),phone:z.string().max(20).optional(),product_name:z.string().max(200).optional(),selected_size:z.string().max(200).optional(),selected_variant:z.string().max(200).optional(),message:z.string().min(1).max(2000),page_url:z.string().url().max(2000)}).strict().parse(v)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {error}=await supabaseAdmin.from('enquiries').insert({customer_name:data.customer_name??null,phone:data.phone??null,product_name:data.product_name??null,selected_size:data.selected_size??null,selected_variant:data.selected_variant??null,message:data.message,page_url:data.page_url,status:'new'});if(error)throw new Error(error.message);return {ok:true};
});
