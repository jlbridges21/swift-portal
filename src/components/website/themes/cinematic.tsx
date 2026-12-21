"use client";

/**
 * Cinematic — immersive, media-first, dramatic. Near-black canvas, oversized expanded sans
 * headlines, edge-to-edge imagery, square geometric controls and a restrained accent.
 */

import type { CSSProperties, ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { SiteFaqItem, SitePortfolioProject, SiteService, SiteView } from "@/lib/website/view";
import { areaHoverProps, FaqAccordion, projectAreaLink, type FaqSkin } from "@/components/website/site-local-shared";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { homeAreas } from "@/components/website/site-areas-section";
import { cn } from "@/lib/utils";
import { SITE_SECTION_SCROLL_MT, SITE_THEMES, SiteImg, SiteLink, SocialIcon, initials } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import {
  GRAIN_BG,
  HeroMedia,
  PROJECT_SECTION_IDS,
  ProjectFilms,
  ProjectMetaLinks,
  ProjectLightbox,
  balancedLines,
  contactRows,
  fitCqw,
  galleryRows,
  pad2,
  spanRows,
  usePortfolioFilter,
  useProjectGallery,
  useSlides,
  GoogleReviewsLink,
} from "@/components/website/site-shared";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.cinematic;
export const DISPLAY = { fontFamily: theme.displayFont } as const;
/** Expanded uppercase display face: average advance ≈ 0.74em. */
const CHAR_EM = 0.74;

export function Display({ as: Tag = "h2", className, children, style }: { as?: "h1" | "h2" | "h3" | "p"; className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    // Default leading goes last: tailwind-merge drops a leading-* that precedes a text-[size].
    <Tag className={cn(theme.display, className, !/\bleading-/.test(className ?? "") && "leading-[0.9]")} style={{ ...DISPLAY, ...style }}>
      {children}
    </Tag>
  );
}

/** Headline set line by line with fitted size: intentional breaks, never overflowing. */
export function FittedHeadline({
  text,
  as = "h2",
  maxLines = 3,
  widthCqw = 88,
  max = 8,
  min = "2.1rem",
  className,
  stagger = false,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  maxLines?: number;
  widthCqw?: number;
  max?: number;
  min?: string;
  className?: string;
  stagger?: boolean;
}) {
  const lines = balancedLines(text, maxLines);
  const size = fitCqw(lines, { widthCqw, charEm: CHAR_EM, max });
  // Never let the longest single word overflow a narrow screen (it would break mid-word).
  const longestWord = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  const wordFit = 88 / (longestWord * 0.84);
  return (
    <Display as={as} className={cn("text-balance break-words", className)} style={{ fontSize: `min(clamp(${min}, ${size.toFixed(2)}cqw, 9.5rem), ${wordFit.toFixed(2)}cqw)` }}>
      {/* Intentional line breaks from tablet width up; phones let the words flow (balanced). */}
      {lines.map((l, i) => (
        <span key={i} className={cn("@3xl:block", stagger && (i === 0 ? "site-rise" : i === 1 ? "site-rise-2" : "site-rise-3"))}>
          {l}
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Display>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn(theme.eyebrow, "flex items-center gap-3 text-white/70", className)}>
      <span className="h-px w-8 bg-[var(--site-accent)]" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHead({ index, eyebrow, title, action }: { index?: number; eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <div className={cn(theme.container, "mb-12 flex flex-wrap items-end justify-between gap-8 @3xl:mb-16")}>
      <div className="min-w-0">
        <Eyebrow>
          {index != null ? <span className="text-white/40">{pad2(index)}</span> : null}
          {eyebrow}
        </Eyebrow>
        <FittedHeadline text={title} maxLines={2} widthCqw={70} max={6} min="2rem" className="site-reveal mt-6" />
      </div>
      {action}
    </div>
  );
}

export function DesignFallback({ view }: { view: SiteView }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(60% 50% at 80% 20%, color-mix(in srgb, var(--site-accent) 22%, transparent), transparent 70%), radial-gradient(80% 70% at 10% 100%, #1a1a1d, transparent 70%), #0A0A0B",
      }}
    >
      <div className="site-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: GRAIN_BG }} />
      <span
        className="absolute -right-[4cqw] bottom-[6%] select-none text-[40cqw] leading-[0.8] font-extrabold uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] [font-stretch:115%]"
        style={DISPLAY}
        aria-hidden
      >
        {initials(view.business.name)}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Home sections
// ---------------------------------------------------------------------------

function Hero({ view }: { view: SiteView }) {
  return (
    <section className="relative isolate flex min-h-[var(--site-hero-h)] flex-col justify-end overflow-hidden bg-[#0A0A0B] text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <HeroMedia view={view} imgClassName="site-hero-zoom site-parallax" fallback={<DesignFallback view={view} />} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0B] via-black/35 to-black/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
      <div className={cn(theme.container, "pt-36 pb-10 @3xl:pb-14")}>
        <Eyebrow className="site-rise">{view.hero.eyebrow}</Eyebrow>
        <FittedHeadline as="h1" text={view.hero.headline} maxLines={view.hero.headline.length > 60 ? 4 : 3} max={9} min="2.4rem" className="mt-7" stagger />
        <div className="site-rise-3 mt-10 grid gap-8 border-t border-white/15 pt-8 @4xl:grid-cols-[minmax(0,1fr)_auto] @4xl:items-end">
          {view.hero.intro ? <p className="max-w-xl text-[15px] leading-relaxed text-white/75 @3xl:text-base">{view.hero.intro}</p> : <span />}
          <div className="flex flex-wrap gap-3">
            <SiteLink href={view.links.request} className={theme.btnPrimary}>
              {view.cta.label} <ArrowRight className="h-4 w-4" />
            </SiteLink>
            {view.portfolio.length ? (
              <SiteLink href="/portfolio" className={theme.btnOnImage}>
                View work
              </SiteLink>
            ) : null}
          </div>
        </div>
        <div className="mt-10 hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45 @3xl:flex" aria-hidden>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none" /> Scroll
        </div>
      </div>
    </section>
  );
}

function ProjectOverlayMeta({ p, index, total }: { p: SitePortfolioProject; index: number; total: number }) {
  return (
    <p className={cn(theme.eyebrow, "flex flex-wrap items-center gap-x-4 gap-y-1 text-white/70")}>
      <span className="text-[var(--site-accent)]">
        {pad2(index + 1)} / {pad2(total)}
      </span>
      {p.category ? <span>{p.category}</span> : null}
    </p>
  );
}

export function CoverImage({ p, large = false, className }: { p: SitePortfolioProject; large?: boolean; className?: string }) {
  if (!p.cover) return <div className={cn("absolute inset-0 bg-[#131315]", className)} />;
  return (
    <SiteImg
      src={large ? p.cover.url : p.cover.mediumUrl}
      alt={p.cover.alt}
      className={cn("absolute inset-0 h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.05]", className)}
    />
  );
}

/** Full-bleed feature: edge-to-edge frame, title over the image. */
function FullFeature({ p, index, total }: { p: SitePortfolioProject; index: number; total: number }) {
  return (
    <SiteLink href={`/portfolio/${p.slug}`} className="group relative block overflow-hidden bg-[#131315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white">
      <div className="relative aspect-[4/5] @3xl:aspect-[21/9]">
        <CoverImage p={p} large />
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
        <div className={cn(theme.container, "absolute inset-x-0 bottom-0 pb-8 @3xl:pb-12")}>
          <ProjectOverlayMeta p={p} index={index} total={total} />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <FittedHeadline as="p" text={p.title} maxLines={2} widthCqw={72} max={6.5} min="1.9rem" className="max-w-[18ch] text-white" />
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white">
              {p.buttonLabel || "View project"}
              <span className="inline-flex h-11 w-11 items-center justify-center border border-white/40 transition duration-300 group-hover:border-[var(--site-accent)] group-hover:bg-[var(--site-accent)] group-hover:text-[var(--site-on-accent)]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </SiteLink>
  );
}

/** Split-screen feature: media on one side, a text panel on the other. */
function SplitFeature({ p, index, total, reverse }: { p: SitePortfolioProject; index: number; total: number; reverse: boolean }) {
  return (
    <SiteLink
      href={`/portfolio/${p.slug}`}
      className="group grid bg-[#0F0F11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
    >
      <div className={cn("relative aspect-[4/3] overflow-hidden @4xl:aspect-auto @4xl:min-h-[min(72cqw,640px)]", reverse && "@4xl:order-2")}>
        <CoverImage p={p} />
      </div>
      <div className={cn("flex flex-col justify-between gap-10 p-7 @3xl:p-12 @6xl:p-16", reverse && "@4xl:order-1")}>
        <div>
          <ProjectOverlayMeta p={p} index={index} total={total} />
          <span
            className="mt-8 block text-[5.5rem] leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)] [font-stretch:115%] @3xl:text-[7.5rem]"
            style={DISPLAY}
            aria-hidden
          >
            {pad2(index + 1)}
          </span>
        </div>
        <div>
          <Display as="h3" className="break-words text-[2rem] text-white @3xl:text-[2.6rem]">
            {p.title}
          </Display>
          {p.description ? <p className="mt-5 line-clamp-3 max-w-md text-[15px] leading-relaxed text-white/60">{p.description}</p> : null}
          <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white">
            {p.buttonLabel || "View project"}
            <ArrowRight className="h-4 w-4 text-[var(--site-accent)] transition duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </div>
    </SiteLink>
  );
}

function FeaturedReel({ items, max = 4 }: { items: SitePortfolioProject[]; max?: number }) {
  const shown = items.slice(0, max);
  const total = shown.length;
  let splitCount = 0;
  return (
    <div className="space-y-2 @3xl:space-y-3">
      {shown.map((p, i) => {
        // Rhythm: full-bleed → split → split (reversed) → full-bleed …
        if (i % 3 === 0) return <FullFeature key={p.slug} p={p} index={i} total={total} />;
        splitCount += 1;
        return <SplitFeature key={p.slug} p={p} index={i} total={total} reverse={splitCount % 2 === 0} />;
      })}
    </div>
  );
}

export function ServiceRows({ view, services, full = false }: { view: SiteView; services: SiteService[]; full?: boolean }) {
  return (
    <ol className={cn(theme.container, "border-t border-white/10")}>
      {services.map((s, i) => (
        <li
          key={s.id}
          className="site-reveal group grid gap-6 border-b border-white/10 py-10 transition-colors duration-500 hover:bg-white/[0.025] @3xl:grid-cols-[7rem_minmax(0,1fr)_auto] @3xl:items-start @3xl:gap-10 @3xl:py-12 @6xl:grid-cols-[10rem_minmax(0,1fr)_auto]"
        >
          <span
            className="text-[3.5rem] leading-[0.85] font-extrabold text-transparent transition duration-500 [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] group-hover:text-[var(--site-accent)] group-hover:[-webkit-text-stroke:1px_var(--site-accent)] [font-stretch:115%] @3xl:text-[4.5rem]"
            style={DISPLAY}
            aria-hidden
          >
            {pad2(i + 1)}
          </span>
          <div className="min-w-0">
            <Display as="h3" className="break-words text-[1.7rem] leading-[0.95] @3xl:text-[2.3rem]">
              {s.name}
            </Display>
            {s.description ? <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/60">{s.description}</p> : null}
            {s.includes.length && (full || services.length <= 4) ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.includes.map((inc) => (
                  <li key={inc} className="border border-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    {inc}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-5 @3xl:flex-col @3xl:items-end">
            {s.priceLabel ? <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">{s.priceLabel}</p> : null}
            <SiteLink href={view.links.request} className={cn(theme.btnGhost, "h-11 px-5")}>
              Book <ArrowUpRight className="h-4 w-4" />
            </SiteLink>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Testimonials({ view }: { view: SiteView }) {
  const items = view.testimonials;
  const { index, go, setIndex } = useSlides(items.length);
  const google = view.googleReviewsUrl;
  if (!items.length) {
    if (!google) return null;
    return (
      <section aria-labelledby="cine-testimonials" className="border-y border-white/10 bg-[#0D0D0F]">
        <div className={cn(theme.container, "flex flex-wrap items-center justify-between gap-6 py-16 @3xl:py-20")}>
          <div>
            <Eyebrow>Reviews</Eyebrow>
            <p id="cine-testimonials" className="mt-4 text-[1.7rem] font-semibold tracking-[-0.02em] text-white @3xl:text-[2.4rem]" style={DISPLAY}>
              Hear it from our clients
            </p>
          </div>
          <GoogleReviewsLink href={google} className={cn(theme.btnGhost, "h-12 px-6")} />
        </div>
      </section>
    );
  }
  const t = items[index]!;
  const backdrop = view.featured[1]?.cover ?? view.featured[0]?.cover ?? null;
  const long = t.quote.length > 260;
  return (
    <section aria-labelledby="cine-testimonials" className="relative isolate overflow-hidden border-y border-white/10 bg-[#0D0D0F]">
      {backdrop ? (
        <>
          <SiteImg src={backdrop.mediumUrl} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.18] grayscale" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0A0A0B] via-transparent to-[#0A0A0B]" />
        </>
      ) : null}
      <div className={cn(theme.container, "py-24 @3xl:py-32")}>
        {/* Same eyebrow + big title as the Services section, so it reads as Testimonials at a glance. */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <Eyebrow>Client words</Eyebrow>
            <div id="cine-testimonials">
              <FittedHeadline text="Testimonials" maxLines={1} widthCqw={70} max={6} min="2rem" className="site-reveal mt-6" />
            </div>
          </div>
          {items.length > 1 ? (
            <div className="flex items-center gap-4">
              <span className="text-[12px] font-semibold tracking-[0.2em] text-white/60" aria-live="polite">
                <span className="text-white">{pad2(index + 1)}</span> / {pad2(items.length)}
              </span>
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="inline-flex h-11 w-11 items-center justify-center border border-white/20 transition hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="inline-flex h-11 w-11 items-center justify-center border border-white/20 transition hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </div>
        <figure key={t.id} className="site-rise mt-12 grid gap-8 @4xl:grid-cols-[6rem_minmax(0,1fr)]">
          <span className="text-[7rem] leading-[0.7] font-extrabold text-[var(--site-accent)]" style={DISPLAY} aria-hidden>
            “
          </span>
          <div>
            <blockquote
              className={cn(
                "whitespace-pre-line font-semibold tracking-[-0.02em] text-white",
                long ? "text-[1.35rem] leading-[1.4] @3xl:text-[1.75rem]" : "text-[1.7rem] leading-[1.2] @3xl:text-[2.6rem] @6xl:text-[3rem]"
              )}
            >
              {t.quote}
            </blockquote>
            {t.name || t.title || t.dateLabel ? (
              <figcaption className={cn(theme.eyebrow, "mt-10 flex flex-wrap gap-x-4 gap-y-1")}>
                {t.name ? <span className="text-white">{t.name}</span> : null}
                {t.title ? <span className="text-white/50">{t.title}</span> : null}
                {t.dateLabel ? <span className="text-white/35">{t.dateLabel}</span> : null}
              </figcaption>
            ) : null}
          </div>
        </figure>
        {items.length > 1 ? (
          <div className="mt-12 flex gap-2" role="tablist" aria-label="Choose testimonial">
            {items.map((x, i) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn("h-[3px] flex-1 max-w-16 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white", i === index ? "bg-[var(--site-accent)]" : "bg-white/20 hover:bg-white/40")}
              />
            ))}
          </div>
        ) : null}
        {google ? (
          <div className="mt-12">
            <GoogleReviewsLink href={google} className={cn(theme.btnGhost, "h-11 px-5")} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function BookingBand({ view }: { view: SiteView }) {
  const img = view.featured[2]?.cover ?? view.featured[0]?.cover ?? null;
  return (
    <section className="relative isolate overflow-hidden bg-[#0A0A0B]">
      {img ? (
        <>
          <SiteImg src={img.mediumUrl} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/80 to-[#0A0A0B]/40" />
        </>
      ) : (
        <div className="site-grain absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay" style={{ backgroundImage: GRAIN_BG }} />
      )}
      <div className={cn(theme.container, "py-24 @3xl:py-36")}>
        <Eyebrow>{view.cta.label}</Eyebrow>
        <FittedHeadline text={view.cta.heading} maxLines={3} widthCqw={84} max={8} min="2.2rem" className="site-reveal mt-8 max-w-[20ch]" />
        <div className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-8 @4xl:flex-row @4xl:items-center @4xl:justify-between">
          <p className="max-w-lg text-base leading-relaxed text-white/70">{view.cta.text}</p>
          <div className="flex flex-wrap gap-3">
            <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "h-14 px-9")}>
              {view.cta.label} <ArrowRight className="h-4 w-4" />
            </SiteLink>
            <SiteLink href="/contact" className={cn(theme.btnGhost, "h-14 px-9")}>
              Contact
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

export function CinematicHome({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  let n = 0;
  return (
    <SiteShell view={view} page="home" overlayHeader preview={preview} device={device}>
      <Hero view={view} />
      {view.featured.length ? (
        <section className="pt-24 pb-2 @3xl:pt-32">
          <SectionHead
            index={++n}
            eyebrow="Selected work"
            title="Featured projects"
            action={
              view.portfolio.length ? (
                <SiteLink href="/portfolio" className={theme.btnGhost}>
                  All work <ArrowRight className="h-4 w-4" />
                </SiteLink>
              ) : null
            }
          />
          <FeaturedReel items={view.featured} />
        </section>
      ) : null}
      {view.services.length ? (
        <section className="py-24 @3xl:py-32">
          <SectionHead
            index={++n}
            eyebrow="Services"
            title="What we create"
            action={
              view.allServices.length > view.services.length ? (
                <SiteLink href="/services" className={theme.btnGhost}>
                  All services <ArrowRight className="h-4 w-4" />
                </SiteLink>
              ) : null
            }
          />
          <ServiceRows view={view} services={view.services} />
        </section>
      ) : null}
      <Testimonials view={view} />
      {homeAreas(view) ? <CinematicHomeAreas view={view} index={++n} /> : null}
      {view.faq?.showOnHome ? <CinematicFaqSection view={view} items={view.faq.featured} index={++n} more={view.faq.items.length > view.faq.featured.length} /> : null}
      <BookingBand view={view} />
    </SiteShell>
  );
}

export function PageTitle({ eyebrow, title, intro, aside }: { eyebrow: string; title: string; intro?: string; aside?: ReactNode }) {
  return (
    <div className={cn(theme.container, "pt-20 pb-14 @3xl:pt-28 @3xl:pb-20")}>
      <Eyebrow className="site-rise">{eyebrow}</Eyebrow>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-8">
        <FittedHeadline as="h1" text={title} maxLines={2} widthCqw={80} max={10} min="2.6rem" className="max-w-full" stagger />
        {aside}
      </div>
      {intro ? <p className="site-rise-3 mt-8 max-w-2xl text-base leading-relaxed text-white/65">{intro}</p> : null}
    </div>
  );
}

const PORTFOLIO_ROWS = [[12], [6, 6], [7, 5], [5, 7]];

export function PortfolioTile({ p, span }: { p: SitePortfolioProject; span: number }) {
  const wide = span === 12;
  return (
    <SiteLink
      href={`/portfolio/${p.slug}`}
      className={cn(
        "site-reveal group relative block overflow-hidden bg-[#131315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white",
        span === 12 ? "@4xl:col-span-12" : span === 7 ? "@4xl:col-span-7" : span === 5 ? "@4xl:col-span-5" : "@4xl:col-span-6"
      )}
    >
      <div className={cn("relative h-full", wide ? "aspect-[16/10] @4xl:aspect-[2.39/1]" : "aspect-[16/10] @4xl:aspect-auto @4xl:min-h-[min(36cqw,520px)]")}>
        <CoverImage p={p} large={wide} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-6 @3xl:p-8">
          {p.category ? <p className={cn(theme.eyebrow, "text-white/65")}>{p.category}</p> : null}
          <div className="mt-3 flex items-end justify-between gap-6">
            <Display as="h3" className={cn("min-w-0 break-words text-white", wide ? "text-[1.9rem] @3xl:text-[3rem]" : "text-[1.6rem] @3xl:text-[2rem]")}>
              {p.title}
            </Display>
            <span className="inline-flex h-11 w-11 shrink-0 translate-y-2 items-center justify-center bg-[var(--site-accent)] text-[var(--site-on-accent)] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </SiteLink>
  );
}

export function CinematicPortfolio({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const { categories, filter, setFilter, items } = usePortfolioFilter(view);
  const rows = spanRows(items.length, PORTFOLIO_ROWS);
  let k = 0;
  return (
    <SiteShell view={view} page="portfolio" preview={preview} device={device}>
      <PageTitle
        eyebrow="Portfolio"
        title="The work"
        intro={view.portfolio.length ? `Recent productions by ${view.business.name}.` : undefined}
        aside={view.portfolio.length ? <span className="text-[13px] font-semibold tracking-[0.2em] text-white/50">({pad2(view.portfolio.length)})</span> : null}
      />
      {view.portfolio.length === 0 ? (
        <div className={cn(theme.container, "pb-28")}>
          <div className="border-t border-white/10 pt-12">
            <p className="max-w-lg text-lg leading-relaxed text-white/70">New work is in the edit. In the meantime, we’d love to hear about your project.</p>
            <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "mt-8")}>
              {view.cta.label} <ArrowRight className="h-4 w-4" />
            </SiteLink>
          </div>
        </div>
      ) : (
        <div className="pb-24 @3xl:pb-32">
          {categories.length > 1 ? (
            <div className={cn(theme.container, "mb-10")}>
              <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-white/10" role="group" aria-label="Filter by category">
                {[{ name: null as string | null, count: view.portfolio.length }, ...categories].map((c) => {
                  const on = filter === c.name;
                  return (
                    <button
                      key={c.name ?? "all"}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(c.name)}
                      className={cn(
                        theme.eyebrow,
                        "-mb-px border-b-2 pb-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                        on ? "border-[var(--site-accent)] text-white" : "border-transparent text-white/50 hover:text-white"
                      )}
                    >
                      {c.name ?? "All"} <sup className="ml-0.5 text-[9px] text-white/40">{c.count}</sup>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
          <div className="mx-auto grid max-w-[1480px] gap-2 px-2 @3xl:gap-3 @3xl:px-3 @4xl:grid-cols-12">
            {rows.flatMap((row) =>
              row.map((span) => {
                const p = items[k++]!;
                return <PortfolioTile key={p.slug} p={p} span={span} />;
              })
            )}
          </div>
        </div>
      )}
      <BookingBand view={view} />
    </SiteShell>
  );
}

export function CinematicProject({ view, project, preview, device }: { view: SiteView; project: SitePortfolioProject; preview: boolean; device: Device }) {
  const area = projectAreaLink(view, project);
  const g = useProjectGallery(view, project);
  const rows = galleryRows(g.visible, { fullEvery: 2 });
  return (
    <SiteShell view={view} page="project" overlayHeader={Boolean(project.cover)} preview={preview} device={device}>
      {project.cover ? (
        <section className="relative isolate flex min-h-[var(--site-hero-h)] flex-col justify-end overflow-hidden bg-black text-white">
          <SiteImg src={project.cover.url} alt={project.cover.alt} eager className="site-hero-zoom site-parallax absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0B] via-black/25 to-black/40" />
          <div className={cn(theme.container, "pt-36 pb-12")}>
            <SiteLink href="/portfolio" className={cn(theme.eyebrow, "site-rise inline-flex items-center gap-2 text-white/70 hover:text-white")}>
              <ArrowLeft className="h-3.5 w-3.5" /> All work
            </SiteLink>
            <FittedHeadline as="h1" text={project.title} maxLines={3} max={8.5} min="2.3rem" className="mt-8" stagger />
          </div>
        </section>
      ) : (
        <div className={cn(theme.container, "pt-20 @3xl:pt-28")}>
          <SiteLink href="/portfolio" className={cn(theme.eyebrow, "inline-flex items-center gap-2 text-white/60 hover:text-white")}>
            <ArrowLeft className="h-3.5 w-3.5" /> All work
          </SiteLink>
          <FittedHeadline as="h1" text={project.title} maxLines={3} max={8} min="2.3rem" className="mt-8" />
        </div>
      )}

      <div className={cn(theme.container, "border-b border-white/10")}>
        <dl className="grid grid-cols-2 gap-6 py-8 @3xl:grid-cols-4">
          {project.category ? (
            <div>
              <dt className={cn(theme.eyebrow, "text-white/40")}>Category</dt>
              <dd className="mt-2 text-sm font-semibold uppercase tracking-[0.12em]">{project.category}</dd>
            </div>
          ) : null}
          {g.metaItems.length ? (
            <div className="@3xl:col-span-2">
              <dt className={cn(theme.eyebrow, "text-white/40")}>Includes</dt>
              <dd className="mt-2 text-sm font-semibold uppercase tracking-[0.12em]">
                <ProjectMetaLinks items={g.metaItems} separator="  ·  " />
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      {project.description ? (
        <div className={cn(theme.container, "grid gap-6 py-16 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @4xl:py-24")}>
          <Eyebrow>The project</Eyebrow>
          <p className="max-w-3xl whitespace-pre-line text-[1.25rem] leading-[1.55] text-white/85 @3xl:text-[1.45rem]">{project.description}</p>
        </div>
      ) : (
        <div className="h-16 @3xl:h-20" />
      )}
      {area ? (
        <div className={cn(theme.container, "-mt-8 mb-16 @4xl:grid @4xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @4xl:gap-6")}>
          <SiteLink href={area.href} className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] text-white/70 transition hover:text-white @4xl:col-start-2">
            {area.text} <ArrowRight className="h-4 w-4" />
          </SiteLink>
        </div>
      ) : null}

      {/* Photos first, then films, then tours (same order as every other theme). */}
      {g.visible.length ? (
        <div id={PROJECT_SECTION_IDS.photos} className={cn("mx-auto max-w-[1480px] space-y-2 px-2 @3xl:space-y-3 @3xl:px-3", SITE_SECTION_SCROLL_MT)}>
          {rows.map((row, r) => (
            <div key={r} className={cn("grid gap-2 @3xl:gap-3", row.kind === "pair" && "@3xl:grid-cols-2", row.kind === "solo" && "mx-auto w-full @3xl:w-1/2")}>
              {row.items.map(({ img, i }) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => g.openPhoto(g.visible[i]!.id)}
                  aria-label={`Open photo ${i + 1}`}
                  className={cn("site-reveal group relative block w-full overflow-hidden bg-[#131315] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white", row.aspect)}
                >
                  <SiteImg src={row.kind === "full" ? img.url : img.mediumUrl} alt={img.alt} className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.03]" />
                </button>
              ))}
            </div>
          ))}
          {g.hasMore ? (
            <div className="flex justify-center pt-10">
              <button type="button" onClick={g.showAll} className={theme.btnGhost}>
                See all photos ({g.all.length})
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      <ProjectFilms
        project={project}
        which="videos"
        className={cn(theme.container, "mt-20")}
        frameClassName="rounded-none"
        heading={(label) => <Eyebrow className="mb-6">{label}</Eyebrow>}
      />

      <ProjectFilms
        project={project}
        which="tours"
        className={cn(theme.container, "mt-20")}
        frameClassName="rounded-none"
        heading={(label) => <Eyebrow className="mb-6">{label}</Eyebrow>}
      />

      {g.next ? (
        <SiteLink href={`/portfolio/${g.next.slug}`} className="group relative isolate mt-24 block overflow-hidden border-t border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white">
          {g.next.cover ? (
            <>
              <SiteImg src={g.next.cover.mediumUrl} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40 transition duration-[1400ms] group-hover:scale-[1.04] group-hover:opacity-55" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/70 to-transparent" />
            </>
          ) : null}
          <div className={cn(theme.container, "flex items-end justify-between gap-8 py-20 @3xl:py-28")}>
            <div className="min-w-0">
              <Eyebrow>Next project</Eyebrow>
              <Display as="p" className="mt-6 break-words text-[2.2rem] @3xl:text-[4rem]">
                {g.next.title}
              </Display>
            </div>
            <ArrowRight className="h-10 w-10 shrink-0 text-[var(--site-accent)] transition duration-300 group-hover:translate-x-2" />
          </div>
        </SiteLink>
      ) : null}

      <BookingBand view={view} />
      <ProjectLightbox g={g} />
    </SiteShell>
  );
}

export function CinematicServices({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  return (
    <SiteShell view={view} page="services" preview={preview} device={device}>
      <PageTitle
        eyebrow="Services"
        title="What we create"
        intro={`Everything ${view.business.name} can produce for you. Not sure what you need? Tell us about the project and we’ll recommend the right fit.`}
      />
      <div className="pb-24 @3xl:pb-32">
        {view.allServices.length ? (
          <ServiceRows view={view} services={view.allServices} full />
        ) : (
          <p className={cn(theme.container, "text-lg text-white/65")}>Get in touch and we’ll put together the right package for your project.</p>
        )}
      </div>
      <BookingBand view={view} />
    </SiteShell>
  );
}

export function CinematicAbout({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const about = view.about;
  if (!about) return null;
  const [lead, ...rest] = about.paragraphs;
  const services = view.allServices.slice(0, 8);
  const text = (
    <div className="flex flex-col justify-center p-7 py-16 @3xl:p-14 @6xl:p-20">
      <Eyebrow className="site-rise">About</Eyebrow>
      <FittedHeadline as="h1" text={about.headline} maxLines={3} widthCqw={about.image ? 42 : 80} max={about.image ? 5.5 : 8} min="2.3rem" className="mt-7" stagger />
      {about.intro ? <p className="site-rise-3 mt-7 max-w-xl text-lg leading-relaxed text-white/70">{about.intro}</p> : null}
      <div className="mt-12 max-w-xl space-y-6 border-t border-white/10 pt-10">
        {lead ? <p className="whitespace-pre-line text-[1.25rem] leading-[1.5] font-semibold tracking-[-0.01em] text-white">{lead}</p> : null}
        {rest.map((p, i) => (
          <p key={i} className="whitespace-pre-line text-base leading-relaxed text-white/65">
            {p}
          </p>
        ))}
      </div>
      {services.length ? (
        <ol className="mt-12 max-w-xl border-t border-white/10">
          {services.map((s, i) => (
            <li key={s.id} className="flex items-baseline gap-5 border-b border-white/10 py-4">
              <span className="w-7 text-[11px] font-semibold tracking-[0.2em] text-[var(--site-accent)]">{pad2(i + 1)}</span>
              <span className="text-sm font-semibold uppercase tracking-[0.14em]">{s.name}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {view.business.social.length ? (
        <div className="mt-10 flex flex-wrap gap-2">
          {view.business.social.map((s) => (
            <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-[var(--site-accent)] hover:text-white">
              <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
            </SiteLink>
          ))}
        </div>
      ) : null}
    </div>
  );
  return (
    <SiteShell view={view} page="about" preview={preview} device={device}>
      {about.image ? (
        <section className="grid border-b border-white/10 @4xl:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#131315] @3xl:aspect-[16/10] @4xl:aspect-auto @4xl:min-h-[var(--site-hero-h)]">
            <SiteImg src={about.image.url} alt={about.image.alt} eager className="site-hero-zoom absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          {text}
        </section>
      ) : (
        <section className={cn(theme.container, "border-b border-white/10")}>{text}</section>
      )}
      <BookingBand view={view} />
    </SiteShell>
  );
}

const FORM_PANEL = "border border-white/10 bg-[#111113] p-6 @3xl:p-10";

export function CinematicContact({ view, form, preview, device }: { view: SiteView; form: ReactNode; preview: boolean; device: Device }) {
  const rows = contactRows(view);
  return (
    <SiteShell view={view} page="contact" preview={preview} device={device}>
      <PageTitle eyebrow="Contact" title="Let’s talk" intro={view.contactIntro} />
      <div className={cn(theme.container, "grid gap-14 pb-24 @4xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] @4xl:gap-16 @3xl:pb-32")}>
        <aside className="space-y-12">
          {rows.length ? (
            <ul className="border-t border-white/10">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-white/10 py-6">
                  <p className={cn(theme.eyebrow, "text-white/40")}>{r.label}</p>
                  {r.href ? (
                    <SiteLink href={r.href} newTab={r.label === "Website"} className="group mt-3 flex items-center justify-between gap-4 text-[1.15rem] font-semibold break-all transition hover:text-[var(--site-accent)] @3xl:text-[1.35rem]">
                      {r.value}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 transition group-hover:text-[var(--site-accent)]" />
                    </SiteLink>
                  ) : (
                    <p className="mt-3 text-[1.15rem] font-semibold">{r.value}</p>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {view.business.social.length ? (
            <div className="flex flex-wrap gap-2">
              {view.business.social.map((s) => (
                <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-[var(--site-accent)] hover:text-white">
                  <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                </SiteLink>
              ))}
            </div>
          ) : null}
          {view.links.showClientLogin ? (
            <p className="text-sm text-white/55">
              Already a client?{" "}
              <SiteLink href={view.links.clientLogin} className="text-white underline underline-offset-4 hover:text-[var(--site-accent)]">
                Sign in to your portal
              </SiteLink>
            </p>
          ) : null}
        </aside>
        <div className={FORM_PANEL}>
          <Display as="h2" className="text-[1.8rem] @3xl:text-[2.2rem]">
            {view.cta.heading}
          </Display>
          <p className="mt-4 mb-8 text-[15px] text-white/60">{view.cta.text}</p>
          {form}
        </div>
      </div>
    </SiteShell>
  );
}

export function CinematicRequest({ view, form }: { view: SiteView; form: ReactNode }) {
  return (
    <SiteShell view={view} page="request">
      <div className={cn(theme.container, "pt-20 pb-24 @3xl:pt-28 @3xl:pb-32")}>
        <div className="mx-auto max-w-3xl">
          <Eyebrow className="site-rise">{view.cta.label}</Eyebrow>
          <FittedHeadline as="h1" text={view.cta.heading} maxLines={3} widthCqw={62} max={6} min="2.2rem" className="mt-7" stagger />
          <p className="site-rise-3 mt-6 max-w-xl text-base leading-relaxed text-white/65">{view.cta.text}</p>
          <div className={cn(FORM_PANEL, "mt-12")}>{form}</div>
        </div>
      </div>
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// FAQ (homepage / service area section + the /faq page list)
// ---------------------------------------------------------------------------

export const CINEMATIC_FAQ_SKIN: FaqSkin = {
  list: "border-t border-white/10",
  item: (open) => cn("border-b border-white/10 transition-colors duration-500", open && "bg-white/[0.025]"),
  button:
    "group flex w-full items-start justify-between gap-6 py-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white @3xl:gap-10 @3xl:py-10",
  question: "text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-white @3xl:text-[1.55rem]",
  icon: (open) => (
    <span
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center border transition duration-300",
        open ? "rotate-45 border-[var(--site-accent)] bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "border-white/30 text-white group-hover:border-white"
      )}
      aria-hidden
    >
      <span className="relative block h-4 w-4">
        <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-current" />
        <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-current" />
      </span>
    </span>
  ),
  answer: "max-w-3xl pb-10 text-[16px] leading-relaxed text-white/65",
};

/** Homepage service areas: the map full-bleed in the container, cities as an uppercase index. */
function CinematicHomeAreas({ view, index }: { view: SiteView; index: number }) {
  const data = homeAreas(view)!;
  return (
    <section aria-label="Service areas" className="py-24 @3xl:py-32">
      <SectionHead
        index={index}
        eyebrow="Service areas"
        title={view.serviceAreas!.headline}
        action={
          <SiteLink href="/service-areas" className={theme.btnGhost}>
            All areas <ArrowRight className="h-4 w-4" />
          </SiteLink>
        }
      />
      <div className={theme.container}>
        <ServiceAreaMap view={view} className="mb-10" />
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {data.shown.map((a) => (
            <li key={a.slug} {...areaHoverProps(a.slug)}>
              <SiteLink href={a.href} className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-white">
                {a.city} <span className="text-white/35">{a.stateAbbr}</span>
              </SiteLink>
            </li>
          ))}
          {data.total > data.shown.length ? (
            <li>
              <SiteLink href="/service-areas" className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--site-accent)]">
                +{data.total - data.shown.length} more
              </SiteLink>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}

export function CinematicFaqSection({ view, items, index, more = false, title }: { view: SiteView; items: SiteFaqItem[]; index?: number; more?: boolean; title?: string }) {
  if (!items.length) return null;
  return (
    <section aria-label="Frequently asked questions" className="py-24 @3xl:py-32">
      <SectionHead
        index={index}
        eyebrow="FAQ"
        title={title ?? view.faq?.headline ?? "Questions"}
        action={
          more ? (
            <SiteLink href="/faq" className={theme.btnGhost}>
              All questions <ArrowRight className="h-4 w-4" />
            </SiteLink>
          ) : null
        }
      />
      <div className={theme.container}>
        <FaqAccordion items={items} skin={CINEMATIC_FAQ_SKIN} />
      </div>
    </section>
  );
}
