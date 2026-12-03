/**
 * Search Console date ranges. Google reports by Pacific Time calendar day, final data lags ~2–3
 * days, and history goes back ~16 months. Ranges always END on the latest day Google has final
 * data for, so missing recent days are never shown as zero activity. Pure (unit-tested).
 */

export type RangePreset = "7d" | "28d" | "90d" | "6m" | "12m";
export const RANGE_PRESETS: { key: RangePreset; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "28d", label: "Last 28 days" },
  { key: "90d", label: "Last 90 days" },
  { key: "6m", label: "Last 6 months" },
  { key: "12m", label: "Last 12 months" },
];
export const DEFAULT_RANGE: RangePreset = "28d";

export type DateRange = { start: string; end: string; days: number; label: string };
export type RangePair = { current: DateRange; previous: DateRange | null; preset: RangePreset | "custom" };

const DAY = 86_400_000;
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function isIsoDay(s: unknown): s is string {
  if (typeof s !== "string" || !ISO.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}

export function daysBetweenInclusive(start: string, end: string): number {
  return Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / DAY) + 1;
}

export function addMonths(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d.getUTCDate(), lastDay));
  return target.toISOString().slice(0, 10);
}

/** Today in Pacific Time (Search Console's reporting day). */
export function pacificToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** Earliest date Search Console still has (16 months back from the latest day). */
export function earliestAvailable(latest: string): string {
  return addDays(addMonths(latest, -16), 1);
}

/** Fallback for the latest final day before the first sync has measured it. */
export function assumedLatest(now = new Date()): string {
  return addDays(pacificToday(now), -3);
}

function previousOf(current: DateRange, latest: string): DateRange | null {
  const end = addDays(current.start, -1);
  const start = addDays(end, -(current.days - 1));
  if (start < earliestAvailable(latest)) return null;
  return { start, end, days: current.days, label: "Previous period" };
}

export function resolveRange(input: { preset?: string | null; start?: string | null; end?: string | null }, latest: string): RangePair | { error: string } {
  const earliest = earliestAvailable(latest);
  if (input.preset === "custom" || (!input.preset && (input.start || input.end))) {
    if (!isIsoDay(input.start) || !isIsoDay(input.end)) return { error: "Choose a start and end date." };
    let start = input.start;
    let end = input.end;
    if (start > end) return { error: "The start date must be before the end date." };
    if (end > latest) end = latest;
    if (start < earliest) start = earliest;
    if (start > end) return { error: "Google has no data for those dates yet." };
    const current = { start, end, days: daysBetweenInclusive(start, end), label: `${start} – ${end}` };
    return { current, previous: previousOf(current, latest), preset: "custom" };
  }
  const preset = (RANGE_PRESETS.find((p) => p.key === input.preset)?.key ?? DEFAULT_RANGE) as RangePreset;
  const end = latest;
  let start: string;
  switch (preset) {
    case "7d":
      start = addDays(end, -6);
      break;
    case "90d":
      start = addDays(end, -89);
      break;
    case "6m":
      start = addDays(addMonths(end, -6), 1);
      break;
    case "12m":
      start = addDays(addMonths(end, -12), 1);
      break;
    default:
      start = addDays(end, -27);
  }
  if (start < earliest) start = earliest;
  const current = { start, end, days: daysBetweenInclusive(start, end), label: RANGE_PRESETS.find((p) => p.key === preset)!.label };
  return { current, previous: previousOf(current, latest), preset };
}

export function formatDay(day: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
}
