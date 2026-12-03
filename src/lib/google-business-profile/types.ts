/**
 * Client-safe shapes for the connected Business Profile experience (no server imports, no tokens).
 * Everything marked "Google-derived" is display-only content cached ≤ 30 days.
 */

export type GbpConnStatus = "unavailable" | "setup_required" | "disconnected" | "authorized" | "connected" | "needs_reconnect" | "api_unavailable";

export type GbpConnectionView = {
  /** Founder has configured the OAuth client + enabled the feature (production gate). */
  configured: boolean;
  status: GbpConnStatus;
  statusReason: string | null;
  email: string | null;
  location: { name: string; accountName: string; title: string | null } | null;
  connectedAt: string | null;
  lastRefreshAt: string | null;
  lastRefreshError: string | null;
  refreshAvailableAt: string | null;
  /** Free Places ID lookup configured → new service areas can be added from ShootPortal. */
  canAddServiceAreas: boolean;
};

export type LocationChoice = {
  accountName: string;
  accountLabel: string;
  name: string;
  title: string;
  /** City/state only — never a street address. */
  place: string | null;
  serviceAreaBusiness: boolean;
  website: string | null;
  primaryCategory: string | null;
  verified: boolean | null;
  hasPendingEdits: boolean;
  mapsUri: string | null;
  /** Why it might be this business (shown as a hint; never auto-selected). */
  matchHints: string[];
};

export type Hours = { day: Day; open: string; close: string }[];
export type Day = "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
export const DAYS: Day[] = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];

export type VerificationView = {
  state: "verified" | "pending" | "action_required" | "ownership_conflict" | "suspended" | "waiting" | "unknown";
  label: string;
  detail: string;
};

/** Google-derived snapshot of the selected location. */
export type GbpProfileView = {
  fetchedAt: string;
  title: string;
  description: string;
  phone: string;
  additionalPhones: string[];
  website: string;
  primaryCategory: { id: string; name: string } | null;
  additionalCategories: { id: string; name: string }[];
  businessType: "service_area" | "hybrid" | "storefront";
  regionCode: string;
  serviceAreas: { placeId: string; name: string }[];
  /** Owner-only display; never sent to any public page. Null for service-area-only businesses. */
  address: string | null;
  hours: Hours;
  specialHoursCount: number;
  services: { label: string; description: string; price: string | null; structured: boolean }[];
  canModifyServiceList: boolean;
  openStatus: string | null;
  mapsUri: string | null;
  newReviewUri: string | null;
  hasPendingEdits: boolean;
  pendingFields: string[];
  googleUpdatedFields: string[];
  verification: VerificationView;
  bookingLinks: { key: string; uri: string; type: string; editable: boolean; preferred: boolean; provider: string | null }[];
  /** Short digests of Google's current values (stale-approval protection). */
  digests: Record<SyncField, string>;
};

export type SyncField = "title" | "phone" | "website" | "description" | "categories" | "serviceAreas" | "hours" | "services";

export type SyncRow = {
  field: SyncField;
  label: string;
  shootportal: string | null;
  google: string | null;
  match: boolean;
  /** Google is reviewing an edit to this field / Google changed this field itself. */
  pending: boolean;
  googleUpdated: boolean;
  recommendation: { direction: "to_google" | "to_shootportal" | "review" | "none"; text: string };
  directions: ("to_google" | "to_shootportal")[];
  /** Fields edited in a dedicated editor instead of a one-click apply. */
  editor: "categories" | "serviceAreas" | "hours" | "services" | null;
  googleDigest: string;
};

export type ChecklistStatus = "complete" | "improve" | "differs" | "missing" | "verification_required" | "unknown" | "not_applicable";

export type AutoChecklistItem = {
  key: string;
  label: string;
  status: ChecklistStatus;
  detail: string;
  /** True when Google data decided the status (otherwise the owner's tick is used). */
  automatic: boolean;
  action: { label: string; target: GbpTarget } | null;
};

export type GbpTarget = "info" | "info:description" | "info:categories" | "info:serviceAreas" | "info:hours" | "info:services" | "info:website" | "info:phone" | "photos" | "photos:add" | "photos:logo" | "reviews" | "reviews:unanswered" | "posts" | "verify";

export type ReviewView = {
  id: string;
  reviewer: string;
  reviewerPhoto: string | null;
  anonymous: boolean;
  stars: number;
  comment: string;
  createTime: string | null;
  updateTime: string | null;
  reply: { comment: string; updateTime: string | null } | null;
};

export type ReviewsView = {
  fetchedAt: string;
  averageRating: number | null;
  totalReviewCount: number | null;
  reviews: ReviewView[];
  /** More reviews exist on Google than ShootPortal loaded. */
  truncated: boolean;
};

export type GoogleMediaView = {
  key: string;
  category: string;
  thumbnailUrl: string | null;
  googleUrl: string | null;
  createTime: string | null;
  width: number | null;
  height: number | null;
  views: number | null;
  /** Customer-uploaded: shown with attribution, never deletable here. */
  customer: boolean;
  attribution: string | null;
};

export type MediaView = { fetchedAt: string; business: GoogleMediaView[]; customer: GoogleMediaView[]; businessTotal: number | null; customerTotal: number | null };

export type PhotoCandidate = {
  mediaId: string;
  projectId: string;
  projectTitle: string;
  place: string | null;
  publishedAt: string;
  thumbUrl: string;
  width: number | null;
  height: number | null;
  /** Already published to the connected Google location by ShootPortal. */
  publishedToGoogle: "published" | "failed" | "uploading" | null;
  problem: string | null;
};

export type PostView = {
  key: string;
  summary: string;
  topicType: string;
  state: string;
  createTime: string | null;
  updateTime: string | null;
  searchUrl: string | null;
  cta: { type: string; url: string | null } | null;
  imageUrl: string | null;
};

export type PerfMetricKey = "impressions" | "searchImpressions" | "mapsImpressions" | "websiteClicks" | "calls" | "directions" | "bookings";

export type PerfTotals = Record<PerfMetricKey, number | null>;

export type PerformanceView = {
  fetchedAt: string;
  range: { start: string; end: string; previous: { start: string; end: string } | null };
  totals: PerfTotals;
  previous: PerfTotals | null;
  series: ({ date: string } & PerfTotals)[];
  devices: { desktop: number; mobile: number } | null;
  platforms: { search: number; maps: number } | null;
  keywords: { keyword: string; value: number | null; threshold: number | null }[];
  keywordMonths: { start: string; end: string } | null;
  latestDate: string | null;
};

export type GbpRecommendation = {
  id: string;
  kind: "issue" | "opportunity";
  title: string;
  body: string;
  action: { label: string; target: GbpTarget } | null;
};

export type SuggestedPhotoUpdate = { projectId: string; projectTitle: string; place: string | null; count: number; mediaIds: string[] };

/** Public portfolio facts a post template may use. */
export type PostableProject = { projectId: string; title: string; category: string; description: string; place: string | null; publishedAt: string; photoIds: string[] };
