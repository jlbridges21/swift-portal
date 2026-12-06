/**
 * Section navigation for /platform/partners (program, hash tabs) and /platform/partners/[id]
 * (one partner, route tabs). The Platform Console top bar renders both.
 */

export const PLATFORM_PARTNERS_SECTION_IDS = [
  "partners",
  "overview",
  "applications",
  "payouts",
  "referral_discount",
  "program_settings",
] as const;

export type PlatformPartnersSectionId = (typeof PLATFORM_PARTNERS_SECTION_IDS)[number];

export type PlatformPartnersSection = {
  id: PlatformPartnersSectionId;
  label: string;
  description: string;
  /** First entry is the canonical hash; the rest are older links that still land here. */
  hashes: string[];
};

export const PLATFORM_PARTNERS_SECTIONS: PlatformPartnersSection[] = [
  {
    id: "partners",
    label: "Partners",
    description: "Every partner, what they've earned and what you owe them.",
    hashes: ["partners-list", "partners-performance"],
  },
  {
    id: "overview",
    label: "Program numbers",
    description: "Program totals and monthly trends.",
    hashes: ["partners-overview"],
  },
  {
    id: "applications",
    label: "Applications",
    description: "Review applications, add partners and send invites.",
    hashes: ["partners-applications"],
  },
  {
    id: "payouts",
    label: "Payouts",
    description: "Pay everyone who is owed, and control automatic monthly payouts.",
    hashes: ["partners-payouts"],
  },
  {
    id: "referral_discount",
    label: "Referral discount",
    description: "The discount businesses get when they sign up through a partner.",
    hashes: ["partners-referral-discount"],
  },
  {
    id: "program_settings",
    label: "Program settings",
    description: "Default commission rate, auto-approve and demo sign-ups.",
    hashes: ["partners-program-settings"],
  },
];

export const PLATFORM_PARTNERS_DEFAULT_SECTION: PlatformPartnersSectionId = "partners";

export function platformPartnersSectionForHash(hash: string): PlatformPartnersSectionId | null {
  const normalized = hash.replace(/^#/, "").trim();
  if (!normalized) return null;
  for (const section of PLATFORM_PARTNERS_SECTIONS) {
    if (section.hashes.some((h) => normalized === h || normalized.startsWith(`${h}-`))) {
      return section.id;
    }
  }
  return null;
}

/** One partner — real routes under /platform/partners/{id}/… */
export const PLATFORM_PARTNER_DETAIL_SECTION_IDS = ["summary", "money", "referrals", "profile", "kit"] as const;

export type PlatformPartnerDetailSectionId = (typeof PLATFORM_PARTNER_DETAIL_SECTION_IDS)[number];

export type PlatformPartnerDetailSection = {
  id: PlatformPartnerDetailSectionId;
  label: string;
  /** Path segment after /platform/partners/{id}; empty = the partner's summary at [id] itself. */
  segment: string;
};

export const PLATFORM_PARTNER_DETAIL_SECTIONS: PlatformPartnerDetailSection[] = [
  { id: "summary", label: "Summary", segment: "" },
  { id: "money", label: "Money", segment: "payouts" },
  { id: "referrals", label: "Referrals", segment: "referrals" },
  { id: "profile", label: "Profile", segment: "settings" },
  { id: "kit", label: "Marketing kit", segment: "kit" },
];

/**
 * Older partner routes and the tab they now live on. The routes themselves redirect
 * (see src/app/platform/partners/[id]/{segment}/page.tsx).
 */
const LEGACY_DETAIL_SEGMENTS: Record<string, PlatformPartnerDetailSectionId> = {
  commissions: "money",
  "payout-details": "profile",
  landing: "profile",
  activity: "profile",
};

export function platformPartnerDetailHref(partnerId: string, sectionId: PlatformPartnerDetailSectionId): string {
  const section = PLATFORM_PARTNER_DETAIL_SECTIONS.find((s) => s.id === sectionId);
  const base = `/platform/partners/${partnerId}`;
  if (!section?.segment) return base;
  return `${base}/${section.segment}`;
}

export function platformPartnerDetailSectionFromPathname(pathname: string, partnerId: string): PlatformPartnerDetailSectionId {
  const base = `/platform/partners/${partnerId}`;
  if (pathname === base || pathname === `${base}/`) return "summary";
  const rest = pathname.startsWith(`${base}/`) ? pathname.slice(base.length + 1) : "";
  const segment = rest.split("/")[0] || "";
  const match = PLATFORM_PARTNER_DETAIL_SECTIONS.find((s) => s.segment === segment);
  return match?.id ?? LEGACY_DETAIL_SEGMENTS[segment] ?? "summary";
}
