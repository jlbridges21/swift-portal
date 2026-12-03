/**
 * Google URL Inspection results → plain-language status. Pure (unit-tested).
 * Distinct Google states stay distinct (an alternate canonical is not a robots.txt block), and a
 * specific reason is only given when Google's response contains it.
 */

export type InspectionStatusKey =
  | "indexed"
  | "alternate_canonical"
  | "discovered_not_indexed"
  | "crawled_not_indexed"
  | "unknown_to_google"
  | "blocked_robots"
  | "noindex"
  | "fetch_error"
  | "not_indexed"
  | "not_inspected"
  | "pending"
  | "unavailable";

export type InspectionTone = "good" | "info" | "warn" | "issue" | "muted";

export type InspectionFields = {
  verdict?: string | null;
  coverage_state?: string | null;
  indexing_state?: string | null;
  robots_txt_state?: string | null;
  page_fetch_state?: string | null;
  google_canonical?: string | null;
  user_canonical?: string | null;
};

export const INSPECTION_LABEL: Record<InspectionStatusKey, string> = {
  indexed: "Indexed on Google",
  alternate_canonical: "Alternate canonical selected",
  discovered_not_indexed: "Discovered, not indexed yet",
  crawled_not_indexed: "Crawled, not indexed yet",
  unknown_to_google: "Not discovered by Google yet",
  blocked_robots: "Blocked by robots.txt",
  noindex: "Noindex directive",
  fetch_error: "Page fetch problem",
  not_indexed: "Not indexed",
  not_inspected: "Not inspected yet",
  pending: "Inspection pending",
  unavailable: "Inspection unavailable",
};

export const INSPECTION_TONE: Record<InspectionStatusKey, InspectionTone> = {
  indexed: "good",
  alternate_canonical: "warn",
  discovered_not_indexed: "info",
  crawled_not_indexed: "info",
  unknown_to_google: "info",
  blocked_robots: "issue",
  noindex: "issue",
  fetch_error: "issue",
  not_indexed: "warn",
  not_inspected: "muted",
  pending: "muted",
  unavailable: "muted",
};

const FETCH_TEXT: Record<string, string> = {
  SOFT_404: "Google thought this page looked like an empty or missing page (soft 404).",
  NOT_FOUND: "Google got a “not found” (404) response for this page.",
  SERVER_ERROR: "Google got a server error when it last tried to fetch this page.",
  REDIRECT_ERROR: "Google ran into a redirect problem when fetching this page.",
  ACCESS_DENIED: "Google was asked to sign in (401) when fetching this page.",
  ACCESS_FORBIDDEN: "Google was refused access (403) when fetching this page.",
  BLOCKED_4XX: "Google got a 4xx error when fetching this page.",
  INTERNAL_CRAWL_ERROR: "Google had an internal problem crawling this page.",
  INVALID_URL: "Google reported the address as invalid.",
  BLOCKED_ROBOTS_TXT: "robots.txt blocked Google from fetching this page.",
};

function normUrl(u: string | null | undefined): string {
  return (u ?? "").trim().replace(/\/+$/, "").toLowerCase();
}

export function classifyInspection(f: InspectionFields): { key: InspectionStatusKey; explanation: string } {
  const coverage = f.coverage_state ?? "";
  const fetch = f.page_fetch_state ?? "";
  if (f.robots_txt_state === "DISALLOWED" || fetch === "BLOCKED_ROBOTS_TXT") {
    return { key: "blocked_robots", explanation: "Google reports that robots.txt blocks this page, so it can’t be crawled." };
  }
  if (f.indexing_state === "BLOCKED_BY_META_TAG" || f.indexing_state === "BLOCKED_BY_HTTP_HEADER") {
    return {
      key: "noindex",
      explanation: f.indexing_state === "BLOCKED_BY_META_TAG" ? "Google found a “noindex” tag on this page when it was last crawled." : "Google found a “noindex” header on this page when it was last crawled.",
    };
  }
  if (fetch && fetch !== "SUCCESSFUL" && fetch !== "PAGE_FETCH_STATE_UNSPECIFIED") {
    return { key: "fetch_error", explanation: FETCH_TEXT[fetch] ?? "Google reported a problem fetching this page." };
  }
  if (f.verdict === "PASS") {
    return { key: "indexed", explanation: "Google reports this page is in its index. That doesn’t guarantee it ranks for any search." };
  }
  if (/duplicate|alternate page with proper canonical/i.test(coverage) || (f.google_canonical && f.user_canonical && normUrl(f.google_canonical) !== normUrl(f.user_canonical))) {
    return { key: "alternate_canonical", explanation: "Google chose a different address as the main version of this page." };
  }
  if (/discovered\s*-\s*currently not indexed/i.test(coverage)) {
    return { key: "discovered_not_indexed", explanation: "Google knows about this page but hasn’t crawled it yet. This is common for new or recently changed pages." };
  }
  if (/crawled\s*-\s*currently not indexed/i.test(coverage)) {
    return { key: "crawled_not_indexed", explanation: "Google crawled this page but chose not to index it for now. Unique, useful local content can help." };
  }
  if (/unknown to google/i.test(coverage)) {
    return { key: "unknown_to_google", explanation: "Google hasn’t discovered this page yet. Your sitemap lets Google find it." };
  }
  if (f.verdict === "FAIL" || f.verdict === "NEUTRAL" || f.verdict === "PARTIAL") {
    return { key: "not_indexed", explanation: coverage ? `Google reports: “${coverage.slice(0, 160)}”.` : "Google reports this page isn’t indexed." };
  }
  return { key: "unavailable", explanation: "Google didn’t return a clear indexing result." };
}

/** Days until the next automatic inspection of a page in this state. */
export function nextInspectionDays(key: InspectionStatusKey): number {
  switch (key) {
    case "indexed":
      return 21;
    case "blocked_robots":
    case "noindex":
    case "fetch_error":
    case "alternate_canonical":
    case "not_indexed":
      return 7;
    case "discovered_not_indexed":
    case "crawled_not_indexed":
    case "unknown_to_google":
      return 5;
    default:
      return 3;
  }
}

export function isIssue(key: InspectionStatusKey): boolean {
  return INSPECTION_TONE[key] === "issue";
}

/**
 * Plain-language status for the Pages table. Keeps real problems separate from normal waiting:
 * a new page Google hasn't indexed yet is "Awaiting Google", not an error. The exact Google
 * classification stays available in page details (INSPECTION_LABEL + explanation).
 */
export type SimpleGoogleStatus = "indexed" | "awaiting" | "not_checked" | "attention" | "unavailable";

export const SIMPLE_STATUS_META: Record<SimpleGoogleStatus, { label: string; tone: "good" | "info" | "muted" | "warn" | "issue" }> = {
  indexed: { label: "Indexed on Google", tone: "good" },
  awaiting: { label: "Awaiting Google", tone: "info" },
  not_checked: { label: "Not checked yet", tone: "muted" },
  attention: { label: "Needs attention", tone: "warn" },
  unavailable: { label: "Status unavailable", tone: "muted" },
};

export function simpleGoogleStatus(key: InspectionStatusKey): SimpleGoogleStatus {
  switch (key) {
    case "indexed":
      return "indexed";
    case "discovered_not_indexed":
    case "crawled_not_indexed":
    case "unknown_to_google":
    case "not_indexed":
      return "awaiting";
    case "alternate_canonical":
    case "blocked_robots":
    case "noindex":
    case "fetch_error":
      return "attention";
    case "not_inspected":
    case "pending":
      return "not_checked";
    default:
      return "unavailable";
  }
}
