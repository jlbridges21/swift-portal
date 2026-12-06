"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Building2,
  Calculator,
  ChartColumn,
  FileText,
  Handshake,
  House,
  Inbox,
  LogOut,
  MailCheck,
  Send,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  ScrollText,
  Archive,
  Search,
  Sparkles,
  Tags,
  TrendingUp,
  Wallet,
  Workflow,
  X,
  type LucideIcon, Megaphone } from "lucide-react";
import { CommandPalette } from "@/components/platform/console/command-palette";
import { cn } from "@/lib/utils";
import { SITE_ICONS } from "@/lib/site-metadata";
import {
  CONSOLE_GROUPS,
  CONSOLE_SIDEBAR_COOKIE,
  INBOX_UNREAD_EVENT,
  activeConsoleSection,
  consoleTabsFor,
  routeTabActive,
  type ConsoleIcon,
  type ConsoleTab,
} from "@/lib/platform-console-nav";

const ICONS: Record<ConsoleIcon, LucideIcon> = {
  home: House,
  inbox: Inbox,
  businesses: Building2,
  money: Wallet,
  revenue: Receipt,
  economics: Calculator,
  plans: Tags,
  analytics: ChartColumn,
  growth: TrendingUp,
  automations: Workflow,
  partners: Handshake,
  lifecycle: MailCheck,
  sent: Send,
  update: Megaphone,
  w9: FileText,
  rollout: Sparkles,
  audit: ScrollText,
  retention: Archive,
};

const SIDEBAR_W = 240;
const SIDEBAR_W_COLLAPSED = 72;

/**
 * Super-admin console frame: dark left sidebar (primary sections) + sticky top bar with the
 * active section's tabs. Page content renders unchanged in the main column.
 *
 * CSS variables exposed to descendants (used by a couple of sticky/fixed page elements):
 *   --platform-sidebar-w   current desktop sidebar width
 *   --platform-sticky-top  height of the sticky header (impersonation banner + top bar)
 */
