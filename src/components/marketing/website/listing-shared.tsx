"use client";

/**
 * Property website — building blocks shared by all six designs.
 *
 * Behaviour lives here (section anchors + navigation, photo viewer, video player, adaptive
 * photo layouts, scroll reveals); each design supplies its own look through class names and
 * small variant switches. Everything respects the user's section order/visibility and never
 * invents content: sections without data render nothing and get no navigation link.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type FC, type ReactNode } from "react";
import { PoweredByShootPortal } from "@/components/website/powered-by";
import { SmartVideo } from "@/components/media/smart-video";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Clapperboard, Film, Images, LayoutPanelTop, ListChecks, Map as MapIcon, Play, Rotate3d, Sparkles, UserRound, X } from "lucide-react";
import type { WebsiteSectionKey, WebsiteTemplate } from "@/lib/marketing/model";
import type { ListingView, ViewImage, ViewVideo } from "@/lib/marketing/view-model";

// ---------------------------------------------------------------------------
// Context shared by the design components
// ---------------------------------------------------------------------------

export type SiteCtx = {
  view: ListingView;
  /** Editor preview: no fixed overlays, links never navigate away. */
  preview: boolean;
  /** Open the photo viewer on gallery photo i (no-op in the editor preview). */
  openPhoto: (i: number) => void;
  /** Open the full-collection overview (null in the editor preview: expand inline instead). */
  openAll: (() => void) | null;
  /** Open floor plan i enlarged (no-op in the editor preview). */
  openPlan: (i: number) => void;
  /** Smooth-scroll to a section anchor (works in the preview too). */
  goTo: (id: string) => void;
  anchors: SectionAnchor[];
};

const Ctx = createContext<SiteCtx | null>(null);
export const SiteProvider = Ctx.Provider;
export function useSite(): SiteCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSite outside ListingWebsite");
  return c;
}

/** A design: page chrome + one renderer per section. */
export type ThemeDef = {
  rootClass: string;
  bodyFont: string;
  /** Photo viewer / overview colouring. */
  tone: "dark" | "light";
  /** Header + hero. */
  Top: FC;
  nav: NavSkin | ((view: ListingView) => NavSkin);
  Section: FC<{ k: WebsiteSectionKey }>;
  Footer: FC;
};

