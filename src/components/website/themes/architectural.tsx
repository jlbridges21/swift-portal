"use client";

/**
 * Architectural — warm, composed, editorial. Ivory and sand neutrals, a contemporary serif with
 * italic emphasis over a clean sans, framed photography with captions, thin hairlines and
 * understated controls. The accent is used sparingly (index numbers, hover rules).
 */

import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { SiteFaqItem, SitePortfolioProject, SiteService, SiteView } from "@/lib/website/view";
import { areaHoverProps, FaqAccordion, projectAreaLink, type FaqSkin } from "@/components/website/site-local-shared";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { homeAreas } from "@/components/website/site-areas-section";
import { cn } from "@/lib/utils";
import { SITE_SECTION_SCROLL_MT, SITE_THEMES, SiteImg, SiteLink, SocialIcon, initials } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import {
  HeroMedia,
  PROJECT_SECTION_IDS,
  ProjectFilms,
  ProjectMetaLinks,
  ProjectLightbox,
  contactRows,
  galleryRows,
  orientation,
  pad2,
  spanRows,
  splitTail,
  usePortfolioFilter,
  useProjectGallery,
  useSlides,
  GoogleReviewsLink,
} from "@/components/website/site-shared";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.architectural;
export const SERIF = { fontFamily: theme.displayFont } as const;

/** Serif headline whose closing words are set in italic — the template's signature emphasis. */
export function Headline({ as: Tag = "h2", text, className, tailWords }: { as?: "h1" | "h2" | "h3" | "p"; text: string; className?: string; tailWords?: number }) {
  const words = text.trim().split(/\s+/).length;
  const [head, tail] = splitTail(text, tailWords ?? (words >= 7 ? 2 : 1));
  return (
    // Default leading goes last: tailwind-merge drops a leading-* that precedes a text-[size].
    <Tag className={cn(theme.display, "text-balance break-words", className, !/\bleading-/.test(className ?? "") && "leading-[0.98]")} style={SERIF}>
      {head ? <>{head} </> : null}
      <em className="italic">{tail}</em>
    </Tag>
  );
}

export function sizeFor(text: string, sizes: [string, string, string]): string {
  const n = text.length;
  return n <= 32 ? sizes[0] : n <= 60 ? sizes[1] : sizes[2];
}

/** "(01) Label ———" section marker. */
export function Marker({ index, children, className }: { index?: number; children: ReactNode; className?: string }) {
  return (
    <div className={cn(theme.eyebrow, "flex items-center gap-4 text-[#2A2622]/60", className)}>
      {index != null ? <span className="text-[var(--site-accent)]">({pad2(index)})</span> : null}
      <span>{children}</span>
      <span className="h-px min-w-8 flex-1 bg-[#2A2622]/15" aria-hidden />
    </div>
  );
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SiteLink href={href} className={cn(theme.btnGhost, "h-auto py-1.5", className)}>
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover/btn:translate-x-1" />
    </SiteLink>
  );
}

/** Line-drawn fallback when there's no hero photography: an elevation grid, never stock imagery. */
export function DrawnFallback({ view }: { view: SiteView }) {
  return (
    <div className="absolute inset-0 bg-[#E6DDCE]">
      <svg className="absolute inset-0 h-full w-full text-[#2A2622]/[0.12]" preserveAspectRatio="none" viewBox="0 0 1200 600" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`v${i}`} x1={i * 120} y1="0" x2={i * 120} y2="600" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 120} x2="1200" y2={i * 120} />
          ))}
          <circle cx="840" cy="360" r="240" />
          <line x1="0" y1="600" x2="1200" y2="0" />
        </g>
      </svg>
      <span className="absolute bottom-[8%] left-[6%] text-[22cqw] leading-[0.8] italic text-[#2A2622]/15 @4xl:text-[13cqw]" style={SERIF} aria-hidden>
        {initials(view.business.name)}
      </span>
      <span className="absolute top-[8%] right-[6%] h-3 w-3 rounded-full bg-[var(--site-accent)]" aria-hidden />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

