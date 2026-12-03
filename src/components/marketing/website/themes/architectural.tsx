"use client";

/**
 * Architectural — structured, refined, precise.
 *
 * White and stone surfaces, charcoal type set in Archivo, hairline rules, square corners and an
 * asymmetric 38/62 split hero. Photos are laid out in justified rows: every photo keeps its own
 * proportions (nothing cropped) and every edge lines up.
 */
import { useMemo, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { TourViewer } from "@/components/tours/tour-viewer";
import { LISTING_STATUS_LABEL, type WebsiteSectionKey } from "@/lib/marketing/model";
import type { ViewImage } from "@/lib/marketing/view-model";
import {
  Img,
  JustifiedRow,
  SiteFooter,
  VideoFrame,
  VideoThumb,
  agentLinks,
  justifiedRows,
  previewCount,
  stopInPreview,
  useSite,
  useVideoSet,
  videoTitle,
  type NavSkin,
  type ThemeDef,
  type VideoSkin,
} from "@/components/marketing/website/listing-shared";

const HEAD = "'MK Archivo', 'Archivo', ui-sans-serif, system-ui";
const BODY = "Inter, ui-sans-serif, system-ui";
const INK = "#1C1D1F";
const STONE = "bg-[#F3F2EF]";
const RULE = "border-[#1C1D1F]/[0.14]";
const MUTED = "text-[#66676B]";
const WRAP = "mx-auto w-full max-w-[1320px] px-5 @3xl:px-10";
const LABEL = "text-[11px] font-medium uppercase tracking-[0.2em]";

const VIDEO: VideoSkin = { radius: "rounded-none", dark: false, play: "square", frameBg: "bg-[#1C1D1F]" };

/** "02", "03" … — a section's position in the page, as on a drawing sheet. */
function useIndex(k: WebsiteSectionKey): string {
  const { anchors } = useSite();
  const i = anchors.findIndex((a) => a.key === k);
  return String(i + 1).padStart(2, "0");
}

function SectionHead({ k, label, title, aside }: { k: WebsiteSectionKey; label: string; title: ReactNode; aside?: ReactNode }) {
  const n = useIndex(k);
  return (
    <div className={`border-t ${RULE} pt-5`} data-reveal>
      <div className="flex items-center justify-between gap-4">
        <p className={`${LABEL} flex items-center gap-3`}>
          <span className="tabular-nums" style={{ color: "var(--mk-accent)" }}>
            {n}
          </span>
          <span className="h-px w-6 bg-current opacity-30" />
          <span>{label}</span>
        </p>
        {aside}
      </div>
      <h2 className="mt-6 text-[34px] leading-[1.02] tracking-[-0.02em] @3xl:text-[48px]" style={{ fontFamily: HEAD, fontWeight: 600 }}>
        {title}
      </h2>
    </div>
  );
}

function Rect({ children, onClick, href, solid, className = "", newTab }: { children: ReactNode; onClick?: (e: React.MouseEvent) => void; href?: string; solid?: boolean; className?: string; newTab?: boolean }) {
  const cls = `mk-focus group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors ${
    solid ? "bg-[#1C1D1F] text-white hover:bg-[var(--mk-accent)] hover:text-[var(--mk-on-accent)]" : `border ${RULE} hover:border-[#1C1D1F]`
  } ${className}`;
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------

function Top() {
  const { view, goTo } = useSite();
  const status = LISTING_STATUS_LABEL[view.property.status];
  return (
    <>
      <header className={`relative z-20 border-b ${RULE} bg-white`}>
        <div className={`${WRAP} flex h-[68px] items-center justify-between gap-6 @3xl:h-[76px]`}>
          <div className="flex min-w-0 items-center">
            {view.branding.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={view.branding.logoUrl} alt="" className="h-9 max-w-[170px] object-contain @3xl:h-11 @3xl:max-w-[220px]" />
            ) : (
              <span className={`truncate ${LABEL}`} style={{ fontFamily: HEAD }}>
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
              className={`mk-focus group inline-flex items-center gap-2 ${LABEL} font-semibold`}
            >
              Contact agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : null}
        </div>
      </header>
      <section className="bg-white">
        <div className="grid @4xl:min-h-[min(84vh,820px)] @4xl:grid-cols-[38fr_62fr]">
          <div className="order-2 flex flex-col justify-between gap-10 px-5 py-10 @3xl:px-10 @4xl:order-1 @4xl:py-14 @6xl:pl-[max(2.5rem,calc((100cqw-1320px)/2+2.5rem))]">
            <div>
              <p className={`${LABEL} flex items-center gap-3`}>
                <span className="inline-block h-2 w-2" style={{ background: "var(--mk-accent)" }} />
                {status}
              </p>
              <h1
                className="mt-7 break-words text-[42px] leading-[0.98] tracking-[-0.03em] [text-wrap:balance] @3xl:text-[60px] @6xl:text-[76px]"
                style={{ fontFamily: HEAD, fontWeight: 600, color: INK }}
              >
                {view.property.address || "Your listing"}
              </h1>
              {view.property.locality ? <p className={`mt-5 text-lg @3xl:text-xl ${MUTED}`}>{view.property.locality}</p> : null}
            </div>
            <div>
              <div className={`grid grid-cols-2 border-t ${RULE}`}>
                {view.priceText ? (
                  <div className="py-5 pr-4">
                    <p className={`${LABEL} ${MUTED}`}>Price</p>
                    <p className="mt-2 text-[26px] tracking-[-0.01em] @3xl:text-[32px]" style={{ fontFamily: HEAD, fontWeight: 500 }}>
                      {view.priceText}
                    </p>
                  </div>
                ) : null}
                {view.property.propertyType ? (
                  <div className={`py-5 ${view.priceText ? `border-l ${RULE} pl-5` : ""}`}>
                    <p className={`${LABEL} ${MUTED}`}>Type</p>
                    <p className="mt-2 text-[20px] leading-tight @3xl:text-[22px]" style={{ fontFamily: HEAD, fontWeight: 500 }}>
                      {view.property.propertyType}
                    </p>
                  </div>
                ) : null}
              </div>
              {view.showAgent ? (
                <Rect
                  solid
                  className="mt-2 w-full @xl:w-auto"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo("contact");
                  }}
                >
                  Contact agent <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Rect>
              ) : null}
            </div>
          </div>
          <div className={`relative order-1 aspect-[4/3] overflow-hidden ${STONE} @4xl:order-2 @4xl:aspect-auto`}>
            {view.hero ? <Img img={view.hero} eager full={2400} sizes="(min-width: 1024px) 62vw, 100vw" className="mk-kenburns" style={{ animation: "mk-kenburns 2.4s cubic-bezier(.2,.7,.2,1) both" }} /> : null}
          </div>
        </div>
      </section>
    </>
  );
}

function NavTrailing() {
  const { view, goTo } = useSite();
  if (!view.priceText && !view.showAgent) return null;
  return (
    <div className={`hidden h-full shrink-0 items-center gap-5 border-l ${RULE} pl-5 @4xl:flex`}>
      {view.priceText ? (
        <span className="text-[15px] tracking-[-0.01em]" style={{ fontFamily: HEAD, fontWeight: 600 }}>
          {view.priceText}
        </span>
      ) : null}
      {view.showAgent ? (
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            goTo("contact");
          }}
          className="mk-focus bg-[#1C1D1F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[var(--mk-accent)] hover:text-[var(--mk-on-accent)]"
        >
          Enquire
        </a>
      ) : null}
    </div>
  );
}

const NAV: NavSkin = {
  bar: `border-b ${RULE} bg-white/95 backdrop-blur`,
  inner: `${WRAP} !px-0 @3xl:!px-10`,
  item: `h-full px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-[color,box-shadow]`,
  active: "text-[#1C1D1F] shadow-[inset_0_-2px_0_var(--mk-accent)]",
  idle: "text-[#7A7B7F] hover:text-[#1C1D1F]",
  numbered: true,
  separator: <span className="h-4 w-px bg-[#1C1D1F]/[0.12]" aria-hidden />,
  height: 54,
  trailing: <NavTrailing />,
};

function Facts() {
  const { view } = useSite();
  const cells = [...view.facts.map((f) => ({ label: f.label === "Sq Ft" ? "Square feet" : f.label === "Built" ? "Year built" : f.label === "Lot" ? "Lot size" : f.label, value: f.value, small: f.value.length > 8 }))];
  if (view.property.propertyType) cells.push({ label: "Property type", value: view.property.propertyType, small: true });
  if (view.property.mlsNumber) cells.push({ label: "MLS", value: view.property.mlsNumber, small: true });
  return (
    <section className="bg-white py-12 @3xl:py-16">
      <div className={WRAP}>
        <dl className={`grid grid-cols-2 gap-px border ${RULE} bg-[#1C1D1F]/[0.14] @3xl:grid-flow-col @3xl:auto-cols-fr @3xl:grid-cols-none`} data-reveal>
          {cells.map((c, i) => (
            <div key={c.label} className={`flex flex-col justify-between gap-6 bg-white px-5 py-6 @3xl:px-6 @3xl:py-8 ${cells.length % 2 === 1 && i === cells.length - 1 ? "col-span-2 @3xl:col-span-1" : ""}`}>
              <dt className={`${LABEL} ${MUTED}`}>{c.label}</dt>
              <dd
                className={`${c.small ? "text-[20px] @3xl:text-[22px]" : "text-[40px] @3xl:text-[52px]"} leading-none tracking-[-0.03em] tabular-nums`}
                style={{ fontFamily: HEAD, fontWeight: c.small ? 500 : 300 }}
              >
                {c.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A gallery photo other than the hero, for supporting compositions. */
function useSupporting(skip = 0): ViewImage | null {
  const { view } = useSite();
  return view.gallery.filter((g) => g.id !== view.hero?.id)[skip] ?? null;
}

function Description() {
  const { view } = useSite();
  const text = view.property.description.trim();
  const photo = useSupporting(0);
  return (
    <section className="bg-white py-16 @3xl:py-24">
      <div className={`${WRAP} grid gap-10 @4xl:grid-cols-12 @4xl:gap-x-10`}>
        <div className="@4xl:col-span-5">
          <SectionHead k="description" label="Description" title="The property" />
          {photo ? (
            <div className={`mt-10 hidden aspect-[4/5] overflow-hidden ${STONE} @4xl:block`} data-reveal="fade">
              <Img img={photo} sizes="40vw" />
            </div>
          ) : null}
        </div>
        <div className="@4xl:col-span-6 @4xl:col-start-7 @4xl:pt-[84px]" data-reveal>
          <div className="max-w-[62ch] space-y-5 text-[17px] leading-[1.8] text-[#3A3B3E]">
            {text.split(/\n{2,}/).map((p, i) => (
              <p key={i} className={`whitespace-pre-line ${i === 0 ? "text-[19px] leading-[1.7] text-[#1C1D1F] @3xl:text-[21px]" : ""}`}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const GALLERY_PREVIEW = 10;

function Gallery() {
  const { view, openPhoto, openAll } = useSite();
  const [expanded, setExpanded] = useState(false);
  const total = view.gallery.length;
  const count = expanded ? total : previewCount(total, GALLERY_PREVIEW);
  const shown = useMemo(() => view.gallery.slice(0, count), [view.gallery, count]);
  const desktop = useMemo(() => justifiedRows(shown, 3.1), [shown]);
  const mobile = useMemo(() => justifiedRows(shown, 1.7), [shown]);
  const index = useMemo(() => new Map(view.gallery.map((g, i) => [g.id, i])), [view.gallery]);
  const more = total > count;
  const toggle = () => {
    if (openAll && !expanded) return openAll();
    setExpanded(!expanded);
  };
  const tile = (img: ViewImage, style: React.CSSProperties) => {
    const i = index.get(img.id) ?? 0;
    return (
      <button key={img.id} type="button" onClick={() => openPhoto(i)} style={style} className={`mk-focus group relative overflow-hidden ${STONE}`} aria-label={`Open photo ${i + 1} of ${total}`}>
        <Img img={img} sizes="(min-width: 1024px) 40vw, 60vw" className="mk-hover-zoom transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]" />
        <span className="pointer-events-none absolute bottom-0 left-0 bg-white px-2.5 py-1.5 text-[10px] font-semibold tabular-nums tracking-[0.14em] text-[#1C1D1F] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {String(i + 1).padStart(2, "0")}
        </span>
      </button>
    );
  };
  return (
    <section className="bg-white py-16 @3xl:py-24">
      <div className={WRAP}>
        <SectionHead
          k="gallery"
          label="Photography"
          title={total === 1 ? "The photograph" : `${total} photographs`}
          aside={
            more ? (
              <button type="button" onClick={toggle} className={`mk-focus hidden items-center gap-2 ${LABEL} font-semibold @3xl:inline-flex`}>
                View all <ArrowUpRight className="h-4 w-4" />
              </button>
            ) : null
          }
        />
        <div className="mt-10 hidden flex-col gap-2 @3xl:flex">
          {desktop.map((row, r) => (
            <JustifiedRow key={r} row={row} gap="gap-2" render={tile} />
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-1.5 @3xl:hidden">
          {mobile.map((row, r) => (
            <JustifiedRow key={r} row={row} gap="gap-1.5" render={tile} />
          ))}
        </div>
        {more || expanded ? (
          <div className={`mt-10 flex items-center justify-between gap-4 border-t ${RULE} pt-5`}>
            <p className={`${LABEL} ${MUTED} tabular-nums`}>
              {String(count).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <Rect onClick={toggle}>{expanded ? "Show fewer" : `View all ${total} photographs`}</Rect>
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
    <section className={`${STONE} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <SectionHead k="video" label={multi ? `Film · ${view.videos.length}` : "Film"} title={multi ? "Moving pictures" : videoTitle(v, 0)} />
        {multi ? (
          <div className="mt-10 grid gap-8 @4xl:grid-cols-[1.9fr_1fr] @4xl:gap-10">
            <div>
              <VideoFrame key={v.id} v={v} index={set.current} skin={VIDEO} playing={set.playing} onPlay={set.play} fallback={view.hero} stage />
              <p className={`mt-4 flex items-baseline gap-4 ${LABEL}`}>
                <span className="tabular-nums" style={{ color: "var(--mk-accent)" }}>
                  {String(set.current + 1).padStart(2, "0")}
                </span>
                <span className="normal-case tracking-normal text-[15px] font-medium">{videoTitle(v, set.current)}</span>
              </p>
            </div>
            <ol className={`border-t ${RULE}`}>
              {view.videos.map((x, i) => (
                <li key={x.id} className={`border-b ${RULE}`}>
                  <button
                    type="button"
                    onClick={() => set.select(i)}
                    aria-current={i === set.current ? "true" : undefined}
                    className={`mk-focus group grid w-full grid-cols-[auto_112px_1fr] items-center gap-4 py-4 text-left transition-opacity ${i === set.current ? "" : "opacity-55 hover:opacity-100"}`}
                  >
                    <span className={`${LABEL} tabular-nums`} style={i === set.current ? { color: "var(--mk-accent)" } : undefined}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <VideoThumb v={x} skin={VIDEO} fallback={view.hero} />
                    <span className="min-w-0 truncate text-[15px] font-medium" style={{ fontFamily: HEAD }}>
                      {videoTitle(x, i)}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="mt-10" data-reveal="fade">
            <VideoFrame v={v} index={0} skin={VIDEO} playing={set.playing} onPlay={set.play} fallback={view.hero} />
          </div>
        )}
      </div>
    </section>
  );
}

function FloorPlans() {
  const { view, openPlan, preview } = useSite();
  const one = view.floorPlans.length === 1;
  return (
    <section className="bg-white py-16 @3xl:py-24">
      <div className={WRAP}>
        <SectionHead k="floorplans" label="Plans" title={one ? "Floor plan" : "Floor plans"} />
        <div className={`mt-10 grid gap-6 ${one ? "" : "@3xl:grid-cols-2"}`}>
          {view.floorPlans.map((fp, i) => (
            <figure key={fp.id} data-reveal>
              <button type="button" onClick={() => openPlan(i)} className={`mk-focus group relative block w-full border ${RULE} bg-white p-6 @3xl:p-10`} aria-label={`Enlarge floor plan ${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fp.url} alt={fp.alt || "Floor plan"} loading="lazy" className={`mx-auto w-full object-contain ${one ? "max-h-[760px]" : "max-h-[560px]"}`} />
              </button>
              <figcaption className={`mt-3 flex items-center justify-between ${LABEL} ${MUTED}`}>
                <span className="tabular-nums">
                  Plan {String(i + 1).padStart(2, "0")}
                  {view.floorPlans.length > 1 ? ` / ${String(view.floorPlans.length).padStart(2, "0")}` : ""}
                </span>
                {!preview ? (
                  <button type="button" onClick={() => openPlan(i)} className="mk-focus inline-flex items-center gap-1.5 hover:text-[#1C1D1F]">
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
    <section className="bg-white py-16 @3xl:py-24">
      <div className={WRAP}>
        <SectionHead k="highlights" label="Specification" title="Features & amenities" />
        <ul className="mt-10 grid gap-x-10 @3xl:grid-cols-2 @5xl:grid-cols-3" data-reveal>
          {view.property.highlights.map((h, i) => (
            <li key={i} className={`grid grid-cols-[2.25rem_1fr] items-baseline border-t ${RULE} py-4`}>
              <span className={`text-[11px] font-semibold tabular-nums tracking-[0.12em] ${MUTED}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[16px] leading-6">{h}</span>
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
    <section className={`${STONE} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <SectionHead k="tour" label="Virtual tour" title="Walk through in 360°" />
        <div className="mt-10 space-y-8">
          {view.tours.map((t) => (
            <div key={t.id} className={`border ${RULE} bg-white p-2 @3xl:p-3`}>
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
    <section className="bg-white py-12">
      <div className={WRAP}>
        <div className={`grid gap-6 border-y ${RULE} py-8 @3xl:grid-cols-[1fr_auto] @3xl:items-end`} data-reveal>
          <div>
            <p className={`${LABEL} flex items-center gap-3`}>
              <span className="inline-block h-2 w-2" style={{ background: "var(--mk-accent)" }} /> Open house
            </p>
            <p className="mt-4 text-[32px] leading-none tracking-[-0.02em] @3xl:text-[44px]" style={{ fontFamily: HEAD, fontWeight: 500 }}>
              {view.openHouse.day}
            </p>
            {view.openHouse.note ? <p className={`mt-3 ${MUTED}`}>{view.openHouse.note}</p> : null}
          </div>
          <p className="text-[22px] tabular-nums @3xl:text-[28px]" style={{ fontFamily: HEAD, fontWeight: 300 }}>
            {view.openHouse.time}
          </p>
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
  const rows: { label: string; value: string; href: string; newTab?: boolean }[] = [];
  if (links.tel) rows.push({ label: "Phone", value: a.phone, href: links.tel });
  if (links.mail) rows.push({ label: "Email", value: a.email, href: links.mail });
  if (links.web) rows.push({ label: "Website", value: a.website.replace(/^https?:\/\//i, "").replace(/\/$/, ""), href: links.web, newTab: true });
  return (
    <section className={`${STONE} py-16 @3xl:py-24`}>
      <div className={WRAP}>
        <SectionHead k="agent" label="Listing agent" title={a.name || "Contact"} />
        <div className={`mt-10 grid gap-8 ${a.headshotUrl ? "@3xl:grid-cols-[minmax(0,280px)_1fr]" : ""} @3xl:gap-12`} data-reveal>
          {a.headshotUrl ? (
            <div className="aspect-[4/5] w-full max-w-[280px] overflow-hidden bg-[#E6E4DF]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.headshotUrl} alt={a.name} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ) : null}
          <div className="flex flex-col justify-between gap-8">
            <div>
              {a.title || a.brokerage ? <p className="text-lg">{[a.title, a.brokerage].filter(Boolean).join(" · ")}</p> : null}
              {a.license ? <p className={`mt-1 text-sm ${MUTED}`}>License {a.license}</p> : null}
              {rows.length ? (
                <dl className={`mt-8 border-t ${RULE}`}>
                  {rows.map((r) => (
                    <div key={r.label} className={`grid grid-cols-[110px_1fr] items-baseline gap-4 border-b ${RULE} py-4 @3xl:grid-cols-[160px_1fr]`}>
                      <dt className={`${LABEL} ${MUTED}`}>{r.label}</dt>
                      <dd className="min-w-0">
                        <a
                          href={r.href}
                          onClick={stop}
                          target={r.newTab ? "_blank" : undefined}
                          rel={r.newTab ? "noopener noreferrer" : undefined}
                          className="mk-focus break-words text-[17px] underline decoration-[#1C1D1F]/20 underline-offset-[6px] transition hover:decoration-[var(--mk-accent)]"
                        >
                          {r.value}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap gap-3">
                {links.tel ? (
                  <Rect solid href={links.tel} onClick={stop}>
                    Call agent
                  </Rect>
                ) : null}
                {links.mail ? (
                  <Rect href={links.mail} onClick={stop}>
                    Send an email
                  </Rect>
                ) : null}
              </div>
              {a.brokerageLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.brokerageLogoUrl} alt={a.brokerage || "Brokerage"} loading="lazy" className="max-h-14 max-w-[180px] object-contain" />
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
  return <SiteFooter className={`border-t ${RULE} bg-white`} muted={MUTED} />;
}

export const ARCHITECTURAL: ThemeDef = {
  rootClass: "bg-white text-[#1C1D1F]",
  bodyFont: BODY,
  tone: "light",
  Top,
  nav: NAV,
  Section,
  Footer,
};
