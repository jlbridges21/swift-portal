"use client";

/**
 * Business Website — shared behavior for the FAQ and Service Areas pages. Every template draws
 * its own look; these pieces only own the behavior that must be identical everywhere:
 *   - FaqAccordion: buttons with aria-expanded/aria-controls, answers always in the HTML
 *     (collapsed answers are inert, not removed), restrained height animation that respects
 *     reduced motion.
 *   - useAreaSearch / groupAreasByState: client-side filtering that only hides items — every city
 *     link stays in the server-rendered HTML for crawlers.
 */

import { useId, useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { SiteAreaSummary, SiteFaqItem, SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import { cn } from "@/lib/utils";
import { SiteLink } from "@/components/website/site-ui";

export type FaqSkin = {
  list: string;
  item: string | ((open: boolean) => string);
  button: string;
  question: string;
  questionStyle?: CSSProperties;
  icon: (open: boolean) => ReactNode;
  answer: string;
};

/** Render order for a city's portfolio section: the first group under the section heading, then the rest under their own headings. */
export function portfolioGroups(portfolio: NonNullable<SiteServiceAreaPage["portfolio"]>): {
  primary: SiteView["portfolio"][number][];
  primaryKind: "local" | "nearby" | "other";
  rest: { key: string; heading: string; items: SiteView["portfolio"][number][] }[];
} {
  const groups = [
    { key: "local" as const, heading: "", items: portfolio.local },
    { key: "nearby" as const, heading: portfolio.nearbyHeading, items: portfolio.nearby },
    { key: "other" as const, heading: portfolio.moreHeading, items: portfolio.other },
  ].filter((g) => g.items.length);
  const [first, ...rest] = groups;
  return { primary: first?.items ?? [], primaryKind: first?.key ?? "other", rest };
}

/** Contextual link from a public project to the enabled service-area page it was matched to. */
export function projectAreaLink(view: SiteView, project: SiteView["portfolio"][number]): { href: string; text: string } | null {
  const slug = project.place?.areaSlug;
  const area = slug ? view.serviceAreas?.areas.find((a) => a.slug === slug) : null;
  return area ? { href: area.href, text: `Explore our services in ${area.city}, ${area.stateAbbr}` } : null;
}

export function paragraphsOf(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function FaqAccordion({
  items,
  skin,
  headingLevel = 3,
  openFirst = false,
}: {
  items: SiteFaqItem[];
  skin: FaqSkin;
  headingLevel?: 2 | 3;
  openFirst?: boolean;
}) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [open, setOpen] = useState<Set<string>>(() => new Set(openFirst && items[0] ? [items[0].id] : []));
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className={skin.list}>
      {items.map((q, i) => {
        const isOpen = open.has(q.id);
        const bid = `${base}-q${i}`;
        const pid = `${base}-a${i}`;
        return (
          <li key={q.id} className={typeof skin.item === "function" ? skin.item(isOpen) : skin.item} data-open={isOpen ? "" : undefined}>
            <H className="m-0">
              <button id={bid} type="button" aria-expanded={isOpen} aria-controls={pid} onClick={() => toggle(q.id)} className={skin.button}>
                <span className={skin.question} style={skin.questionStyle}>
                  {q.question}
                </span>
                {skin.icon(isOpen)}
              </button>
            </H>
            <div
              id={pid}
              role="region"
              aria-labelledby={bid}
              className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <div className={skin.answer}>
                  {paragraphsOf(q.answer).map((p, j) => (
                    <p key={j} className="whitespace-pre-line [&+&]:mt-3">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Show a search box once a business serves more cities than fit at a glance. */
export const AREA_SEARCH_MIN = 12;

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function useAreaSearch(areas: SiteAreaSummary[]) {
  const [query, setQuery] = useState("");
  const q = norm(query);
  const matches = useMemo(() => {
    if (!q) return null;
    return new Set(areas.filter((a) => norm(`${a.city} ${a.stateAbbr} ${a.stateName}`).includes(q)).map((a) => a.slug));
  }, [areas, q]);
  return {
    query,
    setQuery,
    /** Filtering hides links; it never removes them from the HTML. */
    visible: (slug: string) => !matches || matches.has(slug),
    count: matches ? matches.size : areas.length,
    active: Boolean(matches),
  };
}

export function groupAreasByState(areas: SiteAreaSummary[]): { state: string; abbr: string; areas: SiteAreaSummary[] }[] {
  const map = new Map<string, { state: string; abbr: string; areas: SiteAreaSummary[] }>();
  for (const a of areas) {
    const g = map.get(a.stateAbbr) ?? { state: a.stateName, abbr: a.stateAbbr, areas: [] };
    g.areas.push(a);
    map.set(a.stateAbbr, g);
  }
  return [...map.values()].sort((x, y) => x.state.localeCompare(y.state));
}

export function AreaSearchInput({
  search,
  className,
  inputClassName,
  label = "Find your city",
}: {
  search: ReturnType<typeof useAreaSearch>;
  className?: string;
  inputClassName?: string;
  label?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={search.query}
        onChange={(e) => search.setQuery(e.target.value)}
        placeholder={`${label}…`}
        autoComplete="off"
        className={cn("w-full bg-transparent outline-none", inputClassName)}
      />
      <p className="sr-only" aria-live="polite">
        {search.active ? `${search.count} ${search.count === 1 ? "city" : "cities"} found` : ""}
      </p>
    </div>
  );
}

/** City page view: the localized CTA flows through every template's existing CTA block. */
export function cityView(view: SiteView, page: SiteServiceAreaPage): SiteView {
  return { ...view, cta: { ...view.cta, heading: page.cta.heading, text: page.cta.text } };
}


export function Breadcrumbs({ view, page, className, linkClassName }: { view: SiteView; page: SiteServiceAreaPage; className?: string; linkClassName?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <SiteLink href="/" className={linkClassName}>
            Home
          </SiteLink>
        </li>
        <li aria-hidden>/</li>
        <li>
          <SiteLink href="/service-areas" className={linkClassName}>
            {view.serviceAreas?.headline ?? "Service Areas"}
          </SiteLink>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page">{page.cityState}</li>
      </ol>
    </nav>
  );
}


// ---------------------------------------------------------------------------
// Directory ↔ map highlight: hovering or focusing a city in the list lights its pin.
// ---------------------------------------------------------------------------

let highlighted: string | null = null;
const highlightSubs = new Set<() => void>();

export function setAreaHighlight(slug: string | null) {
  if (highlighted === slug) return;
  highlighted = slug;
  highlightSubs.forEach((f) => f());
}

export function useAreaHighlight(): string | null {
  return useSyncExternalStore(
    (f) => {
      highlightSubs.add(f);
      return () => highlightSubs.delete(f);
    },
    () => highlighted,
    () => null
  );
}

/** Spread on the list item that wraps a city link. Focus events bubble in React. */
export function areaHoverProps(slug: string) {
  return {
    onMouseEnter: () => setAreaHighlight(slug),
    onMouseLeave: () => setAreaHighlight(null),
    onFocus: () => setAreaHighlight(slug),
    onBlur: () => setAreaHighlight(null),
  };
}
