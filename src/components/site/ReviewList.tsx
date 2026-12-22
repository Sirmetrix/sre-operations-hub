import { Link } from '@tanstack/react-router';
import { BadgeCheck, Star } from 'lucide-react';
import { useSiteData } from '@/lib/site-data';
import { useLanguage } from '@/lib/i18n';
import { GOOGLE_MAPS_URL } from '@/lib/google-reviews';

export function ReviewList() {
  const data = useSiteData();
  const { language } = useLanguage();
  const hi = language === 'hi';

  if (!data) {
    return <p className="border border-border bg-card p-6 text-sm text-muted-foreground" role="status">{hi ? 'स्वीकृत ग्राहक समीक्षाएँ लोड हो रही हैं…' : 'Loading approved customer reviews…'}</p>;
  }

  const google = data.googleReviews;

  return <>
    {google?.rating != null && <p className="mb-6 text-sm text-muted-foreground">
      <span className="font-semibold text-foreground">Google rating: {google.rating.toFixed(1)} ★</span>
      {google.userRatingCount != null && <> · {google.userRatingCount} {hi ? 'Google समीक्षाएँ' : 'Google reviews'}</>}
      {' · '}<a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">{hi ? 'Google Maps पर देखें' : 'View on Google Maps'}</a>
    </p>}
    {data.reviews.length === 0
      ? <div className="border border-border bg-card p-6"><p className="text-muted-foreground">{hi ? 'स्वीकृत ग्राहक समीक्षाएँ जल्द यहाँ दिखेंगी।' : 'Approved customer reviews will appear here.'}</p></div>
      : <div className="grid gap-5 md:grid-cols-3">
        {data.reviews.map(review => <figure key={review.id} className="flex h-full flex-col border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1 text-primary" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, index) => <Star key={index} className="size-4 fill-current" />)}</div>
            {review.source === 'google'
              ? <span className="border border-primary/40 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">Google review</span>
              : <span className="border border-border px-2 py-0.5 text-xs font-semibold text-muted-foreground">{hi ? 'वेबसाइट समीक्षा' : 'Website review'}</span>}
          </div>
          <blockquote className="mt-4 flex-1 text-lg leading-relaxed">{review.text ? <>“{review.text}”</> : <span className="text-muted-foreground">{hi ? 'Google par 5-star rating di' : 'Gave a 5-star rating on Google'}</span>}</blockquote>
          {review.photoUrls.length > 0 && <div className="mt-4 grid grid-cols-3 gap-2">{review.photoUrls.map((url, index) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open installation photograph ${index + 1}`}><img src={url} alt={`Installation photograph ${index + 1} by ${review.author}`} loading="lazy" className="aspect-square w-full bg-muted object-contain" /></a>)}</div>}
          <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5 font-semibold">
            {review.authorPhotoUrl && <img src={review.authorPhotoUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-9 rounded-full object-cover" />}
            <span>{review.author}
              {review.isVerified && <span className="mt-1 flex items-center gap-1 text-xs text-whatsapp"><BadgeCheck className="size-4" />{hi ? 'सत्यापित ग्राहक' : 'Verified Customer'}</span>}
            </span>
          </figcaption>
          {(review.relativeTime || review.date) && <p className="mt-2 text-sm text-muted-foreground">{review.relativeTime ?? new Date(review.date as string).toLocaleDateString(hi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
          {review.productName && <p className="mt-2 text-sm text-muted-foreground">{review.productName}</p>}
          {review.source === 'google' && <a href={review.googleMapsUri ?? GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-semibold text-primary">{hi ? 'Google पर समीक्षा देखें →' : 'See this review on Google →'}</a>}
        </figure>)}
      </div>}
    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
      <Link to="/reviews" className="font-semibold text-primary">{hi ? 'ग्राहकों की समीक्षाएँ और अपना अनुभव साझा करें →' : 'Customer reviews & share your experience →'}</Link>
      <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">{hi ? 'Google पर समीक्षा लिखें →' : 'Write a review on Google →'}</a>
    </div>
  </>;
}
