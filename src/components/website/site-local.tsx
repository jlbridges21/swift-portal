"use client";

/**
 * Business Website — FAQ page, Service Areas index and service area city pages.
 * Cinematic / Studio / Architectural draw these pages in their own theme files (THEME_LOCAL);
 * Modern, Luxury and Minimal are drawn here with the classic building blocks.
 */

import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, MapPin, Search } from "lucide-react";
import type { SiteAreaSummary, SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import { formatCoords } from "@/lib/website/local-geo";
import { cn } from "@/lib/utils";
import { DisplayHeading, SITE_THEMES, SiteImg, SiteLink, type SiteTheme } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import { BookingCta, SectionHeader, ServicesBlock, TestimonialsSection, WorkCard } from "@/components/website/site-home";
import { PageIntro } from "@/components/website/site-pages";
import { AREA_SEARCH_MIN, AreaSearchInput, areaHoverProps, Breadcrumbs, FaqAccordion, cityView, groupAreasByState, portfolioGroups, useAreaSearch } from "@/components/website/site-local-shared";
import { ClassicFaqSection, classicFaqSkin } from "@/components/website/site-faq-section";
import { THEME_LOCAL } from "@/components/website/themes/local";
import { ServiceAreaMap } from "@/components/website/service-area-map";

type Device = "desktop" | "mobile";
type PageProps = { view: SiteView; preview?: boolean; device?: Device };

// ---------------------------------------------------------------------------
// Dispatch
// ---------------------------------------------------------------------------

export function SiteFaqPage({ view, preview = false, device = "desktop" }: PageProps) {
  const T = THEME_LOCAL[view.template];
  if (!view.faq) return null;
  if (T) return <T.Faq view={view} preview={preview} device={device} />;
  return <ClassicFaq view={view} preview={preview} device={device} />;
}

export function SiteServiceAreasPage({ view, preview = false, device = "desktop" }: PageProps) {
  const T = THEME_LOCAL[view.template];
  if (!view.serviceAreas) return null;
  if (T) return <T.Areas view={view} preview={preview} device={device} />;
  return <ClassicAreas view={view} preview={preview} device={device} />;
}

export function SiteServiceAreaCityPage({ view, page, preview = false, device = "desktop" }: PageProps & { page: SiteServiceAreaPage }) {
  const T = THEME_LOCAL[view.template];
  if (T) return <T.Area view={view} page={page} preview={preview} device={device} />;
  return <ClassicArea view={view} page={page} preview={preview} device={device} />;
}

// ---------------------------------------------------------------------------
// Classic FAQ
// ---------------------------------------------------------------------------

function ClassicFaq({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const theme = SITE_THEMES[view.template];
  const faq = view.faq!;
  const lux = theme.id === "luxury";
  return (
    <SiteShell view={view} page="faq" preview={preview} device={device}>
      <PageIntro theme={theme} eyebrow="FAQ" title={faq.headline} intro={faq.intro || undefined} center={lux} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <div className={cn(lux ? "mx-auto max-w-4xl" : theme.id === "minimal" ? "max-w-3xl" : "max-w-4xl")}>
          <FaqAccordion items={faq.items} skin={classicFaqSkin(theme)} headingLevel={2} openFirst={theme.id === "modern"} />
        </div>
        <p className={cn("mt-12 text-[15px]", theme.muted, lux && "text-center")}>
          Still have a question?{" "}
          <SiteLink href="/contact" className="underline underline-offset-4 hover:text-[var(--site-accent)]">
            Get in touch
          </SiteLink>
          .
        </p>
      </div>
      <BookingCta view={view} theme={theme} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Classic Service Areas index
// ---------------------------------------------------------------------------

function AreaLink({ a, theme, compact }: { a: SiteAreaSummary; theme: SiteTheme; compact: boolean }) {
  const lux = theme.id === "luxury";
  if (!compact && a.image) {
    return (
      <SiteLink href={a.href} className={cn("group relative block overflow-hidden", theme.id === "modern" ? "rounded-2xl" : "", "aspect-[4/3] bg-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)]")}>
        <SiteImg src={a.image.url} alt={a.image.alt} className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04]" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <span>
            <span className={cn("block text-[1.4rem] leading-tight", lux ? "" : "font-semibold tracking-[-0.02em]")} style={lux ? { fontFamily: theme.displayFont } : undefined}>
              {a.city}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-white/70">{a.stateName}</span>
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </SiteLink>
    );
  }
  if (compact) {
    return (
      <SiteLink href={a.href} className={cn("group flex items-center justify-between gap-3 py-3 text-[15px] transition", lux ? "border-b border-white/10 text-[#EDE7DE]/85 hover:text-[var(--site-accent)]" : theme.id === "minimal" ? "border-b border-[#EBEBEB] hover:underline" : "border-b border-[#E7E8EC] font-medium hover:text-[var(--site-accent)]")}>
        <span className="min-w-0 truncate">
          {a.city}
          <span className={cn("ml-1.5", theme.muted)}>{a.stateAbbr}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
      </SiteLink>
    );
  }
  return (
    <SiteLink
      href={a.href}
      className={cn(
        "group flex min-h-[9.5rem] flex-col justify-between p-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)]",
        theme.id === "modern" && "rounded-2xl border border-[#E7E8EC] bg-white hover:-translate-y-0.5 hover:border-[#0B0D12]/20 hover:shadow-[0_24px_60px_-36px_rgba(11,13,18,0.4)]",
        lux && "border border-white/10 hover:border-[var(--site-accent)]/60",
        theme.id === "minimal" && "border-t border-[#171717] px-0"
      )}
    >
      <span className={cn("flex items-center gap-2 text-xs uppercase tracking-[0.18em]", lux ? "text-[var(--site-accent)]" : theme.muted)}>
        <MapPin className="h-3.5 w-3.5" aria-hidden /> {a.stateName}
      </span>
      <span className="flex items-end justify-between gap-4">
        <span className={cn("text-[1.7rem] leading-[1.05]", lux ? "" : theme.id === "modern" ? "font-bold tracking-[-0.03em]" : "tracking-[-0.02em]")} style={{ fontFamily: theme.displayFont }}>
          {a.city}
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" aria-hidden />
      </span>
    </SiteLink>
  );
}

/** Few cities → generous cards; many → a compact, state-grouped directory with search. */
function AreaDirectory({ view, theme, search }: { view: SiteView; theme: SiteTheme; search: ReturnType<typeof useAreaSearch> }) {
  const areas = view.serviceAreas!.areas;
  const groups = groupAreasByState(areas, view.serviceAreas!.order);
  const compact = areas.length > 9;
  const multiState = groups.length > 1;
  const lux = theme.id === "luxury";
  return (
    <div>
      {areas.length >= AREA_SEARCH_MIN ? (
        <div
          className={cn(
            "mb-10 flex max-w-md items-center gap-3 px-4",
            theme.id === "modern" && "h-12 rounded-full border border-[#E7E8EC] bg-white focus-within:border-[#0B0D12]/40",
            lux && "h-12 border border-white/15 focus-within:border-[var(--site-accent)]",
            theme.id === "minimal" && "h-11 border-b border-[#171717] px-0"
          )}
        >
          <Search className={cn("h-4 w-4 shrink-0", theme.muted)} aria-hidden />
          <AreaSearchInput search={search} className="flex-1" inputClassName="text-[15px] placeholder:opacity-60" />
        </div>
      ) : null}
      {compact ? (
        <div className={cn("grid gap-x-10 gap-y-12", multiState ? "@3xl:grid-cols-2 @6xl:grid-cols-3" : "")}>
          {(multiState ? groups : [{ state: "", abbr: "", areas }]).map((g) => {
            const shown = g.areas.filter((a) => search.visible(a.slug)).length;
            return (
              <section key={g.abbr || "all"} hidden={shown === 0} aria-label={g.state || undefined}>
                {g.state ? (
                  <h2 className={cn(theme.eyebrow, "mb-3", lux ? "text-[var(--site-accent)]" : theme.muted)}>
                    {g.state} <span className="opacity-60">({g.areas.length})</span>
                  </h2>
                ) : null}
                <ul className={cn(!multiState && "grid gap-x-10 @3xl:grid-cols-2 @6xl:grid-cols-3")}>
                  {g.areas.map((a) => (
                    <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                      <AreaLink a={a} theme={theme} compact />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <ul className={cn("grid gap-5", areas.length === 1 ? "max-w-md" : areas.length === 2 || areas.length === 4 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-2 @5xl:grid-cols-3", lux && "gap-6")}>
          {areas.map((a) => (
            <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
              <AreaLink a={a} theme={theme} compact={false} />
            </li>
          ))}
        </ul>
      )}
      {search.active && search.count === 0 ? (
        <p className={cn("mt-6 text-[15px]", theme.muted)}>
          No matching city. <SiteLink href="/contact" className="underline underline-offset-4">Ask us about your area</SiteLink>.
        </p>
      ) : null}
    </div>
  );
}

function ClassicAreas({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const theme = SITE_THEMES[view.template];
  const areas = view.serviceAreas!;
  const search = useAreaSearch(areas.areas);
  return (
    <SiteShell view={view} page="service-areas" preview={preview} device={device}>
      <PageIntro theme={theme} eyebrow="Service areas" title={areas.headline} intro={areas.intro} center={theme.id === "luxury"} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <ServiceAreaMap view={view} visible={search.visible} className="mb-14 @3xl:mb-20" />
        <AreaDirectory view={view} theme={theme} search={search} />
      </div>
      <BookingCta view={view} theme={theme} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Classic city page
// ---------------------------------------------------------------------------

function ClassicCityHero({ view, page, theme }: { view: SiteView; page: SiteServiceAreaPage; theme: SiteTheme }) {
  const lux = theme.id === "luxury";
  const actions = (onImage: boolean) => (
    <div className={cn("mt-10 flex flex-wrap gap-3", lux && "justify-center gap-4", theme.id === "minimal" && "gap-8")}>
      <SiteLink href={view.links.request} className={onImage && theme.id === "minimal" ? theme.btnOnImage : theme.btnPrimary}>
        {view.cta.label} {theme.id === "luxury" ? null : <ArrowRight className="h-4 w-4" />}
      </SiteLink>
      {view.portfolio.length ? (
        <SiteLink href="/portfolio" className={onImage ? theme.btnOnImage : theme.btnGhost}>
          View portfolio
        </SiteLink>
      ) : null}
    </div>
  );
  if (page.heroImage && theme.id !== "minimal") {
    return (
      <section className="relative isolate flex min-h-[calc(var(--site-hero-h)*0.82)] items-end overflow-hidden bg-black text-white">
        <SiteImg src={page.heroImage.url} alt={page.heroImage.alt} eager className="site-hero-zoom absolute inset-0 h-full w-full object-cover" />
        <div className={cn("absolute inset-0", lux ? "bg-gradient-to-t from-black/85 via-black/35 to-black/45" : "bg-gradient-to-t from-black/80 via-black/25 to-black/30")} />
        <div className={cn(theme.container, "relative z-10 pb-16 pt-40", lux && "flex flex-col items-center text-center")}>
          <Breadcrumbs view={view} page={page} className="site-rise text-[13px] text-white/70" linkClassName="hover:text-white" />
          <DisplayHeading as="h1" theme={theme} className={cn("site-rise-2 mt-6 max-w-4xl text-balance", lux ? "text-[2.8rem] @3xl:text-[4.6rem]" : "text-[2.6rem] @3xl:text-[4.25rem]", "leading-[1.03]")}>
            {page.headline}
          </DisplayHeading>
          <p className="site-rise-3 mt-6 max-w-2xl text-[17px] leading-relaxed text-white/80">{page.heroText}</p>
          {actions(true)}
        </div>
      </section>
    );
  }
  if (theme.id === "minimal") {
    return (
      <section className={cn(theme.container, "pt-14 @3xl:pt-20")}>
        <Breadcrumbs view={view} page={page} className={cn("text-[13px]", theme.muted)} linkClassName="hover:text-[#171717]" />
        <DisplayHeading as="h1" theme={theme} className="site-rise mt-10 max-w-4xl text-balance text-[2.5rem] leading-[1.06] @3xl:text-[3.8rem]">
          {page.headline}
        </DisplayHeading>
        <p className={cn("site-rise-2 mt-6 max-w-2xl text-[18px] leading-relaxed", theme.muted)}>{page.heroText}</p>
        {actions(false)}
        {page.heroImage ? (
          <div className="mt-14 aspect-[16/9] overflow-hidden bg-[#F6F5F3]">
            <SiteImg src={page.heroImage.url} alt={page.heroImage.alt} eager className="h-full w-full object-cover" />
          </div>
        ) : (
          <div className={cn("mt-14 flex flex-wrap items-center justify-between gap-4 border-y py-4 text-[13px]", theme.hairline, theme.muted)}>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {page.city}, {page.stateName}
            </span>
            {page.coords ? <span className="tabular-nums">{formatCoords(page.coords)}</span> : null}
          </div>
        )}
      </section>
    );
  }
  if (lux) {
    return (
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_0%,color-mix(in_srgb,var(--site-accent)_16%,transparent),transparent_70%)]" aria-hidden />
        <div className={cn(theme.container, "relative flex flex-col items-center pt-24 pb-24 text-center @3xl:pt-32 @3xl:pb-28")}>
          <Breadcrumbs view={view} page={page} className="site-rise text-[11px] uppercase tracking-[0.28em] text-[#A59F95]" linkClassName="hover:text-[var(--site-accent)]" />
          <span className="site-rise mt-12 h-px w-16 bg-[var(--site-accent)]" aria-hidden />
          <DisplayHeading as="h1" theme={theme} className="site-rise-2 mt-10 max-w-4xl text-balance text-[2.9rem] leading-[1.04] @3xl:text-[4.75rem]">
            {page.headline}
          </DisplayHeading>
          <p className="site-rise-3 mt-7 max-w-xl text-[16px] leading-relaxed text-[#A59F95]">{page.heroText}</p>
          {actions(false)}
          {page.coords ? <p className="mt-14 text-[11px] uppercase tracking-[0.32em] text-[#A59F95]/70 tabular-nums">{formatCoords(page.coords)}</p> : null}
        </div>
      </section>
    );
  }
  // Modern, no photo: a confident typographic hero with a location card.
  return (
    <section className="relative overflow-hidden bg-[#F5F6F8]">
      <div className="absolute -top-40 -right-40 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl" style={{ background: "var(--site-accent)" }} aria-hidden />
      <div className={cn(theme.container, "relative grid gap-12 pt-16 pb-20 @3xl:pt-24 @3xl:pb-28 @5xl:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)] @5xl:items-end")}>
        <div className="min-w-0">
          <Breadcrumbs view={view} page={page} className={cn("site-rise text-[13px]", theme.muted)} linkClassName="hover:text-[#0B0D12]" />
          <DisplayHeading as="h1" theme={theme} className="site-rise-2 mt-8 max-w-4xl text-balance text-[2.7rem] leading-[1.02] @3xl:text-[4.4rem]">
            {page.headline}
          </DisplayHeading>
          <p className={cn("site-rise-3 mt-6 max-w-2xl text-[18px] leading-relaxed", theme.muted)}>{page.heroText}</p>
          {actions(false)}
        </div>
        <div className="site-rise-3 rounded-3xl border border-white bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(11,13,18,0.35)]">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--site-accent)] text-[var(--site-on-accent)]">
            <MapPin className="h-5 w-5" aria-hidden />
          </span>
          <p className="mt-6 text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">{page.city}</p>
          <p className={cn("text-sm", theme.muted)}>{page.stateName}</p>
          {page.coords ? <p className={cn("mt-6 border-t border-[#E7E8EC] pt-4 text-xs tabular-nums", theme.muted)}>{formatCoords(page.coords)}</p> : null}
        </div>
      </div>
    </section>
  );
}

function ClassicArea({ view, page, preview, device }: { view: SiteView; page: SiteServiceAreaPage; preview: boolean; device: Device }) {
  const theme = SITE_THEMES[view.template];
  const lux = theme.id === "luxury";
  const v = cityView(view, page);
  const pad = lux ? "py-24 @3xl:py-32" : "py-20 @3xl:py-28";
  const [lead, ...rest] = page.paragraphs;
  const groups = page.portfolio ? portfolioGroups(page.portfolio) : null;
  return (
    <SiteShell view={v} page="service-areas" overlayHeader={Boolean(page.heroImage) && theme.id !== "minimal"} preview={preview} device={device}>
      <ClassicCityHero view={v} page={page} theme={theme} />

      {/* Introduction + benefits */}
      <section className={cn(theme.container, pad)}>
        <div className="grid gap-12 @4xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] @4xl:gap-20">
          <div className={cn(lux && "@4xl:pr-6")}>
            {lead ? (
              <p className={cn("leading-relaxed", lux ? "text-[1.55rem] leading-[1.45] text-[#EDE7DE]" : theme.id === "modern" ? "text-[1.3rem] font-medium tracking-[-0.01em]" : "text-[1.25rem]")} style={lux ? { fontFamily: theme.displayFont } : undefined}>
                {lead}
              </p>
            ) : null}
            {rest.map((p, i) => (
              <p key={i} className={cn("mt-6 text-[17px] leading-relaxed", theme.muted)}>
                {p}
              </p>
            ))}
            {page.localInfo.length ? (
              <div className={cn("mt-12 border-t pt-10", theme.hairline)}>
                <p className={cn(theme.eyebrow, lux || theme.id === "modern" ? "text-[var(--site-accent)]" : theme.muted)}>In {page.city}</p>
                {page.localInfo.map((p, i) => (
                  <p key={i} className="mt-4 whitespace-pre-line text-[17px] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
          {page.benefits.length ? (
            <ul className={cn("space-y-4 self-start", lux && "space-y-0 border-t border-white/10")}>
              {page.benefits.map((b, i) => (
                <li
                  key={b.title}
                  className={cn(
                    theme.id === "modern" && "rounded-2xl bg-[#F5F6F8] p-6",
                    lux && "border-b border-white/10 py-7",
                    theme.id === "minimal" && cn("border-t pt-5", theme.hairline)
                  )}
                >
                  <p className={cn("flex items-baseline gap-3", theme.id === "modern" ? "font-semibold" : "")}>
                    {theme.id === "modern" ? <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--site-accent)] text-[11px] font-bold text-[var(--site-on-accent)]">{i + 1}</span> : null}
                    <span className={cn(lux && "text-[1.35rem] text-[#EDE7DE]")} style={lux ? { fontFamily: theme.displayFont } : undefined}>
                      {b.title}
                    </span>
                  </p>
                  <p className={cn("mt-2 text-[15px] leading-relaxed", theme.muted, theme.id === "modern" && "pl-9")}>{b.text}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {page.services.length ? (
        <section className={cn(theme.id === "modern" && "bg-[#F5F6F8]", lux && "bg-[#121110]", theme.id === "minimal" && "border-t border-[#EBEBEB]")}>
          <div className={cn(theme.container, pad)}>
            <SectionHeader theme={theme} eyebrow="Services" title={page.servicesHeading} />
            <p className={cn("-mt-6 mb-12 max-w-2xl text-[16px] leading-relaxed", theme.muted, lux && "mx-auto text-center")}>{page.servicesIntro}</p>
            <ServicesBlock view={v} theme={theme} services={page.services} full />
          </div>
        </section>
      ) : null}

      {page.portfolio ? (
        <section className={cn(theme.container, pad)}>
          <SectionHeader
            theme={theme}
            eyebrow={groups!.primaryKind === "local" ? page.cityState : "Portfolio"}
            title={page.portfolio.heading}
            action={
              page.portfolio.viewMore ? (
                <SiteLink href={page.portfolio.viewMore.href} className={theme.btnGhost}>
                  {page.portfolio.viewMore.label} {lux ? null : <ArrowRight className="h-4 w-4" />}
                </SiteLink>
              ) : null
            }
          />
          {page.portfolio.text ? <p className={cn("-mt-6 mb-10 max-w-2xl text-[16px]", theme.muted, lux && "mx-auto text-center")}>{page.portfolio.text}</p> : null}
          {page.portfolio.facts.length ? (
            <dl className={cn("mb-12 grid max-w-2xl gap-6 @2xl:grid-cols-2", lux && "mx-auto text-center", theme.id === "modern" && "rounded-2xl border border-[#E7E8EC] p-6", theme.id === "minimal" && "border-y border-[#E2E2E2] py-6")}>
              {page.portfolio.facts.map((f) => (
                <div key={f.label} className="min-w-0">
                  <dt className={cn(theme.eyebrow, lux ? "text-[var(--site-accent)]" : theme.muted)}>{f.label}</dt>
                  <dd className={cn("mt-2 text-2xl leading-tight @3xl:text-3xl", theme.display, lux && "text-[#EDE7DE]")} style={{ fontFamily: theme.displayFont }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <WorkGrid items={groups!.primary} theme={theme} />
          {groups!.rest.map((g) => (
            <div key={g.key} className="mt-16">
              <h3 className={cn(theme.eyebrow, "mb-6", lux ? "text-[var(--site-accent)] text-center" : theme.muted)}>{g.heading}</h3>
              <WorkGrid items={g.items} theme={theme} />
            </div>
          ))}
        </section>
      ) : null}

      <TestimonialsSection view={v} theme={theme} />

      {page.faq.length ? <ClassicFaqSection view={v} theme={theme} items={page.faq} more={v.faq ? v.faq.items.length > page.faq.length : false} eyebrow="FAQ" title="Questions & answers" /> : null}

      <BookingCta view={v} theme={theme} />

      <NearbyAreas view={v} page={page} theme={theme} />
    </SiteShell>
  );
}

/** 1 → wide, 2 → pair, 3+ → grid (never a lonely card in a 3-column row). */
function WorkGrid({ items, theme }: { items: SiteView["portfolio"]; theme: SiteTheme }) {
  if (items.length === 1) return <WorkCard project={items[0]!} theme={theme} variant="large" />;
  return (
    <div className={cn("grid gap-6", items.length === 2 || items.length === 4 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-2 @6xl:grid-cols-3", theme.id === "luxury" && "gap-10")}>
      {items.map((p) => (
        <WorkCard key={p.slug} project={p} theme={theme} />
      ))}
    </div>
  );
}

function NearbyAreas({ view, page, theme }: { view: SiteView; page: SiteServiceAreaPage; theme: SiteTheme }): ReactNode {
  if (!page.nearby.length) return null;
  const lux = theme.id === "luxury";
  return (
    <section aria-labelledby="nearby-areas" className={cn("border-t", theme.hairline)}>
      <div className={cn(theme.container, "flex flex-col gap-6 py-12 @4xl:flex-row @4xl:items-center @4xl:justify-between")}>
        <div className="min-w-0">
          <h2 id="nearby-areas" className={cn(theme.eyebrow, lux ? "text-[var(--site-accent)]" : theme.muted)}>
            {page.nearbyHeading}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.nearby.map((a) => (
              <li key={a.slug}>
                <SiteLink
                  href={a.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm transition",
                    theme.id === "modern" && "rounded-full border border-[#E7E8EC] px-3.5 py-1.5 font-medium hover:border-[#0B0D12]/40",
                    lux && "border border-white/15 px-3.5 py-1.5 text-[#EDE7DE]/85 hover:border-[var(--site-accent)]",
                    theme.id === "minimal" && "mr-3 border-b border-[#E2E2E2] pb-0.5 hover:border-[#171717]"
                  )}
                >
                  {a.city}, {a.stateAbbr}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
        <SiteLink href="/service-areas" className={cn(theme.btnGhost, "shrink-0")}>
          View all service areas {lux ? null : <ArrowRight className="h-4 w-4" />}
        </SiteLink>
      </div>
    </section>
  );
}
