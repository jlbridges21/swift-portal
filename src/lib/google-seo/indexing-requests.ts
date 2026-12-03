/**
 * Indexing requests and IndexNow status for Sites → SEO & Visibility (pure; no I/O).
 */
import { classifyInspection } from "@/lib/google-seo/inspection-status";
import type { InspectionRow } from "@/lib/google-seo/inspection";
import type { DiscoveryStatus } from "@/lib/website/discovery/store";
import type { IndexNowView } from "@/lib/google-seo/types";

/**
 * A marked request stays visible until Google reports the page indexed after it (then it has done
 * its job) or it is 60 days old.
 */
export function requestedView(at: string | undefined, r: InspectionRow | undefined, now = Date.now()): string | null {
  if (!at) return null;
  const t = Date.parse(at);
  if (!Number.isFinite(t) || t < now - 60 * 86_400_000) return null;
  if (r?.inspected_at && Date.parse(r.inspected_at) > t && classifyInspection(r).key === "indexed") return null;
  return at;
}

export const REQUEST_ALL_COOLDOWN_HOURS = 24;

export function requestAllView(lastAt: string | null, now = Date.now()): { lastAt: string | null; nextAt: string | null } {
  const next = lastAt ? Date.parse(lastAt) + REQUEST_ALL_COOLDOWN_HOURS * 3600_000 : 0;
  return { lastAt, nextAt: next > now ? new Date(next).toISOString() : null };
}

export function indexNowView(s: DiscoveryStatus, published: boolean): IndexNowView {
  const base = { lastSubmittedAt: s.lastSubmittedAt, pendingCount: s.pendingCount, urlCount: s.urlCount, nextAttemptAt: s.nextAttemptAt };
  if (!s.available) return { state: "unavailable", ...base };
  if (!published || s.lastStatus === "not_live") return { state: "not_live", ...base };
  if (s.lastStatus === "rate_limited" || s.lastStatus === "retrying") return { state: "retrying", ...base };
  if (s.lastStatus === "key_error" || s.lastStatus === "config_error" || s.lastStatus === "error") return { state: "problem", ...base };
  if (!s.lastSubmittedAt) return { state: "starting", ...base };
  if (s.pendingCount > 0 || s.dirty) return { state: "queued", ...base };
  return { state: "active", ...base };
}
