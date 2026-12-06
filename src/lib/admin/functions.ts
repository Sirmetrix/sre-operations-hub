import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { tableName, validateRecord, reviewSubmission } from './schemas';
import type { Database } from '@/integrations/supabase/types';

export const readPublic = createServerFn({method:'GET'}).handler(async () => {
 const url = 'https://jtreixtzgpteaiihoulm.supabase.co';
 const key = 'sb_publishable_AMi8bC-koI05Ohg4xM0dYw_Mzx56Sbv';
 const db = createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [products,categories,projects,reviews,content] = await Promise.all([
 db.from('products').select('*').eq('is_published',true).order('sort_order'),
 db.from('categories').select('*').eq('is_active',true).order('sort_order'),
 db.from('projects').select('*').eq('is_published',true).order('sort_order'),
 db.from('reviews').select('id,reviewer_name,rating,review_en,is_verified,photo_paths,product_name').eq('moderation_status','approved').eq('is_published',true).order('created_at',{ascending:false}),
 db.from('site_content').select('*').eq('is_published',true),
 ]);
 for(const result of [products,categories,projects,reviews,content])if(result.error)throw new Error(result.error.message);
 return {products:products.data??[],categories:categories.data??[],projects:projects.data??[],reviews:reviews.data??[],content:content.data??[]};
});
export const adminRead = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
 const role=await context.supabase.rpc('is_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 const [products,categories,projects,reviews,enquiries,content,media,activity]=await Promise.all([
 context.supabase.from('products').select('*').order('sort_order'),context.supabase.from('categories').select('*').order('sort_order'),context.supabase.from('projects').select('*').order('sort_order'),context.supabase.from('reviews').select('*').order('created_at',{ascending:false}),context.supabase.from('enquiries').select('*').order('created_at',{ascending:false}),context.supabase.from('site_content').select('*'),context.supabase.from('media_library').select('*').order('created_at',{ascending:false}),context.supabase.from('admin_activity').select('*').order('created_at',{ascending:false}).limit(30)]);
 for(const r of [products,categories,projects,reviews,enquiries,content,media,activity])if(r.error)throw new Error(r.error.message);
 return {products:products.data??[],categories:categories.data??[],projects:projects.data??[],reviews:reviews.data??[],enquiries:enquiries.data??[],site_content:content.data??[],media_library:media.data??[],activity:activity.data??[]};
});
export const adminSave = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:tableName,record:z.unknown()}).parse(v)).handler(async({context,data})=>{
 const role=await context.supabase.rpc('is_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 const record=validateRecord(data.table,data.record);
 // Each member is validated by its matching table schema; database permissions enforce the second boundary.
 const {error}=await context.supabase.from(data.table).upsert(record as never);if(error)throw new Error(error.message);return {ok:true};
});
export const adminDelete = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((v:unknown)=>z.object({table:tableName,id:z.string().uuid()}).parse(v)).handler(async({context,data})=>{
 const role=await context.supabase.rpc('is_admin');if(role.error||!role.data)throw new Error('Administrator access required');
 const {error}=await context.supabase.from(data.table).delete().eq('id',data.id);if(error)throw new Error(error.message);return {ok:true};
});
export const submitReview = createServerFn({method:'POST'}).inputValidator((v:unknown)=>reviewSubmission.parse(v)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('reviews').insert({...data,moderation_status:'pending',is_verified:false,is_published:false,photo_paths:[]});
 if(error)throw new Error(error.message);return {ok:true};
});
export const submitEnquiry = createServerFn({method:'POST'}).inputValidator((v:unknown)=>z.object({customer_name:z.string().max(100).optional(),phone:z.string().max(20).optional(),product_name:z.string().max(200).optional(),selected_size:z.string().max(200).optional(),selected_variant:z.string().max(200).optional(),message:z.string().min(1).max(2000),page_url:z.string().url().max(2000)}).strict().parse(v)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {error}=await supabaseAdmin.from('enquiries').insert({customer_name:data.customer_name??null,phone:data.phone??null,product_name:data.product_name??null,selected_size:data.selected_size??null,selected_variant:data.selected_variant??null,message:data.message,page_url:data.page_url,status:'new'});if(error)throw new Error(error.message);return {ok:true};
});
