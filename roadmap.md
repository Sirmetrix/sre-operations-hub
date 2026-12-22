# SRE website completion

## Current request
- [ ] Reduce local Netlify image weight, cache repeat visits and make Product Studio category photos load immediately.
- [ ] Verify product/category/project add, edit, delete and photo controls; add admin customer-review photo uploads.
- [ ] Run focused admin/photo tests, all project tests, build and desktop/mobile browser checks.
- [ ] Live signed-in admin verification waits for an available administrator session; do not request or change credentials.
- [ ] Netlify redeployment remains the owner's action after the updated project is synced.

- [x] Refresh and verify the currently connected external Supabase configuration; preserve its account and credentials.
- [x] Submit a real private photo review and confirm it remains pending and hidden publicly.
- [ ] Remove the temporary review and its private test photograph after read-back verification.
- [ ] Add a dynamic sitemap using the current host so both the Netlify trial address and shriiramenterprisesz.com work without changing code.
- [x] Audit content-route metadata and sharing images.
- [ ] Verify the unified Product Studio, project portfolio, WhatsApp enquiries, Hindi content and desktop/mobile navigation.
- [x] Run all project tests and inspect the final build result.
- [ ] Signed-in administrator CRUD and moderation remain unverified because this user-managed Supabase project does not support sandbox sign-in; do not request credentials.
- [x] Keep owner alerts off and preserve enquiry recording.
- [x] Keep one Product Studio with all requested categories, variants and legacy redirects.
- [x] Preserve supplied project photographs exactly and leave unknown project details editable.
- [x] Keep review verification and approval administrator-only.

## Netlify image portability
- [x] Save all existing cloud-hosted public website originals into public/images and replace catalogue references.
- [x] Translate legacy database image URLs to local originals without database mutations or overriding future uploads.
- [x] Verify all 78 local image files; desktop/mobile studio and project galleries loaded with cloud image requests blocked; 46 tests passed and build OK.

## Admin review creation
- [x] Add review creation in Customer Reviews and a dashboard shortcut, with pending/unverified/unpublished defaults.
- [x] Editor interaction tests cover creation and explicit approval/publication; live signed-in save remains unverified without an admin session.
- [x] Add the one genuine review supplied in the Google screenshot (Krishna Choudhary, 5 stars); confirm it displays on homepage and /reviews without a verified badge.

## Final catalogue and homepage polish
- [ ] Replace numbered paver/cladding labels and unclear jali names with accurate shape-based product names; preserve catalogue specifications and original studio photos.
- [x] Improve homepage/category cover presentation separately from the raw in-studio photographs.
- [ ] Restore and verify the approved customer review on the homepage and Reviews page.
- [ ] Verify the renamed catalogue, covers, reviews, WhatsApp flow, mobile navigation, tests and final build.

## Uploaded catalogue correction
- [x] Crop original photographs from all 37 PDF pages; no generated replacements. Fixed clipped Square/Lotus crops after visual inspection.
- [x] Keep only PDF-listed catalogue products public, retaining removed records as admin drafts; 35 published products in seven families confirmed.
- [x] Show category tiles first; tapping Paver, Cover, Cladding or Terracotta opens its designs within /products.
- [x] Verify category navigation, product images, PDF specifications and tests on desktop/mobile; all 48 tests passed and build OK. Netlify redeployment remains the owner's action.

## Ten main product families
- [x] Show all ten requested families on homepage, navigation and Product Studio.
- [x] Generate ten local AI cover photos, preserving original design galleries.
- [x] Update connected database categories and existing product assignments for admin/public consistency.
- [x] Test family counts, original photos and desktop/mobile category navigation; 57 tests pass, build OK. Admin signed-in saving remains unverified without an available administrator session.

## Paver/cladding catalogue update (from ch7nces/sre-operations-hub)
- [x] Port the 16 paver, 7 cladding brick and terracotta jali cover asset references into `src/assets/catalog/` and add the 23 designs to the bundled catalogue (`src/lib/catalog-updates.ts`), preserving all existing features and entries.
- [ ] Upload the actual new catalogue photographs to this project (Lovable editor or Admin > Product Studio) and replace each entry's local fallback photograph; the ported asset references belong to the other Lovable project and do not resolve on Netlify.
- [ ] Confirm the 16 paver design names and sizes from the supplied PDF, and sync the new designs into the database-backed public catalogue through Admin.
- [ ] Verify the catalogue and language switch on desktop and mobile after the photo upload.
