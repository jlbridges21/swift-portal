import Image from "next/image";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { FEATURED_REVIEW, TESTIMONIALS, testimonialText, type Testimonial, type TestimonialExcerpt } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

/**
 * "What customers say": real, approved quotes from src/lib/testimonials.ts. Renders nothing while
 * the list is empty, so the page never shows a placeholder or an invented quote. `only` shows a
 * subset by customer name (quotes are never edited). The featured review (posted on G2) leads as a
 * wide card; `excerpt` swaps in its sentences about one topic (pricing, delivery, website).
 */
export function Testimonials({
  title = "What photographers say",
  only,
  excerpt,
}: {
  title?: string;
  only?: readonly string[];
  excerpt?: TestimonialExcerpt;
}) {
  const items = only ? TESTIMONIALS.filter((t) => only.includes(t.name)) : TESTIMONIALS;
  if (!items.length) return null;
  const featured = items.find((t) => t.source);
  const rest = items.filter((t) => t !== featured);
  return (
    <section className="border-b border-[#E2E8F0] bg-white" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="testimonials-title" className="text-center text-3xl font-semibold tracking-tight text-[#0F172A]">
          {title}
        </h2>
        {featured ? <FeaturedCard t={featured} excerpt={excerpt} className="mx-auto mt-10 max-w-4xl" /> : null}
        {rest.length ? (
          <ul
            className={cn(
              featured ? "mt-5" : "mt-10",
              "grid gap-5",
              rest.length === 1 ? "mx-auto max-w-2xl" : rest.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {rest.map((t) => (
              <li key={`${t.name}-${t.quote.slice(0, 24)}`}>
                <figure className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <Quote className="h-5 w-5 text-[#4F46E5]" aria-hidden />
                  <blockquote className="mt-3 flex-1 text-base leading-relaxed text-[#0F172A]">{t.quote}</blockquote>
                  <Attribution t={t} className="mt-5" />
                </figure>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

/** The featured review as a compact card, for pricing, sign-up and blog pages. */
export function ReviewCard({ excerpt, className }: { excerpt?: TestimonialExcerpt; className?: string }) {
  const t = FEATURED_REVIEW;
  if (!t) return null;
  return (
    <figure className={cn("rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left shadow-sm", className)}>
      <div className="flex items-center justify-between gap-3">
        <Stars rating={t.rating} />
        <SourceLink t={t} />
      </div>
      <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-[#0F172A]">&ldquo;{testimonialText(t, excerpt)}&rdquo;</blockquote>
      <Attribution t={t} className="mt-4" />
    </figure>
  );
}

/**
 * Social proof beside the sign-up and checkout choices: the featured review, then two short customer
 * quotes. Kept small so it never competes with the form.
 */
export function ReviewStack({ excerpt, className }: { excerpt?: TestimonialExcerpt; className?: string }) {
  const others = TESTIMONIALS.filter((t) => !t.source && t.quote.length <= 120).slice(0, 2);
  if (!FEATURED_REVIEW && !others.length) return null;
  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">What photographers say</p>
      <ReviewCard excerpt={excerpt} />
      {others.map((t) => (
        <figure key={t.name} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left">
          <blockquote className="text-sm leading-relaxed text-[#334155]">&ldquo;{t.quote}&rdquo;</blockquote>
          <Attribution t={t} className="mt-2" compact />
        </figure>
      ))}
    </div>
  );
}

function FeaturedCard({ t, excerpt, className }: { t: Testimonial; excerpt?: TestimonialExcerpt; className?: string }) {
  return (
    <figure className={cn("rounded-3xl border border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF] via-white to-white p-6 sm:p-8", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Stars rating={t.rating} />
        <SourceLink t={t} />
      </div>
      {t.headline ? <p className="mt-4 text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">&ldquo;{t.headline}&rdquo;</p> : null}
      <blockquote className="mt-3 text-base leading-relaxed text-[#1E293B] sm:text-lg">{testimonialText(t, excerpt)}</blockquote>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Attribution t={t} />
        {t.siteBuiltWithShootPortal && t.url ? (
          <a
            href={t.url}
            target="_blank"
            rel="noopener"
            className="mk-btn inline-flex items-center gap-1 text-sm font-semibold text-[#4F46E5] hover:underline"
            data-sp-cta="testimonial:customer_site"
          >
            {t.business ? `See ${t.business}’s website` : "See their website"}, built with ShootPortal
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </div>
    </figure>
  );
}

function Stars({ rating }: { rating?: number }) {
  if (!rating) return null;
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={cn("h-4 w-4", i < rating ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#CBD5E1]")} aria-hidden />
      ))}
    </span>
  );
}

function SourceLink({ t }: { t: Testimonial }) {
  if (!t.source) return null;
  return (
    <a
      href={t.source.url}
      target="_blank"
      rel="noopener"
      className="mk-btn inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline"
      data-sp-cta="testimonial:source"
    >
      Verified review on {t.source.name}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </a>
  );
}

function Attribution({ t, className, compact }: { t: Testimonial; className?: string; compact?: boolean }) {
  return (
    <figcaption className={cn("flex items-center gap-3", className)}>
      {t.image && !compact ? <Image src={t.image} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" /> : null}
      <span className={cn(compact && "flex flex-wrap items-baseline gap-x-1.5")}>
        <span className={cn("block font-semibold text-[#0F172A]", compact ? "text-xs" : "text-sm")}>
          {t.url && !t.business ? (
            <a href={t.url} target="_blank" rel="noopener" className="mk-btn hover:underline">
              {t.name}
            </a>
          ) : (
            t.name
          )}
        </span>
        <span className="block text-xs text-[#64748B]">
          {t.role}
          {t.business ? (
            <>
              {", "}
              {t.url ? (
                <a href={t.url} target="_blank" rel="noopener" className="mk-btn font-medium text-[#4F46E5] hover:underline">
                  {t.business}
                </a>
              ) : (
                t.business
              )}
            </>
          ) : null}
          {t.context ? ` · ${t.context}` : ""}
        </span>
      </span>
    </figcaption>
  );
}
