"use client";

/**
 * Homepage "Service areas" section for the classic templates (Modern, Luxury, Minimal): headline,
 * the automatic map (when the map is on) and the cities as links, with a way to the full page.
 * Cinematic, Studio and Architectural draw their own version in their theme files.
 */

import { ArrowRight } from "lucide-react";
import type { SiteAreaSummary, SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { DisplayHeading, SiteLink, type SiteTheme } from "@/components/website/site-ui";
import { areaHoverProps } from "@/components/website/site-local-shared";
import { ServiceAreaMap } from "@/components/website/service-area-map";

/** Cities shown as links on the homepage; the rest are one click away on the full page. */
export const HOME_AREAS_MAX = 12;

export function homeAreas(view: SiteView): { shown: SiteAreaSummary[]; total: number; map: boolean } | null {
  const areas = view.serviceAreas;
  if (!areas?.showOnHome || !areas.areas.length) return null;
  return {
    shown: areas.areas.slice(0, HOME_AREAS_MAX),
    total: areas.areas.length,
    /** Same rule ServiceAreaMap uses: map on and at least one city with coordinates. */
    map: areas.showMap && areas.areas.some((a) => a.lat != null && a.lng != null),
  };
}

export function ClassicHomeAreas({ view, theme }: { view: SiteView; theme: SiteTheme }) {
  const data = homeAreas(view);
  if (!data) return null;
  const areas = view.serviceAreas!;
  const lux = theme.id === "luxury";
  const modern = theme.id === "modern";
  return (
    <section aria-label="Service areas" className={cn(theme.id === "minimal" && "border-t border-[#EBEBEB]")}>
      <div className={cn(theme.container, lux ? "py-28 @3xl:py-32" : "py-20 @3xl:py-28")}>
        <div className={cn("mb-10 flex flex-col gap-6 @3xl:mb-14", lux ? "items-center text-center" : "@4xl:flex-row @4xl:items-end @4xl:justify-between")}>
          <div className={lux ? "flex flex-col items-center" : ""}>
            <p className={cn(theme.eyebrow, theme.id === "minimal" ? theme.muted : "text-[var(--site-accent)]")}>Service areas</p>
            <DisplayHeading
              theme={theme}
              className={cn("mt-4 max-w-2xl", lux ? "text-[2.6rem] @3xl:text-[3.5rem]" : modern ? "text-[2.25rem] @3xl:text-[3rem]" : "text-[1.9rem] @3xl:text-[2.4rem]", "leading-[1.08]")}
            >
              {areas.headline}
            </DisplayHeading>
            <p className={cn("mt-4 line-clamp-3 max-w-2xl text-[16px] leading-relaxed", theme.muted)}>{areas.intro}</p>
          </div>
          <SiteLink href="/service-areas" className={cn(theme.btnGhost, "shrink-0 self-start", lux && "self-center")}>
            All service areas {lux ? null : <ArrowRight className="h-4 w-4" />}
          </SiteLink>
        </div>
        <ServiceAreaMap view={view} className="mb-8 @3xl:mb-10" />
        <ul className={cn("flex flex-wrap gap-2", lux && "justify-center gap-3")}>
          {data.shown.map((a) => (
            <li key={a.slug} {...areaHoverProps(a.slug)}>
              <SiteLink
                href={a.href}
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 px-4 text-[14px] transition",
                  modern && "rounded-full border border-[#E7E8EC] bg-white font-medium hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]",
                  lux && "border border-white/12 text-[11px] uppercase tracking-[0.2em] text-[#EDE7DE]/85 hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]",
                  theme.id === "minimal" && "border border-[#171717]/15 hover:border-[#171717]"
                )}
              >
                {a.city}
                <span className="opacity-50">{a.stateAbbr}</span>
              </SiteLink>
            </li>
          ))}
          {data.total > data.shown.length ? (
            <li>
              <SiteLink href="/service-areas" className={cn("inline-flex h-10 items-center px-2 text-[14px] underline underline-offset-4", theme.muted)}>
                +{data.total - data.shown.length} more
              </SiteLink>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
