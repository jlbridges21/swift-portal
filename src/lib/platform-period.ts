/**
 * The console's shared reporting period, read from the URL: ?period=30d (default) | 7d | 90d |
 * mtd | qtd | ytd | 12m | all | custom (&from=YYYY-MM-DD&to=YYYY-MM-DD). Each period also has the
 * previous period of the same length, for "vs prior" comparisons. Pure, server- and client-safe.
 */
import { PLATFORM_TZ } from "@/lib/platform-time";

export type PeriodKey = "7d" | "30d" | "90d" | "mtd" | "qtd" | "ytd" | "12m" | "all" | "custom";

export const PERIOD_PRESETS: { key: Exclude<PeriodKey, "custom">; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "90d", label: "Last 90 days" },
  { key: "mtd", label: "This month" },
  { key: "qtd", label: "This quarter" },
  { key: "ytd", label: "This year" },
  { key: "12m", label: "Last 12 months" },
  { key: "all", label: "All time" },
];

export type ConsolePeriod = {
  key: PeriodKey;
  label: string;
  /** Inclusive start (UTC instant at the start of the day in the console zone); null for all time. */
  from: Date | null;
  /** Exclusive end. */
  to: Date;
  /** The same-length period just before; null for all time. */
  prevFrom: Date | null;
  prevTo: Date | null;
  /** YYYY-MM-DD strings for inputs and links. */
  fromDay: string | null;
  toDay: string;
};

const DAY = 86_400_000;

/** Midnight in the console zone for the calendar day containing `d`, as a UTC instant. */
function startOfZoneDay(d: Date): Date {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: PLATFORM_TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(d);
  const n = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const sinceMidnight = ((n("hour") * 60 + n("minute")) * 60 + n("second")) * 1000 + d.getUTCMilliseconds();
  return new Date(d.getTime() - sinceMidnight);
}

function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: PLATFORM_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

function parseDay(s: string | undefined | null): Date | null {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  // Noon UTC on that date, then snap to the console zone's midnight.
  return startOfZoneDay(new Date(`${s}T12:00:00Z`));
}

export function parsePeriod(params: { period?: string | string[]; from?: string | string[]; to?: string | string[] }, now = new Date(), fallback: PeriodKey = "30d"): ConsolePeriod {
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const raw = first(params.period) as PeriodKey | undefined;
  const key: PeriodKey = raw && (raw === "custom" || PERIOD_PRESETS.some((p) => p.key === raw)) ? raw : fallback;
  const todayStart = startOfZoneDay(now);
  const tomorrow = new Date(todayStart.getTime() + DAY);
  let from: Date | null;
  let to: Date = tomorrow;

  const zoneYMD = new Intl.DateTimeFormat("en-CA", { timeZone: PLATFORM_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now).split("-").map(Number);
  const [y, m] = zoneYMD;
  const ymd = (yy: number, mm: number) => parseDay(`${yy}-${String(mm).padStart(2, "0")}-01`)!;

  switch (key) {
    case "7d":
      from = new Date(tomorrow.getTime() - 7 * DAY);
      break;
    case "90d":
      from = new Date(tomorrow.getTime() - 90 * DAY);
      break;
    case "mtd":
      from = ymd(y, m);
      break;
    case "qtd":
      from = ymd(y, Math.floor((m - 1) / 3) * 3 + 1);
      break;
    case "ytd":
      from = ymd(y, 1);
      break;
    case "12m":
      from = ymd(m === 12 ? y : y - 1, m === 12 ? 1 : m + 1);
      break;
    case "all":
      from = null;
      break;
    case "custom": {
      const f = parseDay(first(params.from));
      const t = parseDay(first(params.to));
      from = f ?? new Date(tomorrow.getTime() - 30 * DAY);
      to = t ? new Date(t.getTime() + DAY) : tomorrow;
      if (to <= from) to = new Date(from.getTime() + DAY);
      break;
    }
    default:
      from = new Date(tomorrow.getTime() - 30 * DAY);
  }

  const len = from ? to.getTime() - from.getTime() : 0;
  const prevTo = from;
  const prevFrom = from ? new Date(from.getTime() - len) : null;
  const preset = PERIOD_PRESETS.find((p) => p.key === key);
  const label = preset?.label ?? `${from ? dayKey(from) : "Start"} to ${dayKey(new Date(to.getTime() - DAY))}`;
  return { key, label, from, to, prevFrom, prevTo, fromDay: from ? dayKey(from) : null, toDay: dayKey(new Date(to.getTime() - DAY)) };
}

/** Is an ISO instant inside [from, to)? */
export function inPeriod(iso: string | null | undefined, from: Date | null, to: Date): boolean {
  if (!iso) return false;
  const t = new Date(iso).getTime();
  return Number.isFinite(t) && (!from || t >= from.getTime()) && t < to.getTime();
}

/** Query string for a period (to build links that keep it). */
export function periodQuery(p: Pick<ConsolePeriod, "key" | "fromDay" | "toDay">): string {
  const q = new URLSearchParams({ period: p.key });
  if (p.key === "custom") {
    if (p.fromDay) q.set("from", p.fromDay);
    q.set("to", p.toDay);
  }
  return q.toString();
}
