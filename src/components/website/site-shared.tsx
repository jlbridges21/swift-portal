"use client";

/**
 * Business Website — behavior and layout logic shared by every template.
 *
 * Templates differ in presentation only; anything that decides WHAT is shown (hero media, gallery
 * rhythm, portfolio filters, project navigation, contact rows, carousels) lives here so all six
 * templates behave the same and the editor preview matches the live site.
 */

import { Fragment, useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Mail, MapPin, Phone, Play, X } from "lucide-react";
import type { SiteImage, SitePageKey, SitePortfolioProject, SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { SITE_SECTION_SCROLL_MT, SiteImg, SiteLink, homeLogoClick, sectionLinkClick, useSiteNav } from "@/components/website/site-ui";
import { SmartVideo } from "@/components/media/smart-video";

// ---------------------------------------------------------------------------
// Hero media (photo, uploaded background video, YouTube background) with a designed fallback
// ---------------------------------------------------------------------------

export function HeroMedia({
  view,
  fallback,
  imgClassName,
}: {
  view: SiteView;
  /** Shown when the business has no hero photo/video (never stock photography). */
  fallback: ReactNode;
  /** Extra classes for the photo / poster (e.g. a zoom-in or parallax animation). */
  imgClassName?: string;
}) {
  const { preview } = useSiteNav();
  const m = view.hero.media;
  const cover = cn("absolute inset-0 h-full w-full object-cover", imgClassName);
  if (m.kind === "image") return <SiteImg src={m.url} alt={m.alt} eager className={cover} />;
  if (m.kind === "file-video") {
    if (preview) {
      return (
        <>
          {m.posterUrl ? <SiteImg src={m.posterUrl} alt="" eager className={cover} /> : null}
          <span className="absolute right-6 bottom-6 z-20 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white">
            <Play className="h-3 w-3 fill-current" /> Background video
          </span>
        </>
      );
    }
    if (m.stream) {
      // Fast playback: muted 1080p (or smaller, to fit) stream, poster shown until the first frame.
      return (
        <SmartVideo
          variant="background"
          src={m.src}
          stream={m.stream}
          poster={m.posterUrl}
          preload="metadata"
          ariaHidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      );
    }
    return (
      <video
        src={m.src}
        poster={m.posterUrl ?? undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  if (m.kind === "video") {
    if (preview) {
      return (
        <>
          <SiteImg src={m.posterUrl} alt="" eager className={cover} />
          <span className="absolute right-6 bottom-6 z-20 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white">
            <Play className="h-3 w-3 fill-current" /> Background video
          </span>
        </>
      );
    }
    const src = `https://www.youtube-nocookie.com/embed/${m.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${m.youtubeId}&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3`;
    return (
      <div className="absolute inset-0 overflow-hidden [container-type:size]" aria-hidden>
        <SiteImg src={m.posterUrl} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        <iframe
          src={src}
          title="Background video"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] -translate-x-1/2 -translate-y-1/2 border-0"
        />
      </div>
    );
  }
  return <>{fallback}</>;
}

/** Film-grain texture (inline SVG noise), used sparingly by dark templates. */
export const GRAIN_BG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// ---------------------------------------------------------------------------
// Typography helpers
// ---------------------------------------------------------------------------

/**
 * Break a headline into balanced lines (by character count) so oversized display type gets
 * intentional breaks instead of a ragged browser wrap. Each line may still wrap on narrow screens.
 */
export function balancedLines(text: string, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return words;
  const total = text.trim().length;
  const lines = Math.max(1, Math.min(maxLines, words.length, Math.ceil(total / 14)));
  const target = total / lines;
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    const remainingLines = lines - out.length;
    if (cur && next.length > target * 1.08 && remainingLines > 1) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * Container-relative font size that keeps the longest line inside `widthCqw` of the container.
 * `charEm` is the typeface's average uppercase/lowercase advance in em.
 */
export function fitCqw(lines: string[], { widthCqw, charEm, max }: { widthCqw: number; charEm: number; max: number }): number {
  const longest = Math.max(1, ...lines.map((l) => l.length));
  return Math.min(max, widthCqw / (longest * charEm));
}

/** Split off the last word(s) of a headline for an italic / accent emphasis. */
export function splitTail(text: string, words = 1): [string, string] {
  const parts = text.trim().split(/\s+/);
  if (parts.length <= words) return ["", text.trim()];
  return [parts.slice(0, -words).join(" "), parts.slice(-words).join(" ")];
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------

/**
 * Split `count` items into rows of 12-column spans, cycling through `patterns`, and finishing
 * with a row that exactly fits what's left — so no grid ever ends in an orphaned half row.
 */
export function spanRows(count: number, patterns: number[][], tail: Record<number, number[]> = {}): number[][] {
  const rows: number[][] = [];
  let left = count;
  let p = 0;
  const fallbackTail: Record<number, number[]> = { 1: [12], 2: [6, 6], 3: [4, 4, 4], ...tail };
  const pairRow = patterns.find((x) => x.length === 2) ?? [6, 6];
  while (left > 0) {
    const pattern = patterns[p % patterns.length]!;
    // Never start a pattern that would leave a single item stranded on its own row.
    if (pattern.length <= left && left - pattern.length !== 1) {
      rows.push(pattern);
      left -= pattern.length;
      p += 1;
    } else if (left <= 3) {
      rows.push(fallbackTail[left]!);
      left = 0;
    } else {
      rows.push(pairRow);
      left -= 2;
    }
  }
  return rows;
}

/** Tailwind needs literal class names — container-query column spans for the 12-column grid. */
export const COL_SPAN: Record<number, string> = {
  3: "@4xl:col-span-3",
  4: "@4xl:col-span-4",
  5: "@4xl:col-span-5",
  6: "@4xl:col-span-6",
  7: "@4xl:col-span-7",
  8: "@4xl:col-span-8",
  12: "@4xl:col-span-12",
};

export type Orientation = "portrait" | "landscape" | "square" | "unknown";

export function orientation(img: Pick<SiteImage, "width" | "height"> | null | undefined): Orientation {
  if (!img?.width || !img?.height) return "unknown";
  const r = img.width / img.height;
  if (r < 0.9) return "portrait";
  if (r > 1.1) return "landscape";
  return "square";
}

export type GalleryRow =
  | { kind: "full"; items: { img: SiteImage; i: number }[]; aspect: string }
  | { kind: "pair"; items: { img: SiteImage; i: number }[]; aspect: string }
  | { kind: "solo"; items: { img: SiteImage; i: number }[]; aspect: string };

/**
 * Aspect-aware gallery rhythm: landscape photos alternate between full-width and paired rows,
 * portrait photos are always paired (never cropped into a wide strip), and a lone portrait photo
 * is shown at its natural shape instead of being stretched.
 */
export function galleryRows(photos: SiteImage[], { fullEvery = 3 }: { fullEvery?: number } = {}): GalleryRow[] {
  const rows: GalleryRow[] = [];
  let i = 0;
  while (i < photos.length) {
    const img = photos[i]!;
    const o = orientation(img);
    const nextImg = photos[i + 1];
    const wantFull = rows.length % fullEvery === 0;
    if (o !== "portrait" && (wantFull || !nextImg)) {
      rows.push({ kind: "full", items: [{ img, i }], aspect: o === "square" ? "aspect-[4/3]" : "aspect-[16/9]" });
      i += 1;
      continue;
    }
    if (nextImg) {
      const both = [o, orientation(nextImg)];
      const aspect = both.every((x) => x === "portrait") ? "aspect-[4/5]" : both.some((x) => x === "portrait") ? "aspect-[1/1]" : "aspect-[4/3]";
      rows.push({ kind: "pair", items: [{ img, i }, { img: nextImg, i: i + 1 }], aspect });
      i += 2;
      continue;
    }
    rows.push({ kind: "solo", items: [{ img, i }], aspect: "aspect-[4/5]" });
    i += 1;
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Portfolio + project state
// ---------------------------------------------------------------------------

export function usePortfolioFilter(view: SiteView) {
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of view.portfolio) if (p.category) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return Array.from(counts, ([name, count]) => ({ name, count }));
  }, [view.portfolio]);
  const [filter, setFilter] = useState<string | null>(null);
  const items = filter ? view.portfolio.filter((p) => p.category === filter) : view.portfolio;
  return { categories, filter, setFilter, items };
}

/** Photos shown before "See all photos" — keeps project pages short. */
export const GALLERY_PREVIEW = 5;

export function useProjectGallery(view: SiteView, project: SitePortfolioProject) {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  // The cover is shown large at the top; the gallery below holds the rest. The lightbox pages
  // through every photo (cover included).
  const all = project.photos;
  const photos = all.length > 1 ? all.filter((p) => p.id !== project.cover?.id) : all;
  const openPhoto = useCallback(
    (id: string) => {
      const i = all.findIndex((p) => p.id === id);
      if (i >= 0) setOpen(i);
    },
    [all]
  );
  const move = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + all.length) % all.length)), [all.length]);
  const idx = view.portfolio.findIndex((p) => p.slug === project.slug);
  const nextCandidate = view.portfolio.length > 1 ? view.portfolio[(idx + 1) % view.portfolio.length] : null;
  const next = nextCandidate && nextCandidate.slug !== project.slug ? nextCandidate : null;
  const meta = [
    project.photos.length ? `${project.photos.length} photo${project.photos.length === 1 ? "" : "s"}` : null,
    project.videos.length ? `${project.videos.length} video${project.videos.length === 1 ? "" : "s"}` : null,
    project.tours.length ? "Virtual tour" : null,
  ].filter((x): x is string => Boolean(x));
  const metaItems = projectMetaItems(project, photos.length > 0);
  const visible = showAll ? photos : photos.slice(0, GALLERY_PREVIEW);
  const hasMore = photos.length > GALLERY_PREVIEW && !showAll;
  return { all, photos, visible, hasMore, showAll: () => setShowAll(true), open, setOpen, openPhoto, move, next, meta, metaItems };
}

