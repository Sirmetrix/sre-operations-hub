import { z } from 'zod';
const text = z.string().trim().max(10000);
const name = z.string().trim().min(1).max(200);
const nullable = text.nullable().optional();
const url = z.string().max(2000).refine(v => v.startsWith('https://') || (v.startsWith('/') && !v.startsWith('//')), 'Use an HTTPS or site image URL');
const urls = z.array(url).max(100);
const base = { id: z.string().uuid().optional(), sort_order: z.number().int().min(0).default(0) };
export const tableSchemas = {
 products: z.object({ ...base, name_en:name,name_hi:text.default(''),slug:name.regex(/^[a-z0-9-]+$/),description_en:nullable,description_hi:nullable,category_id:z.string().uuid().nullable().optional(),image_url:url.nullable().optional(),gallery_urls:urls.default([]),sizes:z.array(text).max(100).transform(v=>v.map(s=>s.trim()).filter(Boolean)).default([]),variants:z.array(text).max(100).transform(v=>v.map(s=>s.trim()).filter(Boolean)).default([]),specifications:z.array(z.object({label:name,value:name})).max(100).default([]),is_published:z.boolean().default(false),is_featured:z.boolean().default(false) }),
 categories:z.object({...base,name_en:name,name_hi:text.default(''),slug:name.regex(/^[a-z0-9-]+$/),category_type:z.enum(['product','project','general']).default('product'),description_en:nullable,description_hi:nullable,image_url:url.nullable().optional(),is_active:z.boolean().default(true)}),
 projects:z.object({...base,title_en:text.default(''),title_hi:text.default(''),slug:name.regex(/^[a-z0-9-]+$/),location:nullable,description_en:nullable,description_hi:nullable,completion_date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),category_id:z.string().uuid().nullable().optional(),cover_image:url.nullable().optional(),gallery_urls:urls.default([]),project_status:z.enum(['completed','ongoing']).default('completed'),is_published:z.boolean().default(false),is_featured:z.boolean().default(false),is_verified:z.boolean().default(false)}),
 reviews:z.object({...base,reviewer_name:name,rating:z.number().int().min(1).max(5),review_en:name,product_name:nullable,purchase_details:nullable,photo_paths:z.array(text).max(10).default([]),moderation_status:z.enum(['pending','approved','rejected']).default('pending'),is_verified:z.boolean().default(false),is_published:z.boolean().default(false)}),
 enquiries:z.object({id:base.id,customer_name:nullable,phone:nullable,product_name:nullable,selected_size:nullable,selected_variant:nullable,message:name,page_url:nullable,status:z.enum(['new','contacted','closed']).default('new')}),
 site_content:z.object({id:base.id,content_key:name,value_en:nullable,value_hi:nullable,is_published:z.boolean().default(true)}),
 media_library:z.object({id:base.id,name:name,folder:z.enum(['products','categories','projects','reviews','homepage','terracotta']),storage_path:name,url,mime_type:name,size_bytes:z.number().int().min(1).max(10485760)}),
};
export const tableName = z.enum(['products','categories','projects','reviews','enquiries','site_content','media_library']);
export const reviewSubmission = z.object({reviewer_name:name,rating:z.number().int().min(1).max(5),review_en:z.string().trim().min(5).max(4000),product_name:name,purchase_details:z.string().trim().max(1000).default('')}).strict();
export function validateRecord(table: keyof typeof tableSchemas, record: unknown) { return tableSchemas[table].parse(record); }
