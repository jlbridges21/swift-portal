"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";
import { PoweredByShootPortal } from "@/components/website/powered-by";
import { SiteLink, SocialIcon, type SiteTheme } from "@/components/website/site-ui";
import { SiteBrand, contactRows, desktopNav, navCrowded, fitCqw, isActivePage, pad2, useScrolled, useSiteMenu, type SitePage } from "@/components/website/site-shared";

/**
 * Cinematic navigation: transparent over full-bleed media, a solid bar once the page scrolls,
 * and a full-screen numbered menu on small screens.
 */
export function CinematicHeader({ view, theme, page, overlay }: { view: SiteView; theme: SiteTheme; page: SitePage; overlay: boolean }) {
  const menu = useSiteMenu();
  const crowded = navCrowded(view);
  const scrolled = useScrolled(48, overlay && !menu.preview);
  const clear = overlay && !scrolled && !menu.open;
  const position = menu.preview ? (overlay ? "absolute inset-x-0 top-0" : "relative") : overlay ? "fixed inset-x-0 top-0" : "app-sticky-top sticky top-0";

  return (
    <header
      style={{ "--app-header-bg": "#0A0A0B" } as CSSProperties}
      className={cn(
        "z-40 w-full text-white transition-[background-color,border-color,backdrop-filter] duration-500",
        position,
        clear ? "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent" : "border-b border-white/10 bg-[#0A0A0B]/92 backdrop-blur-md",
        menu.open && "bg-[#0A0A0B]"
      )}
    >
      <div className={cn(theme.container, "flex h-[72px] items-center justify-between gap-6 @3xl:h-20")}>
        <SiteBrand
          view={view}
          home={page === "home"}
          onImage={clear}
          textClassName="text-[15px] font-extrabold uppercase tracking-[0.08em] [font-stretch:115%]"
          textStyle={{ fontFamily: theme.displayFont }}
        />
        <nav aria-label="Main" className={cn("hidden items-center", crowded ? "gap-6 @7xl:flex" : "gap-9 @5xl:flex")}>
          {desktopNav(view).map((n) => {
            const on = isActivePage(page, n.key);
            return (
              <SiteLink
                key={n.key}
                href={n.href}
                className={cn(
                  theme.navLink,
                  "relative whitespace-nowrap py-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-[var(--site-accent)] after:transition-transform after:duration-500",
                  on ? "text-white after:scale-x-100" : "text-white/65 hover:text-white after:scale-x-0 hover:after:scale-x-100"
                )}
              >
                {n.label}
              </SiteLink>
            );
          })}
          {view.links.showClientLogin ? (
            <SiteLink href={view.links.clientLogin} className={cn(theme.navLink, "whitespace-nowrap text-white/50 transition hover:text-white")}>
              Client Login
            </SiteLink>
          ) : null}
          <SiteLink href={view.links.request} className={cn(theme.btnPrimary, "h-11 px-6")}>
            {view.cta.label}
          </SiteLink>
        </nav>
        <button
          type="button"
          className={cn("inline-flex h-11 items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70", crowded ? "@7xl:hidden" : "@5xl:hidden")}
          aria-label={menu.open ? "Close menu" : "Open menu"}
          aria-expanded={menu.open}
          onClick={menu.toggle}
        >
          <span className="hidden @md:inline">{menu.open ? "Close" : "Menu"}</span>
          {menu.open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {menu.open ? (
        <div
          className={cn(
            "absolute inset-x-0 top-full overflow-y-auto border-t border-white/10 bg-[#0A0A0B]",
            crowded ? "@7xl:hidden" : "@5xl:hidden",
            menu.preview ? "min-h-[600px]" : "h-[calc(100svh-72px)]"
          )}
        >
          <nav aria-label="Mobile" className={cn(theme.container, "flex flex-col pt-6 pb-10")}>
            {view.nav.map((n, i) => (
              <SiteLink
                key={n.key}
                href={n.href}
                onClick={menu.close}
                className={cn(
                  "group flex items-baseline gap-5 border-b border-white/10 py-5 transition",
                  isActivePage(page, n.key) ? "text-white" : "text-white/70 hover:text-white"
                )}
              >
                <span className="w-7 text-[11px] font-semibold tracking-[0.2em] text-[var(--site-accent)]">{pad2(i + 1)}</span>
                <span className="text-[2.1rem] leading-none font-extrabold uppercase tracking-[-0.01em] [font-stretch:112%]" style={{ fontFamily: theme.displayFont }}>
                  {n.label}
                </span>
              </SiteLink>
            ))}
            {view.links.showClientLogin ? (
              <SiteLink href={view.links.clientLogin} onClick={menu.close} className="py-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55 hover:text-white">
                Client Login
              </SiteLink>
            ) : null}
            <SiteLink href={view.links.request} onClick={menu.close} className={cn(theme.btnPrimary, "mt-4 w-full")}>
              {view.cta.label}
            </SiteLink>
            {view.business.email || view.business.phone ? (
              <div className="mt-10 space-y-2 text-sm text-white/60">
                {view.business.email ? <p>{view.business.email}</p> : null}
                {view.business.phone ? <p>{view.business.phone}</p> : null}
              </div>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function CinematicFooter({ view, theme }: { view: SiteView; theme: SiteTheme }) {
  const b = view.business;
  const year = new Date().getFullYear();
  const rows = contactRows(view).filter((r) => r.label !== "Website");
  const nameSize = fitCqw([b.name.toUpperCase()], { widthCqw: 90, charEm: 0.78, max: 15 });

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#050506] text-white">
      <div className={cn(theme.container, "grid gap-12 pt-20 pb-14 @3xl:grid-cols-[1.3fr_1fr_1fr] @3xl:pt-24")}>
        <div className="space-y-6">
          <p className={cn(theme.eyebrow, "text-[var(--site-accent)]")}>Start a project</p>
          <SiteLink
            href={view.links.request}
            className="group inline-flex items-center gap-4 text-[2rem] leading-none font-extrabold uppercase [font-stretch:112%] @3xl:text-[2.6rem]"
          >
            <span style={{ fontFamily: theme.displayFont }}>{view.cta.label}</span>
            <ArrowUpRight className="h-8 w-8 shrink-0 text-[var(--site-accent)] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </SiteLink>
          {b.tagline ? <p className="max-w-sm text-sm leading-relaxed text-white/55">{b.tagline}</p> : null}
        </div>
        <div>
          <p className={cn(theme.eyebrow, "text-white/40")}>Index</p>
          <ul className="mt-6 space-y-3">
            {view.nav.map((n) => (
              <li key={n.key}>
                <SiteLink href={n.href} className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-white">
                  {n.label}
                </SiteLink>
              </li>
            ))}
            {view.links.showClientLogin ? (
              <li>
                <SiteLink href={view.links.clientLogin} className="inline-flex items-center gap-1 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-white">
                  Client Login <ArrowUpRight className="h-3.5 w-3.5" />
                </SiteLink>
              </li>
            ) : null}
          </ul>
        </div>
        <div>
          <p className={cn(theme.eyebrow, "text-white/40")}>Contact</p>
          <ul className="mt-6 space-y-3 text-sm">
            {rows.map((r) => (
              <li key={r.label} className="break-words">
                {r.href ? (
                  <SiteLink href={r.href} className="text-white/75 transition hover:text-white">
                    {r.value}
                  </SiteLink>
                ) : (
                  <span className="text-white/55">{r.value}</span>
                )}
              </li>
            ))}
            {!rows.length ? (
              <li>
                <SiteLink href="/contact" className="text-white/75 transition hover:text-white">
                  Send us a message
                </SiteLink>
              </li>
            ) : null}
          </ul>
          {b.social.length ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {b.social.map((s) => (
                <SiteLink
                  key={s.key}
                  href={s.url}
                  newTab
                  ariaLabel={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition hover:border-[var(--site-accent)] hover:text-white"
                >
                  <SocialIcon k={s.key} className="h-[18px] w-[18px]" />
                </SiteLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className={cn(theme.container)} aria-hidden>
        <p
          className="select-none whitespace-nowrap pb-2 leading-[0.8] font-extrabold uppercase tracking-[-0.03em] text-white/[0.07] [font-stretch:115%]"
          style={{ fontFamily: theme.displayFont, fontSize: `${nameSize}cqw` }}
        >
          {b.name}
        </p>
      </div>
      <div className="border-t border-white/10">
        <div className={cn(theme.container, "flex flex-wrap items-center justify-between gap-3 py-6 text-[11px] uppercase tracking-[0.18em] text-white/40")}>
          <span>
            © {year} {b.legalName}
          </span>
          <span className="flex flex-wrap items-center gap-5">
            {b.privacyUrl ? (
              <SiteLink href={b.privacyUrl} className="hover:text-white/70">
                Privacy
              </SiteLink>
            ) : null}
            {b.termsUrl ? (
              <SiteLink href={b.termsUrl} className="hover:text-white/70">
                Terms
              </SiteLink>
            ) : null}
            {view.poweredBy ? <PoweredByShootPortal className="normal-case tracking-normal text-white/40 [&_a]:text-white/55 [&_a]:hover:text-white/80" /> : null}
          </span>
        </div>
      </div>
    </footer>
  );
}
