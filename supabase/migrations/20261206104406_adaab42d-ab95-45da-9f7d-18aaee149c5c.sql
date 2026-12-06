INSERT INTO public.categories(name_en,name_hi,slug,category_type,sort_order) VALUES ('AAC Blocks','','aac-blocks','product',0),('Cover Blocks','','cover-blocks','product',1),('Paver Blocks','','paver-blocks','product',2),('Footing Blocks','','footing-blocks','product',3),('Round Products','','round-products','product',4),('Terracotta Products','','terracotta-products','product',5),('Roofing Tiles','','roofing-tiles','product',6),('Other Products','','other-products','product',7),('Terracotta Installation','','terracotta-installation','project',8) ON CONFLICT(slug) DO NOTHING;
INSERT INTO public.products(slug,name_en,name_hi,category_id,image_url,sizes,variants,is_published,is_featured,sort_order) SELECT v.slug,v.name,'',c.id,v.image,v.sizes,v.variants,true,true,v.ord FROM (VALUES
('aac-blocks','AAC Blocks','AAC Blocks','/images/products/aac-blocks/aac-blocks.jpg',ARRAY['24 x 8 x 4 inches','24 x 8 x 6 inches','24 x 8 x 8 inches'],ARRAY[]::text[],0),
('terracotta-jali','Terracotta Jali','Terracotta Products','/images/products/terracotta-jali/terracotta-jali-stock.jpg',ARRAY['8 x 8 x 2.5 inches'],ARRAY[]::text[],1),
('cladding-bricks','Cladding Bricks','Other Products','/images/products/cladding-bricks/cladding-bricks.jpg',ARRAY[]::text[],ARRAY[]::text[],2),
('paver-blocks','Paver Blocks','Paver Blocks','/images/products/paver-blocks/paver-blocks-hexagon-footpath.jpg',ARRAY['9 x 3 inches'],ARRAY[]::text[],3),
('red-bricks','Red Bricks','Other Products','/images/products/red-bricks/red-bricks.jpg',ARRAY[]::text[],ARRAY[]::text[],4),
('fly-ash-bricks','Fly Ash Bricks','Other Products','/images/products/fly-ash-bricks/fly-ash-bricks.jpg',ARRAY[]::text[],ARRAY[]::text[],5),
('cover-blocks','Cover Blocks','Cover Blocks','/images/products/cover-blocks/cover-blocks.jpg',ARRAY[]::text[],ARRAY[]::text[],6),
('roofing-tiles','Roofing Tiles (Kavelu)','Roofing Tiles','/images/products/roofing-tiles/roofing-tiles-kavelu.jpg',ARRAY[]::text[],ARRAY[]::text[],7),
('aggregates','Aggregates','Other Products','/images/products/aggregates/aggregates.jpg',ARRAY[]::text[],ARRAY[]::text[],8),
('construction-adhesives','Construction Adhesives','Other Products','/images/products/adhesives/construction-adhesives.jpg',ARRAY[]::text[],ARRAY[]::text[],9),
('footing-blocks','Footing Blocks','Footing Blocks','/__l5e/assets-v1/c63e8b68-3b33-45b6-ab13-bcc8fac42d03/footing-block-reference.jpeg',ARRAY['50 mm','75 mm','100 mm'],ARRAY[]::text[],10),
('round-cover-blocks','Round Cover Blocks','Round Products','/__l5e/assets-v1/4ba26e0d-f26f-4699-86c2-8752f7239677/round-cover-block.jpeg',ARRAY['25 mm','50 mm','75 mm','100 mm'],ARRAY[]::text[],11),
('cover-block-grades','Concrete Cover Blocks — Sizes & Grades','Cover Blocks','/__l5e/assets-v1/aec8ba01-584c-4770-90a6-148bde1a72f2/cover-block-grades.jpeg',ARRAY['20 mm','25 mm'],ARRAY['Small','Medium','Heavy'],12)
) AS v(slug,name,category,image,sizes,variants,ord) JOIN public.categories c ON c.name_en=v.category AND c.category_type='product' ON CONFLICT(slug) DO NOTHING;
INSERT INTO public.products(slug,name_en,name_hi,category_id,image_url,sizes,specifications,is_published,sort_order,description_en)
SELECT v.slug,v.name,'',c.id,'/__l5e/assets-v1/'||v.asset||'/'||v.slug||'-catalogue.jpg',ARRAY[v.dimensions],jsonb_build_array(jsonb_build_object('label','Dimensions','value',v.dimensions),jsonb_build_object('label','Weight','value',v.weight),jsonb_build_object('label','Pieces per 100 sq ft','value',v.qty),jsonb_build_object('label','Catalogue source','value','ROOFING TILES.pdf — page '||v.page)),true,20+v.ord,'Original product from the supplied roofing catalogue.' FROM (VALUES
('double-bamboo','Double Bamboo','5d8bf5d2-19d7-444b-b0af-cdd126df39d0','9 x 3 inches','400 g','535',1,0),
('rajwadi-bamboo','Rajwadi Bamboo','62c62347-24e9-4d80-84c3-0360cdad6b34','9 x 3 inches','400 g','540',1,1),
('rope-bamboo','Rope Bamboo','bd6340a5-6624-4e46-9da3-7ca526ee5ca0','9 x 3 inches','400 g','540',1,2),
('silver-bamboo','Silver Bamboo','411131cc-18fc-42e2-a607-c7a5cb2083ca','8 x 4 inches','450 g','450',1,3),
('mine-white-house','Mine White House','226781ea-9dfb-494f-b320-cb4e55e94aaf','8 x 4 inches','400 g','450',1,4),
('m-channel','M Channel','56e47fb8-7a8e-4585-8ebc-c8619d3a6c3f','8 x 4 inches','450 g','450',1,5),
('round-channel','Round Channel','c60014c9-5749-44ff-809a-e294d1f65fe5','8 x 4 inches','400 g','450',2,6),
('rajwadi-channel-8x4','Rajwadi Channel (8 x 4)','c7f7e18e-7f95-457c-a8dc-312bb292b9b1','8 x 4 inches','450 g','450',2,7),
('plain-bricks','Plain Bricks (Tikhi Dhar Patti)','949e042d-6ee7-42bb-9d83-71ad6e92de36','9 x 3 inches','400 g','540',2,8),
('grove-bricks','Grove Bricks (Midhi Dhar Patti)','708a2712-e556-48d3-b74f-85c7dffb52ce','9 x 3 inches','400 g','540',2,9),
('ridge','Ridge','1a28f07a-7dfc-404d-b5de-8a2d4699907d','8 x 4 inches','500 g','175',3,10),
('medium-taylor','Medium Taylor','c38f3eab-f378-4fda-ab8e-e300b4c9262c','9 x 7 inches','800 g','300',3,11),
('mini-taylor','Mini Taylor','0503164d-5bd1-4252-9cb1-819ec9dc5a1d','7 x 5 inches','400 g','625',3,12),
('roofing-tiles-8x5','Roofing Tiles (8 x 5)','39e9224e-6aa6-4965-ad77-f9a01ae083be','8 x 5 inches','500 g','500',3,13),
('rajwadi-channel-8x5','Rajwadi Channel (8 x 5)','1d2d77d5-6159-44d0-8dec-63e18806c0b0','8 x 5 inches','550 g','360',3,14),
('royal-channel','Royal Channel','c816de53-6787-4425-9f57-0863010c4dfd','8 x 5 inches','550 g','360',3,15),
('triple-rajwadi-channel','Triple Rajwadi Channel','46848ef4-b3a9-47f1-af3c-4981c4ec6661','8 x 5.5 inches','550 g','360',4,16),
('triple-m-channel','Triple M Channel','c6b88119-65a2-4b19-91e8-fdab628b6fa0','8 x 5 inches','550 g','360',4,17),
('triple-royale-channel','Triple Royale Channel','27fbc0f9-15f5-4707-81cb-3a4e144c70c4','8 x 5 inches','650 g','360',4,18),
('big-white-house','Big White House W/O Plate','ba7ad1f4-38fd-4e3d-aafe-f0d762cf33d3','7 x 6 inches','600 g','320',4,19),
('roofing-tiles-15x9','Roofing Tiles (15 x 9)','5b84b50a-7874-480d-a73e-d3754a63ced0','15 x 9 inches','2.000 kg','145',5,20),
('roofing-ridge','Roofing Ridge','bc210086-5388-4183-b3e8-655f2d2a5724','15 x 9 inches','2.500 kg','100',5,21)
) AS v(slug,name,asset,dimensions,weight,qty,page,ord) JOIN public.categories c ON c.slug='roofing-tiles' AND c.category_type='product' ON CONFLICT(slug) DO NOTHING;
INSERT INTO public.site_content(content_key,value_en,value_hi,is_published) VALUES ('hero_heading','Building better spaces.\nOne quality material\nat a time.',null,true),('hero_description','Discover premium construction materials backed by 12+ years of industry experience. From AAC blocks to architectural jalis, we bring quality, reliability and value to every project.',null,true),('hero_image','/images/hero/hero-facade.jpg',null,true),('about_heading','Quality you can trust. Experience you can rely on.',null,true),('about_description','supplies construction materials for homes, commercial buildings and infrastructure requirements across Indore.',null,true),('whatsapp_number','919993518555',null,true),('contact_phone','+919993518555',null,true),('contact_address','17, Orawala Complex, A.B. Road, Rau, Indore, Madhya Pradesh 453331',null,true),('footer_content','Premium construction materials supplier in Rau, Indore. Wholesale, retail and expert installation.',null,true) ON CONFLICT(content_key) DO NOTHING;