function Hero({ view }: { view: SiteView }) {
  const h = view.hero.headline;
  const place = view.business.addressLines[view.business.addressLines.length - 1] ?? "";
  return (
    <section className="relative">
      <div className="absolute inset-x-0 bottom-0 -z-0 h-[38%] bg-[#EAE2D5]" aria-hidden />
      <div className={cn(theme.container, "relative pt-12 pb-16 @3xl:pt-20 @3xl:pb-24")}>
        <div className="grid gap-8 @4xl:grid-cols-12 @4xl:items-end">
          <div className="min-w-0 @4xl:col-span-8">
            <Marker className="site-rise">{view.hero.eyebrow}</Marker>
            <Headline
              as="h1"
              text={h}
              className={cn("site-rise-2 mt-8", sizeFor(h, ["text-[3.3rem] @3xl:text-[6rem] @6xl:text-[7.2rem]", "text-[2.8rem] @3xl:text-[4.6rem] @6xl:text-[5.6rem]", "text-[2.4rem] @3xl:text-[3.8rem] @6xl:text-[4.4rem]"]))}
            />
          </div>
          <div className="site-rise-3 flex flex-wrap items-center gap-x-8 gap-y-4 @4xl:col-span-4 @4xl:justify-end @4xl:pb-3">
            <SiteLink href={view.links.request} className={theme.btnPrimary}>
              {view.cta.label}
            </SiteLink>
            {view.portfolio.length ? <TextLink href="/portfolio">View portfolio</TextLink> : null}
          </div>
        </div>
        <figure className="mt-12 @3xl:mt-16">
          <div className="site-unveil relative aspect-[4/3] overflow-hidden bg-[#E6DDCE] @3xl:aspect-[16/9] @6xl:aspect-[2.05/1]">
            <HeroMedia view={view} imgClassName="site-hero-zoom" fallback={<DrawnFallback view={view} />} />
          </div>
          <figcaption className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[12px] tracking-[0.04em] text-[#2A2622]/60">
            <span>
              <span className="italic" style={SERIF}>
                Fig. 01
              </span>{" "}
              — {view.business.name}
            </span>
            {place ? <span>{place}</span> : null}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Statement({ view, index }: { view: SiteView; index: number }) {
  if (!view.hero.intro) return null;
  return (
    <section className="bg-[#EAE2D5]">
      <div className={cn(theme.container, "grid gap-8 pb-20 @3xl:pb-28 @4xl:grid-cols-12")}>
        <div className="@4xl:col-span-3">
          <Marker index={index}>Introduction</Marker>
        </div>
        <div className="@4xl:col-span-8 @4xl:col-start-5">
          <p className="site-reveal text-balance text-[1.8rem] leading-[1.22] tracking-[-0.01em] @3xl:text-[2.5rem]" style={SERIF}>
            {view.hero.intro}
          </p>
          {view.about ? <TextLink href="/about" className="mt-10">About us</TextLink> : null}
        </div>
      </div>
    </section>
  );
}

export function FramedCover({ p, aspect, sizes = "medium", className }: { p: SitePortfolioProject; aspect: string; sizes?: "medium" | "large"; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#E6DDCE]", aspect, className)}>
      {p.cover ? (
        <SiteImg
          src={sizes === "large" ? p.cover.url : p.cover.mediumUrl}
          alt={p.cover.alt}
          className="site-reveal-unveil absolute inset-0 h-full w-full object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.025]"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-[5rem] italic text-[#2A2622]/15" style={SERIF} aria-hidden>
          {initials(p.title)}
        </span>
      )}
    </div>
  );
}

export function Caption({ p, index, size = "md" }: { p: SitePortfolioProject; index?: number; size?: "md" | "lg" }) {
  return (
    <div className="min-w-0">
      <p className={cn(theme.eyebrow, "flex flex-wrap gap-x-3 text-[#2A2622]/55")}>
        {index != null ? <span className="text-[var(--site-accent)]">{pad2(index)}</span> : null}
        {p.category ? <span className="break-words">{p.category}</span> : null}
      </p>
      <h3
        className={cn("mt-3 break-words leading-[1.05] tracking-[-0.01em] transition-[font-style] group-hover:italic", size === "lg" ? "text-[2.2rem] @3xl:text-[2.9rem]" : "text-[1.7rem] @3xl:text-[2rem]")}
        style={SERIF}
      >
        {p.title}
      </h3>
    </div>
  );
}

/** Alternating image/text spreads for the lead projects, then a balanced row for the rest. */
function FeaturedSpreads({ items }: { items: SitePortfolioProject[] }) {
  const lead = items.slice(0, 3);
  const rest = items.slice(3, 6);
  return (
    <div className="space-y-20 @3xl:space-y-28">
      {lead.map((p, i) => {
        const reverse = i % 2 === 1;
        const portrait = orientation(p.cover) === "portrait";
        return (
          <SiteLink key={p.slug} href={`/portfolio/${p.slug}`} className="group grid gap-8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-8 focus-visible:ring-offset-[#F4EFE7] @4xl:grid-cols-12 @4xl:items-center @4xl:gap-10">
            <div
              className={cn(
                portrait ? "@4xl:col-span-5" : "@4xl:col-span-7",
                reverse ? (portrait ? "@4xl:col-start-8" : "@4xl:col-start-6") : "@4xl:col-start-1",
                "@4xl:row-start-1"
              )}
            >
              <FramedCover p={p} aspect={portrait ? "aspect-[4/5]" : "aspect-[4/3]"} />
            </div>
            <div className={cn("@4xl:row-start-1", reverse ? "@4xl:col-span-4 @4xl:col-start-1" : portrait ? "@4xl:col-span-5 @4xl:col-start-7" : "@4xl:col-span-4 @4xl:col-start-9")}>
              <Caption p={p} index={i + 1} size="lg" />
              {p.description ? <p className="mt-5 line-clamp-4 text-[16px] leading-relaxed text-[#2A2622]/70">{p.description}</p> : null}
              <span className="mt-7 inline-flex items-center gap-2 border-b border-[#2A2622]/30 pb-1 text-[13px] font-medium tracking-[0.04em] transition group-hover:border-[var(--site-accent)]">
                {p.buttonLabel || "View project"} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </div>
          </SiteLink>
        );
      })}
      {rest.length ? (
        <div className={cn("grid gap-x-8 gap-y-14 border-t border-[#2A2622]/15 pt-14", rest.length === 1 ? "@4xl:grid-cols-2" : rest.length === 2 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-3")}>
          {rest.map((p, i) => (
            <SiteLink key={p.slug} href={`/portfolio/${p.slug}`} className={cn("group block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-8 focus-visible:ring-offset-[#F4EFE7]", rest.length === 1 && "@4xl:col-start-2")}>
              <FramedCover p={p} aspect="aspect-[4/3]" />
              <div className="mt-5">
                <Caption p={p} index={i + 4} />
              </div>
            </SiteLink>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ServiceList({ view, services, full = false }: { view: SiteView; services: SiteService[]; full?: boolean }) {
  return (
    <ul className="border-b border-[#2A2622]/15">
      {services.map((s, i) => (
        <li key={s.id} className="site-reveal group border-t border-[#2A2622]/15 py-8 @3xl:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h3 className="flex min-w-0 items-baseline gap-4 text-[1.75rem] leading-[1.1] tracking-[-0.01em] @3xl:text-[2.2rem]" style={SERIF}>
              <span className="text-[13px] tracking-[0.1em] text-[var(--site-accent)]" style={{ fontFamily: theme.bodyFont }}>
                {pad2(i + 1)}
              </span>
              <span className="break-words transition group-hover:italic">{s.name}</span>
            </h3>
            {s.priceLabel ? <p className={cn(theme.eyebrow, "text-[#2A2622]/80")}>{s.priceLabel}</p> : null}
          </div>
          {s.description ? <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#2A2622]/70 @3xl:pl-10">{s.description}</p> : null}
          {s.includes.length && (full || services.length <= 5) ? (
            <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-[14px] text-[#2A2622]/65 @3xl:pl-10">
              {s.includes.map((inc, j) => (
                <li key={inc}>
                  {inc}
                  {j < s.includes.length - 1 ? <span className="pl-2 text-[#2A2622]/30">·</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-5 @3xl:pl-10">
            <TextLink href={view.links.request}>Enquire</TextLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Testimonials({ view, index }: { view: SiteView; index: number }) {
  const items = view.testimonials;
  const { index: at, go } = useSlides(items.length);
  const google = view.googleReviewsUrl;
  const googleLink = google ? <GoogleReviewsLink href={google} className="border-b border-[#2A2622]/40 pb-1 text-[14px] tracking-[0.04em] text-[#2A2622] transition hover:border-[#2A2622] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]" /> : null;
  if (!items.length) {
    if (!googleLink) return null;
    return (
      <section aria-labelledby="arch-testimonials" className="border-t border-[#2A2622]/12">
        <div className={cn(theme.container, "py-20 text-center @3xl:py-24")}>
          <Marker index={index}>
            <span id="arch-testimonials">Kind words</span>
          </Marker>
          <p className="mx-auto mt-10 max-w-2xl text-balance text-[1.7rem] italic leading-[1.3] @3xl:text-[2.2rem]" style={SERIF}>
            Read what clients say about working with us.
          </p>
          <div className="mt-8 flex justify-center">{googleLink}</div>
        </div>
      </section>
    );
  }
  const t = items[at]!;
  return (
    <section aria-labelledby="arch-testimonials" className="border-t border-[#2A2622]/12">
      <div className={cn(theme.container, "py-24 @3xl:py-32")}>
        <Marker index={index}>Kind words</Marker>
        <div id="arch-testimonials">
          <Headline text="Testimonials" className="mt-8 text-[2.6rem] leading-none @3xl:text-[3.6rem]" />
        </div>
        <figure key={t.id} className="site-rise mx-auto mt-14 max-w-4xl text-center">
          <blockquote
            className={cn("whitespace-pre-line text-balance italic tracking-[-0.01em]", t.quote.length > 280 ? "text-[1.45rem] leading-[1.4] @3xl:text-[1.8rem]" : "text-[1.9rem] leading-[1.25] @3xl:text-[2.6rem]")}
            style={SERIF}
          >
            “{t.quote}”
          </blockquote>
          {t.name || t.title || t.dateLabel ? (
            <figcaption className={cn(theme.eyebrow, "mt-10 text-[#2A2622]/60")}>
              {t.name ? <span className="text-[#2A2622]">{t.name}</span> : null}
              {t.name && t.title ? <span> — </span> : null}
              {t.title}
              {t.dateLabel ? <span className="mt-2 block normal-case tracking-normal text-[#2A2622]/45">{t.dateLabel}</span> : null}
            </figcaption>
          ) : null}
        </figure>
        {items.length > 1 ? (
          <div className="mt-12 flex items-center justify-center gap-6 text-[13px] tracking-[0.06em]">
            <button type="button" onClick={() => go(-1)} className="inline-flex items-center gap-2 py-2 text-[#2A2622]/65 transition hover:text-[#2A2622] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]" aria-label="Previous testimonial">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </button>
            <span className="text-[#2A2622]/45" aria-live="polite">
              {pad2(at + 1)} — {pad2(items.length)}
            </span>
            <button type="button" onClick={() => go(1)} className="inline-flex items-center gap-2 py-2 text-[#2A2622]/65 transition hover:text-[#2A2622] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]" aria-label="Next testimonial">
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : null}
        {googleLink ? <div className="mt-10 flex justify-center">{googleLink}</div> : null}
      </div>
    </section>
  );
}

export function ClosingCta({ view }: { view: SiteView }) {
  const p = view.featured.find((x, i) => i > 0 && x.cover) ?? view.featured.find((x) => x.cover) ?? null;
  const actions = (
    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
      <SiteLink href={view.links.request} className={theme.btnPrimary}>
        {view.cta.label}
      </SiteLink>
      <TextLink href="/contact">Contact</TextLink>
    </div>
  );
  if (!p?.cover) {
    return (
      <section className="bg-[#EAE2D5]">
        <div className={cn(theme.container, "flex flex-col items-center py-24 text-center @3xl:py-32")}>
          <span className="h-10 w-px bg-[#2A2622]/30" aria-hidden />
          <Headline text={view.cta.heading} className="site-reveal mt-10 max-w-3xl text-[2.6rem] leading-[1.05] @3xl:text-[4rem]" />
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-[#2A2622]/70">{view.cta.text}</p>
          <div className="flex justify-center">{actions}</div>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-[#EAE2D5]">
      <div className={cn(theme.container, "grid gap-12 py-20 @3xl:py-28 @4xl:grid-cols-12 @4xl:items-center")}>
        <figure className="@4xl:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#E6DDCE]">
            <SiteImg src={p.cover.mediumUrl} alt={p.cover.alt} className="site-reveal-unveil absolute inset-0 h-full w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-[12px] text-[#2A2622]/55">
            <span className="italic" style={SERIF}>
              {p.title}
            </span>
            {p.category ? ` — ${p.category}` : ""}
          </figcaption>
        </figure>
        <div className="@4xl:col-span-6 @4xl:col-start-7">
          <Marker>{view.cta.label}</Marker>
          <Headline text={view.cta.heading} className="site-reveal mt-8 text-[2.6rem] leading-[1.04] @3xl:text-[4rem]" />
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#2A2622]/70">{view.cta.text}</p>
          {actions}
        </div>
      </div>
    </section>
  );
}

export function ArchitecturalHome({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  let n = 0;
  const statement = view.hero.intro ? ++n : 0;
  const work = view.featured.length ? ++n : 0;
  const services = view.services.length ? ++n : 0;
  const words = view.testimonials.length || view.googleReviewsUrl ? ++n : 0;
  const areasIndex = homeAreas(view) ? ++n : 0;
  const faqIndex = view.faq?.showOnHome ? ++n : 0;
  return (
    <SiteShell view={view} page="home" preview={preview} device={device}>
      <Hero view={view} />
      <Statement view={view} index={statement} />
      {view.featured.length ? (
        <section className={cn(theme.container, "py-24 @3xl:py-32")}>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8 @3xl:mb-20">
            <div className="w-full">
              <Marker index={work}>Selected work</Marker>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                <Headline text="Recent projects" className="text-[2.6rem] leading-none @3xl:text-[4rem]" />
                {view.portfolio.length ? <TextLink href="/portfolio">Full portfolio</TextLink> : null}
              </div>
            </div>
          </div>
          <FeaturedSpreads items={view.featured} />
        </section>
      ) : null}
      {view.services.length ? (
        <section className="border-t border-[#2A2622]/12">
          <div className={cn(theme.container, "grid gap-12 py-24 @3xl:py-32 @4xl:grid-cols-12")}>
            <div className="@4xl:col-span-4">
              <div className={cn(!preview && "@4xl:sticky @4xl:top-32")}>
                <Marker index={services}>Services</Marker>
                <Headline text="What we offer" className="mt-8 text-[2.6rem] leading-none @3xl:text-[3.6rem]" />
                {view.allServices.length > view.services.length ? <TextLink href="/services" className="mt-8">All services</TextLink> : null}
              </div>
            </div>
            <div className="@4xl:col-span-7 @4xl:col-start-6">
              <ServiceList view={view} services={view.services} />
            </div>
          </div>
        </section>
      ) : null}
      <Testimonials view={view} index={words} />
      {areasIndex ? <ArchitecturalHomeAreas view={view} index={areasIndex} /> : null}
      {view.faq?.showOnHome ? <ArchitecturalFaqSection view={view} items={view.faq.featured} index={faqIndex} more={view.faq.items.length > view.faq.featured.length} /> : null}
      <ClosingCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Inner pages
// ---------------------------------------------------------------------------

export function PageTitle({ label, title, intro, aside }: { label: string; title: string; intro?: string; aside?: ReactNode }) {
  return (
    <div className={cn(theme.container, "pt-14 pb-12 @3xl:pt-24 @3xl:pb-16")}>
      <Marker className="site-rise">{label}</Marker>
      <div className="mt-8 grid gap-8 @4xl:grid-cols-12 @4xl:items-end">
        <Headline
          as="h1"
          text={title}
          className={cn("site-rise-2 @4xl:col-span-8", sizeFor(title, ["text-[3.4rem] @3xl:text-[6rem] @6xl:text-[7rem]", "text-[2.8rem] @3xl:text-[4.4rem]", "text-[2.4rem] @3xl:text-[3.6rem]"]))}
        />
        {intro || aside ? (
          <div className="site-rise-3 @4xl:col-span-4 @4xl:pb-2">
            {intro ? <p className="text-[16px] leading-relaxed text-[#2A2622]/70">{intro}</p> : null}
            {aside}
          </div>
        ) : null}
      </div>
    </div>
  );
}

const PORTFOLIO_ROWS = [[7, 5], [5, 7], [12]];

export function ArchitecturalPortfolio({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const { categories, filter, setFilter, items } = usePortfolioFilter(view);
  const rows = spanRows(items.length, PORTFOLIO_ROWS);
  let k = 0;
  return (
    <SiteShell view={view} page="portfolio" preview={preview} device={device}>
      <PageTitle label="Portfolio" title="Selected work" intro={view.portfolio.length ? `A record of recent projects by ${view.business.name}.` : undefined} />
      {view.portfolio.length === 0 ? (
        <div className={cn(theme.container, "pb-28")}>
          <div className="border-t border-[#2A2622]/15 pt-12 @4xl:grid @4xl:grid-cols-12">
            <div className="@4xl:col-span-6 @4xl:col-start-5">
              <p className="text-[1.8rem] leading-[1.25] italic" style={SERIF}>
                New work is being photographed and will be published here soon.
              </p>
              <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "mt-8")}>
                {view.cta.label}
              </SiteLink>
            </div>
          </div>
        </div>
      ) : (
        <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
          {categories.length > 1 ? (
            <div className="mb-14 flex flex-wrap items-center gap-x-1 gap-y-2 border-y border-[#2A2622]/15 py-4 text-[14px]" role="group" aria-label="Filter by category">
              {[{ name: null as string | null, count: view.portfolio.length }, ...categories].map((c, i) => {
                const on = filter === c.name;
                return (
                  <span key={c.name ?? "all"} className="inline-flex items-center">
                    {i > 0 ? <span className="px-2 text-[#2A2622]/25" aria-hidden>/</span> : null}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(c.name)}
                      className={cn("px-1 py-1 transition focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]", on ? "italic text-[#2A2622]" : "text-[#2A2622]/55 hover:text-[#2A2622]")}
                      style={on ? SERIF : undefined}
                    >
                      <span className={cn(on && "text-[1.15rem]")}>{c.name ?? "All"}</span> <sup className="text-[10px] not-italic text-[#2A2622]/45">{c.count}</sup>
                    </button>
                  </span>
                );
              })}
            </div>
          ) : null}
          <div className="space-y-16 @3xl:space-y-24">
            {rows.map((row, r) => {
              if (row.length === 1) {
                const p = items[k++]!;
                return (
                  <SiteLink key={p.slug} href={`/portfolio/${p.slug}`} className="group grid gap-6 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-8 focus-visible:ring-offset-[#F4EFE7] @4xl:grid-cols-12 @4xl:items-end @4xl:gap-10">
                    <FramedCover p={p} aspect="aspect-[4/3] @4xl:aspect-[16/9]" sizes="large" className="@4xl:col-span-8" />
                    <div className="@4xl:col-span-4 @4xl:pb-2">
                      <Caption p={p} size="lg" />
                      {p.description ? <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-[#2A2622]/65">{p.description}</p> : null}
                    </div>
                  </SiteLink>
                );
              }
              return (
                <div key={r} className="grid gap-x-10 gap-y-14 @4xl:grid-cols-12">
                  {row.map((span, j) => {
                    const p = items[k++]!;
                    const wide = span >= 7;
                    return (
                      <SiteLink
                        key={p.slug}
                        href={`/portfolio/${p.slug}`}
                        className={cn(
                          "group block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-8 focus-visible:ring-offset-[#F4EFE7]",
                          span === 7 ? "@4xl:col-span-7" : span === 5 ? "@4xl:col-span-5" : span === 4 ? "@4xl:col-span-4" : "@4xl:col-span-6",
                          j === 1 && "@4xl:mt-24"
                        )}
                      >
                        <FramedCover p={p} aspect={wide ? "aspect-[4/3]" : "aspect-[4/5]"} />
                        <div className="mt-5">
                          <Caption p={p} />
                        </div>
                      </SiteLink>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
      <ClosingCta view={view} />
    </SiteShell>
  );
}

export function ArchitecturalProject({ view, project, preview, device }: { view: SiteView; project: SitePortfolioProject; preview: boolean; device: Device }) {
  const area = projectAreaLink(view, project);
  const g = useProjectGallery(view, project);
  const rows = galleryRows(g.visible);
  const facts = (
    [
      project.category ? { k: "Category", v: project.category } : null,
      g.metaItems.length ? { k: "Includes", v: <ProjectMetaLinks items={g.metaItems} separator=", " /> } : null,
      { k: "By", v: view.business.name },
    ] as ({ k: string; v: ReactNode } | null)[]
  ).filter((x): x is { k: string; v: ReactNode } => Boolean(x));
  let fig = 1;
  return (
    <SiteShell view={view} page="project" preview={preview} device={device}>
      <div className={cn(theme.container, "pt-10 @3xl:pt-16")}>
        <SiteLink href="/portfolio" className="inline-flex items-center gap-2 text-[13px] tracking-[0.04em] text-[#2A2622]/60 transition hover:text-[#2A2622]">
          <ArrowLeft className="h-3.5 w-3.5" /> Portfolio
        </SiteLink>
        <div className="mt-10 grid gap-10 @4xl:grid-cols-12 @4xl:items-end">
          <Headline
            as="h1"
            text={project.title}
            className={cn("site-rise @4xl:col-span-8", sizeFor(project.title, ["text-[3.2rem] @3xl:text-[5.6rem]", "text-[2.7rem] @3xl:text-[4.2rem]", "text-[2.3rem] @3xl:text-[3.4rem]"]))}
          />
          <dl className="site-rise-2 border-b border-[#2A2622]/15 @4xl:col-span-4">
            {facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-t border-[#2A2622]/15 py-3 text-[14px]">
                <dt className={cn(theme.eyebrow, "pt-0.5 text-[#2A2622]/50")}>{f.k}</dt>
                <dd className="break-words">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {project.cover ? (
        <figure className={cn(theme.container, "mt-12 @3xl:mt-16")}>
          <button type="button" onClick={() => g.openPhoto(project.cover!.id)} aria-label="Open cover photo" className="site-unveil block aspect-[4/3] w-full overflow-hidden bg-[#E6DDCE] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] @3xl:aspect-[16/9]">
            <SiteImg src={project.cover.url} alt={project.cover.alt} eager className="h-full w-full object-cover" />
          </button>
          <figcaption className="mt-3 text-[12px] text-[#2A2622]/55">
            <span className="italic" style={SERIF}>
              Fig. {pad2(fig++)}
            </span>
          </figcaption>
        </figure>
      ) : null}

      {project.description ? (
        <div className={cn(theme.container, "grid gap-6 py-16 @3xl:py-24 @4xl:grid-cols-12")}>
          <div className="@4xl:col-span-3">
            <Marker>The project</Marker>
          </div>
          <p className="whitespace-pre-line text-[1.45rem] leading-[1.4] @3xl:text-[1.8rem] @4xl:col-span-8 @4xl:col-start-5" style={SERIF}>
            {project.description}
          </p>
        </div>
      ) : (
        <div className="h-14 @3xl:h-20" />
      )}
      {area ? (
        <div className={cn(theme.container, "-mt-6 mb-14 @4xl:grid @4xl:grid-cols-12")}>
          <SiteLink href={area.href} className="inline-flex items-center gap-2 border-b border-[#2A2622]/30 pb-1 text-[13px] uppercase tracking-[0.18em] text-[#2A2622]/80 transition hover:border-[#2A2622] hover:text-[#2A2622] @4xl:col-span-8 @4xl:col-start-5 @4xl:justify-self-start">
            {area.text} <ArrowRight className="h-4 w-4" />
          </SiteLink>
        </div>
      ) : null}

      {g.visible.length ? (
        <div id={PROJECT_SECTION_IDS.photos} className={cn(theme.container, "space-y-8 @3xl:space-y-14", SITE_SECTION_SCROLL_MT)}>
          {rows.map((row, r) => (
            <div key={r} className={cn("grid gap-8 @3xl:gap-10", row.kind === "pair" && "@3xl:grid-cols-2", row.kind === "solo" && "@3xl:mx-auto @3xl:w-1/2")}>
              {row.items.map(({ img, i }) => (
                <figure key={img.id}>
                  <button
                    type="button"
                    onClick={() => g.openPhoto(g.visible[i]!.id)}
                    aria-label={`Open photo ${i + 1}`}
                    className={cn("group relative block w-full overflow-hidden bg-[#E6DDCE] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]", row.aspect)}
                  >
                    <SiteImg src={row.kind === "full" ? img.url : img.mediumUrl} alt={img.alt} className="site-reveal-unveil absolute inset-0 h-full w-full object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.02]" />
                  </button>
                  <figcaption className="mt-3 text-[12px] italic text-[#2A2622]/50" style={SERIF}>
                    Fig. {pad2(fig++)}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
          {g.hasMore ? (
            <div className="flex justify-center">
              <button type="button" onClick={g.showAll} className={theme.btnGhost}>
                See all photographs ({g.all.length})
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <ProjectFilms
        project={project}
        className={cn(theme.container, "mt-20")}
        frameClassName="rounded-none"
        heading={(label) => <Marker className="mb-8">{label}</Marker>}
      />

      {g.next ? (
        <div className={cn(theme.container, "mt-24 mb-4")}>
          <SiteLink href={`/portfolio/${g.next.slug}`} className="group flex items-center gap-6 border-y border-[#2A2622]/15 py-8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]">
            <span className="relative hidden aspect-[4/3] w-36 shrink-0 overflow-hidden bg-[#E6DDCE] @3xl:block">
              {g.next.cover ? <SiteImg src={g.next.cover.thumbUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className={cn(theme.eyebrow, "block text-[#2A2622]/50")}>Next project</span>
              <span className="mt-2 block truncate text-[2rem] leading-tight transition group-hover:italic @3xl:text-[2.8rem]" style={SERIF}>
                {g.next.title}
              </span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
          </SiteLink>
        </div>
      ) : null}

      <div className="h-16" />
      <ClosingCta view={view} />
      <ProjectLightbox g={g} />
    </SiteShell>
  );
}

export function ArchitecturalServices({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  return (
    <SiteShell view={view} page="services" preview={preview} device={device}>
      <PageTitle
        label="Services"
        title="What we offer"
        intro={`Everything ${view.business.name} can create for you. Not sure what you need? Tell us about the project and we’ll recommend the right fit.`}
      />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        {view.allServices.length ? (
          <ServiceList view={view} services={view.allServices} full />
        ) : (
          <p className="border-t border-[#2A2622]/15 pt-10 text-[17px] text-[#2A2622]/70">Get in touch and we’ll put together the right package for your project.</p>
        )}
      </div>
      <ClosingCta view={view} />
    </SiteShell>
  );
}

export function ArchitecturalAbout({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const about = view.about;
  if (!about) return null;
  const [lead, ...rest] = about.paragraphs;
  const services = view.allServices.slice(0, 8);
  const body = (
    <div>
      {lead ? (
        <p className="whitespace-pre-line text-[1.45rem] leading-[1.45] first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:italic first-letter:text-[var(--site-accent)] @3xl:text-[1.65rem]" style={SERIF}>
          {lead}
        </p>
      ) : null}
      {rest.length ? (
        <div className="mt-8 space-y-5">
          {rest.map((p, i) => (
            <p key={i} className="whitespace-pre-line text-[17px] leading-relaxed text-[#2A2622]/72">
              {p}
            </p>
          ))}
        </div>
      ) : null}
      {services.length ? (
        <div className="mt-12">
          <Marker>Services</Marker>
          <ul className="mt-6 grid gap-x-10 @3xl:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.id} className="flex items-baseline gap-4 border-b border-[#2A2622]/12 py-3.5">
                <span className="text-[11px] tracking-[0.1em] text-[var(--site-accent)]">{pad2(i + 1)}</span>
                <span className="text-[1.25rem] leading-tight" style={SERIF}>
                  {s.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {view.business.social.length ? (
        <div className="mt-10 flex flex-wrap gap-5">
          {view.business.social.map((s) => (
            <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="text-[#2A2622]/60 transition hover:text-[#2A2622]">
              <SocialIcon k={s.key} className="h-5 w-5" />
            </SiteLink>
          ))}
        </div>
      ) : null}
    </div>
  );
  return (
    <SiteShell view={view} page="about" preview={preview} device={device}>
      {about.image ? (
        <div className={cn(theme.container, "grid gap-12 pt-12 pb-24 @3xl:pt-20 @3xl:pb-32 @4xl:grid-cols-12 @4xl:gap-10")}>
          <figure className="@4xl:col-span-5">
            <div className={cn(!preview && "@4xl:sticky @4xl:top-32")}>
              <div className="site-unveil relative aspect-[4/5] overflow-hidden bg-[#E6DDCE]">
                <SiteImg src={about.image.url} alt={about.image.alt} eager className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 text-[12px] italic text-[#2A2622]/55" style={SERIF}>
                {view.business.name}
              </figcaption>
            </div>
          </figure>
          <div className="min-w-0 @4xl:col-span-6 @4xl:col-start-7">
            <Marker className="site-rise">About</Marker>
            <Headline as="h1" text={about.headline} className="site-rise-2 mt-8 text-[2.8rem] leading-[1] @3xl:text-[4.4rem]" />
            {about.intro ? <p className="site-rise-3 mt-6 text-[18px] leading-relaxed text-[#2A2622]/70">{about.intro}</p> : null}
            <div className="mt-12 border-t border-[#2A2622]/15 pt-12">{body}</div>
          </div>
        </div>
      ) : (
        <>
          <PageTitle label="About" title={about.headline} intro={about.intro} />
          <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
            <div className="border-t border-[#2A2622]/15 pt-12 @4xl:grid @4xl:grid-cols-12">
              <div className="@4xl:col-span-7 @4xl:col-start-5">{body}</div>
            </div>
          </div>
        </>
      )}
      <ClosingCta view={view} />
    </SiteShell>
  );
}

const FORM_CARD = "border border-[#2A2622]/15 bg-[#FAF7F1] p-6 @3xl:p-10";

export function ArchitecturalContact({ view, form, preview, device }: { view: SiteView; form: ReactNode; preview: boolean; device: Device }) {
  const rows = contactRows(view);
  return (
    <SiteShell view={view} page="contact" preview={preview} device={device}>
      <div className={cn(theme.container, "grid gap-14 pt-12 pb-24 @3xl:pt-20 @3xl:pb-32 @4xl:grid-cols-12 @4xl:gap-10")}>
        <div className="@4xl:col-span-5">
          <Marker className="site-rise">Contact</Marker>
          <Headline as="h1" text="Begin a conversation" className="site-rise-2 mt-8 text-[3rem] leading-[0.98] @3xl:text-[4.6rem]" />
          <p className="site-rise-3 mt-6 max-w-md text-[17px] leading-relaxed text-[#2A2622]/70">{view.contactIntro}</p>
          {rows.length ? (
            <dl className="mt-12 border-b border-[#2A2622]/15">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-[#2A2622]/15 py-4">
                  <dt className={cn(theme.eyebrow, "pt-1 text-[#2A2622]/50")}>{r.label}</dt>
                  <dd className="min-w-0 break-words text-[16px]">
                    {r.href ? (
                      <SiteLink href={r.href} newTab={r.label === "Website"} className="inline-flex items-center gap-1.5 border-b border-transparent transition hover:border-[var(--site-accent)]">
                        {r.value} <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#2A2622]/40" />
                      </SiteLink>
                    ) : (
                      r.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {view.business.social.length ? (
            <div className="mt-8 flex flex-wrap gap-5">
              {view.business.social.map((s) => (
                <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="text-[#2A2622]/60 transition hover:text-[#2A2622]">
                  <SocialIcon k={s.key} className="h-5 w-5" />
                </SiteLink>
              ))}
            </div>
          ) : null}
          {view.links.showClientLogin ? (
            <p className="mt-10 text-[14px] text-[#2A2622]/65">
              Already a client?{" "}
              <SiteLink href={view.links.clientLogin} className="border-b border-[#2A2622]/40 text-[#2A2622] hover:border-[var(--site-accent)]">
                Sign in to your portal
              </SiteLink>
            </p>
          ) : null}
        </div>
        <div className="@4xl:col-span-7 @4xl:col-start-6 @5xl:col-span-6 @5xl:col-start-7">
          <div className={FORM_CARD}>
            <Headline as="h2" text={view.cta.heading} className="text-[2rem] leading-[1.05] @3xl:text-[2.5rem]" />
            <p className="mt-3 mb-8 text-[15px] text-[#2A2622]/65">{view.cta.text}</p>
            {form}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

export function ArchitecturalRequest({ view, form }: { view: SiteView; form: ReactNode }) {
  return (
    <SiteShell view={view} page="request">
      <div className={cn(theme.container, "pt-12 pb-24 @3xl:pt-20 @3xl:pb-32")}>
        <div className="mx-auto max-w-3xl">
          <Marker className="site-rise">{view.cta.label}</Marker>
          <Headline as="h1" text={view.cta.heading} className="site-rise-2 mt-8 text-[2.8rem] leading-[1] @3xl:text-[4.2rem]" />
          <p className="site-rise-3 mt-6 max-w-xl text-[17px] leading-relaxed text-[#2A2622]/70">{view.cta.text}</p>
          <div className={cn(FORM_CARD, "mt-12")}>{form}</div>
        </div>
      </div>
    </SiteShell>
  );
}


// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const ARCH_FAQ_SKIN: FaqSkin = {
  list: "border-b border-[#2A2622]/15",
  item: "border-t border-[#2A2622]/15",
  button:
    "group flex w-full items-baseline justify-between gap-8 py-7 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4EFE7] @3xl:py-8",
  question: "text-balance text-[1.5rem] leading-[1.15] tracking-[-0.01em] transition-[font-style] group-hover:italic group-aria-expanded:italic @3xl:text-[1.9rem]",
  questionStyle: SERIF,
  icon: (open) => (
    <span className="relative mt-1 h-3.5 w-3.5 shrink-0 text-[var(--site-accent)]" aria-hidden>
      <span className="absolute top-1/2 left-0 h-px w-3.5 bg-current" />
      <span className={cn("absolute top-0 left-1/2 h-3.5 w-px bg-current transition-transform duration-500", open && "scale-y-0")} />
    </span>
  ),
  answer: "max-w-2xl pb-9 text-[17px] leading-relaxed text-[#2A2622]/72",
};

/** Homepage service areas: a titled column beside the map figure, cities set in the serif. */
function ArchitecturalHomeAreas({ view, index }: { view: SiteView; index: number }) {
  const data = homeAreas(view)!;
  const list = (
    <ul className={cn("grid grid-cols-2 gap-x-6", data.map ? "mt-10 @5xl:grid-cols-1" : "@3xl:grid-cols-3 @3xl:gap-x-10")}>
      {data.shown.map((a) => (
        <li key={a.slug} {...areaHoverProps(a.slug)}>
          <SiteLink href={a.href} className="group flex items-baseline justify-between gap-3 border-t border-[#2A2622]/12 py-2.5">
            <span className="min-w-0 truncate text-[1.15rem] leading-tight transition group-hover:italic" style={SERIF}>
              {a.city}
            </span>
            <span className="shrink-0 text-[12px] tracking-[0.08em] text-[#2A2622]/50">{a.stateAbbr}</span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Service areas" className="border-t border-[#2A2622]/12">
      <div className={cn(theme.container, "grid gap-12 py-24 @3xl:py-32 @5xl:grid-cols-12")}>
        <div className="@5xl:col-span-4">
          <Marker index={index}>Service areas</Marker>
          <Headline text={view.serviceAreas!.headline} className="mt-8 text-[2.4rem] leading-[1.02] @3xl:text-[3.2rem]" />
          {data.map ? list : null}
          <TextLink href="/service-areas" className="mt-8">
            {data.total > data.shown.length ? `All ${data.total} areas` : "All service areas"}
          </TextLink>
        </div>
        {/* Map beside the list (held in view while the list scrolls); without a map, the cities take this column. */}
        <div className={cn("@5xl:col-span-8", data.map && "@5xl:sticky @5xl:top-28 @5xl:self-start")}>{data.map ? <ServiceAreaMap view={view} /> : list}</div>
      </div>
    </section>
  );
}

export function ArchitecturalFaqSection({ view, items, index, more = false, title }: { view: SiteView; items: SiteFaqItem[]; index?: number; more?: boolean; title?: string }) {
  if (!items.length) return null;
  return (
    <section aria-label="Frequently asked questions" className="border-t border-[#2A2622]/12">
      <div className={cn(theme.container, "grid gap-12 py-24 @3xl:py-32 @4xl:grid-cols-12")}>
        <div className="@4xl:col-span-4">
          <Marker index={index || undefined}>Questions</Marker>
          <Headline text={title ?? view.faq?.headline ?? "Frequently Asked Questions"} className="mt-8 text-[2.4rem] leading-[1.02] @3xl:text-[3.2rem]" />
          {more ? <TextLink href="/faq" className="mt-8">All questions</TextLink> : null}
        </div>
        <div className="@4xl:col-span-7 @4xl:col-start-6">
          <FaqAccordion items={items} skin={ARCH_FAQ_SKIN} />
        </div>
      </div>
    </section>
  );
}
