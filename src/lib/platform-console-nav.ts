/**
 * Navigation map for the super-admin Platform Console (/platform).
 *
 *   Left sidebar  → CONSOLE_GROUPS (primary sections)
 *   Top bar       → the active section's tabs (secondary navigation)
 *
 * Pure data + pathname matching, so it can be unit-checked without a browser. Routes are the
 * existing ones; nothing here adds or renames a page.
 */

import {
  PLATFORM_PARTNERS_SECTIONS,
  PLATFORM_PARTNER_DETAIL_SECTIONS,
  platformPartnerDetailHref,
} from "@/lib/platform-partners-nav";

export type ConsoleIcon =
  | "home"
  | "inbox"
  | "businesses"
  | "partners"
  | "money"
  | "revenue"
  | "economics"
  | "plans"
  | "analytics"
  | "growth"
  | "automations"
  | "lifecycle"
  | "sent"
  | "update"
  | "audit"
  | "rollout"
  | "w9"
  | "retention";

export type ConsoleSection = {
  id: string;
  label: string;
  href: string;
  icon: ConsoleIcon;
  /** Does this pathname belong to the section? */
  match: (pathname: string) => boolean;
};

export type ConsoleGroup = { label: string; sections: ConsoleSection[] };

const under = (prefix: string) => (p: string) => p === prefix || p.startsWith(`${prefix}/`);

/**
 * Five areas: Home (what needs you today), Customers, Money, Growth, Settings.
 * URLs are unchanged from before, so bookmarks and links keep working.
 */
export const CONSOLE_GROUPS: ConsoleGroup[] = [
  {
    // No heading: one link needs no group label.
    label: "",
    sections: [
      { id: "home", label: "Home", href: "/platform", icon: "home", match: (p) => p === "/platform" },
      { id: "inbox", label: "Inbox", href: "/platform/inbox", icon: "inbox", match: under("/platform/inbox") },
    ],
  },
  {
    label: "Customers",
    sections: [
      { id: "businesses", label: "Businesses", href: "/platform/businesses", icon: "businesses", match: under("/platform/businesses") },
      { id: "partners", label: "Partners", href: "/platform/partners", icon: "partners", match: under("/platform/partners") },
    ],
  },
  {
    label: "Money",
    sections: [
      { id: "money", label: "Overview", href: "/platform/money", icon: "money", match: under("/platform/money") },
      { id: "revenue", label: "Revenue", href: "/platform/revenue/subscriptions", icon: "revenue", match: under("/platform/revenue") },
      { id: "economics", label: "Costs & margin", href: "/platform/economics", icon: "economics", match: under("/platform/economics") },
      { id: "plans", label: "Plans", href: "/platform/plans", icon: "plans", match: under("/platform/plans") },
    ],
  },
  {
    label: "Growth",
    sections: [
      { id: "analytics", label: "Analytics", href: "/platform/analytics", icon: "analytics", match: under("/platform/analytics") },
      { id: "growth", label: "Lifecycle metrics", href: "/platform/growth", icon: "growth", match: under("/platform/growth") },
      { id: "automations", label: "Automations", href: "/platform/automations", icon: "automations", match: under("/platform/automations") },
      { id: "monthly-update", label: "Monthly update", href: "/platform/updates", icon: "update", match: under("/platform/updates") },
      { id: "sent-emails", label: "Sent emails", href: "/platform/emails", icon: "sent", match: under("/platform/emails") },
      { id: "lifecycle-emails", label: "Legacy email templates", href: "/platform/lifecycle-emails", icon: "lifecycle", match: under("/platform/lifecycle-emails") },
    ],
  },
  {
    label: "Settings",
    sections: [
      { id: "audit", label: "Audit log", href: "/platform/audit", icon: "audit", match: under("/platform/audit") },
      { id: "retention", label: "Data retention", href: "/platform/retention", icon: "retention", match: under("/platform/retention") },
      { id: "ui-rollout", label: "Interface rollout", href: "/platform/ui-rollout", icon: "rollout", match: under("/platform/ui-rollout") },
      { id: "w9", label: "W-9 form", href: "/platform/w9", icon: "w9", match: under("/platform/w9") },
    ],
  },
];

export const CONSOLE_SECTIONS: ConsoleSection[] = CONSOLE_GROUPS.flatMap((g) => g.sections);

