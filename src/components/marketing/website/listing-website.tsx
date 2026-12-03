"use client";

/**
 * Property website — six designs.
 *
 * Modern, Luxury and Coastal live in this file; Architectural, Showcase and Editorial each have
 * their own module under ./themes. All of them share the behaviour in ./listing-shared
 * (section anchors + sticky navigation, adaptive photo layouts, video player, photo viewer).
 *
 * Responsive with CONTAINER queries (@container / @3xl: / @5xl:), not viewport media
 * queries, so the identical markup renders the public site and the editor's desktop/mobile
 * preview frames. Sections render in the user's order and hide themselves when the
 * underlying facts or media are missing — nothing is invented to fill a layout.
 */
import { TourViewer } from "@/components/tours/tour-viewer";
import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Bath, BedDouble, CalendarDays, Check, Globe, Images, Mail, Maximize2, Phone, Ruler } from "lucide-react";
import { LISTING_STATUS_LABEL, type DesignStyle, type WebsiteSectionKey, type WebsiteTemplate } from "@/lib/marketing/model";
import type { ListingView } from "@/lib/marketing/view-model";
import {
  GalleryOverview,
  Img,
  Lightbox,
  SHARED_CSS,
  SectionNav,
  SiteFooter,
  SiteProvider,
  VideoFrame,
  VideoThumb,
  agentLinks,
  featureGridCells,
  prefersReducedMotion,
  previewCount,
  sectionAnchors,
  stopInPreview,
  useRevealOnScroll,
  useSite,
  useVideoSet,
  videoTitle,
  type NavSkin,
  type SiteCtx,
  type ThemeDef,
  type VideoSkin,
} from "@/components/marketing/website/listing-shared";
import { ARCHITECTURAL } from "@/components/marketing/website/themes/architectural";
import { SHOWCASE } from "@/components/marketing/website/themes/showcase";
import { EDITORIAL } from "@/components/marketing/website/themes/editorial";

type Skin = {
  root: string;
  font: { head: string; body: string };
  headWeight: number;
  label: string;
  section: string;
  sectionAlt: string;
  heading: string;
  muted: string;
  card: string;
  rule: string;
  imgRadius: string;
};

const SKINS: Record<DesignStyle, Skin> = {
  modern: {
    root: "bg-white text-slate-900",
    font: { head: "Inter, ui-sans-serif, system-ui", body: "Inter, ui-sans-serif, system-ui" },
    headWeight: 700,
    label: "text-[11px] font-semibold uppercase tracking-[0.22em]",
    section: "bg-white",
    sectionAlt: "bg-slate-50",
    heading: "text-3xl @3xl:text-4xl tracking-tight",
    muted: "text-slate-500",
    card: "bg-white ring-1 ring-slate-200 rounded-2xl",
    rule: "border-slate-200",
    imgRadius: "rounded-xl",
  },
  luxury: {
    root: "bg-[#0B0B0C] text-[#F4EFE6]",
    font: { head: "Cormorant, 'Cormorant Garamond', Georgia, serif", body: "Inter, ui-sans-serif, system-ui" },
    headWeight: 500,
    label: "text-[11px] uppercase tracking-[0.42em]",
    section: "bg-[#0B0B0C]",
    sectionAlt: "bg-[#121214]",
    heading: "text-4xl @3xl:text-6xl",
    muted: "text-[#B7AFA2]",
    card: "bg-[#141416] ring-1 ring-white/10",
    rule: "border-white/15",
    imgRadius: "rounded-none",
  },
  coastal: {
    root: "bg-[#F7F2EA] text-[#21343A]",
    font: { head: "'DM Serif', 'DM Serif Display', Georgia, serif", body: "'Nunito Sans', ui-sans-serif, system-ui" },
    headWeight: 400,
    label: "text-xs font-bold uppercase tracking-[0.2em]",
    section: "bg-[#F7F2EA]",
    sectionAlt: "bg-[#EFE7DA]",
    heading: "text-4xl @3xl:text-5xl",
    muted: "text-[#5C6D71]",
    card: "bg-white/80 ring-1 ring-black/5 rounded-[28px]",
    rule: "border-[#21343A]/15",
    imgRadius: "rounded-[24px]",
  },
};