/** Ids of a project page's sections, targets of the "Includes N photos · M videos" links. */
export const PROJECT_SECTION_IDS = { photos: "project-photos", videos: "project-videos", tours: "project-tour" } as const;

export type ProjectMetaItem = { key: keyof typeof PROJECT_SECTION_IDS; label: string; target: string | null };

/** "N photos", "M videos", "Virtual tour", each linked to its section when that section is on the page. */
export function projectMetaItems(project: SitePortfolioProject, hasGallery: boolean): ProjectMetaItem[] {
  const items: ProjectMetaItem[] = [];
  const n = project.photos.length;
  const v = project.videos.length;
  if (n) items.push({ key: "photos", label: `${n} photo${n === 1 ? "" : "s"}`, target: hasGallery ? PROJECT_SECTION_IDS.photos : null });
  if (v) items.push({ key: "videos", label: `${v} video${v === 1 ? "" : "s"}`, target: PROJECT_SECTION_IDS.videos });
  if (project.tours.length) items.push({ key: "tours", label: "Virtual tour", target: PROJECT_SECTION_IDS.tours });
  return items;
}

/** One count; a link styled like the surrounding text (underline only on hover / keyboard focus). */
export function ProjectMetaLink({ item, className }: { item: ProjectMetaItem; className?: string }) {
  if (!item.target) return <>{item.label}</>;
  return (
    <a
      href={`#${item.target}`}
      onClick={sectionLinkClick(item.target)}
      className={cn("decoration-1 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none", className)}
    >
      {item.label}
    </a>
  );
}

