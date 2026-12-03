/**
 * Client-safe shapes for the SEO & Visibility dashboard (no server imports; no secrets — tokens
 * never appear in any of these).
 */
import type { Metrics } from "@/lib/google-seo/metrics";
import type { RangePair } from "@/lib/google-seo/dates";
import type { InspectionStatusKey, InspectionTone } from "@/lib/google-seo/inspection-status";
import type { Capability, AreaCandidate, CategorySuggestion } from "@/lib/google-business-profile/recommendations";
import type { WizardState } from "@/lib/google-business-profile/wizard";
import type { GbpManagementData } from "@/lib/google-business-profile/overview";

export type ConnectionStatusView =
  | "unavailable"
  | "disconnected"
  | "authorized"
  | "property_required"
  | "verification_pending"
  | "verification_failed"
  | "connected"
  | "limited"
  | "review_required"
  | "needs_reconnect";

export type PageTypeView = "home" | "services" | "about" | "faq" | "service_areas" | "city" | "portfolio" | "project" | "contact" | "request" | "other";

export type InspectionView = {
  key: InspectionStatusKey;
  label: string;
  tone: InspectionTone;
  explanation: string;
  inspectedAt: string | null;
  lastCrawlTime: string | null;
  googleCanonical: string | null;
  userCanonical: string | null;
  coverageState: string | null;
  nextDueAt: string | null;
  /** Google's own link to this page's URL Inspection report (from the API), when checked. */
  resultLink?: string | null;
};

export type PageView = {
  url: string;
  path: string;
  type: PageTypeView;
  name: string;
  inSitemap: boolean;
  editHref: string;
  inspection: InspectionView;
  /** When the owner marked "I requested indexing in Search Console" (cleared once indexed). */
  indexingRequestedAt: string | null;
  city?: { slug: string; city: string; stateAbbr: string; localProjects: number; indexable: boolean; hasHero: boolean; hasLocalInfo: boolean; isNew: boolean };
};

export type SetupItem = {
  key: string;
  label: string;
  done: boolean;
  /** Who says it's done. */
  source: "system" | "saved" | "user";
  optional?: boolean;
  hint: string;
  action: { label: string; href?: string; target?: "gsc" | "gbp" | "gbp-wizard" | "gbp-checklist" } | null;
};

export type Recommendation = {
  id: string;
  severity: "critical" | "important" | "opportunity";
  category: "setup" | "technical" | "indexing" | "local" | "performance";
  title: string;
  body: string;
  page?: { name: string; url: string } | null;
  facts?: string[];
  action: { label: string; href?: string; external?: boolean; target?: "gsc-connect" | "gsc-verify" | "gsc-sitemap" | "gsc-review" | "inspect" | "gbp" } | null;
  dismissible: boolean;
};

export type ReportState = "ok" | "missing" | "error" | "unavailable";

export type MetricRow<K extends string> = { [P in K]: string } & { cur: Metrics; prev: Metrics | null };

export type ReportsPayload = {
  range: RangePair;
  latestDataDate: string | null;
  earliestDate: string;
  propertyUrl: string;
  siteOrigin: string;
  scopedByFilter: boolean;
  summary: { state: ReportState; current: Metrics | null; previous: Metrics | null; fetchedAt: string | null };
  chart: { state: ReportState; points: (Metrics & { date: string; endDate: string })[]; bucket: "day" | "week" };
  queries: { state: ReportState; rows: MetricRow<"query">[]; truncated: boolean };
  pages: { state: ReportState; rows: (MetricRow<"url"> & { name: string; type: PageTypeView; live: boolean })[]; truncated: boolean };
  devices: { state: ReportState; rows: (Metrics & { device: string })[] };
  cities: { state: ReportState; rows: CityRow[] };
  stale: boolean;
  errorReason: string | null;
};

export type CityRow = {
  slug: string;
  city: string;
  stateAbbr: string;
  url: string;
  cur: Metrics | null;
  prev: Metrics | null;
  /** "activity" | "no_activity" (page live, zero recorded) | "not_in_sitemap" | "awaiting" (new) | "unavailable" */
  dataState: "activity" | "no_activity" | "not_in_sitemap" | "awaiting" | "unavailable";
  inspection: InspectionView;
  localProjects: number;
  editHref: string;
};

export type PreparedBusinessInfo = {
  name: string;
  phone: string;
  email: string;
  website: string | null;
  address: { line1: string; line2: string; city: string; state: string; postalCode: string } | null;
  ownDescription: string;
  generatedDescription: string;
  caps: Capability[];
  categories: { primary: CategorySuggestion | null; secondary: CategorySuggestion[] };
  areas: AreaCandidate[];
  suggestedAreaSlugs: string[];
  areaBasis: string;
  areaOverflow: number;
  services: { name: string; description: string; priceLabel: string | null }[];
  logoUrl: string | null;
  media: { title: string; imageUrl: string; projectUrl: string | null }[];
};

export type GbpView = {
  profileUrl: string | null;
  reviewUrl: string | null;
  wizard: WizardState;
  setupConfirmedAt: string | null;
  verificationConfirmedAt: string | null;
  prepared: PreparedBusinessInfo;
  /** Connected Business Profile (Google API) state — cache only on page load. */
  manage: GbpManagementData;
};

export type GscView = {
  configured: boolean;
  status: ConnectionStatusView;
  statusReason: string | null;
  email: string | null;
  hasVerifyScope: boolean;
  property: { siteUrl: string; type: "url_prefix" | "domain"; permission: string | null } | null;
  siteOrigin: string | null;
  verification: { status: string; error: string | null; verifiedAt: string | null; token: string | null };
  sitemap: { url: string | null; status: string; error: string | null; submittedAt: string | null; info: Record<string, unknown> | null };
  sync: { lastSyncAt: string | null; latestDataDate: string | null; lastError: string | null; refreshAvailableAt: string | null; syncing: boolean };
  searchConsoleUrl: string;
  sharedClient: boolean;
};

export type SeoDashboardData = {
  setupRequired: boolean;
  website: {
    origin: string | null;
    hostedOrigin: string | null;
    published: boolean;
    customDomainConnected: boolean;
    verificationSupported: boolean;
    verificationBlockedReason: string | null;
    sitemapUrl: string | null;
    robotsUrl: string | null;
  };
  gsc: GscView;
  gbp: GbpView;
  checklist: SetupItem[];
  pages: PageView[];
  recommendations: Recommendation[];
  dismissed: Record<string, string>;
  reports: ReportsPayload | null;
  indexNow: IndexNowView;
  /** Last "Request indexing for all pages", and when it can run again. */
  requestAll: { lastAt: string | null; nextAt: string | null };
};

/** IndexNow (Bing, Yandex and other participating engines) status for this website. */
export type IndexNowView = {
  state: "unavailable" | "not_live" | "starting" | "queued" | "active" | "retrying" | "problem";
  lastSubmittedAt: string | null;
  pendingCount: number;
  urlCount: number;
  nextAttemptAt: string | null;
};