export type ListingWebsiteProps = {
  view: ListingView;
  /** Editor preview: no fixed-position overlays, links don't navigate away. */
  preview?: boolean;
  /** Shown on locked (unpurchased) previews. */
  previewRibbon?: string | null;
};

function H({ skin, children, className = "" }: { skin: Skin; children: ReactNode; className?: string }) {
  return (
    <h2 className={`${skin.heading} ${className}`} style={{ fontFamily: skin.font.head, fontWeight: skin.headWeight, lineHeight: 1.08 }}>
      {children}
    </h2>
  );
}

function Label({ skin, children, accent }: { skin: Skin; children: ReactNode; accent?: boolean }) {
  return (
    <p className={skin.label} style={accent ? { color: "var(--mk-accent)" } : undefined}>
      {children}
    </p>
  );
}

function factIcon(label: string) {
  if (/bed/i.test(label)) return BedDouble;
  if (/bath/i.test(label)) return Bath;
  if (/sq/i.test(label)) return Maximize2;
  if (/lot/i.test(label)) return Ruler;
  return CalendarDays;
}

// ---------------------------------------------------------------------------
// Classic designs (Modern, Luxury, Coastal)
// ---------------------------------------------------------------------------

function ClassicHeader({ style, skin }: { style: DesignStyle; skin: Skin }) {
  const { view, goTo } = useSite();
  return (
    <header
      className={`${style === "coastal" ? "relative z-20" : "absolute inset-x-0 top-0 z-20 text-white"}`}
      style={style === "coastal" ? undefined : { top: "var(--mk-ribbon-h, 0px)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 @3xl:px-10 @3xl:py-6">
        <div className="flex min-w-0 items-center gap-3">
          {view.branding.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={view.branding.logoUrl}
              alt=""
              className="h-10 max-w-[180px] object-contain [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.35))_drop-shadow(0_3px_6px_rgba(0,0,0,0.22))] @3xl:h-12 @3xl:max-w-[220px]"
            />
          ) : (
            <span className="truncate text-sm font-semibold uppercase tracking-[0.2em]" style={{ fontFamily: skin.font.body }}>
              {view.agent.brokerage || view.businessName}
            </span>
          )}
        </div>
        {view.showAgent ? (
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              goTo("contact");
            }}
            className={
              style === "luxury"
                ? "mk-focus whitespace-nowrap border border-white/60 px-4 py-2 text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black"
                : "mk-focus whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold shadow-sm"
            }
            style={style === "luxury" ? undefined : { background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}
          >
            Contact agent
          </a>
        ) : null}
      </div>
    </header>
  );
}