/** The counts inline, joined by `separator` exactly like the plain-text list they replace. */
export function ProjectMetaLinks({ items, separator, className }: { items: ProjectMetaItem[]; separator: string; className?: string }) {
  return (
    <>
      {items.map((m, i) => (
        <Fragment key={m.key}>
          {i > 0 ? separator : null}
          <ProjectMetaLink item={m} className={className} />
        </Fragment>
      ))}
    </>
  );
}

export function Lightbox({ images, index, onClose, onMove }: { images: SiteImage[]; index: number; onClose: () => void; onMove: (d: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove]);
  const img = images[index];
  if (!img) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Close">
        <X className="h-5 w-5" />
      </button>
      {images.length > 1 ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMove(-1);
          }}
          className="absolute left-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.url} alt={img.alt} className="max-h-[88vh] max-w-[92vw] object-contain" onClick={(e) => e.stopPropagation()} />
      {images.length > 1 ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMove(1);
          }}
          className="absolute right-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6"
          aria-label="Next photo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      ) : null}
      <p className="absolute bottom-4 text-sm text-white/70">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}

/** Lightbox for a project page (never opens inside the editor preview). */
export function ProjectLightbox({ g }: { g: ReturnType<typeof useProjectGallery> }) {
  const nav = useSiteNav();
  if (g.open == null || nav.preview) return null;
  return <Lightbox images={g.all} index={g.open} onClose={() => g.setOpen(null)} onMove={g.move} />;
}

