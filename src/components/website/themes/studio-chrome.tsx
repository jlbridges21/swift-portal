"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { PoweredByShootPortal } from "@/components/website/powered-by";
import { SiteLink, SocialIcon, type SiteTheme } from "@/components/website/site-ui";
import { SiteBrand, contactRows, desktopNav, navCrowded, fitCqw, isActivePage, useSiteMenu, type SitePage } from "@/components/website/site-shared";

/** Arrow-in-a-circle that turns on hover — the Studio template's signature control. */
export function StudioArrow({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45 group-hover:rotate-45",
        inverted ? "bg-[#121212] text-white" : "bg-[var(--site-accent)] text-[var(--site-on-accent)]",
        className
      )}
      aria-hidden
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

/** Floating pill navigation. */
export function StudioHeader({ view, theme, page }: { view: SiteView; theme: SiteTheme; page: SitePage; overlay: boolean }) {
  const menu = useSiteMenu();
  const crowded = navCrowded(view);
  return (
    <header
      style={{ "--app-header-bg": "#F3F0EA" } as CSSProperties}
      className={cn("z-40 w-full pt-3 @3xl:pt-4", menu.preview ? "relative" : "app-sticky-top sticky top-0")}
    >
      <div className={cn(theme.container, "relative")}>
        <div className="flex h-16 items-center justify-between gap-4 rounded-full border border-[#121212]/10 bg-white/85 pr-2 pl-5 backdrop-blur-md @3xl:h-[68px] @3xl:pl-7">
          <SiteBrand
            view={view}
            home={page === "home"}
            heightClass="h-8 @3xl:h-9"
            maxWidthClass="max-w-[170px]"
            textClassName="text-[19px] font-extrabold tracking-[-0.04em]"
            textStyle={{ fontFamily: theme.displayFont }}
          />
          <nav aria-label="Main" className={cn("hidden items-center gap-1", crowded ? "@6xl:flex" : "@4xl:flex")}>
            {desktopNav(view).map((n) => {
              const on = isActivePage(page, n.key);
              return (
                <SiteLink
                  key={n.key}
                  href={n.href}
                  className={cn(
                    theme.navLink,
                    "whitespace-nowrap rounded-full px-4 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]",
                    on ? "bg-[#121212] text-white" : "text-[#121212]/75 hover:bg-[#121212]/[0.06] hover:text-[#121212]"
                  )}
                >
                  {n.label}
                </SiteLink>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            {view.links.showClientLogin ? (
              <SiteLink href={view.links.clientLogin} className={cn(theme.navLink, "hidden whitespace-nowrap px-3 text-[#121212]/60 hover:text-[#121212]", crowded ? "@7xl:inline" : "@6xl:inline")}>
                Client Login
              </SiteLink>
            ) : null}
            <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "hidden h-12 @3xl:inline-flex")}>
              {view.cta.label} <StudioArrow />
            </SiteLink>
            <button
              type="button"
              className={cn("inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#121212] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-2", crowded ? "@6xl:hidden" : "@4xl:hidden")}
              aria-label={menu.open ? "Close menu" : "Open menu"}
              aria-expanded={menu.open}
              onClick={menu.toggle}
            >
              {menu.open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menu.open ? (
          <div className={cn("absolute inset-x-4 top-[calc(100%+8px)] overflow-hidden rounded-[28px] border border-[#121212]/10 bg-white p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] @3xl:inset-x-8", crowded ? "@6xl:hidden" : "@4xl:hidden")}>
            <nav aria-label="Mobile" className="flex flex-col">
              {view.nav.map((n) => (
                <SiteLink
                  key={n.key}
                  href={n.href}
                  onClick={menu.close}
                  className={cn(
                    "group flex items-center justify-between rounded-[20px] px-4 py-3.5 transition",
                    isActivePage(page, n.key) ? "bg-[#F3F0EA]" : "hover:bg-[#F3F0EA]"
                  )}
                >
                  <span className="text-[2rem] leading-none font-extrabold tracking-[-0.045em]" style={{ fontFamily: theme.displayFont }}>
                    {n.label}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-[#121212]/40 transition group-hover:rotate-45 group-hover:text-[#121212]" />
                </SiteLink>
              ))}
              {view.links.showClientLogin ? (
                <SiteLink href={view.links.clientLogin} onClick={menu.close} className="px-4 py-3 text-[15px] font-medium text-[#121212]/60">
                  Client Login
                </SiteLink>
              ) : null}
              <SiteLink
                href={view.links.request}
                onClick={menu.close}
                className="mt-2 flex items-center justify-between rounded-[20px] bg-[var(--site-accent)] px-5 py-4 text-[17px] font-semibold text-[var(--site-on-accent)]"
              >
                {view.cta.label}
                <ArrowUpRight className="h-5 w-5" />
              </SiteLink>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function StudioFooter({ view, theme }: { view: SiteView; theme: SiteTheme }) {
  const b = view.business;
  const year = new Date().getFullYear();
  const rows = contactRows(view).filter((r) => r.label !== "Website");
  const nameSize = fitCqw([b.name], { widthCqw: 88, charEm: 0.56, max: 17 });
  return (
    <footer className="mt-auto px-2 pb-2 @3xl:px-3 @3xl:pb-3">
      <div className="overflow-hidden rounded-[32px] bg-[#121212] text-white @3xl:rounded-[40px]">
        <div className={cn(theme.container, "grid gap-12 pt-16 pb-10 @3xl:pt-20 @4xl:grid-cols-[1.4fr_1fr_1fr]")}>
          <div>
            <p className="max-w-[16ch] text-balance text-[2.4rem] leading-[0.95] font-extrabold tracking-[-0.045em] @3xl:text-[2.8rem]" style={{ fontFamily: theme.displayFont }}>
              Start a project
            </p>
            <SiteLink href={view.links.request} className={cn(theme.btnOnImage, "group/btn mt-8 pr-2")}>
              {view.cta.label} <StudioArrow />
            </SiteLink>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white/45">Pages</p>
            <ul className="mt-5 space-y-2.5">
              {view.nav.map((n) => (
                <li key={n.key}>
                  <SiteLink href={n.href} className="text-[15px] font-medium text-white/80 transition hover:text-white">
                    {n.label}
                  </SiteLink>
                </li>
              ))}
              {view.links.showClientLogin ? (
                <li>
                  <SiteLink href={view.links.clientLogin} className="inline-flex items-center gap-1 text-[15px] font-medium text-white/80 transition hover:text-white">
                    Client Login <ArrowUpRight className="h-3.5 w-3.5" />
                  </SiteLink>
                </li>
              ) : null}
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white/45">Say hello</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {rows.map((r) => (
                <li key={r.label} className="break-words">
                  {r.href ? (
                    <SiteLink href={r.href} className="font-medium text-white/80 transition hover:text-white">
                      {r.value}
                    </SiteLink>
                  ) : (
                    <span className="text-white/60">{r.value}</span>
                  )}
                </li>
              ))}
              {!rows.length ? (
                <li>
                  <SiteLink href="/contact" className="font-medium text-white/80 hover:text-white">
                    Send us a message
                  </SiteLink>
                </li>
              ) : null}
            </ul>
            {b.social.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {b.social.map((s) => (
                  <SiteLink
                    key={s.key}
                    href={s.url}
                    newTab
                    ariaLabel={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)]"
                  >
                    <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                  </SiteLink>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className={theme.container} aria-hidden>
          <p
            className="select-none whitespace-nowrap leading-[0.82] font-extrabold tracking-[-0.06em] text-[var(--site-accent)]"
            style={{ fontFamily: theme.displayFont, fontSize: `${nameSize}cqw` }}
          >
            {b.name}
          </p>
        </div>
        <div className={cn(theme.container, "flex flex-wrap items-center justify-between gap-4 py-7 text-[13px] text-white/45")}>
          <span>
            © {year} {b.legalName}
          </span>
          <span className="flex flex-wrap items-center gap-5">
            {b.privacyUrl ? (
              <SiteLink href={b.privacyUrl} className="hover:text-white/80">
                Privacy
              </SiteLink>
            ) : null}
            {b.termsUrl ? (
              <SiteLink href={b.termsUrl} className="hover:text-white/80">
                Terms
              </SiteLink>
            ) : null}
            {view.poweredBy ? <PoweredByShootPortal className="text-white/45 [&_a]:text-white/60 [&_a]:hover:text-white/85" /> : null}
          </span>
        </div>
      </div>
    </footer>
  );
}
