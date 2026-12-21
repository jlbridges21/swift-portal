"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { PoweredByShootPortal } from "@/components/website/powered-by";
import { SiteLink, SocialIcon, type SiteTheme } from "@/components/website/site-ui";
import { SiteBrand, contactRows, desktopNav, navCrowded, isActivePage, pad2, useSiteMenu, type SitePage } from "@/components/website/site-shared";

/** Refined hairline navigation: numbered links, an understated text CTA. */
export function ArchitecturalHeader({ view, theme, page }: { view: SiteView; theme: SiteTheme; page: SitePage; overlay: boolean }) {
  const menu = useSiteMenu();
  const crowded = navCrowded(view);
  return (
    <header
      style={{ "--app-header-bg": "#F4EFE7" } as CSSProperties}
      className={cn("z-40 w-full border-b border-[#2A2622]/12 bg-[#F4EFE7]/95 backdrop-blur-sm", menu.preview ? "relative" : "app-sticky-top sticky top-0")}
    >
      <div className={cn(theme.container, "flex h-[72px] items-center justify-between gap-8 @3xl:h-[84px]")}>
        <SiteBrand
          view={view}
          home={page === "home"}
          heightClass="h-8 @3xl:h-9"
          maxWidthClass="max-w-[190px]"
          textClassName="text-[1.55rem] leading-none tracking-[-0.01em]"
          textStyle={{ fontFamily: theme.displayFont }}
        />
        <nav aria-label="Main" className={cn("hidden items-center", crowded ? "gap-6 @7xl:flex" : "gap-8 @5xl:flex")}>
          {desktopNav(view).map((n, i) => {
            const on = isActivePage(page, n.key);
            return (
              <SiteLink
                key={n.key}
                href={n.href}
                className={cn(
                  theme.navLink,
                  "group relative inline-flex items-start gap-1 whitespace-nowrap py-2 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]",
                  on ? "text-[#2A2622]" : "text-[#2A2622]/60 hover:text-[#2A2622]"
                )}
              >
                <span className={cn("text-[9px] tracking-[0.1em]", on ? "text-[var(--site-accent)]" : "text-[#2A2622]/40")}>{pad2(i + 1)}</span>
                <span className={cn("border-b pb-0.5", on ? "border-[#2A2622]" : "border-transparent group-hover:border-[#2A2622]/30")}>{n.label}</span>
              </SiteLink>
            );
          })}
          <span className="h-5 w-px bg-[#2A2622]/15" aria-hidden />
          {view.links.showClientLogin ? (
            <SiteLink href={view.links.clientLogin} className={cn(theme.navLink, "whitespace-nowrap text-[#2A2622]/55 hover:text-[#2A2622]")}>
              Client Login
            </SiteLink>
          ) : null}
          <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "h-11 px-5")}>
            {view.cta.label}
          </SiteLink>
        </nav>
        <button
          type="button"
          className={cn("inline-flex h-11 items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] text-[#2A2622] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2A2622]", crowded ? "@7xl:hidden" : "@5xl:hidden")}
          aria-label={menu.open ? "Close menu" : "Open menu"}
          aria-expanded={menu.open}
          onClick={menu.toggle}
        >
          {menu.open ? "Close" : "Menu"}
          <span className="relative block h-3 w-6" aria-hidden>
            <span className={cn("absolute left-0 h-px w-6 bg-current transition duration-300", menu.open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-6 bg-current transition duration-300", menu.open ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>
      {menu.open ? (
        <div className={cn("absolute inset-x-0 top-full overflow-y-auto border-t border-[#2A2622]/12 bg-[#F4EFE7]", crowded ? "@7xl:hidden" : "@5xl:hidden", menu.preview ? "min-h-[560px]" : "h-[calc(100svh-72px)]")}>
          <nav aria-label="Mobile" className={cn(theme.container, "flex flex-col py-8")}>
            {view.nav.map((n, i) => (
              <SiteLink
                key={n.key}
                href={n.href}
                onClick={menu.close}
                className="group flex items-baseline justify-between gap-4 border-b border-[#2A2622]/12 py-5"
              >
                <span className={cn("text-[2.4rem] leading-none tracking-[-0.015em] transition group-hover:italic", isActivePage(page, n.key) && "italic")} style={{ fontFamily: theme.displayFont }}>
                  {n.label}
                </span>
                <span className="text-[11px] tracking-[0.18em] text-[#2A2622]/45">{pad2(i + 1)}</span>
              </SiteLink>
            ))}
            {view.links.showClientLogin ? (
              <SiteLink href={view.links.clientLogin} onClick={menu.close} className="py-5 text-[13px] font-medium tracking-[0.04em] text-[#2A2622]/60">
                Client Login
              </SiteLink>
            ) : null}
            <SiteLink href={view.links.request} onClick={menu.close} className={cn(theme.btnPrimary, "mt-4 w-full")}>
              {view.cta.label}
            </SiteLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function ArchitecturalFooter({ view, theme }: { view: SiteView; theme: SiteTheme }) {
  const b = view.business;
  const year = new Date().getFullYear();
  const rows = contactRows(view);
  return (
    <footer className="border-t border-[#2A2622]/12 bg-[#EAE2D5] text-[#2A2622]">
      <div className={cn(theme.container, "py-16 @3xl:py-24")}>
        <div className="grid gap-12 @4xl:grid-cols-12">
          <div className="@4xl:col-span-5">
            <p className="max-w-md text-balance text-[2.2rem] leading-[1.05] tracking-[-0.015em] @3xl:text-[3rem]" style={{ fontFamily: theme.displayFont }}>
              {b.tagline || b.name}
            </p>
            <SiteLink href={view.links.request} className={cn(theme.btnGhost, "mt-8")}>
              {view.cta.label}
              <ArrowUpRight className="h-4 w-4 transition group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </SiteLink>
          </div>
          <div className="@4xl:col-span-3 @4xl:col-start-7">
            <p className={cn(theme.eyebrow, "text-[#2A2622]/50")}>Pages</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {view.nav.map((n) => (
                <li key={n.key}>
                  <SiteLink href={n.href} className="text-[#2A2622]/80 transition hover:text-[#2A2622] hover:italic">
                    {n.label}
                  </SiteLink>
                </li>
              ))}
              {view.links.showClientLogin ? (
                <li>
                  <SiteLink href={view.links.clientLogin} className="inline-flex items-center gap-1 text-[#2A2622]/80 transition hover:text-[#2A2622]">
                    Client Login <ArrowUpRight className="h-3.5 w-3.5" />
                  </SiteLink>
                </li>
              ) : null}
            </ul>
          </div>
          <div className="@4xl:col-span-3">
            <p className={cn(theme.eyebrow, "text-[#2A2622]/50")}>Contact</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {rows.map((r) => (
                <li key={r.label} className="break-words">
                  {r.href ? (
                    <SiteLink href={r.href} newTab={r.label === "Website"} className="text-[#2A2622]/80 transition hover:text-[#2A2622]">
                      {r.value}
                    </SiteLink>
                  ) : (
                    <span className="text-[#2A2622]/65">{r.value}</span>
                  )}
                </li>
              ))}
              {!rows.length ? (
                <li>
                  <SiteLink href="/contact" className="text-[#2A2622]/80 hover:text-[#2A2622]">
                    Send us a message
                  </SiteLink>
                </li>
              ) : null}
            </ul>
            {b.social.length ? (
              <div className="mt-6 flex flex-wrap gap-4">
                {b.social.map((s) => (
                  <SiteLink key={s.key} href={s.url} newTab ariaLabel={s.label} className="text-[#2A2622]/60 transition hover:text-[#2A2622]">
                    <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                  </SiteLink>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-[#2A2622]/15 pt-8">
          <p className="text-[1.6rem] leading-none tracking-[-0.01em]" style={{ fontFamily: theme.displayFont }}>
            {b.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#2A2622]/55">
            <span>
              © {year} {b.legalName}
            </span>
            {b.privacyUrl ? (
              <SiteLink href={b.privacyUrl} className="hover:text-[#2A2622]">
                Privacy
              </SiteLink>
            ) : null}
            {b.termsUrl ? (
              <SiteLink href={b.termsUrl} className="hover:text-[#2A2622]">
                Terms
              </SiteLink>
            ) : null}
            {view.poweredBy ? <PoweredByShootPortal className="[&_a]:hover:text-[#2A2622]" /> : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
