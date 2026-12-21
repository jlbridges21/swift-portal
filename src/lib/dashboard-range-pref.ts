import { addDays, DASHBOARD_ANALYTICS_MAX_DAYS, dayCount, isIsoDay, type AnalyticsRange } from "@/lib/dashboard-analytics";

/**
 * The dashboard remembers the last date range the user picked (per browser) in a cookie, so the
 * server renders that range on the next visit instead of snapping back to Last 30 days.
 *
 * Preset ranges ("Last 12 months") are stored as a rolling length (`d365`) so they keep ending
 * today; a custom range is stored as fixed days (`2026-01-01_2026-03-31`).
 */
export const DASHBOARD_RANGE_COOKIE = "sp-dash-range";

const ROLLING_RE = /^d(\d{1,4})$/;

/** Cookie value for a range; a range ending today is saved as rolling. */
export function encodeDashboardRange(range: AnalyticsRange, today: string): string {
  if (range.to === today) return `d${dayCount(range.from, range.to)}`;
  return `${range.from}_${range.to}`;
}

/** Saved range resolved against today, or null when missing/invalid. */
export function decodeDashboardRange(value: string | null | undefined, today: string): AnalyticsRange | null {
  if (!value) return null;
  const raw = decodeURIComponent(value).trim();
  const rolling = ROLLING_RE.exec(raw);
  if (rolling) {
    const days = Number(rolling[1]);
    if (!Number.isFinite(days) || days < 1 || days > DASHBOARD_ANALYTICS_MAX_DAYS) return null;
    return { from: addDays(today, -(days - 1)), to: today };
  }
  const [from, to] = raw.split("_");
  if (!isIsoDay(from) || !isIsoDay(to) || from > to || to > today) return null;
  if (dayCount(from, to) > DASHBOARD_ANALYTICS_MAX_DAYS) return null;
  return { from, to };
}

/** Browser only: remember the picked range for a year. */
export function saveDashboardRange(range: AnalyticsRange, today: string): void {
  if (typeof document === "undefined") return;
  const value = encodeURIComponent(encodeDashboardRange(range, today));
  document.cookie = `${DASHBOARD_RANGE_COOKIE}=${value}; path=/admin; max-age=31536000; samesite=lax`;
}
