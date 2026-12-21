"use client";

/**
 * Business Website — shared primitives for the three templates.
 *
 * Layout uses CONTAINER queries (@container / @3xl: / @5xl:) instead of viewport breakpoints, so
 * the same markup responds correctly on the live site and inside the scaled desktop/mobile
 * preview in Settings → Business Website.
 */

import Link from "next/link";
import { createContext, useContext, useEffect, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import type { WebsiteTemplateId } from "@/lib/website/settings";
import type { SiteView } from "@/lib/website/view";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Navigation (live links vs. in-editor preview navigation)
// ---------------------------------------------------------------------------

type SiteNav = { preview: boolean; navigate?: (href: string) => void };
const SiteNavContext = createContext<SiteNav>({ preview: false });

export function SiteNavProvider({ preview, navigate, children }: SiteNav & { children: ReactNode }) {
  return <SiteNavContext.Provider value={{ preview, navigate }}>{children}</SiteNavContext.Provider>;
}

export function useSiteNav() {
  return useContext(SiteNavContext);
}

export function SiteLink({
  href,
  className,
  children,
  ariaLabel,
  onClick,
  newTab = false,
  tabIndex,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Call e.preventDefault() to keep the link from navigating (e.g. the logo on the homepage). */
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  /** -1 for a duplicate of a link that is reachable elsewhere (e.g. map pins mirror the list). */
  tabIndex?: number;
  /** Social profiles and other sites open in a new tab; client login stays in this tab. */
  newTab?: boolean;
}) {
  const nav = useSiteNav();
  const external = /^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
  if (nav.preview) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={className}
        tabIndex={tabIndex}
        onClick={(e) => {
          onClick?.(e);
          const handled = e.defaultPrevented;
          e.preventDefault();
          if (!external && !handled) nav.navigate?.(href);
        }}
      >
        {children}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} aria-label={ariaLabel} className={className} tabIndex={tabIndex} onClick={onClick} {...(newTab && /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} aria-label={ariaLabel} className={className} tabIndex={tabIndex} onClick={onClick}>
      {children}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// In-page scrolling (logo → top on the homepage, project "N photos · M videos" jumps)
// ---------------------------------------------------------------------------

/** Sections scrolled to in-page clear the sticky / fixed nav (tallest is ~96px) plus the iOS status bar. */
export const SITE_SECTION_SCROLL_MT = "scroll-mt-[calc(7rem+var(--sat,0px))]";

function scrollBehavior(): ScrollBehavior {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/** A plain left click (no modifier keys), so cmd/ctrl-click still opens a new tab. */
function plainClick(e: MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

/**
 * Smooth-scroll the site back to its top. The live site scrolls the window; the editor preview
 * scrolls an inner pane, so every scrolled ancestor inside the page body is reset too (never the
 * admin page itself while previewing).
 */
export function scrollSiteToTop(from: HTMLElement, preview: boolean) {
  const behavior = scrollBehavior();
  for (let el = from.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollTop > 0) el.scrollTo({ top: 0, behavior });
  }
  if (!preview) window.scrollTo({ top: 0, behavior });
}

/** onClick for the nav logo: on the homepage it scrolls to the top instead of re-navigating home. */
export function homeLogoClick(isHome: boolean, preview: boolean) {
  if (!isHome) return undefined;
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    scrollSiteToTop(e.currentTarget, preview);
  };
}

/** Smooth-scroll to a section of the current site page by id (scoped to the site, not the admin around a preview). */
export function scrollToSiteSection(from: HTMLElement, id: string) {
  const root: ParentNode = from.closest("[data-site-template]") ?? document;
  const target = root.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  if (!target) return false;
  target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  return true;
}

/** onClick for an in-page "#id" link: smooth scroll, no hash added to the URL. */
export function sectionLinkClick(id: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (!plainClick(e)) return;
    if (scrollToSiteSection(e.currentTarget, id)) e.preventDefault();
  };
}

// ---------------------------------------------------------------------------
// Fonts + motion (self-hosted files shared with the Marketing Kit)
// ---------------------------------------------------------------------------

type SiteFontFace = { family: string; weight: string; file: string; style?: "normal" | "italic"; stretch?: string };

const SITE_FONT_FACES: SiteFontFace[] = [
  { family: "SiteInter", weight: "400", file: "Inter-400" },
  { family: "SiteInter", weight: "600", file: "Inter-600" },
  { family: "SiteInter", weight: "700", file: "Inter-700" },
  { family: "SiteCormorant", weight: "500", file: "Cormorant-500" },
  { family: "SiteCormorant", weight: "600", file: "Cormorant-600" },
  { family: "SiteNunito", weight: "400", file: "NunitoSans-400" },
  { family: "SiteNunito", weight: "700", file: "NunitoSans-700" },
  // Variable fonts for the Cinematic / Studio / Architectural templates (Latin subsets).
  { family: "SiteArchivo", weight: "100 900", stretch: "62% 125%", file: "Archivo-var" },
  { family: "SiteBricolage", weight: "200 800", stretch: "75% 100%", file: "BricolageGrotesque-var" },
  { family: "SiteInstrumentSans", weight: "400 700", stretch: "75% 100%", file: "InstrumentSans-var" },
  { family: "SiteInstrumentSerif", weight: "400", file: "InstrumentSerif-400" },
  { family: "SiteInstrumentSerif", weight: "400", style: "italic", file: "InstrumentSerif-400i" },
];

/** Font families each template actually draws with — the editor preloads only these. */
const TEMPLATE_FONTS: Record<WebsiteTemplateId, string[]> = {
  modern: ["SiteInter"],
  luxury: ["SiteInter", "SiteCormorant"],
  minimal: ["SiteInter", "SiteNunito"],
  cinematic: ["SiteInter", "SiteArchivo"],
  studio: ["SiteInter", "SiteBricolage"],
  architectural: ["SiteInstrumentSans", "SiteInstrumentSerif"],
};

const registeredPreviewFonts = new Set<string>();

/**
 * Safari rebuilds every @font-face from page <style> tags whenever the page's stylesheets change,
 * and shows the fallback font until each reloads. Inside the admin (which adds and removes styles
 * all the time) that made the preview's headline jump between two fonts and sizes over and over.
 * Fonts added through the FontFace API aren't touched by stylesheet changes, so the preview
 * registers them once that way instead (only the families the chosen template uses).
 */
function usePreviewFonts(enabled: boolean, template: WebsiteTemplateId) {
  useEffect(() => {
    if (!enabled || typeof FontFace === "undefined") return;
    const families = TEMPLATE_FONTS[template] ?? [];
    for (const f of SITE_FONT_FACES) {
      if (!families.includes(f.family)) continue;
      const key = `${f.family}/${f.file}`;
      if (registeredPreviewFonts.has(key)) continue;
      registeredPreviewFonts.add(key);
      const face = new FontFace(f.family, `url(/marketing-fonts/${f.file}.ttf) format('truetype')`, {
        weight: f.weight,
        style: f.style ?? "normal",
        ...(f.stretch ? { stretch: f.stretch } : {}),
        display: "swap",
      });
      document.fonts.add(face);
      void face.load().catch(() => {});
    }
  }, [enabled, template]);
}

export function WebsiteStyles({ preview = false, template = "modern" }: { preview?: boolean; template?: WebsiteTemplateId }) {
  usePreviewFonts(preview, template);
  const css =
    (preview
      ? ""
      : SITE_FONT_FACES.map(
          (f) =>
            `@font-face{font-family:'${f.family}';font-style:${f.style ?? "normal"};font-weight:${f.weight};${f.stretch ? `font-stretch:${f.stretch};` : ""}font-display:swap;src:url(/marketing-fonts/${f.file}.ttf) format('truetype');}`
        ).join("")) +
    `@keyframes site-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
     @keyframes site-fade{from{opacity:0}to{opacity:1}}
     @keyframes site-zoom{from{transform:scale(1.08)}to{transform:scale(1)}}
     .site-rise{animation:site-rise .9s cubic-bezier(.2,.7,.2,1) both}
     .site-rise-2{animation:site-rise .9s .12s cubic-bezier(.2,.7,.2,1) both}
     .site-rise-3{animation:site-rise .9s .24s cubic-bezier(.2,.7,.2,1) both}
     .site-hero-zoom{animation:site-zoom 2.4s cubic-bezier(.2,.7,.2,1) both}
     @supports (animation-timeline: view()){.site-reveal{animation:site-rise linear both;animation-timeline:view();animation-range:entry 0% cover 22%}}
     [data-site-preview] .site-reveal{animation:none!important;opacity:1;transform:none}
     [data-site-preview] :is(.site-rise,.site-rise-2,.site-rise-3,.site-hero-zoom){animation:none!important}
     [data-site-preview] *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
     [data-site-preview] .site-grain{mix-blend-mode:normal!important;opacity:.05!important}
     @keyframes site-unveil{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
     @keyframes site-slide{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
     @keyframes site-parallax{from{transform:translateY(0) scale(1.06)}to{transform:translateY(14%) scale(1.06)}}
     @keyframes site-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
     @keyframes site-spin{to{transform:rotate(360deg)}}
     .site-unveil{animation:site-unveil 1.4s cubic-bezier(.65,0,.25,1) both}
     .site-slide{animation:site-slide .9s .1s cubic-bezier(.2,.7,.2,1) both}
     .site-marquee{animation:site-marquee 38s linear infinite}
     .site-spin{animation:site-spin 22s linear infinite}
     @supports (animation-timeline: view()){
       .site-reveal-unveil{animation:site-unveil linear both;animation-timeline:view();animation-range:entry 0% cover 30%}
       .site-reveal-slide{animation:site-slide linear both;animation-timeline:view();animation-range:entry 0% cover 25%}
     }
     @supports (animation-timeline: scroll()){.site-parallax{animation:site-parallax linear both;animation-timeline:scroll(root);animation-range:0 100vh}}
     [data-site-preview] :is(.site-unveil,.site-slide,.site-reveal-unveil,.site-reveal-slide,.site-parallax,.site-marquee,.site-spin){animation:none!important;opacity:1;clip-path:none;transform:none}
     @media (prefers-reduced-motion: reduce){.site-rise,.site-rise-2,.site-rise-3,.site-hero-zoom,.site-reveal,.site-unveil,.site-slide,.site-reveal-unveil,.site-reveal-slide,.site-parallax,.site-marquee,.site-spin{animation:none!important;clip-path:none!important;opacity:1!important}.site-parallax{transform:none!important}}`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

// ---------------------------------------------------------------------------
// Template tokens
// ---------------------------------------------------------------------------

export type SiteTheme = {
  id: WebsiteTemplateId;
  dark: boolean;
  root: string;
  bodyFont: string;
  displayFont: string;
  display: string;
  eyebrow: string;
  muted: string;
  hairline: string;
  surface: string;
  container: string;
  btnPrimary: string;
  btnGhost: string;
  btnOnImage: string;
  imgRadius: string;
  navLink: string;
};

const BASE_BTN =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

export const SITE_THEMES: Record<WebsiteTemplateId, SiteTheme> = {
  modern: {
    id: "modern",
    dark: false,
    root: "bg-white text-[#0B0D12]",
    bodyFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    display: "font-bold tracking-[-0.035em]",
    eyebrow: "text-xs font-semibold uppercase tracking-[0.18em]",
    muted: "text-[#5B6170]",
    hairline: "border-[#E7E8EC]",
    surface: "bg-[#F5F6F8]",
    container: "mx-auto w-full max-w-[1320px] px-5 @3xl:px-10 @6xl:px-14",
    btnPrimary: `${BASE_BTN} rounded-full px-6 py-3 text-sm font-semibold bg-[var(--site-accent)] text-[var(--site-on-accent)] hover:brightness-110 hover:-translate-y-px shadow-[0_10px_30px_-12px_var(--site-accent)]`,
    btnGhost: `${BASE_BTN} rounded-full px-6 py-3 text-sm font-semibold border border-[#0B0D12]/15 hover:border-[#0B0D12]/40`,
    btnOnImage: `${BASE_BTN} rounded-full px-6 py-3 text-sm font-semibold border border-white/40 text-white backdrop-blur-sm bg-white/5 hover:bg-white/15`,
    imgRadius: "rounded-2xl",
    navLink: "text-sm font-medium",
  },
  luxury: {
    id: "luxury",
    dark: true,
    root: "bg-[#0E0D0C] text-[#EDE7DE]",
    bodyFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteCormorant', 'Cormorant Garamond', Georgia, serif",
    display: "font-medium tracking-[-0.01em]",
    eyebrow: "text-[11px] font-normal uppercase tracking-[0.32em]",
    muted: "text-[#A59F95]",
    hairline: "border-white/10",
    surface: "bg-[#171513]",
    container: "mx-auto w-full max-w-[1360px] px-6 @3xl:px-12 @6xl:px-20",
    btnPrimary: `${BASE_BTN} px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] bg-[var(--site-accent)] text-[var(--site-on-accent)] hover:brightness-110`,
    btnGhost: `${BASE_BTN} px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] border border-[var(--site-accent)]/60 text-[#EDE7DE] hover:bg-[var(--site-accent)]/10`,
    btnOnImage: `${BASE_BTN} px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] border border-white/40 text-white hover:bg-white/10`,
    imgRadius: "rounded-none",
    navLink: "text-[11px] uppercase tracking-[0.28em]",
  },
  cinematic: {
    id: "cinematic",
    dark: true,
    root: "bg-[#0A0A0B] text-[#F2F1EE]",
    bodyFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteArchivo', 'Archivo', 'Arial Black', ui-sans-serif, system-ui, sans-serif",
    display: "font-extrabold uppercase tracking-[-0.02em] [font-stretch:112%]",
    eyebrow: "text-[11px] font-semibold uppercase tracking-[0.32em]",
    muted: "text-white/60",
    hairline: "border-white/10",
    surface: "bg-[#131315]",
    container: "mx-auto w-full max-w-[1480px] px-5 @3xl:px-10 @6xl:px-16",
    btnPrimary: `${BASE_BTN} h-12 px-7 text-[12px] font-semibold uppercase tracking-[0.2em] bg-[var(--site-accent)] text-[var(--site-on-accent)] hover:brightness-110 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-[#0A0A0B]`,
    btnGhost: `${BASE_BTN} h-12 px-7 text-[12px] font-semibold uppercase tracking-[0.2em] border border-white/25 text-white hover:border-white hover:bg-white hover:text-[#0A0A0B] focus-visible:ring-white focus-visible:ring-offset-[#0A0A0B]`,
    btnOnImage: `${BASE_BTN} h-12 px-7 text-[12px] font-semibold uppercase tracking-[0.2em] border border-white/40 text-white hover:bg-white hover:text-[#0A0A0B] focus-visible:ring-white focus-visible:ring-offset-black`,
    imgRadius: "rounded-none",
    navLink: "text-[11px] font-semibold uppercase tracking-[0.24em]",
  },
  studio: {
    id: "studio",
    dark: false,
    root: "bg-[#F3F0EA] text-[#121212]",
    bodyFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteBricolage', 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif",
    display: "font-extrabold tracking-[-0.045em]",
    eyebrow: "text-[13px] font-semibold tracking-[-0.005em]",
    muted: "text-[#121212]/60",
    hairline: "border-[#121212]/12",
    surface: "bg-white",
    container: "mx-auto w-full max-w-[1440px] px-4 @3xl:px-8 @6xl:px-10",
    btnPrimary: `${BASE_BTN} group/btn h-[52px] rounded-full pl-6 pr-2 text-[15px] font-semibold bg-[#121212] text-white hover:bg-black focus-visible:ring-[#121212] focus-visible:ring-offset-[#F3F0EA]`,
    btnGhost: `${BASE_BTN} h-[52px] rounded-full px-6 text-[15px] font-semibold border-2 border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-white focus-visible:ring-[#121212] focus-visible:ring-offset-[#F3F0EA]`,
    btnOnImage: `${BASE_BTN} h-[52px] rounded-full px-6 text-[15px] font-semibold bg-white text-[#121212] hover:bg-[#F3F0EA] focus-visible:ring-white`,
    imgRadius: "rounded-[24px]",
    navLink: "text-[14px] font-medium",
  },
  architectural: {
    id: "architectural",
    dark: false,
    root: "bg-[#F4EFE7] text-[#2A2622]",
    bodyFont: "'SiteInstrumentSans', 'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteInstrumentSerif', 'Instrument Serif', Georgia, 'Times New Roman', serif",
    display: "font-normal tracking-[-0.015em]",
    eyebrow: "text-[11px] font-medium uppercase tracking-[0.22em]",
    muted: "text-[#2A2622]/65",
    hairline: "border-[#2A2622]/15",
    surface: "bg-[#EAE2D5]",
    container: "mx-auto w-full max-w-[1380px] px-6 @3xl:px-12 @6xl:px-20",
    btnPrimary: `${BASE_BTN} group/btn h-12 px-7 text-[13px] font-medium tracking-[0.04em] bg-[#2A2622] text-[#F4EFE7] hover:bg-[#1C1916] focus-visible:ring-[#2A2622] focus-visible:ring-offset-[#F4EFE7]`,
    btnGhost: `${BASE_BTN} group/btn h-12 px-1 text-[13px] font-medium tracking-[0.04em] text-[#2A2622] border-b border-[#2A2622]/30 hover:border-[var(--site-accent)] focus-visible:ring-[#2A2622] focus-visible:ring-offset-[#F4EFE7]`,
    btnOnImage: `${BASE_BTN} h-12 px-7 text-[13px] font-medium tracking-[0.04em] bg-[#F4EFE7] text-[#2A2622] hover:bg-white focus-visible:ring-white`,
    imgRadius: "rounded-none",
    navLink: "text-[13px] font-medium tracking-[0.02em]",
  },
  minimal: {
    id: "minimal",
    dark: false,
    root: "bg-white text-[#171717]",
    bodyFont: "'SiteNunito', 'SiteInter', ui-sans-serif, system-ui, sans-serif",
    displayFont: "'SiteInter', ui-sans-serif, system-ui, sans-serif",
    display: "font-normal tracking-[-0.03em]",
    eyebrow: "text-[11px] font-normal uppercase tracking-[0.2em]",
    muted: "text-[#737373]",
    hairline: "border-[#EBEBEB]",
    surface: "bg-[#F6F5F3]",
    container: "mx-auto w-full max-w-[1240px] px-6 @3xl:px-12 @6xl:px-16",
    btnPrimary: `${BASE_BTN} px-0 py-1 text-sm font-semibold border-b border-current hover:gap-3`,
    btnGhost: `${BASE_BTN} px-0 py-1 text-sm text-[#737373] border-b border-transparent hover:border-current hover:text-[#171717]`,
    btnOnImage: `${BASE_BTN} px-0 py-1 text-sm font-semibold border-b border-white text-white`,
    imgRadius: "rounded-none",
    navLink: "text-[13px]",
  },
};

export function siteVars(view: SiteView, preview: boolean, device: "desktop" | "mobile" = "desktop"): CSSProperties {
  const theme = SITE_THEMES[view.template];
  return {
    "--site-accent": view.colors.accent,
    "--site-on-accent": view.colors.onAccent,
    "--site-primary": view.colors.primary,
    // Hero height: real viewport on the live site, a fixed artboard height in the editor preview.
    "--site-hero-h": preview ? (device === "mobile" ? "680px" : "760px") : "max(560px, 92svh)",
    fontFamily: theme.bodyFont,
  } as CSSProperties;
}

export function DisplayHeading({
  as: Tag = "h2",
  theme,
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  theme: SiteTheme;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn(theme.display, className)} style={{ fontFamily: theme.displayFont }}>
      {children}
    </Tag>
  );
}

/** Plain <img> — portfolio URLs are authorizing redirect endpoints, not static files. */
export function SiteImg({
  src,
  alt,
  className,
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}

export function initials(name: string): string {
  const words = name.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
  return (words.length >= 2 ? `${words[0]![0]}${words[1]![0]}` : (words[0] ?? "S").slice(0, 2)).toUpperCase();
}

export function SocialIcon({ k, className }: { k: string; className?: string }) {
  const p: Record<string, ReactNode> = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
    facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z" />,
    youtube: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.5 10v7M7.5 7v.01M11.5 17v-4a2 2 0 0 1 4 0v4M11.5 10v7" />
      </>
    ),
    tiktok: <path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" />,
    vimeo: <path d="M3 8.5c2-1.8 3.5-3 4.5-3 1.5 0 2 2.5 2.5 5.5.5 2.5 1 4 1.5 4 .8 0 2.5-2.5 3.5-5 .5-1.5-.2-2.5-1.5-2 .8-3 3-4.5 5-4.3 1.5.2 2 1.5 1.6 3.5-.8 4-6.5 11.3-9.6 11.3-2.3 0-3-4.5-4-8.5-.4-1.5-.8-2-1.5-1.5L3.8 9.6z" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {p[k] ?? null}
    </svg>
  );
}
