/**
 * Dates and times for the super-admin console, always in one fixed time zone.
 *
 * Why: console pages render on the server (UTC) and again in the browser. Formatting with the
 * runtime's own zone printed different text on each side and threw React hydration error #418.
 * Every console date goes through these helpers so both sides print the same thing.
 */

/** The owner's zone (Gulf Coast). Change here to move the whole console. */
export const PLATFORM_TZ = "America/Chicago";

type DateInput = string | number | Date | null | undefined;

function toDate(value: DateInput): Date | null {
  if (value == null || value === "") return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isFinite(d.getTime()) ? d : null;
}

/** "Dec 4, 2026" */
export function consoleDate(value: DateInput, fallback = "—"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: PLATFORM_TZ }).format(d);
}

/** "Dec 4, 2026, 3:42 PM" */
export function consoleDateTime(value: DateInput, fallback = "—"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: PLATFORM_TZ,
  }).format(d);
}

/** "3:42 PM" */
export function consoleTime(value: DateInput, fallback = "—"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: PLATFORM_TZ }).format(d);
}

/** "Thu, Dec 3" (chart tooltips, drill-down titles). */
export function consoleDay(value: DateInput, fallback = "—"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: PLATFORM_TZ }).format(d);
}

/** YYYY-MM-DD of the instant in the console zone (for grouping by day and URL filters). */
export function consoleDayKey(value: DateInput): string | null {
  const d = toDate(value);
  if (!d) return null;
  const parts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: PLATFORM_TZ }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/**
 * "2 hours ago", "in 3 days". Pass `now` from the server (and the same value to the client) when
 * the text is rendered in a client component, so both sides agree; otherwise render it on the server.
 */
export function consoleRelative(value: DateInput, now: number = Date.now()): string {
  const d = toDate(value);
  if (!d) return "—";
  const diff = d.getTime() - now;
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });
  const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
  if (abs < MIN) return "just now";
  if (abs < HOUR) return rtf.format(Math.round(diff / MIN), "minute");
  if (abs < DAY) return rtf.format(Math.round(diff / HOUR), "hour");
  if (abs < 30 * DAY) return rtf.format(Math.round(diff / DAY), "day");
  if (abs < 365 * DAY) return rtf.format(Math.round(diff / (30 * DAY)), "month");
  return rtf.format(Math.round(diff / (365 * DAY)), "year");
}

/** Whole days from now until `value` (rounded down, never negative). */
export function consoleDaysUntil(value: DateInput, now: number = Date.now()): number | null {
  const d = toDate(value);
  if (!d) return null;
  return Math.max(0, Math.floor((d.getTime() - now) / 86_400_000));
}
