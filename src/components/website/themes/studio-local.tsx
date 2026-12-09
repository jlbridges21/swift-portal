"use client";

/**
 * Studio — FAQ page, Service Areas index and city landing pages. Heavy grotesque display type,
 * asymmetric splits, rounded white cards on the warm canvas and confident blocks of the
 * business's accent color. Without a city photo, the hero becomes a typographic poster: the
 * state as a big accent sticker and the city set huge.
 */

import { ArrowRight, ArrowUpRight, MapPin, Search } from "lucide-react";
import type { SiteAreaSummary, SitePortfolioProject, SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import { formatCoords } from "@/lib/website/local-geo";
import { cn } from "@/lib/utils";
import { SITE_THEMES, SiteImg, SiteLink } from "@/components/website/site-ui";
import { SiteShell } from "@/components/website/site-shell";
import { ServiceAreaMap } from "@/components/website/service-area-map";
import { pad2 } from "@/components/website/site-shared";
import { StudioArrow } from "@/components/website/themes/studio-chrome";
import { AREA_SEARCH_MIN, AreaSearchInput, areaHoverProps, Breadcrumbs, FaqAccordion, cityView, groupAreasByState, portfolioGroups, useAreaSearch } from "@/components/website/site-local-shared";
import {
  BigCta,
  DISPLAY,
  Display,
  PageTitle,
  STUDIO_FAQ_SKIN,
  SectionHead,
  ServiceList,
  StudioCard,
  StudioFaqSection,
  Tag,
  Testimonials,
  sizeFor,
} from "@/components/website/themes/studio";

type Device = "desktop" | "mobile";
const theme = SITE_THEMES.studio;

// ---------------------------------------------------------------------------
// FAQ page
// ---------------------------------------------------------------------------

export function StudioFaq({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const faq = view.faq!;
  return (
    <SiteShell view={view} page="faq" preview={preview} device={device}>
      <PageTitle kicker="FAQ" title={faq.headline} count={faq.items.length} intro={faq.intro || undefined} />
      <div className={cn(theme.container, "grid gap-10 pb-20 @3xl:pb-28 @5xl:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] @5xl:gap-14")}>
        <FaqAccordion items={faq.items} skin={STUDIO_FAQ_SKIN} headingLevel={2} />
        <aside className="self-start rounded-[28px] bg-[var(--site-accent)] p-8 text-[var(--site-on-accent)] @5xl:sticky @5xl:top-28">
          <Display as="p" className="text-[2rem] leading-[0.95] @3xl:text-[2.4rem]">
            Still curious?
          </Display>
          <p className="mt-4 text-[16px] leading-relaxed opacity-85">Ask us anything about your project — we’re happy to help.</p>
          <SiteLink href="/contact" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#121212] pr-2 pl-5 text-[15px] font-semibold text-white transition hover:bg-black">
            Get in touch <StudioArrow className="h-9 w-9" inverted />
          </SiteLink>
        </aside>
      </div>
      <BigCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// Service Areas index
// ---------------------------------------------------------------------------

function AreaCard({ a, accent }: { a: SiteAreaSummary; accent: boolean }) {
  return (
    <SiteLink
      href={a.href}
      className={cn(
        "group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[24px] p-6 transition duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#121212]/30 @3xl:rounded-[28px] @3xl:p-7",
        a.image ? "bg-[#121212] text-white" : accent ? "bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-white text-[#121212] hover:-translate-y-1"
      )}
    >
      {a.image ? (
        <>
          <SiteImg src={a.image.url} alt={a.image.alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25" aria-hidden />
        </>
      ) : null}
      <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-[#121212]">
        <MapPin className="h-3.5 w-3.5" aria-hidden /> {a.stateName}
      </span>
      <span className="relative flex items-end justify-between gap-4">
        <span className="min-w-0 text-balance break-words text-[2rem] leading-[0.95] font-extrabold tracking-[-0.045em] @3xl:text-[2.6rem]" style={DISPLAY}>
          {a.city}
        </span>
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#121212] transition duration-500 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </span>
    </SiteLink>
  );
}

export function StudioAreas({ view, preview, device }: { view: SiteView; preview: boolean; device: Device }) {
  const areas = view.serviceAreas!;
  const search = useAreaSearch(areas.areas);
  const groups = groupAreasByState(areas.areas, areas.order);
  const compact = areas.areas.length > 9;
  return (
    <SiteShell view={view} page="service-areas" preview={preview} device={device}>
      <PageTitle kicker="Service areas" title={areas.headline} count={areas.areas.length} intro={areas.intro} />
      <div className={cn(theme.container, "pb-20 @3xl:pb-28")}>
        <ServiceAreaMap view={view} visible={search.visible} className="mb-12 @3xl:mb-16" />
        {areas.areas.length >= AREA_SEARCH_MIN ? (
          <div className="mb-10 flex h-14 max-w-xl items-center gap-3 rounded-full border-2 border-[#121212] bg-white px-5 focus-within:ring-4 focus-within:ring-[#121212]/15">
            <Search className="h-5 w-5 shrink-0" aria-hidden />
            <AreaSearchInput search={search} className="flex-1" inputClassName="text-[16px] font-medium placeholder:text-[#121212]/45" />
          </div>
        ) : null}
        {compact ? (
          <div className="space-y-12">
            {(groups.length > 1 ? groups : [{ state: "", abbr: "all", areas: areas.areas }]).map((g) => {
              const shown = g.areas.filter((a) => search.visible(a.slug)).length;
              return (
                <section key={g.abbr} hidden={shown === 0} aria-label={g.state || undefined}>
                  {g.state ? (
                    <h2 className="mb-5 flex items-baseline gap-3 text-[1.8rem] leading-none font-extrabold tracking-[-0.04em]" style={DISPLAY}>
                      {g.state}
                      <span className="text-[14px] font-bold tracking-normal text-[#121212]/40">({pad2(g.areas.length)})</span>
                    </h2>
                  ) : null}
                  <ul className="flex flex-wrap gap-2">
                    {g.areas.map((a) => (
                      <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                        <SiteLink
                          href={a.href}
                          className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-[#121212]/10 bg-white px-4 text-[15px] font-semibold transition hover:border-[#121212] hover:bg-[#121212] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
                        >
                          {a.city}
                          <span className="text-[12px] font-bold opacity-50">{a.stateAbbr}</span>
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        ) : (
          <ul className={cn("grid gap-3", areas.areas.length === 1 ? "max-w-lg" : areas.areas.length === 2 || areas.areas.length === 4 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-2 @5xl:grid-cols-3")}>
            {areas.areas.map((a, i) => (
              <li key={a.slug} hidden={!search.visible(a.slug)} {...areaHoverProps(a.slug)}>
                <AreaCard a={a} accent={i === 0 && !a.image} />
              </li>
            ))}
          </ul>
        )}
        {search.active && !search.count ? (
          <p className="mt-8 text-[16px] text-[#121212]/65">
            No matching city.{" "}
            <SiteLink href="/contact" className="font-semibold underline decoration-2 underline-offset-4">
              Ask about your area
            </SiteLink>
          </p>
        ) : null}
      </div>
      <BigCta view={view} />
    </SiteShell>
  );
}

// ---------------------------------------------------------------------------
// City page
// ---------------------------------------------------------------------------

function WorkGrid({ items }: { items: SitePortfolioProject[] }) {
  if (items.length === 1) return <StudioCard p={items[0]!} className="@4xl:aspect-[21/9] @4xl:h-auto" />;
  return (
    <div className={cn("grid gap-3", items.length === 2 || items.length === 4 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-2 @5xl:grid-cols-3")}>
      {items.map((p) => (
        <StudioCard key={p.slug} p={p} className="@4xl:aspect-[4/3] @4xl:h-auto" />
      ))}
    </div>
  );
}

function CityHero({ view, page }: { view: SiteView; page: SiteServiceAreaPage }) {
  const h = page.headline;
  const titleCls = sizeFor(h, ["text-[3.2rem] @3xl:text-[6.2rem] @6xl:text-[7.4rem]", "text-[2.6rem] @3xl:text-[4.6rem] @6xl:text-[5.4rem]", "text-[2.2rem] @3xl:text-[3.6rem]"]);
  const actions = (
    <div className="site-rise-3 mt-10 flex flex-wrap items-center gap-3">
      <SiteLink href={view.links.request} className={theme.btnPrimary}>
        {view.cta.label} <StudioArrow />
      </SiteLink>
      {view.portfolio.length ? (
        <SiteLink href="/portfolio" className={theme.btnGhost}>
          View portfolio
        </SiteLink>
      ) : null}
    </div>
  );
  return (
    <section className={cn(theme.container, "pt-8 pb-10 @3xl:pt-12 @3xl:pb-16")}>
      <Breadcrumbs view={view} page={page} className="site-rise text-[14px] font-medium text-[#121212]/55" linkClassName="hover:text-[#121212]" />
      <div className="mt-8 grid gap-6 @5xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @5xl:items-stretch">
        <div className="flex min-w-0 flex-col justify-end rounded-[28px] bg-white p-7 @3xl:rounded-[36px] @3xl:p-12">
          <Tag className="site-rise w-fit">{page.cityState}</Tag>
          <Display as="h1" className={cn("site-rise-2 mt-8 text-balance break-words", titleCls)}>
            {h}
          </Display>
          <p className="site-rise-3 mt-6 max-w-xl text-[17px] leading-relaxed text-[#121212]/65">{page.heroText}</p>
          {actions}
        </div>
        {page.heroImage ? (
          <div className="site-rise-2 relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E4DED3] @3xl:rounded-[36px] @5xl:aspect-auto">
            <SiteImg src={page.heroImage.url} alt={page.heroImage.alt} eager className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : (
          // Typographic poster: the state as a sticker, the city set big in the accent color.
          <div className="site-rise-2 relative flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-[28px] bg-[var(--site-accent)] p-7 text-[var(--site-on-accent)] @3xl:rounded-[36px] @3xl:p-10">
            <span className="text-[13px] font-semibold tabular-nums opacity-80">{page.coords ? formatCoords(page.coords) : page.stateName}</span>
            <span className="absolute -right-4 -bottom-10 select-none text-[11rem] leading-none font-extrabold tracking-[-0.08em] opacity-[0.18] @3xl:text-[15rem]" style={DISPLAY} aria-hidden>
              {page.stateAbbr}
            </span>
            <span className="relative text-balance break-words text-[2.6rem] leading-[0.9] font-extrabold tracking-[-0.05em] @3xl:text-[3.6rem]" style={DISPLAY} aria-hidden>
              {page.city}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export function StudioArea({ view, page, preview, device }: { view: SiteView; page: SiteServiceAreaPage; preview: boolean; device: Device }) {
  const v = cityView(view, page);
  const groups = page.portfolio ? portfolioGroups(page.portfolio) : null;
  const [lead, ...rest] = page.paragraphs;
  return (
    <SiteShell view={v} page="service-areas" preview={preview} device={device}>
      <CityHero view={v} page={page} />

      <section className={cn(theme.container, "grid gap-10 py-14 @3xl:py-20 @5xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @5xl:gap-16")}>
        <div className="min-w-0">
          {lead ? (
            <p className="site-reveal-slide text-balance text-[1.7rem] leading-[1.15] font-bold tracking-[-0.03em] @3xl:text-[2.3rem]" style={DISPLAY}>
              {lead}
            </p>
          ) : null}
          {rest.map((p, i) => (
            <p key={i} className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#121212]/70">
              {p}
            </p>
          ))}
          {page.localInfo.length ? (
            <div className="mt-10 rounded-[24px] border-2 border-[#121212] p-6 @3xl:p-8">
              <Tag>In {page.city}</Tag>
              {page.localInfo.map((p, i) => (
                <p key={i} className="mt-4 whitespace-pre-line text-[17px] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
        </div>
        {page.benefits.length ? (
          <ul className="grid gap-3 self-start">
            {page.benefits.map((b, i) => (
              <li key={b.title} className={cn("rounded-[24px] p-6", i === 0 ? "bg-[#121212] text-white" : "bg-white")}>
                <p className="flex items-center gap-3 text-[1.25rem] leading-tight font-extrabold tracking-[-0.03em]" style={DISPLAY}>
                  <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold", i === 0 ? "bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-[#F3F0EA]")}>{i + 1}</span>
                  {b.title}
                </p>
                <p className={cn("mt-3 text-[15px] leading-relaxed", i === 0 ? "text-white/70" : "text-[#121212]/65")}>{b.text}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {page.services.length ? (
        <section className={cn(theme.container, "py-14 @3xl:py-20")}>
          <SectionHead kicker="Services" title={page.servicesHeading} count={page.services.length} />
          <p className="-mt-4 mb-10 max-w-2xl text-[17px] leading-relaxed text-[#121212]/65">{page.servicesIntro}</p>
          <ServiceList view={v} services={page.services} full />
        </section>
      ) : null}

      {page.portfolio && groups ? (
        <section className={cn(theme.container, "py-14 @3xl:py-20")}>
          <SectionHead
            kicker={groups.primaryKind === "local" ? page.cityState : "Portfolio"}
            title={page.portfolio.heading}
            action={
              page.portfolio.viewMore ? (
                <SiteLink href={page.portfolio.viewMore.href} className={cn(theme.btnGhost, "group")}>
                  All projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </SiteLink>
              ) : null
            }
          />
          {page.portfolio.text ? <p className="-mt-4 mb-10 max-w-2xl text-[17px] text-[#121212]/65">{page.portfolio.text}</p> : null}
          {page.portfolio.facts.length ? (
            <dl className="mb-12 flex flex-wrap gap-3">
              {page.portfolio.facts.map((f, i) => (
                <div key={f.label} className={cn("min-w-0 rounded-[1.25rem] px-5 py-4", i === 0 ? "bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-[#121212]/[0.05] text-[#121212]")}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">{f.label}</dt>
                  <dd className="mt-1 text-2xl font-bold tracking-[-0.03em] @3xl:text-3xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <WorkGrid items={groups.primary} />
          {groups.rest.map((g) => (
            <div key={g.key} className="mt-12">
              <Tag className="mb-6">{g.heading}</Tag>
              <WorkGrid items={g.items} />
            </div>
          ))}
        </section>
      ) : null}

      <Testimonials view={v} />
      {page.faq.length ? <StudioFaqSection view={v} items={page.faq} more={v.faq ? v.faq.items.length > page.faq.length : false} title="Questions & answers" /> : null}
      <BigCta view={v} />

      {page.nearby.length ? (
        <section aria-labelledby="studio-nearby" className={cn(theme.container, "pb-16")}>
          <div className="flex flex-col gap-6 rounded-[28px] bg-white p-6 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:p-8">
            <div className="min-w-0">
              <h2 id="studio-nearby" className="text-[1.4rem] leading-none font-extrabold tracking-[-0.04em]" style={DISPLAY}>
                {page.nearbyHeading}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {page.nearby.map((a) => (
                  <li key={a.slug}>
                    <SiteLink href={a.href} className="inline-flex h-10 items-center rounded-full bg-[#F3F0EA] px-4 text-[14px] font-semibold transition hover:bg-[#121212] hover:text-white">
                      {a.city}, {a.stateAbbr}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
            <SiteLink href="/service-areas" className={cn(theme.btnGhost, "shrink-0")}>
              All service areas
            </SiteLink>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
