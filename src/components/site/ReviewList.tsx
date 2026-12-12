import { Link } from '@tanstack/react-router';
import { BadgeCheck, Star } from 'lucide-react';
import { useSiteData } from '@/lib/site-data';
import { useLanguage } from '@/lib/i18n';

export function ReviewList() {
  const data = useSiteData();
  const { language } = useLanguage();
  const hi = language === 'hi';

  if (!data) {
    return <p className="border border-border bg-card p-6 text-sm text-muted-foreground" role="status">{hi ? 'स्वीकृत ग्राहक समीक्षाएँ लोड हो रही हैं…' : 'Loading approved customer reviews…'}</p>;
  }

  if (data.reviews.length === 0) {
    return <div className="border border-border bg-card p-6"><p className="text-muted-foreground">{hi ? 'स्वीकृत ग्राहक समीक्षाएँ जल्द यहाँ दिखेंगी।' : 'Approved customer reviews will appear here.'}</p><Link to="/reviews" className="mt-4 inline-block font-semibold text-primary">{hi ? 'अपना अनुभव साझा करें →' : 'Share your experience →'}</Link></div>;
  }

  return <>
    <div className="grid gap-5 md:grid-cols-3">
      {data.reviews.map(review => <figure key={review.id} className="flex h-full flex-col border border-border bg-card p-6 shadow-sm">
        <div className="flex gap-1 text-primary" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, index) => <Star key={index} className="size-4 fill-current" />)}</div>
        <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{review.review_en}”</blockquote>
        {review.photo_urls.length > 0 && <div className="mt-4 grid grid-cols-3 gap-2">{review.photo_urls.map((url, index) => <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open installation photograph ${index + 1}`}><img src={url} alt={`Installation photograph ${index + 1} by ${review.reviewer_name}`} loading="lazy" className="aspect-square w-full bg-muted object-contain" /></a>)}</div>}
        <figcaption className="mt-6 border-t border-border pt-5 font-semibold">
          {review.reviewer_name}
          {review.is_verified && <span className="mt-2 flex items-center gap-1 text-xs text-whatsapp"><BadgeCheck className="size-4" />{hi ? 'सत्यापित ग्राहक' : 'Verified Customer'}</span>}
        </figcaption>
        {review.product_name && <p className="mt-2 text-sm text-muted-foreground">{review.product_name}</p>}
      </figure>)}
    </div>
    <Link to="/reviews" className="mt-8 inline-block font-semibold text-primary">{hi ? 'ग्राहकों की समीक्षाएँ और अपना अनुभव साझा करें →' : 'Customer reviews & share your experience →'}</Link>
  </>;
}
