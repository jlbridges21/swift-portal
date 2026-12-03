"use client";

/**
 * Editorial — artistic, inviting, magazine-inspired.
 *
 * Ivory paper, warm charcoal ink, Instrument Serif display type (roman + italic) over Instrument
 * Sans. The hero is an opening spread (headline, main photo, a second photo and the price);
 * the gallery runs in a magazine rhythm of feature, asymmetric pair and trio, choosing each
 * frame's shape from the photo's own orientation so little is cropped.
 */
import { useMemo, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { TourViewer } from "@/components/tours/tour-viewer";
import { LISTING_STATUS_LABEL, type WebsiteSectionKey } from "@/lib/marketing/model";
import type { ViewImage } from "@/lib/marketing/view-model";
import {
  Img,
  SiteFooter,
  VideoFrame,
  VideoThumb,
  agentLinks,
  previewCount,
  ratio,
  stopInPreview,
  useSite,
  useVideoSet,
  videoTitle,
  type NavSkin,
  type ThemeDef,
  type VideoSkin,
} from "@/components/marketing/website/listing-shared";

const SERIF = "'MK Instrument Serif', 'Instrument Serif', Georgia, serif";
const SANS = "'MK Instrument Sans', 'Instrument Sans', Inter, ui-sans-serif, system-ui";
const PAPER = "bg-[#FBF8F2]";
const PAPER2 = "bg-[#F3EDE2]";
const INK = "#2A2522";
const MUTED = "text-[#71675F]";
const RULE = "border-[#2A2522]/[0.16]";
const WRAP = "mx-auto w-full max-w-[1240px] px-5 @3xl:px-10";
const CAPS = "text-[11px] font-medium uppercase tracking-[0.22em]";

const VIDEO: VideoSkin = { radius: "rounded-[2px]", dark: false, play: "minimal", frameBg: "bg-[#231f1c]" };

function Heading({ kicker, children, center, className = "" }: { kicker: string; children: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`} data-reveal>
      <p className={`${CAPS} ${MUTED} ${center ? "justify-center" : ""} flex items-center gap-3`}>
        <span className="h-px w-8" style={{ background: "var(--mk-accent)" }} />
        {kicker}
        {center ? <span className="h-px w-8" style={{ background: "var(--mk-accent)" }} /> : null}
      </p>
      <h2 className="mt-5 text-[44px] leading-[0.98] tracking-[-0.01em] @3xl:text-[64px]" style={{ fontFamily: SERIF, fontWeight: 400, color: INK }}>
        {children}
      </h2>
    </div>
  );
}

function Em({ children }: { children: ReactNode }) {
  return <em style={{ fontFamily: SERIF, fontStyle: "italic" }}>{children}</em>;
}

function TextLink({ children, onClick, href, newTab, expanded, controls }: { children: ReactNode; onClick?: (e: React.MouseEvent) => void; href?: string; newTab?: boolean; expanded?: boolean; controls?: string }) {
  const cls = `mk-focus group inline-flex items-center gap-2 border-b border-[#2A2522]/40 pb-1 text-[15px] font-medium transition hover:border-[var(--mk-accent)]`;
  return href ? (
    <a href={href} onClick={onClick} className={cls} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} aria-expanded={expanded} aria-controls={controls}>
      {children}
    </button>
  );
}

function Pill({ children, onClick, href }: { children: ReactNode; onClick?: (e: React.MouseEvent) => void; href?: string }) {
  const cls = "mk-focus group inline-flex items-center gap-2.5 rounded-full bg-[#2A2522] px-6 py-3.5 text-[14px] font-medium text-[#FBF8F2] transition hover:bg-[var(--mk-accent)] hover:text-[var(--mk-on-accent)]";
  return href ? (
    <a href={href} onClick={onClick} className={cls}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

/** Gallery photos other than the hero, for supporting compositions. */
function useSupporting(): ViewImage[] {
  const { view } = useSite();
  return useMemo(() => view.gallery.filter((g) => g.id !== view.hero?.id), [view.gallery, view.hero]);
}

// ---------------------------------------------------------------------------

function Top() {
  const { view, goTo } = useSite();
  const support = useSupporting();
  // Prefer a vertical photo for the spread's second frame; any photo otherwise.
  const second = support.find((g) => ratio(g) < 1) ?? support[0] ?? null;
  const status = LISTING_STATUS_LABEL[view.property.status];
  const contact = (e: React.MouseEvent) => {
    e.preventDefault();
    goTo("contact");
  };
  const quick = view.facts.slice(0, 3);
  return (
    <>
      <header className={`relative z-20 ${PAPER}`}>
        <div className={`${WRAP} flex h-[70px] items-center justify-between gap-6 border-b ${RULE} @3xl:h-[84px]`}>
          {view.branding.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={view.branding.logoUrl} alt="" className="h-9 max-w-[170px] object-contain @3xl:h-11 @3xl:max-w-[220px]" />
          ) : (
            <span className={`${CAPS} truncate`}>{view.agent.brokerage || view.businessName}</span>
          )}
          {view.showAgent ? (
            <a href="#contact" onClick={contact} className={`mk-focus whitespace-nowrap ${CAPS} border-b border-transparent pb-0.5 transition hover:border-current`}>
              Contact the agent
            </a>
          ) : null}
        </div>
      </header>
      <section className={`${PAPER} pb-16 pt-10 @3xl:pb-24 @3xl:pt-16`}>
        <div className={WRAP}>
          <p className={`${CAPS} flex flex-wrap items-center gap-x-3 gap-y-1`}>
            <span style={{ color: "var(--mk-accent)" }}>{status}</span>
            {view.property.locality ? (
              <>
                <span className="opacity-40">/</span>
                <span className={MUTED}>{view.property.locality}</span>
              </>
            ) : null}
          </p>
          <h1
            className="mt-5 max-w-[14ch] break-words text-[56px] leading-[0.9] tracking-[-0.02em] [text-wrap:balance] @3xl:text-[96px] @6xl:text-[124px]"
            style={{ fontFamily: SERIF, fontWeight: 400, color: INK }}
          >
            {view.property.address || "Your listing"}
          </h1>
          <div className="mt-10 grid gap-6 @4xl:mt-14 @4xl:grid-cols-12 @4xl:gap-8">
            <div className={`aspect-[4/3] overflow-hidden ${PAPER2} @4xl:col-span-8 @4xl:aspect-auto @4xl:h-full @4xl:min-h-[560px]`}>
              {view.hero ? <Img img={view.hero} eager full={2400} sizes="(min-width: 1024px) 66vw, 100vw" className="mk-kenburns" style={{ animation: "mk-kenburns 2.6s cubic-bezier(.2,.7,.2,1) both" }} /> : null}
            </div>
            <div className="flex flex-col gap-8 @4xl:col-span-4 @4xl:pt-10">
              {second ? (
                <div className="ml-auto aspect-[4/5] w-[62%] overflow-hidden @4xl:ml-0 @4xl:w-full" data-reveal="fade">
                  <Img img={second} sizes="(min-width: 1024px) 30vw, 60vw" />
                </div>
              ) : null}
              <div className={`border-t ${RULE} pt-6`}>
                {view.priceText ? (
                  <>
                    <p className={`${CAPS} ${MUTED}`}>Offered at</p>
                    <p className="mt-2 text-[40px] leading-none @3xl:text-[48px]" style={{ fontFamily: SERIF, color: INK }}>
                      {view.priceText}
                    </p>
                  </>
                ) : null}
                {quick.length ? (
                  <p className={`mt-4 text-[15px] ${MUTED}`}>
                    {quick.map((f, i) => (
                      <span key={f.label}>
                        {i ? <span className="mx-2 opacity-40">·</span> : null}
                        {f.value} {f.label.toLowerCase()}
                      </span>
                    ))}
                  </p>
                ) : null}
                {view.showAgent ? (
                  <div className="mt-7">
                    <Pill href="#contact" onClick={contact}>
                      Contact the agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Pill>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const NAV: NavSkin = {
  bar: `border-y ${RULE} bg-[#FBF8F2]/95 backdrop-blur`,
  inner: `${WRAP} !px-2 @3xl:!px-10 justify-center`,
  item: "h-full px-3 text-[17px] transition-colors @3xl:px-4 [font-family:'MK_Instrument_Serif','Instrument_Serif',Georgia,serif]",
  active: "italic text-[#2A2522] underline decoration-[var(--mk-accent)] decoration-1 underline-offset-[7px]",
  idle: "text-[#2A2522]/55 hover:text-[#2A2522]",
  separator: <span className="text-[#2A2522]/25" aria-hidden>·</span>,
  height: 54,
};

function Facts() {
  const { view } = useSite();
  const cells = view.facts.map((f) => ({ label: f.label, value: f.value }));
  if (view.property.propertyType) cells.push({ label: "Type", value: view.property.propertyType });
  return (
    <section className={`${PAPER} py-12 @3xl:py-16`}>
      <div className={WRAP}>
        <dl className={`flex flex-wrap justify-center border-y ${RULE} py-8`} data-reveal>
          {cells.map((c, i) => (
            <div key={c.label} className={`flex min-w-[45%] flex-col items-center px-6 py-3 @3xl:min-w-0 @3xl:px-10 ${i ? `@3xl:border-l ${RULE}` : ""}`}>
              <dd className="text-[40px] leading-none @3xl:text-[52px]" style={{ fontFamily: SERIF, color: INK }}>
                {c.value}
              </dd>
              <dt className={`mt-2 ${CAPS} ${MUTED}`}>{c.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const LONG_STORY = 1400;

function Description() {
  const { view } = useSite();
  const text = view.property.description.trim();
  const support = useSupporting();
  const photo = support[1] ?? support[0] ?? null;
  const long = text.length > LONG_STORY;
  const [open, setOpen] = useState(false);
  const paras = text.split(/\n{2,}/);
  return (
    <section className={`${PAPER} py-16 @3xl:py-24`}>
      <div className={`${WRAP} grid gap-12 @4xl:grid-cols-12 @4xl:gap-10`}>
        <div className={photo ? "@4xl:col-span-7" : "@4xl:col-span-8 @4xl:col-start-3"}>
          <Heading kicker="The feature">
            About <Em>this</Em> property
          </Heading>
          <div className="relative mt-10" data-reveal>
            <div
              id="mk-story"
              className={`max-w-[64ch] space-y-5 text-[18px] leading-[1.8] text-[#3D3631] ${long && !open ? "max-h-[30rem] overflow-hidden" : ""} [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mr-3 [&>p:first-child]:first-letter:mt-1 [&>p:first-child]:first-letter:text-[84px] [&>p:first-child]:first-letter:leading-[0.8] [&>p:first-child]:first-letter:text-[var(--mk-accent)] [&>p:first-child]:first-letter:[font-family:'MK_Instrument_Serif',Georgia,serif]`}
            >
              {paras.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
            {long && !open ? <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FBF8F2] to-transparent" /> : null}
          </div>
          {long ? (
            <div className="mt-6">
              <TextLink onClick={() => setOpen(!open)} expanded={open} controls="mk-story">
                {open ? "Show less" : "Continue reading"}
              </TextLink>
            </div>
          ) : null}
          {view.property.mlsNumber ? <p className={`mt-8 ${CAPS} ${MUTED}`}>MLS# {view.property.mlsNumber}</p> : null}
        </div>
        {photo ? (
          <figure className="@4xl:col-span-4 @4xl:col-start-9 @4xl:pt-28" data-reveal="fade">
            <div className={`aspect-[4/5] overflow-hidden ${PAPER2}`}>
              <Img img={photo} sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
          </figure>
        ) : null}
      </div>
    </section>
  );
}

type Block = { kind: "feature" | "pair" | "pairRev" | "trio"; imgs: ViewImage[] };

/**
 * Magazine rhythm: feature → pair → trio → reversed pair → … Block sizes always add up to the
 * photo count. Pairs put a vertical photo (if any) in the narrow frame so it isn't cropped flat.
 */
function rhythm(imgs: ViewImage[]): Block[] {
  const blocks: Block[] = [];
  const sizes = [1, 2, 3, 2];
  let k = 0;
  let i = 0;
  while (i < imgs.length) {
    const left = imgs.length - i;
    let size = Math.min(sizes[k % sizes.length]!, left);
    if (left - size === 1 && size > 1) size = size === 3 ? 2 : 3;
    else if (left - size === 1 && size === 1 && left === 2) size = 2;
    const part = imgs.slice(i, i + size);
    let kind: Block["kind"] = size === 1 ? "feature" : size === 3 ? "trio" : k % 4 === 3 ? "pairRev" : "pair";
    if (size === 2) {
      const [a, b] = part as [ViewImage, ViewImage];
      if (ratio(a) < 1 && ratio(b) >= 1) kind = "pairRev";
      else if (ratio(b) < 1 && ratio(a) >= 1) kind = "pair";
    }
    blocks.push({ kind, imgs: part });
    i += size;
    k++;
  }
  return blocks;
}

const EDITORIAL_PREVIEW = 8;

function Gallery() {
  const { view, openPhoto, openAll } = useSite();
  const [expanded, setExpanded] = useState(false);
  const total = view.gallery.length;
  const count = expanded ? total : previewCount(total, EDITORIAL_PREVIEW);
  const blocks = useMemo(() => rhythm(view.gallery.slice(0, count)), [view.gallery, count]);
  const index = useMemo(() => new Map(view.gallery.map((g, i) => [g.id, i])), [view.gallery]);
  const frame = (img: ViewImage, aspect: string, sizes: string, extra = "") => {
    const i = index.get(img.id) ?? 0;
    return (
      <figure key={img.id} className={extra}>
        <button type="button" onClick={() => openPhoto(i)} className={`mk-focus group block w-full overflow-hidden ${PAPER2} ${aspect}`} aria-label={`Open photo ${i + 1} of ${total}`}>
          <Img img={img} sizes={sizes} className="mk-hover-zoom transition duration-[1200ms] ease-out group-hover:scale-[1.03]" />
        </button>
        <figcaption className={`mt-2.5 text-[12px] tabular-nums ${MUTED}`} style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 15 }}>
          {String(i + 1).padStart(2, "0")}
        </figcaption>
      </figure>
    );
  };
  return (
    <section className={`${PAPER} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading kicker={`Photography · ${total}`}>
            {total === 1 ? (
              <>
                The <Em>photograph</Em>
              </>
            ) : (
              <>
                In <Em>pictures</Em>
              </>
            )}
          </Heading>
          {total > count ? (
            <TextLink onClick={() => (openAll ? openAll() : setExpanded(true))}>
              View all {total} photographs <ArrowUpRight className="h-4 w-4" />
            </TextLink>
          ) : null}
        </div>
        <div className="mt-12 space-y-8 @3xl:space-y-14">
          {blocks.map((b, bi) => {
            if (b.kind === "feature") {
              const tall = ratio(b.imgs[0]!) < 1;
              return (
                <div key={bi} data-reveal className={tall ? "mx-auto max-w-[560px]" : ""}>
                  {frame(b.imgs[0]!, tall ? "aspect-[4/5]" : "aspect-[4/3] @3xl:aspect-[16/9]", "(min-width: 1024px) 80vw, 100vw")}
                </div>
              );
            }
            if (b.kind === "trio") {
              const tall = b.imgs.filter((x) => ratio(x) < 1).length >= 2;
              return (
                <div key={bi} className="grid grid-cols-2 gap-4 @3xl:grid-cols-3 @3xl:gap-8" data-reveal>
                  {b.imgs.map((x, k) => frame(x, tall ? "aspect-[4/5]" : "aspect-[4/3]", "(min-width: 1024px) 30vw, 50vw", k === 2 ? "col-span-2 @3xl:col-span-1" : ""))}
                </div>
              );
            }
            const [a, c] = b.imgs as [ViewImage, ViewImage];
            const narrowAspect = (x: ViewImage) => (ratio(x) < 1 ? "aspect-[4/5]" : "aspect-square");
            return b.kind === "pair" ? (
              <div key={bi} className="grid grid-cols-1 gap-8 @3xl:grid-cols-12 @3xl:items-start" data-reveal>
                {frame(a, "aspect-[4/3]", "(min-width: 1024px) 58vw, 100vw", "@3xl:col-span-7")}
                {frame(c, narrowAspect(c), "(min-width: 1024px) 34vw, 100vw", "@3xl:col-span-4 @3xl:col-start-9 @3xl:mt-24")}
              </div>
            ) : (
              <div key={bi} className="grid grid-cols-1 gap-8 @3xl:grid-cols-12 @3xl:items-end" data-reveal>
                {frame(a, narrowAspect(a), "(min-width: 1024px) 34vw, 100vw", "@3xl:col-span-4")}
                {frame(c, "aspect-[4/3]", "(min-width: 1024px) 58vw, 100vw", "@3xl:col-span-7 @3xl:col-start-6")}
              </div>
            );
          })}
        </div>
        {total > count || expanded ? (
          <div className={`mt-14 flex flex-col items-center gap-3 border-t ${RULE} pt-10 text-center`}>
            <p className={`text-[22px] ${MUTED}`} style={{ fontFamily: SERIF, fontStyle: "italic" }}>
              {expanded ? `All ${total} photographs` : `${count} of ${total} photographs`}
            </p>
            {expanded ? (
              <TextLink onClick={() => setExpanded(false)}>Show fewer</TextLink>
            ) : (
              <Pill onClick={() => (openAll ? openAll() : setExpanded(true))}>
                View the full gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Pill>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Videos() {
  const { view } = useSite();
  const set = useVideoSet(view.videos);
  const multi = view.videos.length > 1;
  const v = set.v!;
  return (
    <section className={`${PAPER2} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <Heading kicker={multi ? `Film · ${view.videos.length}` : "Film"}>
          {multi ? (
            <>
              On <Em>film</Em>
            </>
          ) : (
            videoTitle(v, 0)
          )}
        </Heading>
        <figure className="mt-12" data-reveal="fade">
          <VideoFrame key={v.id} v={v} index={set.current} skin={VIDEO} playing={set.playing} onPlay={set.play} fallback={view.hero} stage={multi} />
          {multi ? (
            <figcaption className="mt-4 flex items-baseline gap-3">
              <span className={`${CAPS} ${MUTED} tabular-nums`}>No. {String(set.current + 1).padStart(2, "0")}</span>
              <span className="text-[22px]" style={{ fontFamily: SERIF, fontStyle: "italic" }}>
                {videoTitle(v, set.current)}
              </span>
            </figcaption>
          ) : null}
        </figure>
        {multi ? (
          <ul className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t ${RULE} pt-8 @3xl:grid-cols-3 @5xl:grid-cols-4`}>
            {view.videos.map((x, i) => (
              <li key={x.id}>
                <button type="button" onClick={() => set.select(i)} aria-current={i === set.current ? "true" : undefined} className={`mk-focus group block w-full text-left transition-opacity ${i === set.current ? "" : "opacity-70 hover:opacity-100"}`}>
                  <VideoThumb v={x} skin={VIDEO} fallback={view.hero} className={i === set.current ? "outline outline-1 outline-offset-4 outline-[var(--mk-accent)]" : ""} />
                  <span className={`mt-3 block ${CAPS} ${MUTED}`}>No. {String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block truncate text-[19px]" style={{ fontFamily: SERIF }}>
                    {videoTitle(x, i)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

function FloorPlans() {
  const { view, openPlan, preview } = useSite();
  const one = view.floorPlans.length === 1;
  return (
    <section className={`${PAPER} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <Heading kicker="Floor plans" center>
          The <Em>layout</Em>
        </Heading>
        <div className={`mx-auto mt-12 grid gap-10 ${one ? "max-w-4xl" : "@3xl:grid-cols-2"}`}>
          {view.floorPlans.map((fp, i) => (
            <figure key={fp.id} data-reveal>
              <button type="button" onClick={() => openPlan(i)} className={`mk-focus block w-full border ${RULE} bg-white p-6 shadow-[0_1px_0_rgba(42,37,34,0.04)] @3xl:p-12`} aria-label={`Enlarge floor plan ${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fp.url} alt={fp.alt || "Floor plan"} loading="lazy" className={`mx-auto w-full object-contain ${one ? "max-h-[760px]" : "max-h-[540px]"}`} />
              </button>
              <figcaption className={`mt-4 flex items-center justify-between text-[16px] ${MUTED}`}>
                <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>
                  Plan {i + 1}
                  {view.floorPlans.length > 1 ? ` of ${view.floorPlans.length}` : ""}
                </span>
                {!preview ? (
                  <button type="button" onClick={() => openPlan(i)} className={`mk-focus inline-flex items-center gap-1.5 ${CAPS} hover:text-[#2A2522]`}>
                    <Maximize2 className="h-3.5 w-3.5" /> Enlarge
                  </button>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const { view } = useSite();
  return (
    <section className={`${PAPER2} py-16 @3xl:py-24`}>
      <div className={`${WRAP} grid gap-10 @4xl:grid-cols-12`}>
        <div className="@4xl:col-span-4">
          <Heading kicker="Highlights">
            The <Em>particulars</Em>
          </Heading>
        </div>
        <ul className="grid gap-x-12 @3xl:grid-cols-2 @4xl:col-span-8" data-reveal>
          {view.property.highlights.map((h, i) => (
            <li key={i} className={`flex items-baseline gap-4 border-b ${RULE} py-4`}>
              <span className="text-[15px] tabular-nums" style={{ fontFamily: SERIF, fontStyle: "italic", color: "var(--mk-accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[17px] leading-7">{h}</span>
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
    <section className={`${PAPER} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <Heading kicker="Virtual tour" center>
          Step <Em>inside</Em>
        </Heading>
        <div className="mt-12 space-y-10">
          {view.tours.map((t) => (
            <div key={t.id} className={`border ${RULE} bg-white p-2 @3xl:p-4`} data-reveal="fade">
              <TourViewer title={t.title} url={t.url} embedUrl={t.embedUrl} thumbnailUrl={t.thumbnailUrl} className="rounded-[2px]" />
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
    <section className={`${PAPER} py-12`}>
      <div className={`${WRAP}`}>
        <div className={`mx-auto max-w-3xl border-y ${RULE} py-10 text-center`} data-reveal>
          <p className={`${CAPS}`} style={{ color: "var(--mk-accent)" }}>
            Open house
          </p>
          <p className="mt-4 text-[40px] leading-none @3xl:text-[56px]" style={{ fontFamily: SERIF, color: INK }}>
            {view.openHouse.day}
          </p>
          <p className="mt-3 text-[22px]" style={{ fontFamily: SERIF, fontStyle: "italic" }}>
            {view.openHouse.time}
          </p>
          {view.openHouse.note ? <p className={`mt-3 ${MUTED}`}>{view.openHouse.note}</p> : null}
        </div>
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
    <section className={`${PAPER} py-20 @3xl:py-28`}>
      <div className={`${WRAP} flex flex-col items-center text-center`} data-reveal>
        <p className={`${CAPS} ${MUTED} flex items-center gap-3`}>
          <span className="h-px w-8" style={{ background: "var(--mk-accent)" }} /> Presented by <span className="h-px w-8" style={{ background: "var(--mk-accent)" }} />
        </p>
        {a.headshotUrl ? (
          <div className={`mt-10 aspect-[3/4] w-44 overflow-hidden rounded-t-full ${PAPER2} @3xl:w-52`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.headshotUrl} alt={a.name} loading="lazy" className="h-full w-full object-cover" />
          </div>
        ) : null}
        <p className="mt-8 break-words text-[48px] leading-none @3xl:text-[68px]" style={{ fontFamily: SERIF, color: INK }}>
          {a.name}
        </p>
        {a.title || a.brokerage ? (
          <p className="mt-3 text-[22px] text-[#4A423C]" style={{ fontFamily: SERIF, fontStyle: "italic" }}>
            {[a.title, a.brokerage].filter(Boolean).join(", ")}
          </p>
        ) : null}
        {a.license ? <p className={`mt-2 text-sm ${MUTED}`}>License {a.license}</p> : null}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {links.tel ? (
            <Pill href={links.tel} onClick={stop}>
              Call {a.phone}
            </Pill>
          ) : null}
          {links.mail ? (
            <TextLink href={links.mail} onClick={stop}>
              {a.email}
            </TextLink>
          ) : null}
          {links.web ? (
            <TextLink href={links.web} onClick={stop} newTab>
              Website <ArrowUpRight className="h-4 w-4" />
            </TextLink>
          ) : null}
        </div>
        {a.brokerageLogoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.brokerageLogoUrl} alt={a.brokerage || "Brokerage"} loading="lazy" className={`mt-12 max-h-14 max-w-[180px] object-contain`} />
        ) : null}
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
  return <SiteFooter className={`border-t ${RULE} ${PAPER}`} muted={MUTED} />;
}

export const EDITORIAL: ThemeDef = {
  rootClass: `${PAPER} text-[#2A2522]`,
  bodyFont: SANS,
  tone: "light",
  Top,
  nav: NAV,
  Section,
  Footer,
};