/** Project videos + virtual tours; templates style the frame and heading. */
export function ProjectFilms({
  project,
  frameClassName,
  heading,
  className,
  which = "both",
}: {
  project: SitePortfolioProject;
  frameClassName: string;
  heading: (label: string) => ReactNode;
  className?: string;
  which?: "videos" | "tours" | "both";
}) {
  const nav = useSiteNav();
  const showVideos = which !== "tours" && project.videos.length > 0;
  const showTours = which !== "videos" && project.tours.length > 0;
  if (!showVideos && !showTours) return null;
  return (
    <div className={cn("space-y-16", className)}>
      {showVideos ? (
        <section id={PROJECT_SECTION_IDS.videos} className={SITE_SECTION_SCROLL_MT}>
          {heading(project.videos.length > 1 ? "Films" : "Film")}
          <div className="grid gap-6">
            {project.videos.map((v) =>
              v.kind === "file" && v.stream && !nav.preview ? (
                // Fast playback: 1080p stream with "Watch in 4K" (the original) under the player.
                <SmartVideo
                  key={v.id}
                  src={v.src}
                  stream={v.stream}
                  poster={v.posterUrl}
                  preload="none"
                  ariaLabel={v.title}
                  wrapperClassName="site-reveal"
                  frameClassName={cn("aspect-video overflow-hidden bg-black", frameClassName)}
                  className="h-full w-full object-contain"
                />
              ) : (
              <div key={v.id} className={cn("site-reveal aspect-video overflow-hidden bg-black", frameClassName)}>
                {nav.preview ? (
                  <div className="relative h-full w-full">
                    {v.posterUrl ? <SiteImg src={v.posterUrl} alt={v.title} className="h-full w-full object-cover opacity-80" /> : null}
                    <span className="absolute inset-0 flex items-center justify-center text-sm text-white/80">Video plays on the live site</span>
                  </div>
                ) : v.kind === "youtube" ? (
                  <iframe src={v.src} title={v.title} className="h-full w-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy" />
                ) : (
                  <video src={v.src} poster={v.posterUrl ?? undefined} controls playsInline preload="none" className="h-full w-full object-contain" />
                )}
              </div>
              )
            )}
          </div>
        </section>
      ) : null}
      {showTours ? (
        <section id={PROJECT_SECTION_IDS.tours} className={SITE_SECTION_SCROLL_MT}>
          {heading("Virtual tour")}
          <div className="grid gap-6">
            {project.tours.map((t) => (
              <div key={t.id} className={cn("site-reveal aspect-video overflow-hidden bg-black", frameClassName)}>
                {nav.preview ? (
                  <span className="flex h-full w-full items-center justify-center text-sm text-white/70">360° tour loads on the live site</span>
                ) : t.embedUrl ? (
                  <iframe src={t.embedUrl} title={t.title} className="h-full w-full" allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer" loading="lazy" />
                ) : (
                  <a href={t.url} target="_blank" rel="noopener noreferrer" className="flex h-full w-full items-center justify-center">
                    <span className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg">Open 360 Tour</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export type ContactRow = { icon: typeof Mail; label: string; value: string; href: string };

export function contactRows(view: SiteView): ContactRow[] {
  const b = view.business;
  return [
    b.email ? { icon: Mail, label: "Email", value: b.email, href: `mailto:${b.email}` } : null,
    b.phone ? { icon: Phone, label: "Phone", value: b.phone, href: b.phoneHref } : null,
    b.websiteUrl ? { icon: Globe, label: "Website", value: b.websiteLabel || b.websiteUrl, href: b.websiteUrl } : null,
    b.addressLines.length ? { icon: MapPin, label: "Studio", value: b.addressLines.join(", "), href: "" } : null,
  ].filter((x): x is ContactRow => Boolean(x));
}

// ---------------------------------------------------------------------------
// Carousels
// ---------------------------------------------------------------------------

/**
 * Page a horizontal scroller by whole cards to an exact card edge. scrollBy(90% of the width)
 * relied on scroll-snap to tidy up the landing spot, which Safari skips for programmatic smooth
 * scrolls, leaving a sliver of the previous card showing on the left.
 */
export function pageScroll(el: HTMLElement | null, dir: number) {
  if (!el) return;
  const cards = Array.from(el.children) as HTMLElement[];
  if (!cards.length) return;
  const origin = cards[0]!.offsetLeft;
  const starts = cards.map((c) => c.offsetLeft - origin);
  const step = cards.length > 1 ? starts[1]! - starts[0]! : el.clientWidth;
  const perPage = Math.max(1, Math.round((el.clientWidth + 1) / Math.max(1, step)));
  let current = 0;
  for (let i = 0; i < starts.length; i += 1) if (starts[i]! <= el.scrollLeft + 2) current = i;
  const lastStart = Math.max(0, cards.length - perPage);
  const next = Math.min(lastStart, Math.max(0, current + dir * perPage));
  const maxLeft = el.scrollWidth - el.clientWidth;
  el.scrollTo({ left: Math.min(maxLeft, starts[next]!), behavior: "smooth" });
}

/** One-at-a-time slides (testimonials): no autoplay, keyboard-operable buttons. */
export function useSlides(count: number) {
  const [index, setIndex] = useState(0);
  const go = useCallback((d: number) => setIndex((i) => (count ? (i + d + count) % count : 0)), [count]);
  return { index: Math.min(index, Math.max(0, count - 1)), go, setIndex };
}

/** True once the page has scrolled past `threshold` px (live site only; preview never scrolls the window). */
export function useScrolled(threshold = 24, enabled = true) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, enabled]);
  return scrolled;
}

// ---------------------------------------------------------------------------
// Header + brand
// ---------------------------------------------------------------------------

/**
 * Logo (or the business name in the template's display face). Logos of any proportion sit in a
 * fixed-height box with a max width, so wide wordmarks and square marks both read at a sensible size.
 */
export function SiteBrand({
  view,
  heightClass = "h-9 @3xl:h-10",
  maxWidthClass = "max-w-[200px]",
  textClassName,
  textStyle,
  onImage = false,
  home = false,
}: {
  view: SiteView;
  heightClass?: string;
  maxWidthClass?: string;
  textClassName?: string;
  textStyle?: CSSProperties;
  onImage?: boolean;
  /** On the homepage the logo scrolls back to the top instead of re-navigating. */
  home?: boolean;
}) {
  const logo = view.business.logoUrl;
  const { preview } = useSiteNav();
  return (
    <SiteLink href="/" ariaLabel={`${view.business.name} home`} onClick={homeLogoClick(home, preview)} className="flex min-w-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
      {logo ? (
        <SiteImg
          src={logo}
          alt={view.business.name}
          eager
          className={cn(heightClass, maxWidthClass, "w-auto object-contain", onImage ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" : "")}
        />
      ) : (
        <span className={cn("block truncate", textClassName)} style={textStyle}>
          {view.business.name}
        </span>
      )}
    </SiteLink>
  );
}

/** Mobile menu state: Escape closes it, and the live page doesn't scroll behind it. */
export function useSiteMenu() {
  const [open, setOpen] = useState(false);
  const { preview } = useSiteNav();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    let prev = "";
    if (!preview) {
      prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      if (!preview) document.body.style.overflow = prev;
    };
  }, [open, preview]);
  return { open, setOpen, toggle: () => setOpen((o) => !o), close: () => setOpen(false), preview };
}

export type SitePage = SitePageKey | "project" | "request";

export function isActivePage(page: SitePage, key: SitePageKey) {
  return page === key || (key === "portfolio" && page === "project");
}

/**
 * With every optional page on (About, FAQ, Service Areas) the menu has up to seven links. Then
 * the desktop bar drops "Home" (the logo is the home link) and collapses into the menu button at
 * a wider breakpoint, so links never wrap, overlap or overflow.
 */
export function navCrowded(view: Pick<SiteView, "nav">): boolean {
  return view.nav.length >= 6;
}

export function desktopNav(view: Pick<SiteView, "nav">): SiteView["nav"] {
  return navCrowded(view) ? view.nav.filter((n) => n.key !== "home") : view.nav;
}

/**
 * "Read our reviews on Google" — links to the business's genuine reviews on Google (opens Google;
 * no review content is copied onto the site). Themes pass their own button styling.
 */
export function GoogleReviewsLink({ href, className, label = "Read our reviews on Google" }: { href: string; className?: string; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-2", className)}>
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden />
      <span className="sr-only">(opens Google)</span>
    </a>
  );
}