/** Footer shared by every design (each passes its own colours). */
export function SiteFooter({ className, muted }: { className: string; muted: string }) {
  const { view } = useSite();
  return (
    <footer className={`px-5 py-10 text-center text-xs ${muted} ${className}`}>
      <p>
        {view.property.address}
        {view.property.locality ? `, ${view.property.locality}` : ""}
      </p>
      {view.photographerCredit && view.businessName ? <p className="mt-2">Photography by {view.businessName}</p> : null}
      <p className="mt-2 opacity-70">Information deemed reliable but not guaranteed.</p>
      {view.poweredBy ? <PoweredByShootPortal className="mt-5 opacity-80" /> : null}
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Sections, anchors and navigation
// ---------------------------------------------------------------------------

/** True when a section has something real to show (empty sections render nothing). */
export function sectionHasContent(view: ListingView, key: WebsiteSectionKey): boolean {
  switch (key) {
    case "facts":
      return view.facts.length > 0 || Boolean(view.property.propertyType);
    case "description":
      return Boolean(view.property.description.trim());
    case "highlights":
      return view.property.highlights.length > 0;
    case "gallery":
      return view.gallery.length > 0;
    case "video":
      return view.videos.length > 0;
    case "floorplans":
      return view.floorPlans.length > 0;
    case "tour":
      return view.tours.length > 0;
    case "openhouse":
      return Boolean(view.openHouse);
    case "agent":
      return view.showAgent;
  }
}

export type NavIcon = "overview" | "photos" | "video" | "plans" | "features" | "tour" | "openhouse" | "contact";
export type SectionAnchor = {
  key: WebsiteSectionKey;
  /** Stable DOM id, usable as a direct link (#photos, #floor-plans …). */
  id: string;
  /** Navigation entry; null = reachable by link but not listed (e.g. the second "overview" block). */
  nav: { label: string; count: number | null; icon: NavIcon } | null;
};

/** Visible sections that have content, in the user's order, with stable anchor ids. */
export function sectionAnchors(view: ListingView): SectionAnchor[] {
  const out: SectionAnchor[] = [];
  let overviewTaken = false;
  for (const s of view.sections) {
    if (!s.visible || !sectionHasContent(view, s.key)) continue;
    switch (s.key) {
      case "facts":
      case "description":
        if (!overviewTaken) {
          overviewTaken = true;
          out.push({ key: s.key, id: "overview", nav: { label: "Overview", count: null, icon: "overview" } });
        } else {
          out.push({ key: s.key, id: s.key === "facts" ? "details" : "description", nav: null });
        }
        break;
      case "gallery":
        out.push({ key: s.key, id: "photos", nav: { label: "Photos", count: view.gallery.length, icon: "photos" } });
        break;
      case "video":
        out.push({ key: s.key, id: "video", nav: { label: view.videos.length > 1 ? "Videos" : "Video", count: view.videos.length > 1 ? view.videos.length : null, icon: "video" } });
        break;
      case "floorplans":
        out.push({ key: s.key, id: "floor-plans", nav: { label: "Floor Plans", count: view.floorPlans.length > 1 ? view.floorPlans.length : null, icon: "plans" } });
        break;
      case "highlights":
        out.push({ key: s.key, id: "features", nav: { label: "Features", count: null, icon: "features" } });
        break;
      case "tour":
        out.push({ key: s.key, id: "virtual-tour", nav: { label: "Virtual Tour", count: null, icon: "tour" } });
        break;
      case "openhouse":
        out.push({ key: s.key, id: "open-house", nav: { label: "Open House", count: null, icon: "openhouse" } });
        break;
      case "agent":
        out.push({ key: s.key, id: "contact", nav: { label: "Contact", count: null, icon: "contact" } });
        break;
    }
  }
  return out;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}

/** Which anchor is currently in the reading zone (a band just below the sticky navigation). */
export function useActiveSection(ids: string[], root: HTMLElement | null): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");
  useEffect(() => {
    if (!root || typeof IntersectionObserver === "undefined") return;
    const els = key
      .split("|")
      .map((id) => root.querySelector<HTMLElement>(`[data-mk-anchor="${id}"]`))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.mkAnchor!;
          if (e.isIntersecting) visible.set(id, e.boundingClientRect.top);
          else visible.delete(id);
        }
        // The first section (in page order) that crosses the band wins.
        const first = els.find((el) => visible.has(el.dataset.mkAnchor!));
        setActive(first ? first.dataset.mkAnchor! : null);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key, root]);
  return active;
}

export function NavGlyph({ icon, className }: { icon: NavIcon; className?: string }) {
  const I = { overview: LayoutPanelTop, photos: Images, video: Clapperboard, plans: MapIcon, features: ListChecks, tour: Rotate3d, openhouse: Sparkles, contact: UserRound }[icon];
  return <I className={className} aria-hidden />;
}

export type NavSkin = {
  /** The sticky bar. */
  bar: string;
  /** Inner row (max width, padding). */
  inner: string;
  item: string;
  active: string;
  idle: string;
  /** Draw "01", "02" … before labels. */
  numbered?: boolean;
  icons?: boolean;
  counts?: boolean;
  /** Bar height in px (scroll offset for anchors). */
  height: number;
  /** Optional element at the end of the row (e.g. price + contact). */
  trailing?: ReactNode;
  /** Separator between items. */
  separator?: ReactNode;
};

/**
 * Sticky, horizontally scrollable section navigation. Keeps the active link in view, scrolls
 * smoothly (instantly with reduced motion) and moves focus to the section for keyboard users.
 */
