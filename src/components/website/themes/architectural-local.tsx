"use client";

/**
 * Architectural — FAQ page, Service Areas index and city landing pages. Ivory and sand
 * neutrals, serif headlines with an italic tail, "(01)" markers, thin rules and framed
 * figures with captions. Without a city photo, the hero frame holds a drawn site plan with the
 * city's coordinates in the caption — composed, never a placeholder.
 */

import { ArrowRight, Search } from "lucide-react";
import type { SiteAreaSummary, SitePortfolioProject, SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import { formatCoords } from "@/lib/website/local-geo";
import { cn } from "@/lib/utils";
import { SITE_THEMES, SiteImg, SiteLink } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { pad2 } from "@/components/website/site-shared";
import { AREA_SEARCH_MIN, AreaSearchInput, areaHoverProps, Breadcrumbs, FaqAccordion, cityView, groupAreasByState, portfolioGroups, useAreaSearch } from "@/components/website/site-local-shared";
import {
  ARCH_FAQ_SKIN,
  ArchitecturalFaqSection,
  Caption,
  ClosingCta,
  FramedCover,
  Headline,
  Marker,
  PageTitle,
  SERIF,
  ServiceList,
  Testimonials,
  TextLink,
  sizeFor,
} from "@/components/website/themes/architectural";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.architectural;

// ---------------------------------------------------------------------------
// FAQ page
// ---------------------------------------------------------------------------

export function ArchitecturalFaq({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const faq = view.faq!;
  return (
    <SiteShell view={view} page="faq" preview={preview} device={device}>
      <PageTitle label="Questions" title={faq.headline} intro={faq.intro || undefined} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <div className="@4xl:grid @4xl:grid-cols-12">
          <div className="hidden @4xl:col-span-3 @4xl:block">
            <p className="text-[12px] tracking-[0.04em] text-[#2A2622]/55">
              <span className="italic" style={SERIF}>
                {pad2(faq.items.length)}
              </span>{" "}
              — questions
            </p>
          </div>
          <div className="@4xl:col-span-8 @4xl:col-start-5">
            <FaqAccordion items={faq.items} skin={ARCH_FAQ_SKIN} headingLevel={2} />
            <p className="mt-10 text-[15px] text-[#2A2622]/65">
              Still have a question? <TextLink href="/contact" className="ml-2">Get in touch</TextLink>
            </p>
          </div>
        </div>
      </div>
      <ClosingCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Service Areas index
// ---------------------------------------------------------------------------

function AreaEntry({ a, i }: { a: SiteAreaSummary; i: number }) {
  return (
    <SiteLink href={a.href} className="group block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4EFE7]">
      {a.image ? (
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#E6DDCE]">
            <SiteImg src={a.image.url} alt={a.image.alt} className="absolute inset-0 h-full w-full object-cover transition duration-[1600ms] ease-out group-hover:scale-[1.025]" />
          </div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-4">
            <span className="text-[1.9rem] leading-[1.05] tracking-[-0.01em] group-hover:italic" style={SERIF}>
              {a.city}
            </span>
            <span className={cn(theme.eyebrow, "text-[#2A2622]/55")}>{a.stateAbbr}</span>
          </figcaption>
        </figure>
      ) : (
        <div className="flex items-baseline justify-between gap-6 border-t border-[#2A2622]/15 py-6">
          <span className="flex min-w-0 items-baseline gap-4">
            <span className="text-[12px] tracking-[0.1em] text-[var(--site-accent)]">{pad2(i + 1)}</span>
            <span className="min-w-0 break-words text-[1.9rem] leading-[1.05] tracking-[-0.01em] transition group-hover:italic @3xl:text-[2.3rem]" style={SERIF}>
              {a.city}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-3 text-[13px] text-[#2A2622]/55">
            {a.stateName}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      )}
    </SiteLink>
  );
}

export function ArchitecturalAreas({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const areas = view.serviceAreas!;
  const search = useAreaSearch(areas.areas);
  const groups = groupAreasByState(areas.areas, areas.order);
  const withImages = areas.areas.some((a) => a.image) && areas.areas.length <= 9;
  const compact = areas.areas.length > 9;
  return (
    <SiteShell view={view} page="service-areas" preview={preview} device={device}>
      <PageTitle label="Service areas" title={areas.headline} intro={areas.intro} />
      <div className={cn(theme.container, "pb-24 @3xl:pb-32")}>
        <ServiceAreaMap
          view={view}
          visible={search.visible}
          className="mb-16 @3xl:mb-24"
          caption={
            <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-[#2A2622]/15 pt-3 text-[13px] text-[#2A2622]/65">
              <span>
                <span className="italic" style={SERIF}>Fig. 01</span> — Areas served
              </span>
              <span className="tabular-nums">{pad2(areas.areas.length)} locations</span>
            </figcaption>
          }
        />
        {areas.areas.length >= AREA_SEARCH_MIN ? (
          <div className="mb-12 flex h-12 max-w-md items-center gap-3 border-b border-[#2A2622]/40 focus-within:border-[#2A2622]">
            <Search className="h-4 w-4 shrink-0 text-[#2A2622]/55" aria-hidden />
            <AreaSearchInput search={search} className="flex-1" inputClassName="text-[15px] placeholder:text-[#2A2622]/45" />
          </div>
        ) : null}
        {compact ? (
          <div className="space-y-16">
            {(groups.length > 1 ? groups : [{ state: "", abbr: "all", areas: areas.areas }]).map((g, gi) => {
              const shown = g.areas.filter((a) => search.visible(a.slug)).length;
              return (
                <section key={g.abbr} hidden={shown === 0} aria-label={g.state || undefined} className="@4xl:grid @4xl:grid-cols-12 @4xl:gap-10">
                  {g.state ? (
                    <div className="mb-6 @4xl:col-span-3">
                      <Marker index={gi + 1}>{g.state}</Marker>
                    </div>
                  ) : null}
                  <ul className={cn("grid gap-x-10 @3xl:grid-cols-2", g.state ? "@4xl:col-span-9" : "@4xl:col-span-12 @6xl:grid-cols-3")}>
                    {g.areas.map((a) => (
                      <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                        <SiteLink href={a.href} className="group flex items-baseline justify-between gap-4 border-t border-[#2A2622]/12 py-3.5">
                          <span className="min-w-0 truncate text-[1.25rem] leading-tight transition group-hover:italic" style={SERIF}>
                            {a.city}
                          </span>
                          <span className="shrink-0 text-[12px] tracking-[0.08em] text-[#2A2622]/50">{a.stateAbbr}</span>
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        ) : withImages ? (
          <ul className="grid gap-x-10 gap-y-14 @3xl:grid-cols-2 @6xl:grid-cols-3">
            {areas.areas.map((a, i) => (
              <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                <AreaEntry a={a} i={i} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="border-b border-[#2A2622]/15 @4xl:ml-[33%]">
            {areas.areas.map((a, i) => (
              <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                <AreaEntry a={{ ...a, image: null }} i={i} />
              </li>
            ))}
          </ul>
        )}
        {search.active && !search.count ? (
          <p className="mt-8 text-[16px] text-[#2A2622]/65">
            No matching city. <TextLink href="/contact" className="ml-2">Ask about your area</TextLink>
          </p>
        ) : null}
      </div>
      <ClosingCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// City page
// ---------------------------------------------------------------------------

/** Drawn site plan: survey grid, a north arrow and a ring around the city's point. */
function SitePlan({ page }: { page: SiteServiceAreaPage }) {
  return (
    <div className="absolute inset-0 bg-[#E6DDCE]">
      <svg className="absolute inset-0 h-full w-full text-[#2A2622]/[0.14]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {Array.from({ length: 25 }, (_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="600" strokeOpacity={i % 4 === 0 ? 1 : 0.4} />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="1200" y2={i * 50} strokeOpacity={i % 4 === 0 ? 1 : 0.4} />
          ))}
          <circle cx="780" cy="300" r="70" />
          <circle cx="780" cy="300" r="170" strokeDasharray="4 8" />
          <circle cx="780" cy="300" r="290" strokeOpacity="0.6" />
          <line x1="780" y1="0" x2="780" y2="600" strokeOpacity="0.8" />
          <line x1="0" y1="300" x2="1200" y2="300" strokeOpacity="0.8" />
          <path d="M1110 70 L1125 120 L1110 108 L1095 120 Z" fill="currentColor" />
        </g>
      </svg>
      <span className="absolute top-[47%] left-[64%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--site-accent)]" aria-hidden />
      <span className="absolute bottom-[8%] left-[6%] text-[13cqw] leading-[0.85] italic text-[#2A2622]/[0.14] @4xl:text-[8cqw]" style={SERIF} aria-hidden>
        {page.city}
      </span>
    </div>
  );
}

function CityHero({ view, page }: { view: SiteView; page: SiteServiceAreaPage }) {
  const h = page.headline;
  return (
    <section className="relative">
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[#EAE2D5]" aria-hidden />
      <div className={cn(theme.container, "relative pt-10 pb-16 @3xl:pt-16 @3xl:pb-24")}>
        <Breadcrumbs view={view} page={page} className="site-rise text-[12px] tracking-[0.04em] text-[#2A2622]/55" linkClassName="hover:text-[#2A2622]" />
        <div className="mt-10 grid gap-8 @4xl:grid-cols-12 @4xl:items-end">
          <div className="min-w-0 @4xl:col-span-8">
            <Marker className="site-rise">{page.cityState}</Marker>
            <Headline
              as="h1"
              text={h}
              className={cn("site-rise-2 mt-8", sizeFor(h, ["text-[3.2rem] @3xl:text-[5.6rem] @6xl:text-[6.6rem]", "text-[2.7rem] @3xl:text-[4.3rem] @6xl:text-[5rem]", "text-[2.3rem] @3xl:text-[3.5rem] @6xl:text-[4rem]"]))}
            />
          </div>
          <div className="site-rise-3 @4xl:col-span-4 @4xl:pb-3">
            <p className="text-[16px] leading-relaxed text-[#2A2622]/70">{page.heroText}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <SiteLink href={view.links.request} className={theme.btnPrimary}>
                {view.cta.label}
              </SiteLink>
              {view.portfolio.length ? <TextLink href="/portfolio">View portfolio</TextLink> : null}
            </div>
          </div>
        </div>
        <figure className="mt-12 @3xl:mt-16">
          <div className="site-unveil relative aspect-[4/3] overflow-hidden bg-[#E6DDCE] @3xl:aspect-[16/9] @6xl:aspect-[2.2/1]">
            {page.heroImage ? <SiteImg src={page.heroImage.url} alt={page.heroImage.alt} eager className="site-hero-zoom absolute inset-0 h-full w-full object-cover" /> : <SitePlan page={page} />}
          </div>
          <figcaption className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[12px] tracking-[0.04em] text-[#2A2622]/60">
            <span>
              <span className="italic" style={SERIF}>
                {page.city}
              </span>{" "}
              — {page.stateName}
            </span>
            {page.coords ? <span className="tabular-nums">{formatCoords(page.coords)}</span> : null}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Spreads({ items }: { items: SitePortfolioProject[] }) {
  if (items.length === 1) {
    const p = items[0]!;
    return (
      <SiteLink href={`/portfolio/${p.slug}`} className="group grid gap-6 @4xl:grid-cols-12 @4xl:items-end">
        <FramedCover p={p} aspect="aspect-[16/10]" sizes="large" className="@4xl:col-span-8" />
        <div className="@4xl:col-span-4">
          <Caption p={p} size="lg" />
        </div>
      </SiteLink>
    );
  }
  return (
    <div className={cn("grid gap-x-10 gap-y-14", items.length === 2 || items.length === 4 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-2 @6xl:grid-cols-3")}>
      {items.map((p, i) => (
        <SiteLink key={p.slug} href={`/portfolio/${p.slug}`} className="group block">
          <FramedCover p={p} aspect="aspect-[4/5]" />
          <div className="mt-5">
            <Caption p={p} index={i + 1} />
          </div>
        </SiteLink>
      ))}
    </div>
  );
}

export function ArchitecturalArea({ view, page, preview, device }: { view: SiteView; page: SiteServiceAreaPage; preview: boolean; device: Device }) {
  const v = cityView(view, page);
  const groups = page.portfolio ? portfolioGroups(page.portfolio) : null;
  const [lead, ...rest] = page.paragraphs;
  let n = 0;
  return (
    <SiteShell view={v} page="service-areas" preview={preview} device={device}>
      <CityHero view={v} page={page} />

      <section className="bg-[#EAE2D5]">
        <div className={cn(theme.container, "grid gap-12 pb-24 @3xl:pb-28 @4xl:grid-cols-12")}>
          <div className="@4xl:col-span-3">
            <Marker index={++n}>Introduction</Marker>
          </div>
          <div className="@4xl:col-span-8 @4xl:col-start-5">
            {lead ? (
              <p className="site-reveal text-balance text-[1.7rem] leading-[1.25] tracking-[-0.01em] @3xl:text-[2.2rem]" style={SERIF}>
                {lead}
              </p>
            ) : null}
            {rest.map((p, i) => (
              <p key={i} className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#2A2622]/72">
                {p}
              </p>
            ))}
            {page.localInfo.length ? (
              <div className="mt-12 border-t border-[#2A2622]/20 pt-8">
                <p className={cn(theme.eyebrow, "text-[#2A2622]/55")}>
                  In <span className="normal-case italic tracking-normal" style={SERIF}>{page.city}</span>
                </p>
                {page.localInfo.map((p, i) => (
                  <p key={i} className="mt-4 whitespace-pre-line text-[17px] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ) : null}
            {page.benefits.length ? (
              <ul className="mt-14 grid gap-x-10 gap-y-8 border-t border-[#2A2622]/20 pt-10 @3xl:grid-cols-3">
                {page.benefits.map((b, i) => (
                  <li key={b.title}>
                    <p className="text-[12px] tracking-[0.1em] text-[var(--site-accent)]">({pad2(i + 1)})</p>
                    <p className="mt-3 text-[1.35rem] leading-tight italic" style={SERIF}>
                      {b.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#2A2622]/68">{b.text}</p>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>

      {page.services.length ? (
        <section className="border-t border-[#2A2622]/12">
          <div className={cn(theme.container, "grid gap-12 py-24 @3xl:py-32 @4xl:grid-cols-12")}>
            <div className="@4xl:col-span-4">
              <div className={cn(!preview && "@4xl:sticky @4xl:top-32")}>
                <Marker index={++n}>Services</Marker>
                <Headline text={page.servicesHeading} className="mt-8 text-[2.4rem] leading-[1.02] @3xl:text-[3.2rem]" />
                <p className="mt-6 text-[16px] leading-relaxed text-[#2A2622]/68">{page.servicesIntro}</p>
              </div>
            </div>
            <div className="@4xl:col-span-7 @4xl:col-start-6">
              <ServiceList view={v} services={page.services} full />
            </div>
          </div>
        </section>
      ) : null}

      {page.portfolio && groups ? (
        <section className={cn(theme.container, "py-24 @3xl:py-32")}>
          <Marker index={++n}>{groups.primaryKind === "local" ? page.cityState : "Selected work"}</Marker>
          <div className="mt-8 mb-14 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Headline text={page.portfolio.heading} className="text-[2.4rem] leading-none @3xl:text-[3.6rem]" />
              {page.portfolio.text ? <p className="mt-5 text-[16px] text-[#2A2622]/68">{page.portfolio.text}</p> : null}
            </div>
            {page.portfolio.viewMore ? <TextLink href={page.portfolio.viewMore.href}>Full portfolio</TextLink> : null}
          </div>
          {page.portfolio.facts.length ? (
            <dl className="mb-16 grid border-y border-[#2A2622]/15 @2xl:grid-cols-2">
              {page.portfolio.facts.map((f, i) => (
                <div key={f.label} className={cn("min-w-0 py-6", i > 0 && "border-t border-[#2A2622]/15 @2xl:border-t-0 @2xl:border-l @2xl:pl-8")}>
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-[#2A2622]/55">{f.label}</dt>
                  <dd className={cn(theme.display, "mt-3 text-[2rem] leading-none text-[#2A2622]")} style={{ fontFamily: theme.displayFont }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <Spreads items={groups.primary} />
          {groups.rest.map((g) => (
            <div key={g.key} className="mt-20">
              <Marker className="mb-10">{g.heading}</Marker>
              <Spreads items={g.items} />
            </div>
          ))}
        </section>
      ) : null}

      <Testimonials view={v} index={v.testimonials.length || v.googleReviewsUrl ? ++n : 0} />
      {page.faq.length ? <ArchitecturalFaqSection view={v} items={page.faq} more={v.faq ? v.faq.items.length > page.faq.length : false} index={++n} title="Questions & answers" /> : null}
      <ClosingCta view={v} />

      {page.nearby.length ? (
        <section aria-labelledby="arch-nearby" className="border-t border-[#2A2622]/12">
          <div className={cn(theme.container, "grid gap-6 py-14 @4xl:grid-cols-12 @4xl:items-baseline")}>
            <h2 id="arch-nearby" className={cn(theme.eyebrow, "text-[#2A2622]/60 @4xl:col-span-3")}>
              {page.nearbyHeading}
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 @4xl:col-span-6">
              {page.nearby.map((a) => (
                <li key={a.slug}>
                  <SiteLink href={a.href} className="text-[1.25rem] leading-tight transition hover:italic hover:text-[var(--site-accent)]">
                    <span style={SERIF}>
                      {a.city}, {a.stateAbbr}
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
            <div className="@4xl:col-span-3 @4xl:text-right">
              <TextLink href="/service-areas">All service areas</TextLink>
            </div>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
