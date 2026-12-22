import { useConfiguredWhatsApp } from "@/hooks/use-configured-whatsapp";

import { motion } from "framer-motion";
import {
  Award,
  BadgeIndianRupee,
  Boxes,
  Hammer,
  Eye,
  Headset,
  MapPin,
  Navigation,
  MessageSquareQuote,
} from "lucide-react";
import { yardStorefront as yard } from "@/lib/images";
import { terracottaJaliStock as jali } from "@/lib/images";
import { SITE, WA } from "@/lib/site";
import { Counter } from "./Counter";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal, ImageReveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "@/lib/i18n";
import { ReviewList } from "./ReviewList";

const FEATURE_ICONS = [
  Award,
  BadgeIndianRupee,
  Boxes,
  Hammer,
  Eye,
  Headset,
];

export function Stats() {
  const { t } = useLanguage();

  const items = [
    { n: <Counter to={SITE.ownerExperienceYears} suffix="+" />, l: t.shared.yearsExperience },
    { n: <Counter to={SITE.sites} suffix="+" />, l: t.shared.completedSites },
    { n: <Counter to={10} />, l: t.shared.productCategories },
    { n: "W+R", l: t.shared.wholesaleRetail },
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal
            key={i}
            delay={i * 0.08}
            className="border-border py-12 pr-4 even:pl-6 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:even:pl-8"
          >
            <p className="font-display text-5xl font-extrabold text-primary md:text-6xl">
              {item.n}
            </p>
            <p className="mt-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {item.l}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export const FEATURES = [
  { icon: Award, t: "Premium Quality", d: "Carefully selected materials that meet the standards your project deserves." },
  { icon: BadgeIndianRupee, t: "Competitive Prices", d: "Fair, market-aligned rates with the best quotation for your quantity." },
  { icon: Boxes, t: "Wholesale & Retail Supply", d: "From a single home to large sites — we supply the quantity you need." },
  { icon: Hammer, t: "Expert Installation Services", d: "Skilled installation support so materials perform as intended." },
  { icon: Eye, t: "Live Product Display Yard", d: "See, touch and compare materials in person at Rau, Indore." },
  { icon: Headset, t: "Experienced Business Support", d: "Guidance backed by our owner's 12+ years of industry experience, to help you choose the right material." },
];

export function WhyChoose({ asH1 = false }: { asH1?: boolean }) {
  const { t } = useLanguage();

  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading
            light
            as={asH1 ? "h1" : "h2"}
            eyebrow={t.shared.whyEyebrow}
            title={t.shared.whyTitle}
          />
          <Reveal>
            <p className="font-serif text-2xl italic leading-snug text-sandstone md:text-3xl">
              {t.shared.qualityQuote}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {t.shared.features.map((feature, i) => {
            const Icon = FEATURE_ICONS[i] ?? Award;

            return (
              <Reveal
                key={feature.title}
                delay={(i % 3) * 0.08}
                className="group bg-ink p-8 transition-colors duration-500 hover:bg-slate md:p-10"
              >
                <Icon className="size-9 text-gold transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
                <h3 className="mt-6 text-xl font-semibold text-ink-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {feature.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DisplayYard({ withForm = true }: { withForm?: boolean }) {
  const wa = useConfiguredWhatsApp();
  const { t } = useLanguage();

  return (
    <section className="py-24 md:py-32" id="visit">
      <div className="container-site grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow={t.shared.displayEyebrow}
            title={t.shared.displayTitle}
            intro={t.shared.displayIntro}
          />

          <div className="mt-8 grid grid-cols-2 gap-3">
            <ImageReveal
              src={yard.url}
              alt="Shrii Ram Enterprisesz showroom front on A.B. Road, Rau"
              className="aspect-[4/5]"
            />
            <ImageReveal
              src={jali.url}
              alt="Terracotta jali stock at the display yard"
              className="mt-10 aspect-[4/5]"
            />
          </div>

          <div className="mt-8 flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            <p className="font-medium">{SITE.fullAddress}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-semibold text-ink-foreground hover:bg-primary"
            >
              <Navigation className="size-4" />
              {t.shared.directions}
            </a>

            <a
              href={wa.visit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-foreground px-6 py-3.5 font-semibold hover:bg-foreground hover:text-background"
            >
              <WhatsAppIcon className="size-4" />
              {t.shared.scheduleWhatsApp}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="aspect-[4/3] overflow-hidden border border-border">
            <iframe
              title="Map to Shrii Ram Enterprisesz"
              src={SITE.mapsEmbed}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {withForm && (
            <div className="border border-border bg-card p-6 md:p-8">
              <h3 className="text-2xl font-bold">{t.shared.planVisit}</h3>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">
                {t.shared.planVisitDescription}
              </p>
              <EnquiryForm kind="visit" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function QuickActions() {
  const wa = useConfiguredWhatsApp();
  const { t } = useLanguage();

  const actions = [
    { ...(t.shared.quickActions[0] ?? { title: "Catalogue", description: "Product catalogue" }), href: `https://wa.me/c/${wa.number}` },
    { ...(t.shared.quickActions[1] ?? { title: "Price", description: "Request a quotation" }), href: wa.price },
    { ...(t.shared.quickActions[2] ?? { title: "Visit", description: "Visit our display yard" }), href: wa.visit },
  ];

  return (
    <div className="grid gap-px bg-border sm:grid-cols-3">
      {actions.map((action, i) => (
        <motion.a
          key={action.title}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -4 }}
          className="group flex flex-col gap-3 bg-card p-7"
        >
          <span className="flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-[0.25em] text-primary">
              0{i + 1} — {action.title.toUpperCase()}
            </span>
            <WhatsAppIcon className="size-5 text-whatsapp" />
          </span>
          <span className="text-muted-foreground">{action.description}</span>
        </motion.a>
      ))}
    </div>
  );
}

/** Real testimonials only. Add approved quotes here; until then an honest invitation is shown. */
export const TESTIMONIALS: { quote: string; name: string; place: string }[] = [];

export function Testimonials() {
 const { t } = useLanguage();
 return <section id="customer-reviews" className="bg-secondary py-24 md:py-28"><div className="container-site"><SectionHeading center eyebrow={t.shared.clientVoices} title={t.shared.trustTitle}/><div className="mt-12"><ReviewList /></div></div></section>;
}
