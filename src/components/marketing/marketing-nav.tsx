"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AUDIENCE_MENU, COMPARE_MENU, FEATURE_MENU, RESOURCE_MENU, type NavLink } from "@/lib/feature-nav";
import { cn } from "@/lib/utils";

/**
 * Marketing navigation: Features (mega menu), Who it's for, How it works, Pricing, Compare, Resources.
 * Contact lives in the footer and the mobile menu.
 * Every menu link is a plain anchor that stays in the DOM, so crawlers see the whole site map.
 */

function MenuLink({ link, onNavigate, compact }: { link: NavLink; onNavigate?: () => void; compact?: boolean }) {
  return (
    <Link href={link.href} onClick={onNavigate} className={cn("block rounded-lg transition hover:bg-[#F8FAFC]", compact ? "px-3 py-1.5" : "px-3 py-2")}>
      <span className="block whitespace-normal text-sm font-semibold text-[#0F172A]">{link.title}</span>
      <span className="mt-0.5 block whitespace-normal text-xs leading-relaxed text-[#475569]">{link.description}</span>
    </Link>
  );
}

function ColumnLabel({ children }: { children: ReactNode }) {
  return <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">{children}</p>;
}

export function FeatureLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div>
      <div className="grid gap-x-2 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURE_MENU.map((col) => (
          <div key={col.key}>
            <ColumnLabel>{col.label}</ColumnLabel>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <MenuLink link={l} onNavigate={onNavigate} compact />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link
        href="/features"
        onClick={onNavigate}
        className="mt-2 flex items-center justify-between rounded-lg bg-[#EEF2FF] px-4 py-3 text-sm font-semibold text-[#3730A3] transition hover:bg-[#E0E7FF]"
      >
        See all features
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export function AudienceLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="grid gap-x-2 gap-y-3 sm:grid-cols-2">
      <div>
        <ColumnLabel>By business</ColumnLabel>
        <ul>
          {AUDIENCE_MENU.map((l) => (
            <li key={l.href}>
              <MenuLink link={l} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ColumnLabel>Compare</ColumnLabel>
        <ul>
          {COMPARE_MENU.map((l) => (
            <li key={l.href}>
              <MenuLink link={l} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ResourceLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul>
      {RESOURCE_MENU.map((l) => (
        <li key={l.href}>
          <MenuLink link={l} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Desktop dropdown: hover or focus opens it; click only opens (a toggle would close it on the same
 * click). Escape, blur and mouse-leave close it. The panel is positioned against the Primary nav.
 */
function HoverMenu({ label, active, width, children }: { label: string; active: boolean; width: string; children: (close: () => void) => ReactNode }) {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const show = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <div
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hideSoon();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={show}
        className={cn("inline-flex items-center gap-1 text-sm font-medium text-[#475569] transition hover:text-[#0F172A]", (active || open) && "text-[#0F172A]")}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
      >
        {label}
        <ChevronDown className={cn("h-3.5 w-3.5 opacity-70 transition duration-150", open && "rotate-180")} aria-hidden />
      </button>
      <div
        id={menuId}
        inert={!open}
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition duration-150",
          width,
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-lg shadow-slate-900/10">{children(() => setOpen(false))}</div>
      </div>
    </div>
  );
}

const linksIn = (links: readonly NavLink[]) => links.map((l) => l.href.split("#")[0]);
const FEATURE_PATHS = ["/features", ...FEATURE_MENU.flatMap((c) => linksIn(c.links))];
const AUDIENCE_PATHS = [...linksIn(AUDIENCE_MENU), ...linksIn(COMPARE_MENU)];
const RESOURCE_PATHS = linksIn(RESOURCE_MENU);
const startsWithAny = (pathname: string, paths: string[]) => paths.some((p) => p !== "/" && (pathname === p || pathname.startsWith(`${p}/`)));

const PLAIN_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/compare", label: "Compare" },
] as const;

export function MarketingDesktopNav() {
  const pathname = usePathname() ?? "";
  const plain = (href: string, label: string) => (
    <Link key={href} href={href} className={cn("text-sm font-medium text-[#475569] transition hover:text-[#0F172A]", pathname === href && "text-[#0F172A]")}>
      {label}
    </Link>
  );
  return (
    <nav className="relative hidden items-center gap-6 whitespace-nowrap lg:flex" aria-label="Primary">
      <HoverMenu label="Features" active={startsWithAny(pathname, FEATURE_PATHS)} width="w-[min(60rem,calc(100vw-2rem))]">
        {(close) => <FeatureLinks onNavigate={close} />}
      </HoverMenu>
      <HoverMenu label="Who it's for" active={startsWithAny(pathname, AUDIENCE_PATHS)} width="w-[min(36rem,calc(100vw-2rem))]">
        {(close) => <AudienceLinks onNavigate={close} />}
      </HoverMenu>
      {PLAIN_LINKS.map((l) => plain(l.href, l.label))}
      <HoverMenu label="Resources" active={startsWithAny(pathname, RESOURCE_PATHS)} width="w-80">
        {(close) => <ResourceLinks onNavigate={close} />}
      </HoverMenu>
    </nav>
  );
}

type Section = "features" | "audience" | "resources";

/** Pages where phones get their own bottom action bar instead of the sticky trial bar. */
const ownsBottomBar = (pathname: string | null) => pathname?.startsWith("/tools/") ?? false;

/**
 * Header "Start free trial". On phones the sticky bottom bar already offers the trial, so the header
 * shows only the logo and menu there (one trial button per screen instead of three).
 */
export function HeaderTrialButton({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Link href="/signup" data-cta-id="header:trial" className={ownsBottomBar(pathname) ? undefined : "hidden sm:block"}>
      {children}
    </Link>
  );
}

/** Mobile: a menu button opens an accordion panel; a sticky bottom bar keeps the trial one tap away. */
export function MarketingMobileNav({ trialHref = "/signup" }: { trialHref?: string }) {
  const pathname = usePathname();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<Section | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setOpen(false);
    setSection(null);
  }, [pathname]);

  const close = () => setOpen(false);
  const toggle = (s: Section) => setSection((v) => (v === s ? null : s));
  // Free tools have their own bottom action bar on phones.
  const hideTrialBar = ownsBottomBar(pathname);

  const accordion = (s: Section, label: string, body: ReactNode) => (
    <div className="border-b border-[#E2E8F0]">
      <button
        type="button"
        className="flex w-full items-center justify-between px-1 py-3.5 text-left text-base font-semibold text-[#0F172A]"
        aria-expanded={section === s}
        onClick={() => toggle(s)}
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 text-[#64748B] transition", section === s && "rotate-180")} aria-hidden />
      </button>
      <div hidden={section !== s} className="pb-3">
        {body}
      </div>
    </div>
  );

  const row = (href: string, label: string) => (
    <Link key={href} href={href} onClick={close} className="block border-b border-[#E2E8F0] px-1 py-3.5 text-base font-semibold text-[#0F172A]">
      {label}
    </Link>
  );

  return (
    <>
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>

      {/* The header is sticky, so the panel scrolls inside the viewport. */}
      <nav
        id={panelId}
        hidden={!open}
        aria-label="Mobile"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-[#E2E8F0] bg-white px-4 pb-28 shadow-lg lg:hidden"
      >
        {accordion("features", "Features", <FeatureLinks onNavigate={close} />)}
        {accordion("audience", "Who it's for", <AudienceLinks onNavigate={close} />)}
        {PLAIN_LINKS.map((l) => row(l.href, l.label))}
        {accordion("resources", "Resources", <ResourceLinks onNavigate={close} />)}
        {row("/contact", "Contact")}
        {row("/login", "Log in")}
        <Link
          href={trialHref}
          onClick={close}
          data-cta-id="mobile-menu:trial"
          className="mt-4 flex min-h-11 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-semibold text-white hover:bg-[#4338CA]"
        >
          Start your 14-day free trial
        </Link>
      </nav>

      {/* Sticky trial bar on phones (hidden while the menu panel is open, which has its own links). Portaled to
          <body>: the header's backdrop-filter would otherwise make it the containing block for position:fixed. */}
      {mounted ? createPortal(<div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 px-4 pt-3 backdrop-blur supports-[backdrop-filter]:bg-white/85 sm:hidden",
          "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
          (open || hideTrialBar) && "hidden",
        )}
      >
        <Link
          href={trialHref}
          data-cta-id="mobile-sticky:trial"
          className="flex min-h-11 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-semibold text-white hover:bg-[#4338CA]"
        >
          Start free trial
        </Link>
      </div>, document.body) : null}
    </>
  );
}