export function activeConsoleSection(pathname: string): ConsoleSection | null {
  return CONSOLE_SECTIONS.find((s) => s.match(pathname)) ?? null;
}

/** Every page, for the Cmd-K search (label, its area, extra words people might type). */
export const CONSOLE_PAGES: { label: string; group: string; href: string; keywords?: string }[] = [
  { label: "Home", group: "Home", href: "/platform", keywords: "dashboard attention today" },
  { label: "Inbox", group: "Home", href: "/platform/inbox", keywords: "messages feature requests feedback support problems questions" },
  { label: "Notes", group: "Home", href: "/platform/inbox/notes", keywords: "notes ideas todo reminders" },
  { label: "Businesses", group: "Customers", href: "/platform/businesses", keywords: "customers tenants accounts studios" },
  { label: "New business", group: "Customers", href: "/platform/businesses/new", keywords: "create add onboard" },
  { label: "Partners", group: "Customers", href: "/platform/partners", keywords: "affiliates referrals commissions payouts" },
  { label: "Money overview", group: "Money", href: "/platform/money", keywords: "mrr revenue churn kpis" },
  { label: "Subscriptions", group: "Money", href: "/platform/revenue/subscriptions", keywords: "invoices payments revenue failed" },
  { label: "Client payments", group: "Money", href: "/platform/revenue/client-payments", keywords: "gmv connect collected" },
  { label: "Costs & margin", group: "Money", href: "/platform/economics", keywords: "economics margin contribution" },
  { label: "Costs by business", group: "Money", href: "/platform/economics/businesses", keywords: "economics per business" },
  { label: "Usage (storage & bandwidth)", group: "Money", href: "/platform/economics/storage", keywords: "storage bandwidth r2" },
  { label: "Pricing simulator", group: "Money", href: "/platform/economics/simulator", keywords: "model projection" },
  { label: "Cost assumptions", group: "Money", href: "/platform/economics/costs", keywords: "vendors costs" },
  { label: "Plans", group: "Money", href: "/platform/plans", keywords: "pricing tiers stripe prices" },
  { label: "Analytics overview", group: "Growth", href: "/platform/analytics", keywords: "funnel trials traffic" },
  { label: "Signups", group: "Growth", href: "/platform/analytics/accounts", keywords: "accounts conversions trials registrations" },
  { label: "Traffic", group: "Growth", href: "/platform/analytics/acquisition", keywords: "acquisition channels referrers campaigns" },
  { label: "Content", group: "Growth", href: "/platform/analytics/blog", keywords: "blog articles" },
  { label: "SEO", group: "Growth", href: "/platform/analytics/seo", keywords: "search console google" },
  { label: "Analytics definitions", group: "Growth", href: "/platform/analytics/definitions" },
  { label: "Analytics diagnostics", group: "Growth", href: "/platform/analytics/diagnostics" },
  { label: "Lifecycle metrics", group: "Growth", href: "/platform/growth", keywords: "trial to paid conversion first gallery won back annual referrals kpis targets" },
  { label: "Automations", group: "Growth", href: "/platform/automations", keywords: "email sequences workflows drip lifecycle canvas enrolled campaigns" },
  { label: "Legacy email templates", group: "Growth", href: "/platform/lifecycle-emails", keywords: "lifecycle emails trial reminders templates" },
  { label: "Sent emails", group: "Growth", href: "/platform/emails", keywords: "email log outbox preview delivered inbox activity" },
  { label: "Audit log", group: "Settings", href: "/platform/audit", keywords: "activity history events" },
  { label: "Data retention", group: "Settings", href: "/platform/retention", keywords: "90 days deletion purge delete storage expired canceled unpaid exempt" },
  { label: "Interface rollout", group: "Settings", href: "/platform/ui-rollout", keywords: "new experience classic" },
  { label: "W-9 form", group: "Settings", href: "/platform/w9", keywords: "tax template" },
];

/**
 * A top-bar tab.
 *   kind "route" → a real page; `preserveQuery` keys are carried over (e.g. the period).
 *   kind "hash"  → an in-page section selected by location.hash (partners program page).
 */
export type ConsoleTab =
  | { kind: "route"; href: string; label: string; exact?: boolean; preserveQuery?: string[] }
  | { kind: "hash"; hash: string; label: string; isDefault?: boolean };

