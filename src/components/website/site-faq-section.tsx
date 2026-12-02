"use client";

/** FAQ section + accordion skins for the classic templates (Modern, Luxury, Minimal). */

import { ArrowRight, Minus, Plus } from "lucide-react";
import type { SiteFaqItem, SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { DisplayHeading, SiteLink, type SiteTheme } from "@/components/website/site-ui";
import { FaqAccordion, type FaqSkin } from "@/components/website/site-local-shared";

export function classicFaqSkin(theme: SiteTheme): FaqSkin {
  if (theme.id === "luxury") {
    return {
      list: "border-t border-white/10",
      item: "border-b border-white/10",
      button:
        "group flex w-full items-start justify-between gap-8 py-8 text-left transition focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E0D0C]",
      question: "text-[1.45rem] leading-snug text-[#EDE7DE] transition group-hover:text-[var(--site-accent)] @3xl:text-[1.75rem]",
      questionStyle: { fontFamily: theme.displayFont },
      icon: (open) => (
        <span className="relative mt-3 h-4 w-4 shrink-0 text-[var(--site-accent)]" aria-hidden>
          <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
          <span className={cn("absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-300", open && "scale-y-0")} />
        </span>
      ),
      answer: "max-w-3xl pb-9 text-[15px] leading-[1.8] text-[#A59F95]",
    };
  }
  if (theme.id === "minimal") {
    return {
      list: "border-t border-[#EBEBEB]",
      item: "border-b border-[#EBEBEB]",
      button: "group flex w-full items-baseline justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:underline",
      question: "text-[1.15rem] tracking-[-0.01em] @3xl:text-[1.3rem]",
      questionStyle: { fontFamily: theme.displayFont },
      icon: (open) => <span className="shrink-0 text-sm text-[#737373] transition group-hover:text-[#171717]" aria-hidden>{open ? "Close" : "Open"}</span>,
      answer: "max-w-2xl pb-8 text-[16px] leading-relaxed text-[#525252]",
    };
  }
  return {
    list: "space-y-3",
    item: (open) => cn("rounded-2xl border bg-white transition-colors duration-300", open ? "border-[#0B0D12]/15 shadow-[0_18px_50px_-30px_rgba(11,13,18,0.35)]" : "border-[#E7E8EC] hover:border-[#0B0D12]/20"),
    button: "group flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] @3xl:px-7 @3xl:py-6",
    question: "text-[1.05rem] font-semibold tracking-[-0.015em] @3xl:text-[1.2rem]",
    icon: (open) => (
      <span
        className={cn(
          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300",
          open ? "bg-[var(--site-accent)] text-[var(--site-on-accent)]" : "bg-[#F5F6F8] text-[#0B0D12] group-hover:bg-[#ECEDF1]"
        )}
        aria-hidden
      >
        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </span>
    ),
    answer: "max-w-3xl px-5 pb-6 text-[16px] leading-relaxed text-[#5B6170] @3xl:px-7",
  };
}

export function ClassicFaqSection({ view, theme, items, more = false, eyebrow = "FAQ", title }: { view: SiteView; theme: SiteTheme; items: SiteFaqItem[]; more?: boolean; eyebrow?: string; title?: string }) {
  const lux = theme.id === "luxury";
  return (
    <section aria-label="Frequently asked questions" className={cn(theme.id === "modern" && "bg-[#F5F6F8]", theme.id === "minimal" && "border-t border-[#EBEBEB]")}>
      <div className={cn(theme.container, lux ? "py-28 @3xl:py-32" : "py-20 @3xl:py-28")}>
        <div className={cn(lux ? "" : "grid gap-10 @4xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] @4xl:gap-16")}>
          <div>
            <div className={cn("mb-10", lux && "mb-14 flex flex-col items-center text-center")}>
              <p className={cn(theme.eyebrow, theme.id === "minimal" ? theme.muted : "text-[var(--site-accent)]")}>{eyebrow}</p>
              <DisplayHeading theme={theme} className={cn("mt-4 max-w-xl", lux ? "text-[2.6rem] @3xl:text-[3.5rem]" : theme.id === "modern" ? "text-[2.25rem] @3xl:text-[3rem]" : "text-[1.9rem] @3xl:text-[2.4rem]", "leading-[1.08]")}>
                {title ?? view.faq?.headline ?? "Frequently Asked Questions"}
              </DisplayHeading>
              {more ? (
                <SiteLink href="/faq" className={cn(theme.btnGhost, "mt-8")}>
                  All questions {lux ? null : <ArrowRight className="h-4 w-4" />}
                </SiteLink>
              ) : null}
            </div>
          </div>
          <div className={lux ? "mx-auto max-w-4xl" : ""}>
            <FaqAccordion items={items} skin={classicFaqSkin(theme)} />
          </div>
        </div>
      </div>
    </section>
  );
}


/** Homepage FAQ section (classic templates), shown only when the business turned it on. */
export function ClassicHomeFaq({ view, theme }: { view: SiteView; theme: SiteTheme }) {
  if (!view.faq?.showOnHome || !view.faq.featured.length) return null;
  return <ClassicFaqSection view={view} theme={theme} items={view.faq.featured} more={view.faq.items.length > view.faq.featured.length} />;
}