export function SectionNav({ skin, label = "Property sections" }: { skin: NavSkin; label?: string }) {
  const { anchors, goTo } = useSite();
  const items = anchors.filter((a) => a.nav);
  const rowRef = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  useEffect(() => setRoot(rowRef.current?.closest<HTMLElement>("[data-mk-root]") ?? null), []);
  const active = useActiveSection(items.map((i) => i.id), root);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const link = active ? row.querySelector<HTMLElement>(`[data-nav="${active}"]`) : null;
    // Above the first section (hero) the row rests at its start.
    const left = link ? link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2 : 0;
    row.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [active]);

  if (items.length < 3) return null;
  return (
    <nav aria-label={label} className={`sticky z-30 ${skin.bar}`} style={{ top: "var(--mk-ribbon-h, 0px)", height: skin.height }}>
      <div className={`flex h-full items-center gap-4 ${skin.inner}`}>
        <div ref={rowRef} className="mk-noscrollbar flex h-full min-w-0 flex-1 items-center overflow-x-auto pr-6 [mask-image:linear-gradient(to_right,#000_calc(100%-28px),transparent)]">
          {items.map((a, i) => (
            <span key={a.id} className="flex h-full shrink-0 items-center">
              {i > 0 && skin.separator ? skin.separator : null}
              <a
                href={`#${a.id}`}
                data-nav={a.id}
                aria-current={active === a.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(a.id);
                }}
                className={`mk-focus flex shrink-0 items-center gap-2 whitespace-nowrap ${skin.item} ${active === a.id ? skin.active : skin.idle}`}
              >
                {skin.numbered ? <span className="tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span> : null}
                {skin.icons ? <NavGlyph icon={a.nav!.icon} className="h-4 w-4 shrink-0" /> : null}
                <span>{a.nav!.label}</span>
                {skin.counts && a.nav!.count ? <span className="tabular-nums opacity-60">{a.nav!.count}</span> : null}
              </a>
            </span>
          ))}
        </div>
        {skin.trailing}
      </div>
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------

/** Width/height ratio (landscape 3:2 when unknown). */
export function ratio(img: { width: number | null; height: number | null }): number {
  return img.width && img.height ? img.width / img.height : 1.5;
}

/**
 * Responsive photo: the 480px thumbnail and the full web size as a srcset, so small tiles
 * download small files and large ones stay sharp. Lazy unless `eager`.
 */
export function Img({
  img,
  className,
  sizes,
  eager,
  full = 1600,
  fit = "cover",
  style,
}: {
  img: ViewImage;
  className?: string;
  sizes?: string;
  eager?: boolean;
  /** Pixel width the main URL is served at (hero = 2400, gallery = 1600). */
  full?: number;
  fit?: "cover" | "contain";
  style?: CSSProperties;
}) {
  const srcSet = img.thumbUrl && img.thumbUrl !== img.url ? `${img.thumbUrl} 480w, ${img.url} ${full}w` : undefined;
  return (
    // Images come from the authorized marketing image route (redirect to a short-lived,
    // size-capped signed URL), so next/image's optimizer isn't used here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.url}
      srcSet={srcSet}
      sizes={srcSet ? sizes ?? "100vw" : undefined}
      alt={img.alt || "Property photo"}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${className ?? ""}`}
      style={style}
    />
  );
}

/** Photos to show before "View all": a balanced preview, or everything when only a few remain. */
export function previewCount(total: number, limit: number): number {
  return total <= limit + 2 ? total : limit;
}

// ---------------------------------------------------------------------------
// Adaptive layouts
// ---------------------------------------------------------------------------

/**
 * Feature grid (Modern, Luxury, Coastal): a 12-column grid that is always completely filled.
 *   1 → one wide photo · 2 → pair · 3 → lead + two stacked · 4 → 2 × 2
 *   5+ → lead block, then rows of three; a remainder of one or two becomes pairs, never a gap.
 * Mobile (base) uses lead + pairs, the last odd photo spanning the full width.
 */
export function featureGridCells(n: number): { cls: string; aspect: string }[] {
  const cells: { cls: string; aspect: string }[] = [];
  const mobile = (i: number) => (i === 0 ? "col-span-12" : (n - 1) % 2 === 1 && i === n - 1 ? "col-span-12" : "col-span-6");
  if (n === 1) return [{ cls: "col-span-12", aspect: "aspect-[4/3] @3xl:aspect-[16/9]" }];
  if (n === 2) return [0, 1].map(() => ({ cls: "col-span-12 @3xl:col-span-6", aspect: "aspect-[4/3]" }));
  if (n === 4) return [0, 1, 2, 3].map((i) => ({ cls: `${i === 0 ? "col-span-12" : i === 3 ? "col-span-12" : "col-span-6"} @3xl:col-span-6`, aspect: i === 0 || i === 3 ? "aspect-[4/3] @3xl:aspect-[3/2]" : "aspect-[4/3] @3xl:aspect-[3/2]" }));
  // Lead block: lead 8 cols × 2 rows + two 4-col photos stacked beside it.
  cells.push({ cls: `${mobile(0)} @3xl:col-span-8 @3xl:row-span-2`, aspect: "aspect-[4/3] @3xl:aspect-auto @3xl:h-full" });
  cells.push({ cls: `${mobile(1)} @3xl:col-span-4`, aspect: "aspect-[4/3]" });
  cells.push({ cls: `${mobile(2)} @3xl:col-span-4`, aspect: "aspect-[4/3]" });
  const rest = n - 3;
  const pairsAtEnd = rest % 3 === 1 ? 4 : rest % 3 === 2 ? 2 : 0;
  for (let k = 0; k < rest; k++) {
    const i = k + 3;
    const inPairs = k >= rest - pairsAtEnd;
    cells.push({ cls: `${mobile(i)} ${inPairs ? "@3xl:col-span-6" : "@3xl:col-span-4"}`, aspect: inPairs ? "aspect-[4/3] @3xl:aspect-[3/2]" : "aspect-[4/3]" });
  }
  return cells;
}

/**
 * Justified rows (Architectural): photos keep their own proportions, every row is exactly the
 * container width and all photos in a row share one height — nothing cropped, edges aligned.
 * `target` = sum of width/height ratios per row (wider containers → more per row).
 */
export function justifiedRows<T extends { width: number | null; height: number | null }>(items: T[], target: number): T[][] {
  const rows: T[][] = [];
  let row: T[] = [];
  let sum = 0;
  for (const it of items) {
    const r = Math.min(3, Math.max(0.5, ratio(it)));
    row.push(it);
    sum += r;
    if (sum >= target) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  }
  if (row.length) {
    // A short final row would blow up to giant photos: fold it into the previous row instead.
    if (rows.length && sum < target * 0.55) rows[rows.length - 1]!.push(...row);
    else rows.push(row);
  }
  return rows;
}

export function JustifiedRow<T extends ViewImage>({
  row,
  gap,
  render,
}: {
  row: T[];
  gap: string;
  render: (img: T, style: CSSProperties) => ReactNode;
}) {
  return (
    <div className={`flex ${gap}`}>
      {row.map((img) => {
        const r = Math.min(3, Math.max(0.5, ratio(img)));
        return render(img, { flexGrow: r, flexBasis: 0, aspectRatio: String(r), minWidth: 0 });
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Reveal on scroll
// ---------------------------------------------------------------------------

/** Marks the root animated once hydrated and reveals [data-reveal] blocks as they scroll in. */
export function useRevealOnScroll(root: HTMLElement | null) {
  useEffect(() => {
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    root.classList.add("mk-anim");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    const scan = () => root.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("mk-anim");
    };
  }, [root]);
}

/** Static CSS for every design (focus rings, reveals, anchors, scrollbar hiding). */
export const SHARED_CSS = `
[data-mk-root] .mk-anchor{scroll-margin-top:calc(var(--mk-nav-h,0px) + var(--mk-ribbon-h,0px) + 4px)}
[data-mk-root] .mk-anchor:focus{outline:none}
[data-mk-root] .mk-focus:focus-visible{outline:2px solid var(--mk-accent);outline-offset:3px}
.mk-noscrollbar{scrollbar-width:none}.mk-noscrollbar::-webkit-scrollbar{display:none}
.mk-anim [data-reveal]{opacity:0;transform:translateY(var(--mk-rise,22px));transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}
.mk-anim [data-reveal="fade"]{--mk-rise:0px}
.mk-anim [data-reveal="left"]{transform:translateX(-24px)}
.mk-anim [data-reveal][data-shown]{opacity:1;transform:none}
@keyframes mk-fade{from{opacity:0}to{opacity:1}}
@keyframes mk-kenburns{from{transform:scale(1.06)}to{transform:scale(1)}}
.mk-fade-in{animation:mk-fade .6s ease both}
@media (prefers-reduced-motion: reduce){
  .mk-anim [data-reveal]{opacity:1!important;transform:none!important;transition:none!important}
  [data-mk-root] *{scroll-behavior:auto!important}
  .mk-fade-in,.mk-kenburns{animation:none!important}
  [data-mk-root] .mk-hover-zoom{transition:none!important;transform:none!important}
}
`;

// ---------------------------------------------------------------------------
// Photo viewer + full collection
// ---------------------------------------------------------------------------

/** Page scroll lock shared by stacked overlays (overview + viewer): released when the last closes. */
let locks = 0;
let unlockedOverflow = "";
function useBodyLock() {
  useEffect(() => {
    if (locks++ === 0) {
      unlockedOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
    }
    return () => {
      if (--locks === 0) document.documentElement.style.overflow = unlockedOverflow;
    };
  }, []);
}

function useRestoreFocus(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => before?.focus?.();
  }, [ref]);
}

/**
 * Fullscreen photo viewer: keyboard (← → Esc), swipe, position counter, filmstrip on larger
 * screens. Only the current photo and its neighbours are fetched.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  tone = "dark",
  label = "Photo viewer",
}: {
  images: ViewImage[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
  tone?: "dark" | "light";
  label?: string;
}) {
  const n = images.length;
  const move = useCallback((d: number) => onIndex((index + d + n) % n), [index, n, onIndex]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [loaded, setLoaded] = useState<string | null>(null);
  useBodyLock();
  useRestoreFocus(closeRef);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, move]);

  // Warm the neighbours so arrowing through feels instant.
  useEffect(() => {
    for (const d of [1, -1, 2]) {
      const im = images[(index + d + n) % n];
      if (im) new Image().src = im.url;
    }
  }, [index, images, n]);

  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.querySelector<HTMLElement>(`[data-i="${index}"]`);
    if (strip && el) strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.offsetWidth / 2, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [index]);

  const img = images[index];
  if (!img) return null;
  const dark = tone === "dark";
  const btn = dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/5 text-slate-900 hover:bg-black/10";
  return createPortal(
    <div
      className={`fixed inset-0 z-[200] flex flex-col ${dark ? "bg-[#0a0a0b] text-white" : "bg-[#f6f5f2] text-slate-900"}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onTouchStart={(e) => {
        // One finger only: a pinch (two fingers) is zooming, not swiping.
        touch.current = e.touches.length === 1 ? { x: e.touches[0]!.clientX, y: e.touches[0]!.clientY } : null;
      }}
      onTouchMove={(e) => {
        if (e.touches.length > 1) touch.current = null;
      }}
      onTouchCancel={() => (touch.current = null)}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t || n < 2) return;
        // While the page is pinch-zoomed, a one-finger drag pans the photo instead of changing it.
        if ((window.visualViewport?.scale ?? 1) > 1.05) return;
        const dx = e.changedTouches[0]!.clientX - t.x;
        const dy = e.changedTouches[0]!.clientY - t.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) onClose();
      }}
    >
      <div className="flex shrink-0 items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm tabular-nums opacity-75" aria-live="polite">
          {index + 1} <span className="opacity-60">/ {n}</span>
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={`rounded-full p-3 transition ${btn} focus-visible:outline focus-visible:outline-2`} aria-label="Close">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {loaded !== img.url ? <span className={`absolute h-8 w-8 animate-spin rounded-full border-2 ${dark ? "border-white/20 border-t-white/80" : "border-black/10 border-t-black/60"}`} aria-hidden /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={img.id}
          src={img.url}
          alt={img.alt || `Photo ${index + 1}`}
          onLoad={() => setLoaded(img.url)}
          className={`mk-fade-in max-h-full max-w-full select-none object-contain ${loaded === img.url ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
          draggable={false}
        />
        {n > 1 ? (
          <>
            <button type="button" onClick={() => move(-1)} className={`absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full p-3 transition sm:left-5 sm:block ${btn}`} aria-label="Previous photo">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => move(1)} className={`absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full p-3 transition sm:right-5 sm:block ${btn}`} aria-label="Next photo">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        ) : null}
      </div>
      {n > 1 ? (
        <div ref={stripRef} className="mk-noscrollbar hidden shrink-0 gap-2 overflow-x-auto px-6 pb-5 pt-3 sm:flex">
          {images.map((im, i) => (
            <button
              key={im.id}
              type="button"
              data-i={i}
              onClick={() => onIndex(i)}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-sm transition ${i === index ? "opacity-100 ring-2 ring-[var(--mk-accent)]" : "opacity-45 hover:opacity-80"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.thumbUrl} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : (
        <div className="h-4" />
      )}
      <div className="flex shrink-0 justify-center gap-6 pb-4 sm:hidden" aria-hidden={n < 2}>
        {n > 1 ? (
          <>
            <button type="button" onClick={() => move(-1)} className={`rounded-full p-3 ${btn}`} aria-label="Previous photo">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => move(1)} className={`rounded-full p-3 ${btn}`} aria-label="Next photo">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        ) : null}
      </div>
    </div>,
    document.body
  );
}

/** Every photo as a scrollable contact sheet; choosing one opens the viewer. */
export function GalleryOverview({
  images,
  onClose,
  onPick,
  tone = "dark",
  title,
}: {
  images: ViewImage[];
  onClose: () => void;
  onPick: (i: number) => void;
  tone?: "dark" | "light";
  title: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyLock();
  useRestoreFocus(closeRef);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const dark = tone === "dark";
  const rows = useMemo(() => justifiedRows(images, 4.2), [images]);
  const rowsMobile = useMemo(() => justifiedRows(images, 2), [images]);
  const idx = new Map(images.map((im, i) => [im.id, i]));
  const tile = (im: ViewImage, style: CSSProperties) => (
    <button
      key={im.id}
      type="button"
      onClick={() => onPick(idx.get(im.id) ?? 0)}
      className="group relative overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mk-accent)]"
      style={style}
      aria-label={`Open photo ${(idx.get(im.id) ?? 0) + 1}`}
    >
      <Img img={im} sizes="(min-width: 900px) 25vw, 50vw" className="transition duration-500 group-hover:scale-[1.03] group-hover:opacity-90" />
    </button>
  );
  return createPortal(
    <div className={`fixed inset-0 z-[150] flex flex-col ${dark ? "bg-[#0d0d0e] text-white" : "bg-[#f7f6f3] text-slate-900"}`} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`flex shrink-0 items-center justify-between border-b px-4 py-3 sm:px-8 ${dark ? "border-white/10" : "border-black/10"}`}>
        <p className="text-sm font-semibold tracking-wide">
          {title} <span className="ml-1 font-normal opacity-60">{images.length}</span>
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className={`rounded-full p-3 transition ${dark ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"}`} aria-label="Close">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 sm:px-8 sm:py-6">
        <div className="mx-auto hidden max-w-[1600px] flex-col gap-2 sm:flex">
          {rows.map((row, r) => (
            <JustifiedRow key={r} row={row} gap="gap-2" render={tile} />
          ))}
        </div>
        <div className="flex flex-col gap-1.5 sm:hidden">
          {rowsMobile.map((row, r) => (
            <JustifiedRow key={r} row={row} gap="gap-1.5" render={tile} />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ---------------------------------------------------------------------------
// Video
// ---------------------------------------------------------------------------

const CAMERA_FILE = /^(dji|img|mvi|dsc|gopr|gh\d|gx\d|c\d{4}|vid|mov|pxl|clip|untitled|video)[\s_-]*\d*/i;

/** Display title from the stored title/file name; camera file names become "Video 2" (never invented). */
export function videoTitle(v: ViewVideo, i: number): string {
  const base = v.title.replace(/\.(mp4|mov|m4v|webm|avi|mkv)$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!base || CAMERA_FILE.test(base.replace(/\s/g, "_")) || /^[\d\s_-]+$/.test(base)) return `Video ${i + 1}`;
  return base;
}

/** Known aspect ratio from stored dimensions; refined from the poster or the video itself. */
function useVideoRatio(v: ViewVideo): [number | null, (w: number, h: number) => void] {
  const known = v.width && v.height ? v.width / v.height : v.kind === "youtube" ? 16 / 9 : null;
  const [r, setR] = useState<number | null>(known);
  useEffect(() => setR(known), [v.id, known]);
  const learn = useCallback((w: number, h: number) => {
    if (w > 0 && h > 0) setR((cur) => (cur && Math.abs(cur - w / h) < 0.02 ? cur : w / h));
  }, []);
  return [r, learn];
}

function withAutoplay(url: string): string {
  return url.includes("?") ? `${url}&autoplay=1&rel=0` : `${url}?autoplay=1&rel=0`;
}

export type VideoSkin = {
  /** Corner radius class for frames and thumbnails. */
  radius: string;
  dark: boolean;
  /** Play button look. */
  play: "round" | "square" | "ring" | "minimal";
  /** Frame background behind letter/pillar boxing. */
  frameBg: string;
  /** Font for titles (CSS family). */
  titleFont?: string;
};

function PlayGlyph({ skin, size = "lg" }: { skin: VideoSkin; size?: "lg" | "sm" }) {
  const big = size === "lg";
  if (skin.play === "square") {
    return (
      <span className={`flex items-center justify-center bg-white text-black transition group-hover:bg-[var(--mk-accent)] group-hover:text-[var(--mk-on-accent)] ${big ? "h-16 w-16 @3xl:h-20 @3xl:w-20" : "h-9 w-9"}`}>
        <Play className={big ? "ml-1 h-6 w-6" : "ml-0.5 h-3.5 w-3.5"} fill="currentColor" />
      </span>
    );
  }
  if (skin.play === "ring") {
    return (
      <span className={`flex items-center justify-center rounded-full border border-white/70 text-white backdrop-blur-sm transition group-hover:scale-105 group-hover:border-white ${big ? "h-20 w-20 @3xl:h-24 @3xl:w-24" : "h-9 w-9"}`} style={{ background: "rgba(0,0,0,0.18)" }}>
        <Play className={big ? "ml-1 h-7 w-7" : "ml-0.5 h-3.5 w-3.5"} fill="currentColor" />
      </span>
    );
  }
  if (skin.play === "minimal") {
    return (
      <span className={`flex items-center gap-3 text-white ${big ? "" : ""}`}>
        <span className={`flex items-center justify-center rounded-full bg-white/95 text-[#2a2522] shadow-lg transition group-hover:scale-105 ${big ? "h-16 w-16" : "h-9 w-9"}`}>
          <Play className={big ? "ml-1 h-6 w-6" : "ml-0.5 h-3.5 w-3.5"} fill="currentColor" />
        </span>
      </span>
    );
  }
  return (
    <span
      className={`flex items-center justify-center rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition group-hover:scale-105 ${big ? "h-16 w-16 @3xl:h-20 @3xl:w-20" : "h-9 w-9"}`}
      style={{ background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}
    >
      <Play className={big ? "ml-1 h-6 w-6 @3xl:h-7 @3xl:w-7" : "ml-0.5 h-3.5 w-3.5"} fill="currentColor" />
    </span>
  );
}

/** Poster (or the designed fallback) shown before playback. */
function PosterArt({ v, fallback, onSize, contain }: { v: ViewVideo; fallback: ViewImage | null; onSize: (w: number, h: number) => void; contain?: boolean }) {
  if (v.posterUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={v.posterUrl}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={(e) => onSize(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
        className={`absolute inset-0 h-full w-full ${contain ? "object-contain" : "object-cover"}`}
      />
    );
  }
  // No captured frame: a soft, darkened view of the property with the play control — never an
  // empty black box.
  return (
    <span className="absolute inset-0 overflow-hidden bg-[#16181c]">
      {fallback ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={fallback.thumbUrl} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-xl" />
      ) : null}
      <span className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/10 to-black/50" />
    </span>
  );
}

/**
 * One video frame. Before playback: poster + play control (no video bytes loaded). On play the
 * real player mounts with native controls (fullscreen, scrubbing); switching away unmounts it,
 * which stops playback.
 *
 * `stage` = fixed 16:9 frame (multi-video layouts): portrait/square videos sit centred at full
 * height over a blurred copy of their poster instead of being stretched or cropped.
 * Otherwise the frame takes the video's own proportions; tall videos are height-capped.
 */
export function VideoFrame({
  v,
  index,
  skin,
  playing,
  onPlay,
  fallback,
  stage,
  caption,
  className = "",
}: {
  v: ViewVideo;
  index: number;
  skin: VideoSkin;
  playing: boolean;
  onPlay: () => void;
  fallback: ViewImage | null;
  stage?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  const [r, learn] = useVideoRatio(v);
  const ratioNow = r ?? 16 / 9;
  const tall = ratioNow < 1.15;
  const title = videoTitle(v, index);

  const player = playing ? (
    v.kind === "youtube" && v.embedUrl ? (
      <iframe
        src={withAutoplay(v.embedUrl)}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    ) : v.src && v.stream ? (
      // Fast playback: 1080p stream, "Watch in 4K" switch over the player.
      <SmartVideo
        src={v.src}
        stream={v.stream}
        poster={v.posterUrl}
        togglePlacement="overlay"
        autoPlay
        preload="auto"
        onLoadedMetadata={(el) => learn(el.videoWidth, el.videoHeight)}
        className="absolute inset-0 h-full w-full bg-black object-contain"
        ariaLabel={title}
      />
    ) : v.src ? (
      <video
        src={v.src}
        poster={v.posterUrl ?? undefined}
        controls
        autoPlay
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => learn(e.currentTarget.videoWidth, e.currentTarget.videoHeight)}
        className="absolute inset-0 h-full w-full bg-black object-contain"
        aria-label={title}
      />
    ) : null
  ) : null;

  const poster = !playing ? (
    <button type="button" onClick={onPlay} className="mk-focus group absolute inset-0 flex items-center justify-center" aria-label={`Play ${title}`}>
      <PosterArt v={v} fallback={fallback} onSize={learn} contain={stage && tall} />
      <span className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/15" />
      <span className="relative">
        <PlayGlyph skin={skin} />
      </span>
      {caption ? <span className="absolute inset-x-0 bottom-0">{caption}</span> : null}
    </button>
  ) : null;

  if (stage) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden ${skin.radius} ${skin.frameBg} ${className}`}>
        {tall ? (
          <>
            {v.posterUrl || fallback ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.posterUrl ?? fallback!.thumbUrl} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl" />
            ) : null}
            <div className="relative mx-auto h-full" style={{ aspectRatio: String(ratioNow) }}>
              {player}
              {poster}
            </div>
          </>
        ) : (
          <>
            {player}
            {poster}
          </>
        )}
      </div>
    );
  }
  return (
    <div
      className={`relative mx-auto max-w-full overflow-hidden ${skin.radius} ${skin.frameBg} ${className}`}
      style={tall ? { aspectRatio: String(ratioNow), height: "min(78vh, 720px)", width: "auto" } : { aspectRatio: String(Math.min(2.4, ratioNow)), width: "100%" }}
    >
      {player}
      {poster}
    </div>
  );
}

/** Small poster thumbnail used in video pickers (keeps portrait videos portrait). */
export function VideoThumb({ v, skin, fallback, className = "", aspect = "aspect-video" }: { v: ViewVideo; skin: VideoSkin; fallback: ViewImage | null; className?: string; aspect?: string }) {
  const [, learn] = useVideoRatio(v);
  return (
    <span className={`relative block overflow-hidden ${aspect} ${skin.radius} ${skin.frameBg} ${className}`}>
      <PosterArt v={v} fallback={fallback} onSize={learn} />
      <span className="absolute inset-0 flex items-center justify-center">
        <PlayGlyph skin={skin} size="sm" />
      </span>
    </span>
  );
}

/** Selection + playback state for a set of videos: one plays at a time. */
export function useVideoSet(videos: ViewVideo[]) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const select = useCallback((i: number, play = true) => {
    setCurrent(i);
    setPlaying(play);
  }, []);
  const v = videos[Math.min(current, videos.length - 1)];
  return { current: Math.min(current, videos.length - 1), v, playing, play: () => setPlaying(true), select };
}

export function isTall(v: ViewVideo): boolean {
  return Boolean(v.width && v.height && v.width / v.height < 1.15);
}

export function VideoCountBadge({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Film className="h-3.5 w-3.5" aria-hidden /> {n} videos
    </span>
  );
}

// ---------------------------------------------------------------------------
// Contact helpers
// ---------------------------------------------------------------------------

export function agentLinks(view: ListingView) {
  const a = view.agent;
  return {
    tel: a.phone ? `tel:${a.phone.replace(/[^\d+]/g, "")}` : null,
    mail: a.email ? `mailto:${a.email}` : null,
    web: a.website ? (/^https?:\/\//i.test(a.website) ? a.website : `https://${a.website}`) : null,
  };
}

/** In the editor preview, outbound links must not navigate the editor away. */
export function stopInPreview(preview: boolean) {
  return preview ? (e: React.MouseEvent) => e.preventDefault() : undefined;
}
