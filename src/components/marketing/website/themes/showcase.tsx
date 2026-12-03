"use client";

/**
 * Showcase — immersive, dramatic, media-first.
 *
 * Deep slate surfaces, oversized Bricolage Grotesque headlines and edge-to-edge photography.
 * The hero is a hand-driven slideshow of the hero image plus the first gallery photos (no
 * autoplay); a prominent media bar beneath it jumps between photos, film, plans and the tour.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Expand, Globe, Images, Mail, Phone } from "lucide-react";
import { TourViewer } from "@/components/tours/tour-viewer";
import { LISTING_STATUS_LABEL, type WebsiteSectionKey } from "@/lib/marketing/model";
import type { ViewImage } from "@/lib/marketing/view-model";
import {
  Img,
  SiteFooter,
  VideoFrame,
  VideoThumb,
  agentLinks,
  isTall,
  previewCount,
  stopInPreview,
  useSite,
  useVideoSet,
  videoTitle,
  type NavSkin,
  type ThemeDef,
  type VideoSkin,
} from "@/components/marketing/website/listing-shared";

const HEAD = "'MK Bricolage', 'Bricolage Grotesque', ui-sans-serif, system-ui";
const BODY = "'MK Instrument Sans', 'Instrument Sans', Inter, ui-sans-serif, system-ui";
const BG = "bg-[#0E1013]";
const BG2 = "bg-[#14171C]";
const MUTED = "text-[#9AA1AB]";
const RULE = "border-white/10";
const WRAP = "mx-auto w-full max-w-[1400px] px-5 @3xl:px-10";
const KICK = "text-[11px] font-semibold uppercase tracking-[0.24em]";

const VIDEO: VideoSkin = { radius: "rounded-none", dark: true, play: "ring", frameBg: "bg-black" };

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className={`${KICK} flex items-center gap-3`} style={{ color: "var(--mk-accent)" }}>
      <span className="h-[2px] w-8 bg-current" />
      {children}
    </p>
  );
}

function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[44px] leading-[0.92] tracking-[-0.035em] @3xl:text-[72px] @6xl:text-[88px] ${className}`} style={{ fontFamily: HEAD, fontWeight: 800 }}>
      {children}
    </h2>
  );
}

function Btn({ children, onClick, href, solid, className = "", newTab }: { children: ReactNode; onClick?: (e: React.MouseEvent) => void; href?: string; solid?: boolean; className?: string; newTab?: boolean }) {
  const cls = `mk-focus group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] transition ${
    solid ? "bg-[var(--mk-accent)] text-[var(--mk-on-accent)] hover:brightness-110" : "bg-white/0 text-white ring-1 ring-inset ring-white/35 hover:bg-white hover:text-[#0E1013]"
  } ${className}`;
  return href ? (
    <a href={href} onClick={onClick} className={cls} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Hero slideshow
// ---------------------------------------------------------------------------

const HERO_SLIDES = 8;

function useSlides(): ViewImage[] {
  const { view } = useSite();
  return useMemo(() => {
    const out: ViewImage[] = view.hero ? [view.hero] : [];
    for (const g of view.gallery) {
      if (out.length >= HERO_SLIDES) break;
      if (g.id !== view.hero?.id) out.push(g);
    }
    return out;
  }, [view.hero, view.gallery]);
}

function Top() {
  const { view, goTo, openPhoto } = useSite();
  const slides = useSlides();
  const n = slides.length;
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const touch = useRef<number | null>(null);
  const go = useCallback(
    (d: number) => {
      const next = (i + d + n) % n;
      setI(next);
      setSeen((s) => (s.has(next) && s.has((next + 1) % n) ? s : new Set([...s, next, (next + 1) % n])));
    },
    [i, n]
  );
  // Preload the next slide once the page has settled.
  useEffect(() => {
    if (n < 2) return;
    const t = window.setTimeout(() => setSeen((s) => (s.has(1) ? s : new Set([...s, 1]))), 1200);
    return () => window.clearTimeout(t);
  }, [n]);
  const status = LISTING_STATUS_LABEL[view.property.status];
  const galleryIndex = (img: ViewImage | undefined) => (img ? view.gallery.findIndex((g) => g.id === img.id) : -1);

  return (
    <section
      className={`relative isolate h-[86vh] max-h-[980px] min-h-[560px] overflow-hidden ${BG} text-white`}
      aria-roledescription="carousel"
      aria-label="Property photos"
      onKeyDown={(e) => {
        if (n < 2) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0]!.clientX)}
      onTouchEnd={(e) => {
        const x = touch.current;
        touch.current = null;
        if (x == null || n < 2) return;
        const dx = e.changedTouches[0]!.clientX - x;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      }}
    >
      {slides.map((s, k) =>
        seen.has(k) ? (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
            style={{ opacity: k === i ? 1 : 0 }}
            aria-hidden={k !== i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
          >
            <Img
              img={s}
              eager={k === 0}
              full={k === 0 ? 2400 : 1600}
              sizes="100vw"
              className={k === i ? "mk-kenburns" : ""}
              style={k === i ? { animation: "mk-kenburns 9s cubic-bezier(.2,.6,.2,1) both" } : undefined}
            />
          </div>
        ) : null
      )}
      {!n ? <div className="absolute inset-0 bg-gradient-to-br from-[#1d2229] to-[#0E1013]" /> : null}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Header */}
      <header className="absolute inset-x-0 z-20" style={{ top: "var(--mk-ribbon-h, 0px)" }}>
        <div className={`${WRAP} flex items-center justify-between gap-4 py-5 @3xl:py-7`}>
          {view.branding.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={view.branding.logoUrl} alt="" className="h-10 max-w-[180px] object-contain [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.45))_drop-shadow(0_4px_10px_rgba(0,0,0,0.3))] @3xl:h-12 @3xl:max-w-[230px]" />
          ) : (
            <span className={`${KICK} truncate text-white`}>{view.agent.brokerage || view.businessName}</span>
          )}
          {view.showAgent ? (
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                goTo("contact");
              }}
              className="mk-focus whitespace-nowrap bg-white px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0E1013] transition hover:bg-[var(--mk-accent)] hover:text-[var(--mk-on-accent)] @3xl:px-5"
            >
              Contact agent
            </a>
          ) : null}
        </div>
      </header>

      {/* Information panel + controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className={`${WRAP} flex flex-col gap-5 pb-6 @3xl:pb-10 @5xl:flex-row @5xl:items-end @5xl:justify-between`}>
          <div className="max-w-[760px] border border-white/10 bg-[#0E1013]/60 p-5 backdrop-blur-md @3xl:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}>
                {status}
              </span>
              {view.property.locality ? <span className="text-[13px] font-medium text-white/80">{view.property.locality}</span> : null}
            </div>
            <h1 className="mt-4 break-words text-[38px] leading-[0.92] tracking-[-0.035em] [text-wrap:balance] @3xl:text-[64px] @6xl:text-[76px]" style={{ fontFamily: HEAD, fontWeight: 800 }}>
              {view.property.address || "Your listing"}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              {view.priceText ? (
                <p className="text-[28px] tracking-[-0.02em] @3xl:text-[36px]" style={{ fontFamily: HEAD, fontWeight: 700 }}>
                  {view.priceText}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {view.showAgent ? (
                  <Btn
                    solid
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      goTo("contact");
                    }}
                  >
                    Contact agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Btn>
                ) : null}
                {view.gallery.length > 1 ? (
                  <Btn onClick={() => goTo("photos")}>
                    <Images className="h-4 w-4" /> {view.gallery.length} photos
                  </Btn>
                ) : null}
              </div>
            </div>
          </div>
          {n > 1 ? (
            <div className="flex items-center gap-4 self-end">
              <button
                type="button"
                onClick={() => {
                  const gi = galleryIndex(slides[i]);
                  if (gi >= 0) openPhoto(gi);
                }}
                className="mk-focus hidden p-2 text-white/70 transition hover:text-white @3xl:block"
                aria-label="View this photo fullscreen"
              >
                <Expand className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold tabular-nums" aria-live="polite">
                  {String(i + 1).padStart(2, "0")} <span className="text-white/45">/ {String(n).padStart(2, "0")}</span>
                </span>
                <div className="hidden gap-1 @3xl:flex" aria-hidden>
                  {slides.map((s, k) => (
                    <span key={s.id} className={`h-[2px] w-5 transition-colors ${k === i ? "bg-white" : "bg-white/25"}`} />
                  ))}
                </div>
              </div>
              <div className="flex">
                <button type="button" onClick={() => go(-1)} className="mk-focus flex h-12 w-12 items-center justify-center border border-white/25 bg-black/20 backdrop-blur transition hover:bg-white hover:text-[#0E1013]" aria-label="Previous photo">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => go(1)} className="mk-focus -ml-px flex h-12 w-12 items-center justify-center border border-white/25 bg-black/20 backdrop-blur transition hover:bg-white hover:text-[#0E1013]" aria-label="Next photo">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const NAV: NavSkin = {
  bar: `border-b ${RULE} bg-[#0E1013]/92 backdrop-blur-lg text-white`,
  inner: `${WRAP} !px-2 @3xl:!px-8`,
  item: "h-full px-3.5 text-[13px] font-semibold transition-[color,box-shadow] @3xl:px-5",
  active: "text-white shadow-[inset_0_-3px_0_var(--mk-accent)]",
  idle: "text-white/50 hover:text-white",
  icons: true,
  counts: true,
  height: 62,
};

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function Facts() {
  const { view } = useSite();
  const cells = view.facts.map((f) => ({ label: f.label, value: f.value, small: f.value.length > 7 }));
  if (view.property.propertyType) cells.push({ label: "Type", value: view.property.propertyType, small: true });
  return (
    <section className="bg-[#F4F5F6] text-[#0E1013]">
      <dl className={`${WRAP} grid grid-cols-2 @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none`} data-reveal>
        {cells.map((c, i) => (
          <div
            key={c.label}
            className={`flex flex-col justify-center gap-2 border-[#0E1013]/10 px-2 py-7 @3xl:px-6 @3xl:py-10 ${i % 2 === 1 ? "border-l @3xl:border-l" : ""} ${i > 0 ? "@3xl:border-l" : ""} ${i > 1 ? "border-t @3xl:border-t-0" : ""} ${cells.length % 2 === 1 && i === cells.length - 1 ? "col-span-2 @3xl:col-span-1" : ""}`}
          >
            <dd className={`${c.small ? "text-[22px] @3xl:text-[26px]" : "text-[44px] @3xl:text-[64px]"} leading-none tracking-[-0.04em] tabular-nums`} style={{ fontFamily: HEAD, fontWeight: 800 }}>
              {c.value}
            </dd>
            <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0E1013]/55">{c.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Description() {
  const { view } = useSite();
  const paras = view.property.description.trim().split(/\n{2,}/);
  const lead = paras[0] && paras[0].length <= 320 ? paras[0] : null;
  const body = lead ? paras.slice(1) : paras;
  const band = view.gallery.find((g) => g.id !== view.hero?.id && (g.width ?? 3) >= (g.height ?? 2));
  return (
    <section className={`${BG} py-20 @3xl:py-32`}>
      <div className={`${WRAP} grid gap-10 @5xl:grid-cols-12`}>
        <div className="@5xl:col-span-4" data-reveal>
          <Kicker>Overview</Kicker>
          <Title className="mt-6">The property</Title>
        </div>
        <div className="@5xl:col-span-7 @5xl:col-start-6" data-reveal>
          {lead ? (
            <p className="text-[24px] leading-[1.3] tracking-[-0.015em] text-white @3xl:text-[32px]" style={{ fontFamily: HEAD, fontWeight: 500 }}>
              {lead}
            </p>
          ) : null}
          <div className={`${lead ? "mt-8" : ""} max-w-[66ch] space-y-5 text-[17px] leading-[1.75] ${MUTED}`}>
            {body.map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          {view.property.mlsNumber ? <p className={`mt-8 ${KICK} ${MUTED}`}>MLS# {view.property.mlsNumber}</p> : null}
        </div>
      </div>
      {band ? (
        <div className="mt-20 overflow-hidden @3xl:mt-28" data-reveal="fade">
          <div className="aspect-[4/3] @3xl:aspect-[21/8]">
            <Img img={band} sizes="100vw" />
          </div>
        </div>
      ) : null}
    </section>
  );
}

/**
 * Edge-to-edge rows: a full-width photo, then asymmetric pairs and trios. Row sizes always add
 * up to the photo count (a lone remainder becomes a full-width row, never an empty cell).
 */
function rowPlan(n: number): number[] {
  const pattern = [1, 2, 3, 2];
  const rows: number[] = [];
  let left = n;
  for (let k = 0; left > 0; k++) {
    let take = Math.min(pattern[k % pattern.length]!, left);
    // Never leave a single photo for a row of its own after a multi-photo row.
    if (left - take === 1) take = take < 3 ? take + 1 : 2;
    rows.push(take);
    left -= take;
  }
  return rows;
}

const SHOWCASE_PREVIEW = 8;

function Gallery() {
  const { view, openPhoto, openAll } = useSite();
  const [expanded, setExpanded] = useState(false);
  const total = view.gallery.length;
  const count = expanded ? total : previewCount(total, SHOWCASE_PREVIEW);
  const shown = view.gallery.slice(0, count);
  const plan = rowPlan(shown.length);
  const more = total - count;
  const all = () => (openAll ? openAll() : setExpanded(true));
  let cursor = 0;
  let pairFlip = false;
  return (
    <section className={`${BG} pb-20 pt-20 @3xl:pb-28 @3xl:pt-28`}>
      <div className={`${WRAP} flex flex-wrap items-end justify-between gap-6`} data-reveal>
        <div>
          <Kicker>Photography</Kicker>
          <Title className="mt-6">
            {total} <span className="text-white/35">{total === 1 ? "photo" : "photos"}</span>
          </Title>
        </div>
        {total > 1 ? (
          <Btn onClick={all}>
            <Images className="h-4 w-4" /> {more > 0 || openAll ? "Open full gallery" : "All photos"}
          </Btn>
        ) : null}
      </div>
      <div className="mt-12 flex flex-col gap-1.5 px-1.5 @3xl:gap-2 @3xl:px-2">
        {plan.map((size, r) => {
          const row = shown.slice(cursor, cursor + size);
          const start = cursor;
          cursor += size;
          let cols = "grid-cols-1";
          let aspect = "aspect-[4/3] @3xl:aspect-[21/9]";
          if (size === 2) {
            pairFlip = !pairFlip;
            cols = pairFlip ? "grid-cols-2 @3xl:grid-cols-[1.7fr_1fr]" : "grid-cols-2 @3xl:grid-cols-[1fr_1.7fr]";
            aspect = "aspect-[2/1.35] @3xl:aspect-[2.7/1]";
          } else if (size === 3) {
            cols = "grid-cols-3";
            aspect = "aspect-[3/1.5] @3xl:aspect-[3.6/1]";
          }
          const lastRow = r === plan.length - 1;
          return (
            <div key={r} className={`grid ${cols} ${aspect} gap-1.5 @3xl:gap-2`} data-reveal="fade">
              {row.map((img, k) => {
                const idx = start + k;
                const isLastTile = lastRow && k === row.length - 1 && more > 0;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => (isLastTile ? all() : openPhoto(idx))}
                    className="mk-focus group relative h-full min-w-0 overflow-hidden bg-[#1b1f25]"
                    aria-label={isLastTile ? `View all ${total} photos` : `Open photo ${idx + 1} of ${total}`}
                  >
                    <Img img={img} sizes={size === 1 ? "100vw" : size === 2 ? "60vw" : "34vw"} className="mk-hover-zoom transition duration-[1100ms] ease-out group-hover:scale-[1.045]" />
                    <span className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
                    {isLastTile ? (
                      <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0E1013]/70 text-white backdrop-blur-[2px] transition group-hover:bg-[#0E1013]/60">
                        <span className="text-[44px] leading-none tracking-[-0.04em] @3xl:text-[64px]" style={{ fontFamily: HEAD, fontWeight: 800 }}>
                          +{more}
                        </span>
                        <span className={KICK}>View all photos</span>
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
      {expanded ? (
        <div className="mt-10 flex justify-center">
          <Btn onClick={() => setExpanded(false)}>Show fewer</Btn>
        </div>
      ) : null}
    </section>
  );
}

function Videos() {
  const { view } = useSite();
  const set = useVideoSet(view.videos);
  const multi = view.videos.length > 1;
  const v = set.v!;
  const single = !multi;
  const portraitSingle = single && isTall(v);
  return (
    <section className={`${BG2} py-20 @3xl:py-28`}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{multi ? `Film · ${view.videos.length} videos` : "Film"}</Kicker>
            <Title className="mt-6">{multi ? "Watch the property" : videoTitle(v, 0)}</Title>
          </div>
        </div>
        {portraitSingle ? (
          <div className="mt-12 flex justify-center" data-reveal="fade">
            <VideoFrame v={v} index={0} skin={VIDEO} playing={set.playing} onPlay={set.play} fallback={view.hero} />
          </div>
        ) : (
          <div className="mt-12" data-reveal="fade">
            <VideoFrame key={v.id} v={v} index={set.current} skin={VIDEO} playing={set.playing} onPlay={set.play} fallback={view.hero} stage={multi} />
            {multi ? (
              <p className="mt-4 flex items-center gap-3 text-[15px] font-semibold">
                <span className="tabular-nums" style={{ color: "var(--mk-accent)" }}>
                  {String(set.current + 1).padStart(2, "0")}
                </span>
                {videoTitle(v, set.current)}
              </p>
            ) : null}
          </div>
        )}
      </div>
      {multi ? (
        <div className="mk-noscrollbar mt-8 flex snap-x items-end gap-3 overflow-x-auto px-5 pb-2 @3xl:px-[max(2.5rem,calc((100cqw-1400px)/2+2.5rem))]" role="list" aria-label="Videos">
          {view.videos.map((x, i) => {
            const tall = isTall(x);
            return (
              <button
                key={x.id}
                type="button"
                role="listitem"
                onClick={() => set.select(i)}
                aria-current={i === set.current ? "true" : undefined}
                className={`mk-focus group shrink-0 snap-start text-left ${tall ? "w-32 @3xl:w-40" : "w-64 @3xl:w-80"}`}
              >
                <VideoThumb
                  v={x}
                  skin={VIDEO}
                  fallback={view.hero}
                  aspect={tall ? "aspect-[9/16]" : "aspect-video"}
                  className={`transition ${i === set.current ? "ring-2 ring-[var(--mk-accent)]" : "opacity-60 group-hover:opacity-100"}`}
                />
                <span className="mt-3 flex items-baseline gap-2 text-[13px] font-semibold">
                  <span className="tabular-nums text-white/45">{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{videoTitle(x, i)}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

function FloorPlans() {
  const { view, openPlan, preview } = useSite();
  const one = view.floorPlans.length === 1;
  return (
    <section className={`${BG} py-20 @3xl:py-28`}>
      <div className={WRAP}>
        <div data-reveal>
          <Kicker>Floor plans</Kicker>
          <Title className="mt-6">The layout</Title>
        </div>
        <div className={`mt-12 grid gap-4 ${one ? "" : "@4xl:grid-cols-2"}`}>
          {view.floorPlans.map((fp, i) => (
            <div key={fp.id} className="group relative bg-white p-5 @3xl:p-10" data-reveal>
              <button type="button" onClick={() => openPlan(i)} className="mk-focus block w-full" aria-label={`Open floor plan ${i + 1} fullscreen`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fp.url} alt={fp.alt || "Floor plan"} loading="lazy" className={`mx-auto w-full object-contain ${one ? "max-h-[780px]" : "max-h-[560px]"}`} />
              </button>
              {!preview ? (
                <button type="button" onClick={() => openPlan(i)} className="mk-focus absolute right-3 top-3 flex items-center gap-2 bg-[#0E1013] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--mk-accent)] hover:text-[var(--mk-on-accent)]">
                  <Expand className="h-3.5 w-3.5" /> Fullscreen
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const { view } = useSite();
  return (
    <section className={`${BG2} py-20 @3xl:py-28`}>
      <div className={WRAP}>
        <div data-reveal>
          <Kicker>Features</Kicker>
          <Title className="mt-6">Features &amp; amenities</Title>
        </div>
        <ul className="mt-12 grid gap-x-10 @3xl:grid-cols-2 @5xl:grid-cols-3" data-reveal>
          {view.property.highlights.map((h, i) => (
            <li key={i} className={`flex items-start gap-4 border-t ${RULE} py-5`}>
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center" style={{ background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}>
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span className="text-[17px] font-medium leading-snug">{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Tours() {
  const { view } = useSite();
  return (
    <section className={`${BG} py-20 @3xl:py-28`}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>Virtual tour</Kicker>
            <Title className="mt-6">Step inside in 360°</Title>
          </div>
          <p className={`max-w-sm text-[15px] leading-relaxed ${MUTED}`}>Drag to look around, or open the tour fullscreen.</p>
        </div>
        <div className="mt-12 space-y-6">
          {view.tours.map((t) => (
            <div key={t.id} className="ring-1 ring-white/10">
              <TourViewer title={t.title} url={t.url} embedUrl={t.embedUrl} thumbnailUrl={t.thumbnailUrl} className="rounded-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenHouse() {
  const { view } = useSite();
  if (!view.openHouse) return null;
  return (
    <section style={{ background: "var(--mk-accent)", color: "var(--mk-on-accent)" }}>
      <div className={`${WRAP} flex flex-col gap-4 py-10 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:py-14`} data-reveal>
        <div>
          <p className={KICK}>Open house</p>
          <p className="mt-3 text-[34px] leading-none tracking-[-0.03em] @3xl:text-[52px]" style={{ fontFamily: HEAD, fontWeight: 800 }}>
            {view.openHouse.day}
          </p>
          {view.openHouse.note ? <p className="mt-2 opacity-80">{view.openHouse.note}</p> : null}
        </div>
        <p className="text-[26px] tracking-[-0.02em] @3xl:text-[36px]" style={{ fontFamily: HEAD, fontWeight: 700 }}>
          {view.openHouse.time}
        </p>
      </div>
    </section>
  );
}

function Agent() {
  const { view, preview } = useSite();
  const a = view.agent;
  const links = agentLinks(view);
  const stop = stopInPreview(preview);
  return (
    <section className={`${BG} py-20 @3xl:py-28`}>
      <div className={WRAP}>
        <div className={`grid overflow-hidden ${BG2} ring-1 ring-white/10 ${a.headshotUrl ? "@4xl:grid-cols-[minmax(0,5fr)_7fr]" : ""}`} data-reveal>
          {a.headshotUrl ? (
            <div className="aspect-[4/3] bg-[#1b1f25] @4xl:aspect-auto @4xl:min-h-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.headshotUrl} alt={a.name} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ) : null}
          <div className="flex flex-col justify-between gap-10 p-6 @3xl:p-12">
            <div>
              <Kicker>Your agent</Kicker>
              <p className="mt-6 break-words text-[42px] leading-[0.95] tracking-[-0.035em] @3xl:text-[64px]" style={{ fontFamily: HEAD, fontWeight: 800 }}>
                {a.name}
              </p>
              {a.title || a.brokerage ? <p className="mt-4 text-lg text-white/80">{[a.title, a.brokerage].filter(Boolean).join(" · ")}</p> : null}
              {a.license ? <p className={`mt-1 text-sm ${MUTED}`}>License {a.license}</p> : null}
            </div>
            <div className="flex flex-col gap-8 @3xl:flex-row @3xl:items-end @3xl:justify-between">
              <div className="flex flex-wrap gap-2">
                {links.tel ? (
                  <Btn solid href={links.tel} onClick={stop}>
                    <Phone className="h-4 w-4" /> {a.phone}
                  </Btn>
                ) : null}
                {links.mail ? (
                  <Btn href={links.mail} onClick={stop}>
                    <Mail className="h-4 w-4" /> Email
                  </Btn>
                ) : null}
                {links.web ? (
                  <Btn href={links.web} onClick={stop} newTab>
                    <Globe className="h-4 w-4" /> Website
                  </Btn>
                ) : null}
              </div>
              {a.brokerageLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.brokerageLogoUrl} alt={a.brokerage || "Brokerage"} loading="lazy" className="max-h-14 max-w-[180px] object-contain [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.4))]" />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ k }: { k: WebsiteSectionKey }) {
  switch (k) {
    case "facts":
      return <Facts />;
    case "description":
      return <Description />;
    case "highlights":
      return <Highlights />;
    case "gallery":
      return <Gallery />;
    case "video":
      return <Videos />;
    case "floorplans":
      return <FloorPlans />;
    case "tour":
      return <Tours />;
    case "openhouse":
      return <OpenHouse />;
    case "agent":
      return <Agent />;
  }
}

function Footer() {
  return <SiteFooter className={`border-t ${RULE} ${BG}`} muted={MUTED} />;
}

export const SHOWCASE: ThemeDef = {
  rootClass: `${BG} text-[#F5F6F7]`,
  bodyFont: BODY,
  tone: "dark",
  Top,
  nav: NAV,
  Section,
  Footer,
};