export function PlatformConsoleShell({
  initialCollapsed,
  initialInboxUnread = 0,
  banner,
  children,
}: {
  initialCollapsed: boolean;
  /** Unread user messages, for the Inbox badge. Kept fresh by polling while the console is open. */
  initialInboxUnread?: number;
  banner?: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/platform";
  const inboxUnread = useInboxUnread(initialInboxUnread);
  const badges: Record<string, number> = { inbox: inboxUnread };
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Tablets (768–1023px): icon-only sidebar so content keeps its width. Set after mount.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const railCollapsed = collapsed || narrow;
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => {
      const next = !c;
      document.cookie = `${CONSOLE_SIDEBAR_COOKIE}=${next ? "collapsed" : "expanded"}; path=/platform; max-age=31536000; samesite=lax`;
      return next;
    });
  }, []);

  // Close the mobile drawer on navigation.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock page scroll and allow Escape while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Publish the sticky header height so in-page sticky bars can sit below it.
  useEffect(() => {
    const header = headerRef.current;
    const root = rootRef.current;
    if (!header || !root) return;
    const apply = () => root.style.setProperty("--platform-sticky-top", `${header.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  const section = activeConsoleSection(pathname);
  const tabs = consoleTabsFor(pathname);
  const SectionIcon = section ? ICONS[section.icon] : null;

  return (
    <div
      ref={rootRef}
      data-platform-console=""
      className="flex min-h-dvh"
      style={{ ["--platform-sidebar-w" as string]: `${railCollapsed ? SIDEBAR_W_COLLAPSED : SIDEBAR_W}px` }}
    >
      {/* Desktop sidebar */}
      <aside
        className="sticky top-0 z-40 hidden h-dvh shrink-0 transition-[width] duration-200 ease-out md:block"
        style={{ width: railCollapsed ? SIDEBAR_W_COLLAPSED : SIDEBAR_W }}
        aria-label="Platform console"
      >
        <SidebarBody pathname={pathname} badges={badges} collapsed={railCollapsed} onToggleCollapsed={narrow ? undefined : toggleCollapsed} onSearch={() => setSearchOpen(true)} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true" aria-label="Platform console navigation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/50"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">
            <SidebarBody pathname={pathname} badges={badges} collapsed={false} onClose={() => setMobileOpen(false)} onSearch={() => { setMobileOpen(false); setSearchOpen(true); }} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <div ref={headerRef} className="sticky top-0 z-30">
          {banner}
          <div className="border-b border-border bg-card">
            <div className="flex min-h-14 items-center gap-3 px-3 sm:px-5">
              <button
                type="button"
                className="-ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading md:hidden"
                aria-label={inboxUnread ? `Open navigation (${inboxUnread} unread in Inbox)` : "Open navigation"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <span className="relative">
                  <Menu className="h-5 w-5" aria-hidden />
                  {inboxUnread ? <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-card" aria-hidden /> : null}
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-2">
                {SectionIcon ? <SectionIcon className="hidden h-4 w-4 text-muted sm:block" aria-hidden /> : null}
                <span className="text-[15px] font-semibold text-heading">
                  {tabs?.context ?? section?.label ?? "Platform console"}
                </span>
              </div>
              {tabs ? (
                <>
                  <span className="hidden h-5 w-px shrink-0 bg-border sm:block" aria-hidden />
                  <Suspense fallback={<div className="h-14 flex-1" />}>
                    <TopTabs pathname={pathname} tabs={tabs.tabs} ariaLabel={tabs.ariaLabel} />
                  </Suspense>
                </>
              ) : (
                <div className="flex-1" />
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="ml-auto inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-border bg-subtle px-2.5 text-sm text-muted hover:text-heading sm:px-3"
                aria-label="Search the console"
              >
                <Search className="h-4 w-4" aria-hidden />
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden rounded border border-border bg-card px-1.5 py-0.5 font-sans text-[11px] text-muted lg:inline">⌘K</kbd>
              </button>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}

function SidebarBody({
  pathname,
  badges,
  collapsed,
  onToggleCollapsed,
  onClose,
  onSearch,
}: {
  pathname: string;
  badges: Record<string, number>;
  collapsed: boolean;
  onToggleCollapsed?: () => void;
  onClose?: () => void;
  onSearch?: () => void;
}) {
  return (
    <div className="flex h-full flex-col bg-slate-950 text-slate-300">
      {/* Brand */}
      <div className={cn("flex h-16 shrink-0 items-center gap-3 border-b border-white/10", collapsed ? "justify-center px-2" : "px-4")}>
        <Link href="/platform" className="flex min-w-0 items-center gap-3" title={collapsed ? "ShootPortal Platform Console" : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE_ICONS.icon192} alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-lg" />
          {!collapsed ? (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-semibold text-white">ShootPortal</span>
              <span className="block truncate text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                Platform console
              </span>
            </span>
          ) : null}
        </Link>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        ) : null}
      </div>

      {/* Search */}
      {onSearch ? (
        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={onSearch}
            title={collapsed ? "Search (⌘K)" : undefined}
            className={cn(
              "flex h-10 w-full items-center gap-3 rounded-lg border border-white/10 bg-white/5 text-sm text-slate-400 transition-colors hover:bg-white/10 hover:text-white",
              collapsed ? "justify-center" : "px-3"
            )}
          >
            <Search className="h-[18px] w-[18px] shrink-0" aria-hidden />
            {collapsed ? <span className="sr-only">Search</span> : <span className="flex-1 text-left">Find anything</span>}
            {!collapsed ? <kbd className="font-sans text-[11px] text-slate-500">⌘K</kbd> : null}
          </button>
        </div>
      ) : null}

      {/* Sections */}
      <nav aria-label="Platform sections" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 [scrollbar-color:rgb(51_65_85)_transparent] [scrollbar-width:thin]">
        {CONSOLE_GROUPS.map((group, gi) => (
          <div key={group.label || "home"} className={cn(gi > 0 && "mt-5")}>
            {collapsed ? (
              gi > 0 ? <div className="mx-2 mb-3 border-t border-white/10" aria-hidden /> : null
            ) : group.label ? (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{group.label}</p>
            ) : null}
            <ul className="space-y-0.5">
              {group.sections.map((s) => {
                const Icon = ICONS[s.icon];
                const active = s.match(pathname);
                const count = badges[s.id] ?? 0;
                const countLabel = count > 99 ? "99+" : String(count);
                return (
                  <li key={s.id}>
                    <Link
                      href={s.href}
                      aria-current={active ? "page" : undefined}
                      title={collapsed ? (count ? `${s.label} (${count} unread)` : s.label) : undefined}
                      className={cn(
                        "group relative flex h-10 items-center gap-3 rounded-lg text-sm font-medium transition-colors",
                        collapsed ? "justify-center px-0" : "px-3",
                        active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {active ? (
                        <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent" aria-hidden />
                      ) : null}
                      <span className="relative shrink-0">
                        <Icon className={cn("h-[18px] w-[18px]", active ? "text-accent" : "text-slate-500 group-hover:text-slate-300")} aria-hidden />
                        {collapsed && count ? (
                          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-accent-foreground ring-2 ring-slate-950" aria-hidden>
                            {countLabel}
                          </span>
                        ) : null}
                      </span>
                      {collapsed ? (
                        <span className="sr-only">{count ? `${s.label}, ${count} unread` : s.label}</span>
                      ) : (
                        <>
                          <span className="truncate">{s.label}</span>
                          {count ? (
                            <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-bold tabular-nums leading-none text-accent-foreground">
                              <span aria-hidden>{countLabel}</span>
                              <span className="sr-only">{count} unread</span>
                            </span>
                          ) : null}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 space-y-0.5 border-t border-white/10 px-3 py-3">
        <form action="/api/auth/signout" method="POST">
          <button
            type="submit"
            title={collapsed ? "Sign out" : undefined}
            className={cn(
              "flex h-10 w-full items-center gap-3 rounded-lg text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white",
              collapsed ? "justify-center" : "px-3"
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden />
            {collapsed ? <span className="sr-only">Sign out</span> : <span>Sign out</span>}
          </button>
        </form>
        {onToggleCollapsed ? (
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            title={collapsed ? "Expand sidebar" : undefined}
            className={cn(
              "flex h-10 w-full items-center gap-3 rounded-lg text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white",
              collapsed ? "justify-center" : "px-3"
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-[18px] w-[18px] shrink-0" aria-hidden />
            ) : (
              <>
                <PanelLeftClose className="h-[18px] w-[18px] shrink-0" aria-hidden />
                <span>Collapse</span>
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}

const tabClass = (active: boolean) =>
  cn(
    "relative inline-flex h-14 shrink-0 items-center whitespace-nowrap px-3 text-sm font-medium transition-colors",
    active ? "text-accent" : "text-muted hover:text-heading"
  );

function ActiveBar() {
  return <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-accent" aria-hidden />;
}

function TopTabs({ pathname, tabs, ariaLabel }: { pathname: string; tabs: ConsoleTab[]; ariaLabel: string }) {
  const params = useSearchParams();
  const hash = useLocationHash(pathname);

  return (
    <nav aria-label={ariaLabel} className="-mb-px flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((t) => {
        if (t.kind === "route") {
          const active = routeTabActive(t, pathname);
          let href = t.href;
          if (t.preserveQuery?.length) {
            const keep = new URLSearchParams();
            for (const k of t.preserveQuery) {
              const v = params?.get(k);
              if (v) keep.set(k, v);
            }
            if (keep.toString()) href = `${href}?${keep}`;
          }
          return (
            <Link key={t.href} href={href} aria-current={active ? "page" : undefined} className={tabClass(active)}>
              {t.label}
              {active ? <ActiveBar /> : null}
            </Link>
          );
        }
        const current = hash.replace(/^#/, "");
        const active = current ? current === t.hash || current.startsWith(`${t.hash}-`) : Boolean(t.isDefault);
        return (
          <a
            key={t.hash}
            href={`#${t.hash}`}
            aria-current={active ? "page" : undefined}
            className={tabClass(active)}
            onClick={(e) => {
              // Same behaviour as the old in-page section nav: swap the hash without jumping,
              // then let the page's hashchange listener switch the panel.
              e.preventDefault();
              window.history.replaceState(window.history.state, "", `#${t.hash}`);
              window.dispatchEvent(new HashChangeEvent("hashchange"));
            }}
          >
            {t.label}
            {active ? <ActiveBar /> : null}
          </a>
        );
      })}
    </nav>
  );
}

/** location.hash, re-read on hashchange and on every route change (Next navigations don't fire it). */
function useLocationHash(pathname: string): string {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);
  return hash;
}

/**
 * Inbox unread count: starts from the server value, then refreshes every minute and whenever the
 * tab comes back into focus. The inbox page also pushes the new count right after you read or archive.
 */
function useInboxUnread(initial: number): number {
  const [count, setCount] = useState(initial);
  useEffect(() => setCount(initial), [initial]);
  useEffect(() => {
    let stopped = false;
    const refresh = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/platform/inbox/unread", { cache: "no-store", credentials: "include" });
        if (!res.ok) return;
        const json = (await res.json()) as { unread?: number };
        if (!stopped && typeof json.unread === "number") setCount(json.unread);
      } catch {
        /* offline: keep the last count */
      }
    };
    const onPush = (e: Event) => {
      const n = (e as CustomEvent<number>).detail;
      if (typeof n === "number") setCount(n);
    };
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener(INBOX_UNREAD_EVENT, onPush);
    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener(INBOX_UNREAD_EVENT, onPush);
    };
  }, []);
  return count;
}
