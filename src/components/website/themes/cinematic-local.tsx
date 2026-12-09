"use client";

/**
 * Cinematic — FAQ page, Service Areas index and city landing pages. Same vocabulary as the rest
 * of the template: near-black canvas, fitted uppercase display type, outlined numerals, square
 * controls, edge-to-edge imagery when the business has it — and an oversized outlined city name
 * standing in for imagery when it doesn't.
 */

import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import type { SiteAreaSummary, SitePortfolioProject, SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import { formatCoords } from "@/lib/website/local-geo";
import { cn } from "@/lib/utils";
import { SITE_THEMES, SiteImg, SiteLink } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { GRAIN_BG, pad2 } from "@/components/website/site-shared";
import { AREA_SEARCH_MIN, AreaSearchInput, areaHoverProps, Breadcrumbs, FaqAccordion, cityView, groupAreasByState, portfolioGroups, useAreaSearch } from "@/components/website/site-local-shared";
import {
  BookingBand,
  CINEMATIC_FAQ_SKIN,
  CinematicFaqSection,
  DISPLAY,
  Display,
  Eyebrow,
  FittedHeadline,
  PageTitle,
  PortfolioTile,
  SectionHead,
  ServiceRows,
  Testimonials,
} from "@/components/website/themes/cinematic";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.cinematic;

// ---------------------------------------------------------------------------
// FAQ page
// ---------------------------------------------------------------------------

export function CinematicFaq({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const faq = view.faq!;
  return (
    <SiteShell view={view} page="faq" preview={preview} device={device}>
      <PageTitle eyebrow="FAQ" title={faq.headline} intro={faq.intro || undefined} aside={<p className={cn(theme.eyebrow, "text-white/45")}>{pad2(faq.items.length)} questions</p>} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <FaqAccordion items={faq.items} skin={CINEMATIC_FAQ_SKIN} headingLevel={2} />
        <p className="mt-12 text-[15px] text-white/55">
          Still have a question?{" "}
          <SiteLink href="/contact" className="text-white underline decoration-[var(--site-accent)] decoration-2 underline-offset-4 hover:text-[var(--site-accent)]">
            Get in touch
          </SiteLink>
        </p>
      </div>
      <BookingBand view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Service Areas index
// ---------------------------------------------------------------------------

function AreaRow({ a, i }: { a: SiteAreaSummary; i: number }) {
  return (
    <SiteLink
      href={a.href}
      className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 overflow-hidden border-b border-white/10 py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white @3xl:grid-cols-[6rem_minmax(0,1fr)_auto] @3xl:py-10"
    >
      {a.image ? (
        <>
          <SiteImg src={a.image.url} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-40" />
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/70 to-transparent opacity-0 transition duration-700 group-hover:opacity-100" aria-hidden />
        </>
      ) : null}
      <span className="hidden text-[13px] font-semibold tracking-[0.2em] text-white/35 @3xl:block">{pad2(i + 1)}</span>
      <span className="min-w-0">
        <span className={cn(theme.eyebrow, "block text-white/50")}>{a.stateName}</span>
        <Display as="h2" className="mt-3 break-words text-[2.2rem] text-white transition duration-500 group-hover:text-[var(--site-accent)] @3xl:text-[3.6rem]">
          {a.city}
        </Display>
      </span>
      <span className="inline-flex h-12 w-12 items-center justify-center border border-white/30 text-white transition duration-300 group-hover:border-[var(--site-accent)] group-hover:bg-[var(--site-accent)] group-hover:text-[var(--site-on-accent)]">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </SiteLink>
  );
}

export function CinematicAreas({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const areas = view.serviceAreas!;
  const search = useAreaSearch(areas.areas);
  const groups = groupAreasByState(areas.areas, areas.order);
  const compact = areas.areas.length > 8;
  return (
    <SiteShell view={view} page="service-areas" preview={preview} device={device}>
      <PageTitle eyebrow="Service areas" title={areas.headline} intro={areas.intro} aside={<p className={cn(theme.eyebrow, "text-white/45")}>{pad2(areas.areas.length)} locations</p>} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <ServiceAreaMap view={view} visible={search.visible} className="mb-14 @3xl:mb-20" />
        {areas.areas.length >= AREA_SEARCH_MIN ? (
          <div className="mb-12 flex h-14 max-w-xl items-center gap-4 border border-white/20 px-5 focus-within:border-[var(--site-accent)]">
            <Search className="h-4 w-4 shrink-0 text-white/50" aria-hidden />
            <AreaSearchInput search={search} className="flex-1" inputClassName="text-[15px] text-white placeholder:text-white/40" />
          </div>
        ) : null}
        {compact ? (
          <div className={cn("grid gap-x-12 gap-y-14", groups.length > 1 && "@3xl:grid-cols-2 @6xl:grid-cols-3")}>
            {(groups.length > 1 ? groups : [{ state: "", abbr: "all", areas: areas.areas }]).map((g) => {
              const shown = g.areas.filter((a) => search.visible(a.slug)).length;
              return (
                <section key={g.abbr} hidden={shown === 0} aria-label={g.state || undefined}>
                  {g.state ? <Eyebrow className="mb-4">{g.state}</Eyebrow> : null}
                  <ul className={cn("border-t border-white/10", groups.length === 1 && "grid @3xl:grid-cols-2 @3xl:gap-x-12 @6xl:grid-cols-3")}>
                    {g.areas.map((a) => (
                      <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                        <SiteLink href={a.href} className="group flex items-center justify-between gap-4 border-b border-white/10 py-4 text-[15px] font-semibold uppercase tracking-[0.12em] text-white/80 transition hover:text-white">
                          <span className="min-w-0 truncate">
                            {a.city} <span className="text-white/40">{a.stateAbbr}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--site-accent)] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        ) : (
          <ul className="border-t border-white/10">
            {areas.areas.map((a, i) => (
              <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                <AreaRow a={a} i={i} />
              </li>
            ))}
          </ul>
        )}
        {search.active && !search.count ? (
          <p className="mt-8 text-white/60">
            No matching city.{" "}
            <SiteLink href="/contact" className="text-white underline underline-offset-4">
              Ask about your area
            </SiteLink>
          </p>
        ) : null}
      </div>
      <BookingBand view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// City page
// ---------------------------------------------------------------------------

function tileRows(n: number): number[][] {
  const table: Record<number, number[][]> = { 1: [[12]], 2: [[6, 6]], 3: [[12], [6, 6]], 4: [[7, 5], [5, 7]], 5: [[12], [7, 5], [5, 7]], 6: [[7, 5], [5, 7], [6, 6]] };
  return table[Math.min(6, n)] ?? [];
}

function Tiles({ items }: { items: SitePortfolioProject[] }) {
  let k = 0;
  return (
    <div className={cn(theme.container, "grid gap-3 @4xl:grid-cols-12")}>
      {tileRows(items.length).flatMap((row) => row.map((span) => {
        const p = items[k++];
        return p ? <PortfolioTile key={p.slug} p={p} span={span} /> : null;
      }))}
    </div>
  );
}

function CityHero({ view, page }: { view: SiteView; page: SiteServiceAreaPage }) {
  const actions = (
    <div className="site-rise-3 mt-10 flex flex-wrap gap-3">
      <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "h-14 px-9")}>
        {view.cta.label} <ArrowRight className="h-4 w-4" />
      </SiteLink>
      {view.portfolio.length ? (
        <SiteLink href="/portfolio" className={cn(theme.btnGhost, "h-14 px-9")}>
          View portfolio
        </SiteLink>
      ) : null}
    </div>
  );
  return (
    <section className="relative isolate flex min-h-[calc(var(--site-hero-h)*0.92)] flex-col justify-end overflow-hidden bg-[#0A0A0B] text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {page.heroImage ? (
          <>
            <SiteImg src={page.heroImage.url} alt={page.heroImage.alt} eager className="site-hero-zoom absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/45 to-black/50" />
          </>
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 45% at 85% 15%, color-mix(in srgb, var(--site-accent) 24%, transparent), transparent 70%), radial-gradient(70% 60% at 0% 100%, #1a1a1d, transparent 70%), #0A0A0B",
            }}
          >
            <div className="site-grain absolute inset-0 opacity-[0.12] mix-blend-overlay" style={{ backgroundImage: GRAIN_BG }} />
            {/* The city's own name, oversized and outlined — the template's text-only hero. */}
            <span
              className="absolute top-[14%] -left-[2cqw] max-w-[140cqw] select-none whitespace-nowrap text-[24cqw] leading-[0.8] font-extrabold uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)] [font-stretch:115%]"
              style={DISPLAY}
              aria-hidden
            >
              {page.city}
            </span>
          </div>
        )}
      </div>
      <div className={cn(theme.container, "pt-40 pb-14 @3xl:pb-20")}>
        <Breadcrumbs view={view} page={page} className={cn(theme.eyebrow, "site-rise text-white/60")} linkClassName="hover:text-white" />
        <Eyebrow className="site-rise mt-8">
          {page.coords ? <span className="tabular-nums text-white/50">{formatCoords(page.coords)}</span> : page.stateName}
        </Eyebrow>
        <FittedHeadline as="h1" text={page.headline} maxLines={3} widthCqw={86} max={7.5} min="2.4rem" className="mt-6 max-w-[22ch]" stagger />
        <p className="site-rise-3 mt-8 max-w-2xl text-[17px] leading-relaxed text-white/75">{page.heroText}</p>
        {actions}
      </div>
    </section>
  );
}

export function CinematicArea({ view, page, preview, device }: { view: SiteView; page: SiteServiceAreaPage; preview: boolean; device: Device }) {
  const v = cityView(view, page);
  const groups = page.portfolio ? portfolioGroups(page.portfolio) : null;
  const [lead, ...rest] = page.paragraphs;
  let n = 0;
  return (
    <SiteShell view={v} page="service-areas" overlayHeader preview={preview} device={device}>
      <CityHero view={v} page={page} />

      <section className={cn(theme.container, "grid gap-14 py-24 @3xl:py-32 @4xl:grid-cols-12 @4xl:gap-10")}>
        <div className="@4xl:col-span-7">
          <Eyebrow>
            <span className="text-white/40">{pad2(++n)}</span> {page.cityState}
          </Eyebrow>
          {lead ? <p className="site-reveal mt-8 text-[1.5rem] leading-[1.35] tracking-[-0.01em] text-white @3xl:text-[1.9rem]">{lead}</p> : null}
          {rest.map((p, i) => (
            <p key={i} className="mt-6 max-w-2xl text-[16px] leading-relaxed text-white/65">
              {p}
            </p>
          ))}
          {page.localInfo.length ? (
            <div className="mt-14 border-l-2 border-[var(--site-accent)] pl-6">
              <p className={cn(theme.eyebrow, "text-white/50")}>In {page.city}</p>
              {page.localInfo.map((p, i) => (
                <p key={i} className="mt-4 whitespace-pre-line text-[16px] leading-relaxed text-white/80">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
        </div>
        {page.benefits.length ? (
          <ol className="self-start border-t border-white/10 @4xl:col-span-4 @4xl:col-start-9">
            {page.benefits.map((b, i) => (
              <li key={b.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-white/10 py-7">
                <span className="text-[2.2rem] leading-[0.85] font-extrabold text-transparent [-webkit-text-stroke:1px_var(--site-accent)] [font-stretch:115%]" style={DISPLAY} aria-hidden>
                  {pad2(i + 1)}
                </span>
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.16em] text-white">{b.title}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-white/60">{b.text}</span>
                </span>
              </li>
            ))}
          </ol>
        ) : null}
      </section>

      {page.services.length ? (
        <section className="pb-24 @3xl:pb-32">
          <SectionHead index={++n} eyebrow="Services" title={page.servicesHeading} />
          <p className={cn(theme.container, "-mt-4 mb-12 max-w-2xl text-[16px] leading-relaxed text-white/60")}>{page.servicesIntro}</p>
          <ServiceRows view={v} services={page.services} full />
        </section>
      ) : null}

      {page.portfolio && groups ? (
        <section className="pb-24 @3xl:pb-32">
          <SectionHead
            index={++n}
            eyebrow={groups.primaryKind === "local" ? page.cityState : "Portfolio"}
            title={page.portfolio.heading}
            action={
              page.portfolio.viewMore ? (
                <SiteLink href={page.portfolio.viewMore.href} className={theme.btnGhost}>
                  All work <ArrowRight className="h-4 w-4" />
                </SiteLink>
              ) : null
            }
          />
          {page.portfolio.text ? (
            <div className={cn(theme.container, "-mt-4 mb-10")}>
              <p className="max-w-2xl text-white/60">{page.portfolio.text}</p>
            </div>
          ) : null}
          {page.portfolio.facts.length ? (
            <dl className={cn(theme.container, "mb-12 grid gap-px @2xl:grid-cols-2")}>
              {page.portfolio.facts.map((f) => (
                <div key={f.label} className="min-w-0 border-t border-white/15 pt-5 @2xl:pr-8">
                  <dt className="text-[11px] uppercase tracking-[0.28em] text-white/45">{f.label}</dt>
                  <dd className={cn(theme.display, "mt-3 text-3xl leading-none text-white @3xl:text-4xl")} style={{ fontFamily: theme.displayFont }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <Tiles items={groups.primary} />
          {groups.rest.map((g) => (
            <div key={g.key} className="mt-16">
              <Eyebrow className={cn(theme.container, "mb-6")}>{g.heading}</Eyebrow>
              <Tiles items={g.items} />
            </div>
          ))}
        </section>
      ) : null}

      <Testimonials view={v} />
      {page.faq.length ? <CinematicFaqSection view={v} items={page.faq} more={v.faq ? v.faq.items.length > page.faq.length : false} index={++n} title="Questions & answers" /> : null}
      <BookingBand view={v} />

      {page.nearby.length ? (
        <section aria-labelledby="cine-nearby" className="border-t border-white/10 bg-[#0A0A0B]">
          <div className={cn(theme.container, "flex flex-col gap-8 py-14 @4xl:flex-row @4xl:items-end @4xl:justify-between")}>
            <div className="min-w-0">
              <Eyebrow>
                <span id="cine-nearby">{page.nearbyHeading}</span>
              </Eyebrow>
              <ul className="mt-6 flex flex-wrap gap-2">
                {page.nearby.map((a) => (
                  <li key={a.slug}>
                    <SiteLink href={a.href} className="inline-flex h-10 items-center border border-white/15 px-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75 transition hover:border-white hover:text-white">
                      {a.city}, {a.stateAbbr}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
            <SiteLink href="/service-areas" className={cn(theme.btnGhost, "shrink-0")}>
              All service areas <ArrowRight className="h-4 w-4" />
            </SiteLink>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
