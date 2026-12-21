"use client";

/**
 * Studio — bold, expressive, contemporary agency. Warm off-white canvas, heavy grotesque display
 * type, asymmetric compositions, bento grids, pill controls and confident blocks of brand color.
 */

import { useId, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { SiteFaqItem, SitePortfolioProject, SiteService, SiteTestimonial, SiteView } from "@/lib/website/view";
import { areaHoverProps, FaqAccordion, projectAreaLink, type FaqSkin } from "@/components/website/site-local-shared";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { homeAreas } from "@/components/website/site-areas-section";
import { cn } from "@/lib/utils";
import { SITE_SECTION_SCROLL_MT, SITE_THEMES, SiteImg, SiteLink, SocialIcon, initials } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import { StudioArrow } from "@/components/website/themes/studio-chrome";
import {
  COL_SPAN,
  HeroMedia,
  PROJECT_SECTION_IDS,
  ProjectFilms,
  ProjectMetaLink,
  ProjectLightbox,
  contactRows,
  galleryRows,
  pad2,
  pageScroll,
  spanRows,
  usePortfolioFilter,
  useProjectGallery,
  GoogleReviewsLink,
} from "@/components/website/site-shared";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.studio;
export const DISPLAY = { fontFamily: theme.displayFont } as const;

export function Display({ as: Tag = "h2", className, children }: { as?: "h1" | "h2" | "h3" | "p"; className?: string; children: ReactNode }) {
  return (
    // Default leading goes last: tailwind-merge drops a leading-* that precedes a text-[size].
    <Tag className={cn(theme.display, className, !/\bleading-/.test(className ?? "") && "leading-[0.92]")} style={DISPLAY}>
      {children}
    </Tag>
  );
}

/** Display size that steps down for longer copy (heavy grotesque, mixed case). */
export function sizeFor(text: string, sizes: [string, string, string]): string {
  const n = text.length;
  return n <= 28 ? sizes[0] : n <= 56 ? sizes[1] : sizes[2];
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border border-[#121212]/15 bg-white px-3.5 py-1.5 text-[13px] font-semibold", className)}>
      <span className="h-2 w-2 rounded-full bg-[var(--site-accent)]" aria-hidden />
      {children}
    </span>
  );
}

export function SectionHead({ title, count, kicker, action }: { title: string; count?: number; kicker?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 @3xl:mb-14">
      <div className="min-w-0">
        {kicker ? <Tag className="mb-6">{kicker}</Tag> : null}
        <Display className="site-reveal-slide text-[2.7rem] @3xl:text-[4.6rem] @6xl:text-[5.6rem]">
          {title}
          {count ? <sup className="ml-2 align-super text-[0.32em] font-bold tracking-normal text-[#121212]/45">({pad2(count)})</sup> : null}
        </Display>
      </div>
      {action}
    </div>
  );
}

/** Rotating circular badge with the CTA label set on a ring. */
export function SpinBadge({ label, href, size = "md" }: { label: string; href: string; size?: "md" | "lg" }) {
  const ring = `${label} • ${label} • `.toUpperCase();
  const pathId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const box = size === "lg" ? "h-40 w-40 @3xl:h-48 @3xl:w-48" : "h-32 w-32";
  return (
    <SiteLink
      href={href}
      ariaLabel={label}
      className={cn("group relative inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--site-accent)] text-[var(--site-on-accent)] transition duration-500 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/30", box)}
    >
      <svg viewBox="0 0 200 200" className="site-spin absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="fill-current text-[15px] font-bold tracking-[0.12em]" style={{ fontFamily: "'SiteInter', ui-sans-serif, sans-serif" }}>
          <textPath href={`#${pathId}`} textLength={464} lengthAdjust="spacingAndGlyphs">
            {ring}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className={cn("relative transition-transform duration-500 group-hover:rotate-45", size === "lg" ? "h-10 w-10" : "h-8 w-8")} />
    </SiteLink>
  );
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

function Hero({ view }: { view: SiteView }) {
  const h = view.hero.headline;
  const chips = view.services.slice(0, 3);
  return (
    <section className={cn(theme.container, "pt-10 pb-12 @3xl:pt-16 @3xl:pb-16")}>
      <div className="grid gap-8 @4xl:grid-cols-12 @4xl:gap-6">
        <div className="flex min-w-0 flex-col justify-between gap-10 @4xl:col-span-7 @4xl:py-4">
          <div>
            <Tag className="site-rise">{view.hero.eyebrow}</Tag>
            <Display as="h1" className={cn("site-rise-2 mt-7 text-balance break-words", sizeFor(h, ["text-[3.2rem] @3xl:text-[6rem] @6xl:text-[7.4rem]", "text-[2.7rem] @3xl:text-[4.6rem] @6xl:text-[5.6rem]", "text-[2.3rem] @3xl:text-[3.7rem] @6xl:text-[4.4rem]"]))}>
              {h}
            </Display>
          </div>
          <div className="site-rise-3 space-y-8">
            {view.hero.intro ? <p className="max-w-lg text-[17px] leading-relaxed text-[#121212]/70">{view.hero.intro}</p> : null}
            <div className="flex flex-wrap items-center gap-3">
              <SiteLink href={view.links.request} className={theme.btnPrimary}>
                {view.cta.label} <StudioArrow />
              </SiteLink>
              {view.portfolio.length ? (
                <SiteLink href="/portfolio" className={theme.btnGhost}>
                  See the work
                </SiteLink>
              ) : null}
            </div>
            {chips.length ? (
              <ul className="flex flex-wrap gap-2" aria-label="Services">
                {chips.map((s) => (
                  <li key={s.id} className="rounded-full bg-[#121212]/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-[#121212]/75">
                    {s.name}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <div className="relative @4xl:col-span-5">
          <div className="site-rise-2 relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E4DED3] @4xl:aspect-[4/5] @4xl:rounded-[36px]">
            <HeroMedia
              view={view}
              imgClassName="site-hero-zoom"
              fallback={
                <div className="absolute inset-0 flex items-end bg-[var(--site-accent)] p-8 text-[var(--site-on-accent)]">
                  <span className="text-[38cqw] leading-[0.8] font-extrabold tracking-[-0.06em] @4xl:text-[18cqw]" style={DISPLAY} aria-hidden>
                    {initials(view.business.name)}
                  </span>
                </div>
              }
            />
          </div>
          <div className="absolute -bottom-8 -left-6 hidden @4xl:block">
            <SpinBadge label={view.cta.label} href={view.links.request} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee({ view }: { view: SiteView }) {
  const words = view.services.length ? view.services.map((s) => s.name) : [view.business.tagline || view.business.name];
  const run = [...words, ...words, ...words].slice(0, Math.max(words.length, 6));
  return (
    <div className="overflow-hidden py-6" aria-hidden>
      <div className="-mx-4 -rotate-[1.2deg] bg-[#121212] py-4 text-[#F3F0EA] @3xl:py-5">
        <div className="site-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {run.map((w, i) => (
                <span key={`${copy}-${i}`} className="flex items-center whitespace-nowrap text-[1.6rem] font-extrabold tracking-[-0.04em] @3xl:text-[2.4rem]" style={DISPLAY}>
                  <span className="px-6 @3xl:px-9">{w}</span>
                  <span className="text-[var(--site-accent)]">✶</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StudioCard({ p, className, eager }: { p: SitePortfolioProject; className?: string; eager?: boolean }) {
  return (
    <SiteLink
      href={`/portfolio/${p.slug}`}
      className={cn(
        "site-reveal group relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-[#E4DED3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40 @4xl:aspect-auto @4xl:h-full @4xl:rounded-[28px]",
        className
      )}
    >
      {p.cover ? (
        <SiteImg src={p.cover.mediumUrl} alt={p.cover.alt} eager={eager} className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-[22cqw] font-extrabold tracking-[-0.06em] text-[#121212]/10 @4xl:text-[9cqw]" style={DISPLAY} aria-hidden>
          {initials(p.title)}
        </span>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
      {p.category ? <span className="absolute top-4 left-4 max-w-[70%] truncate rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#121212] backdrop-blur @3xl:top-5 @3xl:left-5">{p.category}</span> : null}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white @3xl:p-6">
        <h3 className="line-clamp-3 min-w-0 text-balance break-words text-[1.3rem] leading-[1.02] font-extrabold tracking-[-0.04em] transition duration-500 group-hover:-translate-y-1 @3xl:text-[1.9rem]" style={DISPLAY}>
          {p.title}
        </h3>
        <span
          title={p.buttonLabel || "View project"}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#121212] transition duration-500 group-hover:rotate-45 group-hover:bg-[var(--site-accent)] group-hover:text-[var(--site-on-accent)]"
        >
          <ArrowUpRight className="h-5 w-5" aria-hidden />
          <span className="sr-only">{p.buttonLabel || "View project"}</span>
        </span>
      </div>
    </SiteLink>
  );
}

type BentoRow = { kind: "row"; spans: number[] } | { kind: "stack"; lead: number; flip?: boolean };

function bentoRows(n: number): BentoRow[] {
  const rows = (spans: number[][]) => spans.map((s) => ({ kind: "row" as const, spans: s }));
  if (n <= 0) return [];
  if (n === 1) return rows([[12]]);
  if (n === 2) return rows([[7, 5]]);
  if (n === 3) return [{ kind: "stack", lead: 7 }];
  if (n === 4) return rows([[7, 5], [5, 7]]);
  if (n === 5) return [{ kind: "stack", lead: 7 }, ...rows([[6, 6]])];
  if (n === 6) return [{ kind: "stack", lead: 7 }, ...rows([[4, 4, 4]])];
  // Larger sets: a lead stack, then rhythmical rows that always end full.
  return [{ kind: "stack", lead: 7 }, ...rows(spanRows(n - 3, [[5, 7], [4, 4, 4], [7, 5], [6, 6]]))];
}

/** Bento grid that adapts to however many projects there are (no empty cells). */
function Bento({ items, accentTile }: { items: SitePortfolioProject[]; accentTile?: ReactNode }) {
  const layout = bentoRows(items.length);
  let k = 0;
  const take = () => items[k++]!;
  return (
    <div className="space-y-3 @3xl:space-y-4">
      {layout.map((row, r) => {
        if (row.kind === "stack") {
          const lead = take();
          const a = take();
          const b = take();
          const side = COL_SPAN[12 - row.lead]!;
          return (
            <div key={r} className="grid gap-3 @3xl:gap-4 @4xl:h-[clamp(520px,62cqw,880px)] @4xl:grid-cols-12 @4xl:grid-rows-2">
              <StudioCard p={lead} eager={r === 0} className={cn(COL_SPAN[row.lead], "@4xl:row-span-2")} />
              <StudioCard p={a} className={side} />
              <StudioCard p={b} className={side} />
            </div>
          );
        }
        const single = row.spans.length === 1;
        return (
          <div key={r} className={cn("grid gap-3 @3xl:gap-4 @4xl:grid-cols-12", single && accentTile ? "@4xl:h-[clamp(320px,40cqw,560px)]" : single ? "@4xl:h-[clamp(340px,48cqw,640px)]" : "@4xl:h-[clamp(300px,38cqw,540px)]")}>
            {single && accentTile ? (
              <>
                <StudioCard p={take()} eager={r === 0} className={COL_SPAN[8]} />
                <div className={cn(COL_SPAN[4], "min-h-[260px]")}>{accentTile}</div>
              </>
            ) : (
              row.spans.map((span) => {
                const p = take();
                return <StudioCard key={p.slug} p={p} eager={r === 0} className={COL_SPAN[span]} />;
              })
            )}
          </div>
        );
      })}
    </div>
  );
}

function AccentTile({ view }: { view: SiteView }) {
  const more = view.portfolio.length > 1;
  return (
    <SiteLink
      href={more ? "/portfolio" : view.links.request}
      className="group flex h-full flex-col justify-between rounded-[24px] bg-[var(--site-accent)] p-7 text-[var(--site-on-accent)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40 @4xl:rounded-[28px]"
    >
      <span className="text-[13px] font-semibold opacity-75">{more ? `${view.portfolio.length} projects` : view.cta.label}</span>
      <span className="flex items-end justify-between gap-4">
        <span className="text-balance text-[2rem] leading-[0.95] font-extrabold tracking-[-0.045em] @3xl:text-[2.6rem]" style={DISPLAY}>
          {more ? "See all the work" : view.cta.heading}
        </span>
        <ArrowUpRight className="h-9 w-9 shrink-0 transition duration-500 group-hover:rotate-45" />
      </span>
    </SiteLink>
  );
}

export function ServiceList({ view, services, full = false }: { view: SiteView; services: SiteService[]; full?: boolean }) {
  return (
    <ol className="border-b-2 border-[#121212]">
      {services.map((s, i) => (
        <li
          key={s.id}
          className="site-reveal group grid gap-6 border-t-2 border-[#121212] py-9 @3xl:py-12 @4xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @4xl:gap-12"
        >
          <div className="flex min-w-0 items-start gap-5 @3xl:gap-8">
            <span
              className="w-[2.2ch] shrink-0 text-[3.4rem] leading-[0.8] font-extrabold tracking-[-0.06em] text-[#121212]/15 transition-colors duration-500 group-hover:text-[var(--site-accent)] @3xl:text-[5.5rem]"
              style={DISPLAY}
              aria-hidden
            >
              {pad2(i + 1)}
            </span>
            <Display as="h3" className="min-w-0 break-words pt-1 text-[1.9rem] leading-[0.98] @3xl:text-[2.8rem]">
              {s.name}
            </Display>
          </div>
          <div className="flex min-w-0 flex-col gap-6 @4xl:pt-2">
            {s.description ? <p className="max-w-xl text-[16px] leading-relaxed text-[#121212]/70">{s.description}</p> : null}
            {s.includes.length && (full || services.length <= 5) ? (
              <ul className="grid gap-x-8 gap-y-2.5 @3xl:grid-cols-2">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-[15px] font-medium">
                    <Plus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]" strokeWidth={3} /> {inc}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex flex-wrap items-center gap-3">
              {s.priceLabel ? <span className="rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold">{s.priceLabel}</span> : null}
              <SiteLink href={view.links.request} className="group/btn inline-flex items-center gap-2 rounded-full py-1 pr-1 pl-4 text-[14px] font-semibold transition hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]">
                Book this <StudioArrow className="h-8 w-8" />
              </SiteLink>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function QuoteCard({ t, i }: { t: SiteTestimonial; i: number }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col justify-between gap-8 rounded-[24px] bg-white p-7 text-[#121212] transition duration-500 hover:rotate-0 @3xl:p-8",
        i % 3 === 0 ? "@4xl:-rotate-[1.4deg]" : i % 3 === 1 ? "@4xl:rotate-[1deg] @4xl:translate-y-4" : "@4xl:-rotate-[0.6deg]"
      )}
    >
      <blockquote className="whitespace-pre-line text-[17px] leading-relaxed font-medium">{t.quote}</blockquote>
      {t.name || t.title ? (
        <figcaption className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#121212] text-[13px] font-bold text-white">{initials(t.name || t.title)}</span>
          <span className="min-w-0 text-[14px] leading-tight">
            {t.name ? <span className="block font-semibold">{t.name}</span> : null}
            {t.title ? <span className="block text-[#121212]/55">{t.title}</span> : null}
            {t.dateLabel ? <span className="mt-1 block text-[12px] text-[#121212]/45">{t.dateLabel}</span> : null}
          </span>
        </figcaption>
      ) : t.dateLabel ? (
        <figcaption className="text-[12px] text-[#121212]/45">{t.dateLabel}</figcaption>
      ) : null}
    </figure>
  );
}

export function Testimonials({ view }: { view: SiteView }) {
  const row = useRef<HTMLDivElement>(null);
  const items = view.testimonials;
  const google = view.googleReviewsUrl;
  const googleLink = google ? (
    <GoogleReviewsLink href={google} className="h-12 rounded-full border-2 border-current px-6 text-[15px] font-semibold transition hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current" />
  ) : null;
  if (!items.length && !googleLink) return null;
  const one = items.length === 1 ? items[0]! : null;
  return (
    <section aria-labelledby="studio-testimonials" className="px-2 py-6 @3xl:px-3">
      <div className="overflow-hidden rounded-[32px] bg-[var(--site-accent)] text-[var(--site-on-accent)] @3xl:rounded-[40px]">
        <div className={cn(theme.container, "py-16 @3xl:py-24")}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Display className="text-[2.6rem] @3xl:text-[4.4rem]">
              <span id="studio-testimonials">Kind words</span>
            </Display>
            {items.length > 3 ? (
              <div className="flex gap-2">
                <button type="button" onClick={() => pageScroll(row.current, -1)} aria-label="Previous testimonials" className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-current transition hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => pageScroll(row.current, 1)} aria-label="More testimonials" className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-current transition hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            ) : null}
          </div>
          {one ? (
            <figure className="site-reveal max-w-5xl">
              <blockquote className={cn("whitespace-pre-line font-bold tracking-[-0.035em]", one.quote.length > 240 ? "text-[1.5rem] leading-[1.3] @3xl:text-[2rem]" : "text-[2rem] leading-[1.1] @3xl:text-[3.2rem]")} style={DISPLAY}>
                “{one.quote}”
              </blockquote>
              {one.name || one.title ? (
                <figcaption className="mt-8 text-[15px]">
                  {one.name ? <span className="font-semibold">{one.name}</span> : null}
                  {one.name && one.title ? <span className="opacity-60"> — </span> : null}
                  {one.title ? <span className="opacity-70">{one.title}</span> : null}
                </figcaption>
              ) : null}
            </figure>
          ) : !items.length ? (
            <p className="max-w-3xl text-[1.4rem] font-semibold leading-[1.3] @3xl:text-[1.9rem]" style={DISPLAY}>
              Read what clients say about working with us.
            </p>
          ) : items.length <= 3 ? (
            <div className={cn("grid gap-4 pb-4", items.length === 2 ? "@3xl:grid-cols-2" : "@4xl:grid-cols-3")}>
              {items.map((t, i) => (
                <QuoteCard key={t.id} t={t} i={i} />
              ))}
            </div>
          ) : (
            <div
              ref={row}
              tabIndex={0}
              aria-label="Client testimonials"
              className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((t, i) => (
                <div key={t.id} className="w-[86%] shrink-0 snap-start @3xl:w-[calc(50%-8px)] @5xl:w-[calc(33.333%-11px)]">
                  <QuoteCard t={t} i={i} />
                </div>
              ))}
            </div>
          )}
          {googleLink ? <div className="mt-8">{googleLink}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function BigCta({ view }: { view: SiteView }) {
  return (
    <section className={cn(theme.container, "py-20 @3xl:py-28")}>
      <div className="grid items-end gap-10 @4xl:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Tag>{view.cta.label}</Tag>
          <Display className={cn("site-reveal-slide mt-6 text-balance break-words", sizeFor(view.cta.heading, ["text-[3rem] @3xl:text-[6rem] @6xl:text-[7.5rem]", "text-[2.6rem] @3xl:text-[4.6rem] @6xl:text-[5.6rem]", "text-[2.2rem] @3xl:text-[3.6rem]"]))}>
            {view.cta.heading}
          </Display>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-[#121212]/65">{view.cta.text}</p>
          <div className="mt-8 flex flex-wrap gap-3 @4xl:hidden">
            <SiteLink href={view.links.request} className={theme.btnPrimary}>
              {view.cta.label} <StudioArrow />
            </SiteLink>
          </div>
        </div>
        <div className="hidden flex-col items-center gap-5 @4xl:flex">
          <SpinBadge label={view.cta.label} href={view.links.request} size="lg" />
          <SiteLink href="/contact" className="text-[14px] font-semibold underline decoration-2 underline-offset-4 hover:text-[var(--site-accent)]">
            Or send a message
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

export function StudioHome({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  return (
    <SiteShell view={view} page="home" preview={preview} device={device}>
      <Hero view={view} />
      <Marquee view={view} />
      {view.featured.length ? (
        <section className={cn(theme.container, "py-16 @3xl:py-24")}>
          <SectionHead
            kicker="Selected work"
            title="Featured projects"
            count={view.featured.length}
            action={
              view.portfolio.length > view.featured.length || view.featured.length > 1 ? (
                <SiteLink href="/portfolio" className={cn(theme.btnGhost, "group")}>
                  All projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </SiteLink>
              ) : null
            }
          />
          <Bento items={view.featured} accentTile={view.featured.length === 1 ? <AccentTile view={view} /> : undefined} />
        </section>
      ) : null}
      {view.services.length ? (
        <section className={cn(theme.container, "py-16 @3xl:py-24")}>
          <SectionHead
            kicker="Services"
            title="What we do"
            count={view.services.length}
            action={
              view.allServices.length > view.services.length ? (
                <SiteLink href="/services" className={theme.btnGhost}>
                  All services
                </SiteLink>
              ) : null
            }
          />
          <ServiceList view={view} services={view.services} />
        </section>
      ) : null}
      <Testimonials view={view} />
      {homeAreas(view) ? <StudioHomeAreas view={view} /> : null}
      {view.faq?.showOnHome ? <StudioFaqSection view={view} items={view.faq.featured} more={view.faq.items.length > view.faq.featured.length} /> : null}
      <BigCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Inner pages
// ---------------------------------------------------------------------------

export function PageTitle({ kicker, title, count, intro }: { kicker: string; title: string; count?: number; intro?: string }) {
  return (
    <div className={cn(theme.container, "pt-14 pb-10 @3xl:pt-20 @3xl:pb-14")}>
      <Tag className="site-rise">{kicker}</Tag>
      <Display as="h1" className={cn("site-rise-2 mt-6 text-balance break-words", sizeFor(title, ["text-[3.6rem] @3xl:text-[7.5rem] @6xl:text-[9rem]", "text-[2.8rem] @3xl:text-[5rem]", "text-[2.3rem] @3xl:text-[3.8rem]"]))}>
        {title}
        {count ? <sup className="ml-2 align-super text-[0.25em] font-bold tracking-normal text-[#121212]/45">({pad2(count)})</sup> : null}
      </Display>
      {intro ? <p className="site-rise-3 mt-6 max-w-2xl text-[17px] leading-relaxed text-[#121212]/65">{intro}</p> : null}
    </div>
  );
}

export function StudioPortfolio({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const { categories, filter, setFilter, items } = usePortfolioFilter(view);
  return (
    <SiteShell view={view} page="portfolio" preview={preview} device={device}>
      <PageTitle kicker="Portfolio" title="Work" count={view.portfolio.length || undefined} intro={view.portfolio.length ? `Recent projects by ${view.business.name}.` : undefined} />
      {view.portfolio.length === 0 ? (
        <div className={cn(theme.container, "pb-24")}>
          <div className="flex flex-col items-start gap-6 rounded-[28px] border-2 border-dashed border-[#121212]/20 p-8 @3xl:p-14">
            <Display as="p" className="max-w-[18ch] text-[2rem] @3xl:text-[3rem]">
              New work is on the way.
            </Display>
            <p className="max-w-md text-[17px] text-[#121212]/65">In the meantime, we’d love to hear about your project.</p>
            <SiteLink href={view.links.request} className={theme.btnPrimary}>
              {view.cta.label} <StudioArrow />
            </SiteLink>
          </div>
        </div>
      ) : (
        <div className={cn(theme.container, "pb-20 @3xl:pb-28")}>
          {categories.length > 1 ? (
            <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {[{ name: null as string | null, count: view.portfolio.length }, ...categories].map((c) => {
                const on = filter === c.name;
                return (
                  <button
                    key={c.name ?? "all"}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c.name)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2",
                      on ? "border-[#121212] bg-[#121212] text-white" : "border-[#121212]/15 hover:border-[#121212]"
                    )}
                  >
                    {c.name ?? "All"}
                    <span className={cn("rounded-full px-1.5 text-[11px]", on ? "bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-[#121212]/[0.07]")}>{c.count}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
          <Bento key={filter ?? "all"} items={items} />
        </div>
      )}
      <BigCta view={view} />
    </SiteShell>
  );
}

export function StudioProject({ view, project, preview, device }: { view: SiteView; project: SitePortfolioProject; preview: boolean; device: Device }) {
  const area = projectAreaLink(view, project);
  const g = useProjectGallery(view, project);
  const rows = galleryRows(g.visible);
  return (
    <SiteShell view={view} page="project" preview={preview} device={device}>
      <div className={cn(theme.container, "pt-10 @3xl:pt-14")}>
        <SiteLink href="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold transition hover:bg-[#121212] hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All work
        </SiteLink>
        <div className="mt-10 grid gap-10 @4xl:grid-cols-12 @4xl:items-end">
          <div className="min-w-0 @4xl:col-span-8">
            {project.category ? <Tag className="site-rise mb-6">{project.category}</Tag> : null}
            <Display as="h1" className={cn("site-rise-2 text-balance break-words", sizeFor(project.title, ["text-[3rem] @3xl:text-[5.6rem] @6xl:text-[6.6rem]", "text-[2.5rem] @3xl:text-[4.2rem]", "text-[2.2rem] @3xl:text-[3.4rem]"]))}>
              {project.title}
            </Display>
          </div>
          <div className="site-rise-3 rounded-[24px] bg-white p-6 @4xl:col-span-4">
            {g.metaItems.length ? (
              <ul className="flex flex-wrap gap-2">
                {g.metaItems.map((m) => (
                  <li key={m.key} className="rounded-full bg-[#F3F0EA] px-3 py-1.5 text-[13px] font-semibold">
                    <ProjectMetaLink item={m} />
                  </li>
                ))}
              </ul>
            ) : null}
            <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "mt-5 w-full justify-between")}>
              {view.cta.label} <StudioArrow />
            </SiteLink>
          </div>
        </div>
        {project.description ? <p className="mt-10 max-w-3xl whitespace-pre-line text-[1.2rem] leading-[1.55] font-medium text-[#121212]/80 @3xl:text-[1.35rem]">{project.description}</p> : null}
        {area ? (
          <SiteLink href={area.href} className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#121212]/[0.06] px-4 py-2 text-sm font-semibold text-[#121212] transition hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)]">
            {area.text} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </SiteLink>
        ) : null}
      </div>

      {project.cover ? (
        <div className={cn(theme.container, "mt-12")}>
          <button
            type="button"
            onClick={() => g.openPhoto(project.cover!.id)}
            aria-label="Open cover photo"
            className="site-rise block aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#E4DED3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40 @3xl:aspect-[16/9] @3xl:rounded-[36px]"
          >
            <SiteImg src={project.cover.url} alt={project.cover.alt} eager className="h-full w-full object-cover" />
          </button>
        </div>
      ) : null}

      <div className={cn(theme.container, "py-12 @3xl:py-16")}>
        {g.visible.length ? (
          <div id={PROJECT_SECTION_IDS.photos} className={cn("space-y-3 @3xl:space-y-4", SITE_SECTION_SCROLL_MT)}>
            {rows.map((row, r) => (
              <div key={r} className={cn("grid gap-3 @3xl:gap-4", row.kind === "pair" && "@3xl:grid-cols-2", row.kind === "solo" && "@3xl:mx-auto @3xl:w-1/2")}>
                {row.items.map(({ img, i }) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => g.openPhoto(g.visible[i]!.id)}
                    aria-label={`Open photo ${i + 1}`}
                    className={cn("site-reveal group relative block w-full overflow-hidden rounded-[24px] bg-[#E4DED3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40", row.aspect)}
                  >
                    <SiteImg src={row.kind === "full" ? img.url : img.mediumUrl} alt={img.alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                  </button>
                ))}
              </div>
            ))}
            {g.hasMore ? (
              <div className="flex justify-center pt-6">
                <button type="button" onClick={g.showAll} className={theme.btnGhost}>
                  See all photos ({g.all.length})
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
        <ProjectFilms
          project={project}
          className="mt-16"
          frameClassName="rounded-[24px]"
          heading={(label) => (
            <Display as="h2" className="mb-6 text-[2rem] @3xl:text-[2.8rem]">
              {label}
            </Display>
          )}
        />
        {g.next ? (
          <SiteLink
            href={`/portfolio/${g.next.slug}`}
            className="group mt-16 flex items-center gap-5 rounded-[28px] bg-[#121212] p-4 pr-6 text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40 @3xl:mt-20 @3xl:gap-8 @3xl:p-5 @3xl:pr-8"
          >
            <span className="relative hidden aspect-square w-28 shrink-0 overflow-hidden rounded-[20px] bg-white/10 @3xl:block @3xl:w-36">
              {g.next.cover ? <SiteImg src={g.next.cover.thumbUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-white/55">Next project</span>
              <span className="mt-2 block truncate text-[1.8rem] leading-none font-extrabold tracking-[-0.045em] @3xl:text-[3rem]" style={DISPLAY}>
                {g.next.title}
              </span>
            </span>
            <StudioArrow className="h-14 w-14" />
          </SiteLink>
        ) : null}
      </div>
      <BigCta view={view} />
      <ProjectLightbox g={g} />
    </SiteShell>
  );
}

export function StudioServices({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  return (
    <SiteShell view={view} page="services" preview={preview} device={device}>
      <PageTitle
        kicker="Services"
        title="What we do"
        count={view.allServices.length || undefined}
        intro={`Everything ${view.business.name} can create for you. Not sure what you need? Tell us about the project and we’ll recommend the right fit.`}
      />
      <div className={cn(theme.container, "pb-16")}>
        {view.allServices.length ? (
          <ServiceList view={view} services={view.allServices} full />
        ) : (
          <p className="text-[17px] text-[#121212]/65">Get in touch and we’ll put together the right package for your project.</p>
        )}
      </div>
      <BigCta view={view} />
    </SiteShell>
  );
}

export function StudioAbout({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const about = view.about;
  if (!about) return null;
  const [lead, ...rest] = about.paragraphs;
  const services = view.allServices.slice(0, 10);
  return (
    <SiteShell view={view} page="about" preview={preview} device={device}>
      <PageTitle kicker="About" title={about.headline} intro={about.intro} />
      <div className={cn(theme.container, "pb-20 @3xl:pb-28")}>
        <div className={cn("grid gap-10 @4xl:gap-14", about.image && "@4xl:grid-cols-12")}>
          {about.image ? (
            <div className="relative @4xl:col-span-5">
              <div className="site-rise relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#E4DED3] @3xl:aspect-[4/3] @4xl:aspect-[4/5] @4xl:rounded-[36px]">
                <SiteImg src={about.image.url} alt={about.image.alt} eager className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <span
                className="absolute -top-5 -right-3 inline-flex h-24 w-24 rotate-[10deg] items-center justify-center rounded-full bg-[var(--site-accent)] text-[2rem] font-extrabold tracking-[-0.05em] text-[var(--site-on-accent)] @3xl:h-28 @3xl:w-28"
                style={DISPLAY}
                aria-hidden
              >
                {initials(view.business.name)}
              </span>
            </div>
          ) : null}
          <div className={cn("min-w-0", about.image ? "@4xl:col-span-7" : "max-w-4xl")}>
            {lead ? (
              <p className="whitespace-pre-line text-[1.6rem] leading-[1.2] font-bold tracking-[-0.03em] @3xl:text-[2.2rem]" style={DISPLAY}>
                {lead}
              </p>
            ) : null}
            {rest.length ? (
              <div className="mt-10 gap-10 space-y-5 @5xl:columns-2 @5xl:space-y-0 [&>p]:mb-5 [&>p]:break-inside-avoid">
                {rest.map((p, i) => (
                  <p key={i} className="whitespace-pre-line text-[17px] leading-relaxed text-[#121212]/70">
                    {p}
                  </p>
                ))}
              </div>
            ) : null}
            {services.length ? (
              <div className="mt-12 border-t-2 border-[#121212] pt-6">
                <p className="text-[13px] font-semibold text-[#121212]/55">What we do</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s.id} className="rounded-full border-2 border-[#121212] px-4 py-2 text-[14px] font-semibold">
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {view.business.social.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {view.business.social.map((s) => (
                  <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white transition hover:bg-[#121212] hover:text-white">
                    <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                  </SiteLink>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <BigCta view={view} />
    </SiteShell>
  );
}

const FORM_CARD = "rounded-[28px] bg-white p-6 @3xl:rounded-[32px] @3xl:p-10";

export function StudioContact({ view, form, preview, device }: { view: SiteView; form: ReactNode; preview: boolean; device: Device }) {
  const rows = contactRows(view);
  return (
    <SiteShell view={view} page="contact" preview={preview} device={device}>
      <PageTitle kicker="Contact" title="Say hello" intro={view.contactIntro} />
      <div className={cn(theme.container, "grid gap-10 pb-20 @4xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] @4xl:gap-14 @3xl:pb-28")}>
        <aside className="space-y-3">
          {rows.map((r) =>
            r.href ? (
              <SiteLink
                key={r.label}
                href={r.href}
                newTab={r.label === "Website"}
                className="group flex items-center justify-between gap-4 rounded-[24px] bg-white p-5 transition hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/40 @3xl:p-6"
              >
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold opacity-55">{r.label}</span>
                  <span className="mt-1 block break-all text-[1.15rem] font-bold tracking-[-0.02em] @3xl:text-[1.3rem]">{r.value}</span>
                </span>
                <StudioArrow />
              </SiteLink>
            ) : (
              <div key={r.label} className="rounded-[24px] bg-white p-5 @3xl:p-6">
                <span className="block text-[13px] font-semibold text-[#121212]/55">{r.label}</span>
                <span className="mt-1 block text-[1.15rem] font-bold tracking-[-0.02em]">{r.value}</span>
              </div>
            )
          )}
          {view.business.social.length ? (
            <div className="flex flex-wrap gap-2 pt-3">
              {view.business.social.map((s) => (
                <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white transition hover:bg-[#121212] hover:text-white">
                  <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                </SiteLink>
              ))}
            </div>
          ) : null}
          {view.links.showClientLogin ? (
            <p className="pt-4 text-[15px] text-[#121212]/65">
              Already a client?{" "}
              <SiteLink href={view.links.clientLogin} className="font-semibold text-[#121212] underline decoration-2 underline-offset-4 hover:text-[var(--site-accent)]">
                Sign in to your portal
              </SiteLink>
            </p>
          ) : null}
        </aside>
        <div className={FORM_CARD}>
          <Display as="h2" className="text-[2rem] @3xl:text-[2.6rem]">
            {view.cta.heading}
          </Display>
          <p className="mt-3 mb-8 text-[16px] text-[#121212]/60">{view.cta.text}</p>
          {form}
        </div>
      </div>
    </SiteShell>
  );
}

export function StudioRequest({ view, form }: { view: SiteView; form: ReactNode }) {
  return (
    <SiteShell view={view} page="request">
      <div className={cn(theme.container, "pt-12 pb-20 @3xl:pt-20 @3xl:pb-28")}>
        <div className="mx-auto max-w-3xl">
          <Tag className="site-rise">{view.cta.label}</Tag>
          <Display as="h1" className="site-rise-2 mt-6 text-balance text-[2.6rem] @3xl:text-[4.4rem]">
            {view.cta.heading}
          </Display>
          <p className="site-rise-3 mt-5 max-w-xl text-[17px] leading-relaxed text-[#121212]/65">{view.cta.text}</p>
          <div className={cn(FORM_CARD, "mt-10")}>{form}</div>
        </div>
      </div>
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const STUDIO_FAQ_SKIN: FaqSkin = {
  list: "space-y-3",
  item: (open) => cn("rounded-[24px] transition-colors duration-500 @3xl:rounded-[28px]", open ? "bg-[#121212] text-white" : "bg-white text-[#121212]"),
  button:
    "group flex w-full items-center justify-between gap-6 rounded-[24px] px-6 py-6 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/30 @3xl:rounded-[28px] @3xl:px-8 @3xl:py-7",
  question: "text-balance text-[1.35rem] leading-[1.08] font-extrabold tracking-[-0.035em] @3xl:text-[1.9rem]",
  questionStyle: DISPLAY,
  icon: (open) => (
    <span
      className={cn(
        "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition duration-500",
        open ? "rotate-45 bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-[#F3F0EA] text-[#121212] group-hover:bg-[var(--site-accent)] group-hover:text-[var(--site-on-accent)]"
      )}
      aria-hidden
    >
      <Plus className="h-5 w-5" strokeWidth={2.5} />
    </span>
  ),
  answer: "max-w-3xl px-6 pb-8 text-[17px] leading-relaxed text-white/75 @3xl:px-8",
};

/** Homepage service areas: poster-framed map with the cities as pills below. */
function StudioHomeAreas({ view }: { view: SiteView }) {
  const data = homeAreas(view)!;
  return (
    <section aria-label="Service areas" className={cn(theme.container, "py-16 @3xl:py-24")}>
      <SectionHead
        kicker="Service areas"
        title={view.serviceAreas!.headline}
        count={data.total}
        action={
          <SiteLink href="/service-areas" className={theme.btnGhost}>
            All areas
          </SiteLink>
        }
      />
      <ServiceAreaMap view={view} className="mb-8" />
      <ul className="flex flex-wrap gap-2">
        {data.shown.map((a) => (
          <li key={a.slug} {...areaHoverProps(a.slug)}>
            <SiteLink
              href={a.href}
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-[#121212]/10 bg-white px-4 text-[15px] font-semibold transition hover:border-[#121212] hover:bg-[#121212] hover:text-white"
            >
              {a.city}
              <span className="text-[12px] font-bold opacity-50">{a.stateAbbr}</span>
            </SiteLink>
          </li>
        ))}
        {data.total > data.shown.length ? (
          <li>
            <SiteLink href="/service-areas" className="inline-flex h-11 items-center rounded-full bg-[#121212] px-4 text-[15px] font-semibold text-white">
              +{data.total - data.shown.length} more
            </SiteLink>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

export function StudioFaqSection({ view, items, more = false, title, kicker = "FAQ" }: { view: SiteView; items: SiteFaqItem[]; more?: boolean; title?: string; kicker?: string }) {
  if (!items.length) return null;
  return (
    <section aria-label="Frequently asked questions" className={cn(theme.container, "py-16 @3xl:py-24")}>
      <div className="grid gap-10 @5xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @5xl:gap-14">
        <div>
          <SectionHead
            kicker={kicker}
            title={title ?? view.faq?.headline ?? "Questions"}
            action={
              more ? (
                <SiteLink href="/faq" className={theme.btnGhost}>
                  All questions
                </SiteLink>
              ) : null
            }
          />
        </div>
        <FaqAccordion items={items} skin={STUDIO_FAQ_SKIN} />
      </div>
    </section>
  );
}