function ClassicHero({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view } = useSite();
  const status = LISTING_STATUS_LABEL[view.property.status];
  if (style === "coastal") {
    return (
      <section className="px-4 pt-4 @3xl:px-8 @3xl:pt-8">
        <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] @xl:aspect-[16/10] @5xl:aspect-[21/9]">
          {view.hero ? <Img img={view.hero} eager full={2400} sizes="100vw" /> : <div className="h-full w-full bg-[#DCCFBC]" />}
          <span className="absolute left-5 top-5 rounded-full bg-[#F7F2EA]/95 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "var(--mk-accent)" }}>
            {status}
          </span>
        </div>
        <div className="mx-auto -mt-16 max-w-4xl px-2 @3xl:-mt-24">
          <div className="relative rounded-[28px] bg-[#F7F2EA] px-6 py-7 shadow-[0_20px_60px_rgba(33,52,58,0.12)] @3xl:px-10 @3xl:py-9">
            <h1 className="text-4xl @3xl:text-6xl" style={{ fontFamily: skin.font.head, lineHeight: 1.04 }}>
              {view.property.address || "Your listing"}
            </h1>
            {view.property.locality ? <p className={`mt-2 text-lg ${skin.muted}`}>{view.property.locality}</p> : null}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              {view.priceText ? (
                <p className="text-2xl font-bold @3xl:text-3xl" style={{ color: "var(--mk-accent)" }}>
                  {view.priceText}
                </p>
              ) : null}
              {view.facts.slice(0, 3).map((f) => (
                <p key={f.label} className={`text-base ${skin.muted}`}>
                  <span className="font-bold text-[#21343A]">{f.value}</span> {f.label}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (style === "luxury") {
    return (
      <section className="relative">
        <div className="relative aspect-[4/5] @xl:aspect-[16/10] @5xl:aspect-[21/9]">
          {view.hero ? <Img img={view.hero} eager full={2400} sizes="100vw" /> : <div className="h-full w-full bg-[#1B1B1E]" />}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/85" />
          <div className="absolute inset-4 border border-white/30 @3xl:inset-8" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-12 text-center @3xl:pb-20">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[var(--mk-accent)]" />
              <Label skin={skin} accent>
                {status}
              </Label>
              <span className="h-px w-10 bg-[var(--mk-accent)]" />
            </div>
            <h1 className="mt-4 text-5xl text-white @3xl:text-7xl @5xl:text-8xl" style={{ fontFamily: skin.font.head, fontWeight: 500, lineHeight: 1 }}>
              {view.property.address || "Your listing"}
            </h1>
            {view.property.locality ? <p className="mt-4 text-xs uppercase tracking-[0.4em] text-white/75 @3xl:text-sm">{view.property.locality}</p> : null}
            {view.priceText ? (
              <p className="mt-5 text-3xl text-white @3xl:text-4xl" style={{ fontFamily: skin.font.head }}>
                {view.priceText}
              </p>
            ) : null}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="relative">
      <div className="relative aspect-[4/5] @xl:aspect-[16/10] @5xl:aspect-[21/9]">
        {view.hero ? <Img img={view.hero} eager full={2400} sizes="100vw" /> : <div className="h-full w-full bg-slate-200" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-8 text-white @3xl:flex-row @3xl:items-end @3xl:justify-between @3xl:px-10 @3xl:pb-12">
          <div className="min-w-0">
            <span className="inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}>
              {status}
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight @3xl:text-6xl" style={{ lineHeight: 1.02 }}>
              {view.property.address || "Your listing"}
            </h1>
            {view.property.locality ? <p className="mt-2 text-lg text-white/85">{view.property.locality}</p> : null}
          </div>
          {view.priceText ? <p className="shrink-0 text-3xl font-bold @3xl:text-5xl">{view.priceText}</p> : null}
        </div>
      </div>
    </section>
  );
}

function ClassicFacts({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view } = useSite();
  if (style === "luxury") {
    return (
      <section className={`${skin.section} border-y ${skin.rule}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 @3xl:flex @3xl:justify-center">
          {view.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col items-center px-8 py-8 @3xl:py-10 ${i ? `@3xl:border-l ${skin.rule}` : ""}`}>
              <span className="text-4xl @3xl:text-5xl" style={{ fontFamily: skin.font.head }}>
                {f.value}
              </span>
              <span className={`mt-2 ${skin.label} ${skin.muted}`}>{f.label}</span>
            </div>
          ))}
          {view.property.propertyType ? (
            <div className={`col-span-2 flex flex-col items-center px-8 py-8 @3xl:col-span-1 @3xl:border-l @3xl:py-10 ${skin.rule}`}>
              <span className="text-2xl @3xl:text-3xl" style={{ fontFamily: skin.font.head }}>
                {view.property.propertyType}
              </span>
              <span className={`mt-2 ${skin.label} ${skin.muted}`}>Type</span>
            </div>
          ) : null}
        </div>
      </section>
    );
  }
  return (
    <section className={`${skin.section} px-5 py-8 @3xl:px-10 ${style === "coastal" ? "pt-10" : ""}`}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 @xl:grid-cols-3 @5xl:grid-cols-6">
        {view.facts.map((f) => {
          const Icon = factIcon(f.label);
          return (
            <div key={f.label} className={`${skin.card} flex items-center gap-3 px-4 py-4`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: "color-mix(in srgb, var(--mk-accent) 14%, transparent)", color: "var(--mk-accent)" }}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xl font-bold leading-tight">{f.value}</p>
                <p className={`text-xs uppercase tracking-wider ${skin.muted}`}>{f.label}</p>
              </div>
            </div>
          );
        })}
        {view.property.propertyType ? (
          <div className={`${skin.card} flex items-center px-4 py-4`}>
            <div>
              <p className="text-base font-bold leading-tight">{view.property.propertyType}</p>
              <p className={`text-xs uppercase tracking-wider ${skin.muted}`}>Type</p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ClassicDescription({ skin }: { skin: Skin }) {
  const { view } = useSite();
  const text = view.property.description.trim();
  return (
    <section className={`${skin.section} px-5 py-14 @3xl:px-10 @3xl:py-20`}>
      <div className="mx-auto grid max-w-6xl gap-6 @4xl:grid-cols-[1fr_1.6fr] @4xl:gap-16" data-reveal>
        <div>
          <Label skin={skin} accent>
            About the home
          </Label>
          <H skin={skin} className="mt-3">
            A closer look
          </H>
        </div>
        <div className={`space-y-4 text-[17px] leading-8 ${skin.muted}`}>
          {text.split(/\n{2,}/).map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))}
          {view.property.mlsNumber ? <p className="text-xs uppercase tracking-wider">MLS# {view.property.mlsNumber}</p> : null}
        </div>
      </div>
    </section>
  );
}

function ClassicHighlights({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view } = useSite();
  return (
    <section className={`${skin.sectionAlt} px-5 py-14 @3xl:px-10 @3xl:py-20`}>
      <div className="mx-auto max-w-6xl" data-reveal>
        <Label skin={skin} accent>
          Highlights
        </Label>
        <H skin={skin} className="mt-3">
          Features &amp; amenities
        </H>
        <ul className="mt-8 grid gap-3 @xl:grid-cols-2 @4xl:grid-cols-3">
          {view.property.highlights.map((h, i) => (
            <li key={i} className={`${style === "luxury" ? `border-b ${skin.rule} py-4` : `${skin.card} px-5 py-4`} flex items-start gap-3`}>
              <Check className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--mk-accent)" }} />
              <span className="text-[16px] leading-6">{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Photos shown before "View all photos" (a full, balanced composition). */
const CLASSIC_PREVIEW = 9;

function ClassicGallery({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view, openPhoto, openAll } = useSite();
  const [expanded, setExpanded] = useState(false);
  const total = view.gallery.length;
  const shownCount = expanded ? total : previewCount(total, CLASSIC_PREVIEW);
  const shown = view.gallery.slice(0, shownCount);
  const cells = featureGridCells(shown.length);
  const gap = style === "luxury" ? "gap-2 @3xl:gap-3" : "gap-3";
  const btn =
    style === "luxury"
      ? "border border-[var(--mk-accent)] px-7 py-3.5 text-xs uppercase tracking-[0.3em] hover:bg-[var(--mk-accent)] hover:text-black"
      : "rounded-full px-7 py-3.5 text-sm font-semibold ring-1 ring-current/20 hover:ring-current/40";
  return (
    <section className={`${skin.section} px-3 py-14 @3xl:px-8 @3xl:py-20`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4 px-2" data-reveal>
          <div>
            <Label skin={skin} accent>
              Gallery
            </Label>
            <H skin={skin} className="mt-3">
              {total === 1 ? "The photo" : `${total} photos`}
            </H>
          </div>
        </div>
        <div className={`mt-8 grid grid-cols-12 ${gap}`}>
          {shown.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => openPhoto(i)}
              aria-label={`Open photo ${i + 1} of ${total}`}
              className={`mk-focus group relative overflow-hidden ${skin.imgRadius} ${cells[i]!.cls} ${cells[i]!.aspect}`}
            >
              <Img
                img={img}
                className="mk-hover-zoom transition-transform duration-700 group-hover:scale-[1.03]"
                sizes={i === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
              />
            </button>
          ))}
        </div>
        {total > shownCount || expanded ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={(e) => {
                if (openAll && !expanded) return openAll();
                if (expanded) e.currentTarget.closest("section")?.scrollIntoView({ block: "start" });
                setExpanded(!expanded);
              }}
              aria-expanded={openAll ? undefined : expanded}
              className={`mk-focus inline-flex items-center gap-2 transition ${btn}`}
            >
              <Images className="h-4 w-4" />
              {expanded ? "Show fewer photos" : `View all ${total} photos`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function classicVideoSkin(style: DesignStyle): VideoSkin {
  if (style === "luxury") return { radius: "rounded-none", dark: true, play: "ring", frameBg: "bg-black" };
  if (style === "coastal") return { radius: "rounded-[24px]", dark: false, play: "round", frameBg: "bg-[#1f2a2d]" };
  return { radius: "rounded-xl", dark: false, play: "round", frameBg: "bg-slate-900" };
}

function ClassicVideos({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view } = useSite();
  const set = useVideoSet(view.videos);
  const vskin = classicVideoSkin(style);
  const multi = view.videos.length > 1;
  const v = set.v!;
  const picker = multi ? (
    style === "luxury" ? (
      <ol className={`border-t ${skin.rule}`}>
        {view.videos.map((x, i) => (
          <li key={x.id} className={`border-b ${skin.rule}`}>
            <button
              type="button"
              onClick={() => set.select(i)}
              aria-current={i === set.current ? "true" : undefined}
              className={`mk-focus group flex w-full items-center gap-4 py-4 text-left transition ${i === set.current ? "" : "opacity-60 hover:opacity-100"}`}
            >
              <VideoThumb v={x} skin={vskin} fallback={view.hero} className="w-28 shrink-0" />
              <span className="min-w-0">
                <span className={`block ${skin.label}`} style={i === set.current ? { color: "var(--mk-accent)" } : undefined}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block truncate text-xl" style={{ fontFamily: skin.font.head }}>
                  {videoTitle(x, i)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    ) : (
      <div className="mk-noscrollbar -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-1">
        {view.videos.map((x, i) => (
          <button
            key={x.id}
            type="button"
            onClick={() => set.select(i)}
            aria-current={i === set.current ? "true" : undefined}
            className={`mk-focus group w-44 shrink-0 snap-start text-left @3xl:w-56 ${i === set.current ? "" : "opacity-70 hover:opacity-100"}`}
          >
            <VideoThumb
              v={x}
              skin={vskin}
              fallback={view.hero}
              className={i === set.current ? "ring-2 ring-[var(--mk-accent)] ring-offset-2 ring-offset-transparent" : ""}
            />
            <span className="mt-2 block truncate text-sm font-semibold">{videoTitle(x, i)}</span>
          </button>
        ))}
      </div>
    )
  ) : null;
  return (
    <section className={`${skin.sectionAlt} px-4 py-14 @3xl:px-10 @3xl:py-20`}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal>
          <Label skin={skin} accent>
            {multi ? `${view.videos.length} videos` : "Video"}
          </Label>
          <H skin={skin} className="mt-3">
            Take the tour
          </H>
        </div>
        {multi && style === "luxury" ? (
          <div className="mt-8 grid gap-8 @4xl:grid-cols-[1.75fr_1fr]">
            <VideoFrame key={v.id} v={v} index={set.current} skin={vskin} playing={set.playing} onPlay={set.play} fallback={view.hero} stage />
            {picker}
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            <VideoFrame key={v.id} v={v} index={set.current} skin={vskin} playing={set.playing} onPlay={set.play} fallback={view.hero} stage={multi} />
            {multi ? (
              <p className={`text-sm font-semibold`}>
                <span className={skin.muted}>Now showing · </span>
                {videoTitle(v, set.current)}
              </p>
            ) : null}
            {picker}
          </div>
        )}
      </div>
    </section>
  );
}

function ClassicFloorPlans({ skin }: { skin: Skin }) {
  const { view, openPlan, preview } = useSite();
  return (
    <section className={`${skin.section} px-5 py-14 @3xl:px-10 @3xl:py-20`}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal>
          <Label skin={skin} accent>
            Floor plans
          </Label>
          <H skin={skin} className="mt-3">
            The layout
          </H>
        </div>
        <div className={`mt-8 grid gap-6 ${view.floorPlans.length > 1 ? "@3xl:grid-cols-2" : ""}`}>
          {view.floorPlans.map((fp, i) => (
            <button
              key={fp.id}
              type="button"
              onClick={() => openPlan(i)}
              aria-label={`Enlarge floor plan ${i + 1}`}
              className={`mk-focus group relative block overflow-hidden bg-white p-4 text-slate-900 ${skin.imgRadius} ring-1 ring-black/5`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fp.url} alt={fp.alt || "Floor plan"} loading="lazy" className="mx-auto max-h-[640px] w-full object-contain" />
              {!preview ? (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold opacity-0 shadow ring-1 ring-black/10 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" /> Enlarge
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClassicTours({ skin }: { skin: Skin }) {
  const { view } = useSite();
  return (
    <section className={`${skin.sectionAlt} px-4 py-14 @3xl:px-10 @3xl:py-20`}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal>
          <Label skin={skin} accent>
            Virtual tour
          </Label>
          <H skin={skin} className="mt-3">
            Walk through in 360°
          </H>
        </div>
        <div className="mt-8 space-y-6">
          {view.tours.map((t) => (
            <TourViewer key={t.id} title={t.title} url={t.url} embedUrl={t.embedUrl} thumbnailUrl={t.thumbnailUrl} className={skin.imgRadius} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClassicOpenHouse({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view } = useSite();
  if (!view.openHouse) return null;
  return (
    <section className="px-4 py-10 @3xl:px-10">
      <div
        className={`mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:px-10 ${style === "coastal" ? "rounded-[28px]" : style === "modern" ? "rounded-2xl" : "border border-[var(--mk-accent)]"}`}
        style={style === "luxury" ? undefined : { background: "var(--mk-primary)", color: "var(--mk-on-primary)" }}
      >
        <div>
          <Label skin={skin} accent={style === "luxury"}>
            Open house
          </Label>
          <p className="mt-2 text-3xl @3xl:text-4xl" style={{ fontFamily: skin.font.head, fontWeight: skin.headWeight }}>
            {view.openHouse.day}
          </p>
          {view.openHouse.note ? <p className="mt-1 text-sm opacity-80">{view.openHouse.note}</p> : null}
        </div>
        <p className="text-2xl font-semibold @3xl:text-3xl">{view.openHouse.time}</p>
      </div>
    </section>
  );
}

function ClassicAgent({ skin, style }: { skin: Skin; style: DesignStyle }) {
  const { view, preview } = useSite();
  const a = view.agent;
  const links = agentLinks(view);
  const btn =
    style === "luxury"
      ? "border border-[var(--mk-accent)] px-5 py-3 text-xs uppercase tracking-[0.3em] hover:bg-[var(--mk-accent)] hover:text-black"
      : "rounded-full px-5 py-3 text-sm font-semibold";
  const solid = style === "luxury" ? undefined : { background: "var(--mk-accent)", color: "var(--mk-on-accent)" };
  const stop = stopInPreview(preview);
  return (
    <section className={`${skin.section} px-5 py-16 @3xl:px-10 @3xl:py-24`}>
      <div className={`mx-auto flex max-w-5xl flex-col items-center gap-8 p-8 text-center @3xl:flex-row @3xl:p-12 @3xl:text-left ${skin.card}`} data-reveal>
        {a.headshotUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.headshotUrl} alt={a.name} className={`h-36 w-36 shrink-0 object-cover ${style === "luxury" ? "" : "rounded-full"} ring-4 ring-white/60`} />
        ) : null}
        <div className="min-w-0 flex-1">
          <Label skin={skin} accent>
            Presented by
          </Label>
          <p className="mt-2 text-3xl @3xl:text-4xl" style={{ fontFamily: skin.font.head, fontWeight: skin.headWeight }}>
            {a.name}
          </p>
          {a.title || a.brokerage ? <p className={`mt-1 ${skin.muted}`}>{[a.title, a.brokerage].filter(Boolean).join(" · ")}</p> : null}
          {a.license ? <p className={`mt-1 text-xs ${skin.muted}`}>License {a.license}</p> : null}
          <div className="mt-6 flex flex-wrap justify-center gap-3 @3xl:justify-start">
            {links.tel ? (
              <a href={links.tel} onClick={stop} className={`mk-focus inline-flex items-center gap-2 ${btn}`} style={solid}>
                <Phone className="h-4 w-4" /> {a.phone}
              </a>
            ) : null}
            {links.mail ? (
              <a href={links.mail} onClick={stop} className={`mk-focus inline-flex items-center gap-2 ${btn} ${style === "luxury" ? "" : "ring-1 ring-current/20"}`}>
                <Mail className="h-4 w-4" /> Email
              </a>
            ) : null}
            {links.web ? (
              <a href={links.web} target="_blank" rel="noopener noreferrer" onClick={stop} className={`mk-focus inline-flex items-center gap-2 ${btn} ${style === "luxury" ? "" : "ring-1 ring-current/20"}`}>
                <Globe className="h-4 w-4" /> Website
              </a>
            ) : null}
          </div>
        </div>
        {a.brokerageLogoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.brokerageLogoUrl} alt={a.brokerage || "Brokerage"} className="max-h-16 max-w-[180px] object-contain [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.25))_drop-shadow(0_3px_8px_rgba(0,0,0,0.12))]" />
        ) : null}
      </div>
    </section>
  );
}

const CLASSIC_NAV: Record<DesignStyle, NavSkin> = {
  modern: {
    bar: "border-b border-slate-200 bg-white/90 backdrop-blur-md",
    inner: "mx-auto max-w-6xl px-3 @3xl:px-8",
    item: "h-full border-b-2 px-3 text-[13px] font-semibold transition-colors",
    active: "border-[var(--mk-accent)] text-slate-900",
    idle: "border-transparent text-slate-500 hover:text-slate-900",
    height: 52,
  },
  luxury: {
    bar: "border-b border-white/10 bg-[#0B0B0C]/90 backdrop-blur-md",
    inner: "mx-auto max-w-6xl px-3 @3xl:px-8 justify-center",
    item: "h-full px-4 text-[10.5px] uppercase tracking-[0.34em] transition-colors",
    active: "text-[var(--mk-accent)]",
    idle: "text-[#B7AFA2] hover:text-white",
    separator: <span className="h-3 w-px bg-white/15" aria-hidden />,
    height: 54,
  },
  coastal: {
    bar: "bg-[#F7F2EA]/90 backdrop-blur-md shadow-[0_1px_0_rgba(33,52,58,0.08)]",
    inner: "mx-auto max-w-6xl px-3 @3xl:px-8",
    item: "mx-0.5 rounded-full px-4 py-2 text-[13px] font-bold transition-colors",
    active: "bg-[color-mix(in_srgb,var(--mk-accent)_16%,transparent)] text-[#21343A]",
    idle: "text-[#5C6D71] hover:text-[#21343A]",
    height: 58,
  },
};

function classicTheme(style: DesignStyle): ThemeDef {
  const skin = SKINS[style];
  return {
    rootClass: skin.root,
    bodyFont: skin.font.body,
    tone: "dark",
    Top: () => (
      <>
        <ClassicHeader style={style} skin={skin} />
        <ClassicHero style={style} skin={skin} />
      </>
    ),
    nav: CLASSIC_NAV[style],
    Section: ({ k }) => {
      switch (k) {
        case "facts":
          return <ClassicFacts skin={skin} style={style} />;
        case "description":
          return <ClassicDescription skin={skin} />;
        case "highlights":
          return <ClassicHighlights skin={skin} style={style} />;
        case "gallery":
          return <ClassicGallery skin={skin} style={style} />;
        case "video":
          return <ClassicVideos skin={skin} style={style} />;
        case "floorplans":
          return <ClassicFloorPlans skin={skin} />;
        case "tour":
          return <ClassicTours skin={skin} />;
        case "openhouse":
          return <ClassicOpenHouse skin={skin} style={style} />;
        case "agent":
          return <ClassicAgent skin={skin} style={style} />;
      }
    },
    Footer: () => <SiteFooter className={`border-t ${skin.rule}`} muted={skin.muted} />,
  };
}

const THEMES: Record<WebsiteTemplate, ThemeDef> = {
  modern: classicTheme("modern"),
  luxury: classicTheme("luxury"),
  coastal: classicTheme("coastal"),
  architectural: ARCHITECTURAL,
  showcase: SHOWCASE,
  editorial: EDITORIAL,
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export function ListingWebsite({ view, preview = false, previewRibbon }: ListingWebsiteProps) {
  const theme = THEMES[view.template] ?? THEMES.modern;
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [viewer, setViewer] = useState<{ set: "gallery" | "plans"; index: number } | null>(null);
  const [overview, setOverview] = useState(false);
  const anchors = useMemo(() => sectionAnchors(view), [view]);
  useRevealOnScroll(root);

  const goTo = useCallback(
    (id: string) => {
      const el = root?.querySelector<HTMLElement>(`[data-mk-anchor="${id}"]`);
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      el.focus({ preventScroll: true });
      if (!preview) history.replaceState(null, "", `#${id}`);
    },
    [root, preview]
  );

  const ctx: SiteCtx = useMemo(
    () => ({
      view,
      preview,
      anchors,
      goTo,
      openPhoto: (i) => (preview ? undefined : setViewer({ set: "gallery", index: i })),
      openAll: preview ? null : () => setOverview(true),
      openPlan: (i) => (preview ? undefined : setViewer({ set: "plans", index: i })),
    }),
    [view, preview, anchors, goTo]
  );

  const nav = typeof theme.nav === "function" ? theme.nav(view) : theme.nav;
  const navShown = anchors.filter((a) => a.nav).length >= 3;
  const vars = {
    "--mk-primary": view.branding.primary,
    "--mk-accent": view.branding.accent,
    "--mk-on-primary": view.branding.onPrimary,
    "--mk-on-accent": view.branding.onAccent,
    "--mk-nav-h": navShown ? `${nav.height}px` : "0px",
    "--mk-ribbon-h": previewRibbon ? "32px" : "0px",
    fontFamily: theme.bodyFont,
  } as CSSProperties;

  const images = viewer?.set === "plans" ? view.floorPlans : view.gallery;
  return (
    <SiteProvider value={ctx}>
      <div ref={setRoot} data-mk-root="" data-template={view.template} className={`@container relative min-h-full ${theme.rootClass}`} style={vars}>
        <style dangerouslySetInnerHTML={{ __html: SHARED_CSS }} />
        {previewRibbon ? (
          <div className="sticky top-0 z-40 flex h-8 items-center justify-center bg-amber-400 px-4 text-center text-xs font-semibold text-amber-950">{previewRibbon}</div>
        ) : null}
        <theme.Top />
        <SectionNav skin={nav} />
        {anchors.map((a) => (
          <div key={a.key} id={a.id} data-mk-anchor={a.id} tabIndex={-1} className="mk-anchor">
            <theme.Section k={a.key} />
          </div>
        ))}
        <theme.Footer />
        {overview && !preview ? (
          <GalleryOverview
            images={view.gallery}
            tone={theme.tone}
            title="All photos"
            onClose={() => setOverview(false)}
            onPick={(i) => setViewer({ set: "gallery", index: i })}
          />
        ) : null}
        {viewer && !preview ? (
          <Lightbox
            images={images}
            index={Math.min(viewer.index, images.length - 1)}
            tone={viewer.set === "plans" ? "light" : theme.tone}
            label={viewer.set === "plans" ? "Floor plan viewer" : "Photo viewer"}
            onClose={() => setViewer(null)}
            onIndex={(i) => setViewer((v) => (v ? { ...v, index: i } : v))}
          />
        ) : null}
      </div>
    </SiteProvider>
  );
}

/** @font-face for the template fonts — the same files the server uses for exports. */
export function MarketingFontFaces() {
  const faces: [string, string, string, string?][] = [
    ["Inter", "400", "Inter-400"],
    ["Inter", "600", "Inter-600"],
    ["Inter", "700", "Inter-700"],
    ["Cormorant", "500", "Cormorant-500"],
    ["Cormorant", "600", "Cormorant-600"],
    ["DM Serif", "400", "DMSerif-400"],
    ["Nunito Sans", "400", "NunitoSans-400"],
    ["Nunito Sans", "700", "NunitoSans-700"],
    // Architectural, Showcase, Editorial (variable fonts: one file covers the weight range).
    ["MK Archivo", "100 900", "Archivo-var"],
    ["MK Bricolage", "200 800", "BricolageGrotesque-var"],
    ["MK Instrument Sans", "400 700", "InstrumentSans-var"],
    ["MK Instrument Serif", "400", "InstrumentSerif-400"],
    ["MK Instrument Serif", "400", "InstrumentSerif-400i", "italic"],
  ];
  const css = faces
    .map(
      ([family, weight, file, style]) =>
        `@font-face{font-family:'${family}';font-style:${style ?? "normal"};font-weight:${weight};font-display:swap;src:url(/marketing-fonts/${file}.ttf) format('truetype');}`
    )
    .join("");
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
