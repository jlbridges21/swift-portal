import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import { SITE, SITE_ICONS } from "@/lib/site-metadata";
import { MARKETING_BRAND } from "@/lib/marketing";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MarketingDesktopNav, MarketingMobileNav, HeaderTrialButton } from "@/components/marketing/marketing-nav";
import { AUDIENCE_MENU, COMPARE_MENU, FEATURE_MENU } from "@/lib/feature-nav";
import {
  AnalyticsConsentBanner,
  AnalyticsPreferencesLink,
  MarketingAnalytics,
} from "@/components/analytics/marketing-analytics";
import { MarketingScrollReset } from "@/components/marketing/marketing-scroll-reset";

/** Footer feature links: each page once, in menu order (anchors on /features are covered by "All features"). */
const FOOTER_FEATURES = FEATURE_MENU.flatMap((c) => c.links).filter((l) => !l.href.includes("#"));

export function MarketingHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Image
            src={SITE_ICONS.logoMark}
            alt=""
            width={140}
            height={36}
            className="h-8 w-auto object-contain"
            priority
          />
          <span className="sr-only">{SITE.name}</span>
        </Link>

        <MarketingDesktopNav />

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" className="min-h-11 px-4 text-[#0F172A]">
              Log in
            </Button>
          </Link>
          <HeaderTrialButton>
            <Button
              className="min-h-11 px-4 text-white hover:opacity-95"
              style={{ backgroundColor: MARKETING_BRAND.indigo }}
            >
              Start free trial
            </Button>
          </HeaderTrialButton>
          <MarketingMobileNav />
        </div>
      </div>
    </header>
  );
}

function FooterHeading({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold text-white", className)}>{children}</p>;
}

/** Footer links get a 36px-tall tap area on phones (they were ~17px). */
function FooterLink({ href, children, strong }: { href: string; children: ReactNode; strong?: boolean }) {
  return (
    <Link href={href} className={cn("inline-flex min-h-9 items-center hover:text-white sm:min-h-8", strong && "font-medium text-white hover:underline")}>
      {children}
    </Link>
  );
}

export function MarketingFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#0F172A] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-6 lg:px-8">
        <div className="lg:col-span-1">
          <Image
            src={SITE_ICONS.logoWhite}
            alt={SITE.name}
            width={148}
            height={40}
            className="h-9 w-auto object-contain"
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {MARKETING_BRAND.tagline}
          </p>
        </div>
        <div className="lg:col-span-2">
          <FooterHeading>Features</FooterHeading>
          <ul className="mt-2 grid gap-x-6 text-sm lg:grid-cols-2">
            {FOOTER_FEATURES.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.title}</FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="/features" strong>
                All features
              </FooterLink>
            </li>
          </ul>
        </div>
        <div>
          <FooterHeading>Who it&apos;s for</FooterHeading>
          <ul className="mt-2 text-sm">
            {AUDIENCE_MENU.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.title}</FooterLink>
              </li>
            ))}
          </ul>
          <FooterHeading className="mt-5">Compare</FooterHeading>
          <ul className="mt-2 text-sm">
            {COMPARE_MENU.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.title}</FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <FooterHeading>Resources</FooterHeading>
          <ul className="mt-2 text-sm">
            {[
              { href: "/how-it-works", label: "How it works" },
              { href: "/pricing", label: "Pricing" },
              { href: "/blog", label: "Blog" },
              { href: "/tools", label: "Free tools" },
              { href: "/resources", label: "Templates" },
              { href: "/glossary", label: "Glossary" },
            ].map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
          <FooterHeading className="mt-5">Your account</FooterHeading>
          <ul className="mt-2 text-sm">
            <li>
              <FooterLink href="/signup">Start free trial</FooterLink>
            </li>
            <li>
              <FooterLink href="/login">Log in</FooterLink>
            </li>
          </ul>
        </div>
        <div>
          <FooterHeading>Company</FooterHeading>
          <ul className="mt-2 text-sm">
            {[
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
              { href: "/partners", label: "Partner program" },
              { href: "/strategic-partners", label: "Strategic partners" },
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/terms", label: "Terms of Service" },
            ].map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-400">
            <span className="select-all">hello@shootportal.app</span>
            <br />
            <span className="select-all">support@shootportal.app</span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 pb-20 sm:pb-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:px-6 lg:px-8">
          <p>© {year} ShootPortal. All rights reserved.</p>
          <AnalyticsPreferencesLink className="hover:text-white" />
        </div>
      </div>
    </footer>
  );
}

export function MarketingShell({
  children,
  // Kept for compatibility; the trial facts are already visible on every page.
  trialNote: _trialNote,
}: {
  children: React.ReactNode;
  trialNote?: string | null;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
      <MarketingScrollReset />
      <MarketingAnalytics />
      <AnalyticsConsentBanner />
    </div>
  );
}

export function MarketingCtaBand({
  title,
  body,
  trialLabel,
  secondaryHref = "#product-demo",
  secondaryLabel = "See how it works",
}: {
  title: string;
  body: string;
  trialLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#475569]">{body}</p>
          <p className="mt-2 text-sm text-[#475569]">{trialLabel}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/signup">
            <Button
              className="min-h-11 px-6 text-white"
              style={{ backgroundColor: MARKETING_BRAND.indigo }}
            >
              Start your free trial
            </Button>
          </Link>
          <Link href={secondaryHref}>
            <Button variant="outline" className="min-h-11 border-[#E2E8F0] bg-white px-6 text-[#0F172A]">
              {secondaryLabel}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