export type ConsoleTabs = {
  ariaLabel: string;
  tabs: ConsoleTab[];
  /** Short context shown before the tabs (e.g. "Partner"), when the page is a sub-entity. */
  context?: string;
};

const ANALYTICS_RANGE = ["range", "from", "to"];
const PERIOD = ["period", "from", "to"];

const ECONOMICS_TABS: ConsoleTab[] = [
  { kind: "route", href: "/platform/economics", label: "Margin", exact: true, preserveQuery: PERIOD },
  { kind: "route", href: "/platform/economics/businesses", label: "By business", preserveQuery: PERIOD },
  { kind: "route", href: "/platform/economics/storage", label: "Usage", preserveQuery: PERIOD },
  { kind: "route", href: "/platform/economics/simulator", label: "Simulator" },
  { kind: "route", href: "/platform/economics/costs", label: "Assumptions" },
];

const ANALYTICS_TABS: ConsoleTab[] = [
  { kind: "route", href: "/platform/analytics", label: "Overview", exact: true, preserveQuery: ANALYTICS_RANGE },
  { kind: "route", href: "/platform/analytics/accounts", label: "Signups", preserveQuery: ANALYTICS_RANGE },
  { kind: "route", href: "/platform/analytics/acquisition", label: "Traffic", preserveQuery: ANALYTICS_RANGE },
  { kind: "route", href: "/platform/analytics/blog", label: "Content", preserveQuery: ANALYTICS_RANGE },
  { kind: "route", href: "/platform/analytics/seo", label: "SEO", preserveQuery: ANALYTICS_RANGE },
];

const INBOX_TABS: ConsoleTab[] = [
  { kind: "route", href: "/platform/inbox", label: "Messages", exact: true },
  { kind: "route", href: "/platform/inbox/notes", label: "Notes" },
];

const REVENUE_TABS: ConsoleTab[] = [
  { kind: "route", href: "/platform/revenue/subscriptions", label: "Subscriptions", preserveQuery: PERIOD },
  { kind: "route", href: "/platform/revenue/client-payments", label: "Client payments", preserveQuery: PERIOD },
];

const PARTNERS_PROGRAM_TABS: ConsoleTab[] = PLATFORM_PARTNERS_SECTIONS.map((s, i) => ({
  kind: "hash",
  hash: s.hashes[0],
  label: s.label,
  isDefault: i === 0,
}));

/** /platform/partners/{id}/… → partner id, else null. */
export function partnerIdFromPathname(pathname: string): string | null {
  const m = /^\/platform\/partners\/([^/]+)/.exec(pathname);
  // /platform/partners/kit is the sample marketing kit, not a partner.
  return m && m[1] !== "kit" ? decodeURIComponent(m[1]) : null;
}

export function consoleTabsFor(pathname: string): ConsoleTabs | null {
  if (under("/platform/economics")(pathname)) return { ariaLabel: "Platform economics sections", tabs: ECONOMICS_TABS };
  if (under("/platform/analytics")(pathname)) return { ariaLabel: "Analytics sections", tabs: ANALYTICS_TABS };
  if (under("/platform/revenue")(pathname)) return { ariaLabel: "Revenue sections", tabs: REVENUE_TABS };
  if (under("/platform/inbox")(pathname)) return { ariaLabel: "Inbox sections", tabs: INBOX_TABS };
  if (pathname === "/platform/partners") return { ariaLabel: "Partner program sections", tabs: PARTNERS_PROGRAM_TABS };
  const partnerId = partnerIdFromPathname(pathname);
  if (partnerId) {
    return {
      ariaLabel: "Partner detail sections",
      context: "Partner",
      tabs: PLATFORM_PARTNER_DETAIL_SECTIONS.map((s) => ({
        kind: "route",
        href: platformPartnerDetailHref(partnerId, s.id),
        label: s.label,
        exact: s.segment === "",
      })),
    };
  }
  return null;
}

export function routeTabActive(tab: Extract<ConsoleTab, { kind: "route" }>, pathname: string): boolean {
  return tab.exact ? pathname === tab.href : under(tab.href)(pathname);
}

/** Cookie that remembers the collapsed sidebar, read server-side to avoid a layout flash. */
export const CONSOLE_SIDEBAR_COOKIE = "platform_sidebar";

/** Window event the inbox page fires after read/unread/archive so the sidebar badge updates at once. */
export const INBOX_UNREAD_EVENT = "platform-inbox-unread";
