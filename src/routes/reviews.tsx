import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { submitPhotoReview } from '@/lib/admin/functions';
import { reviewSubmission } from '@/lib/admin/schemas';
import { reviewPhotosSchema } from '@/lib/admin/review-photos';
import { ReviewList } from '@/components/site/ReviewList';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';

export const Route = createFileRoute('/reviews')({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: 'Customer Reviews | SHRII RAM ENTERPRISESZ' },
    { name: 'description', content: 'Genuine customer experiences with SRE materials. Submit your review and installation photographs for administrator approval.' },
    { property: 'og:title', content: 'Customer Reviews — SRE' },
    { property: 'og:description', content: 'Approved customer experiences, installation photographs and manually verified purchases.' },
    { property: 'og:type', content: 'website' }, { property: 'og:url', content: '/reviews' },
    { name: 'twitter:card', content: 'summary' },
  ], links: [{ rel: 'canonical', href: '/reviews' }] }),
  component: Reviews,
});

function Reviews() {
  const submit = useServerFn(submitPhotoReview);
  const { language } = useLanguage();
  const hi = language === 'hi';
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  useEffect(() => {
    const urls = photos.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, [photos]);

  return <div className="container-site py-32">
    <h1 className="text-4xl font-bold">{hi ? 'ग्राहकों की समीक्षाएँ' : 'Customer Reviews'}</h1>
    <div className="mt-10"><ReviewList /></div>
    <section className="mt-16 max-w-2xl">
      <h2 className="text-2xl font-bold">{hi ? 'अपना अनुभव साझा करें' : 'Share your experience'}</h2>
      <form className="mt-6 grid gap-4" onSubmit={async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const parsed = reviewSubmission.safeParse({ reviewer_name: fd.get('reviewer_name'), rating: Number(fd.get('rating')), review_en: fd.get('review_en'), product_name: fd.get('product_name'), purchase_details: fd.get('purchase_details') });
        if (!parsed.success) { setMessage(parsed.error.issues[0]?.message ?? 'Check your review'); return; }
        setBusy(true); setMessage('');
        try {
          const payload = new FormData();
          Object.entries(parsed.data).forEach(([key, value]) => payload.set(key, String(value)));
          photos.forEach(file => payload.append('photos', file));
          await submit({ data: payload });
          setMessage(hi ? 'धन्यवाद। आपकी समीक्षा और तस्वीरें व्यवस्थापक की स्वीकृति की प्रतीक्षा में हैं।' : 'Thank you. Your review and photographs are pending administrator approval.');
          form.reset(); setPhotos([]);
        } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to submit review'); }
        finally { setBusy(false); }
      }}>
        {[
          ['reviewer_name', hi ? 'ग्राहक का नाम' : 'Customer name'],
          ['product_name', hi ? 'खरीदा गया उत्पाद' : 'Product purchased'],
          ['purchase_details', hi ? 'खरीद का विवरण (वैकल्पिक)' : 'Purchase details (optional)'],
        ].map(([key, label]) => <label key={key} className="grid gap-2">{label}<input name={key} required={key !== 'purchase_details'} disabled={busy} maxLength={200} className="border border-input bg-card p-3" /></label>)}
        <label className="grid gap-2">{hi ? 'स्टार रेटिंग' : 'Star rating'}<select name="rating" disabled={busy} className="border border-input bg-card p-3">{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {hi ? 'स्टार' : 'stars'}</option>)}</select></label>
        <label className="grid gap-2">{hi ? 'आपकी समीक्षा' : 'Written review'}<textarea name="review_en" disabled={busy} required minLength={5} maxLength={4000} rows={4} className="border border-input bg-card p-3" /></label>
        <div>
          <label className="inline-flex cursor-pointer items-center gap-2 border border-border bg-card px-4 py-3">
            <ImagePlus className="size-5" />{hi ? 'स्थापना की तस्वीरें' : 'Installation photographs'}
            <input type="file" aria-label="Installation photographs" disabled={busy} accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={event => {
              const next = [...photos, ...Array.from(event.target.files ?? [])];
              const result = reviewPhotosSchema.safeParse(next.map(file => ({ type: file.type, size: file.size })));
              if (!result.success) setMessage(hi ? 'अधिकतम 3 JPEG, PNG या WebP तस्वीरें चुनें, प्रत्येक 5 MB तक।' : 'Choose up to 3 JPEG, PNG or WebP photographs, each up to 5 MB.');
              else { setPhotos(next); setMessage(''); }
              event.target.value = '';
            }} />
          </label>
          <p className="mt-2 text-sm text-muted-foreground">{hi ? 'अधिकतम 3 तस्वीरें · प्रत्येक 5 MB · स्वीकृति तक निजी' : 'Up to 3 photographs · 5 MB each · Private until approval'}</p>
          <div className="mt-3 flex flex-wrap gap-3">{photos.map((file, i) => <div key={`${file.name}-${i}`} className="relative w-28">
            {previews[i] && <img src={previews[i]} alt={file.name} className="aspect-square w-full object-contain bg-muted" />}
            <Button type="button" size="icon" variant="outline" className="absolute right-0 top-0" aria-label={`Remove photograph ${i + 1}`} disabled={busy} onClick={() => setPhotos(current => current.filter((_, index) => index !== i))}><X className="size-4" /></Button>
          </div>)}</div>
        </div>
        <Button type="submit" disabled={busy}>{busy ? (hi ? 'भेज रहे हैं…' : 'Submitting…') : (hi ? 'समीक्षा भेजें' : 'Submit review')}</Button>
        {message && <p role="status">{message}</p>}
      </form>
    </section>
  </div>;
}