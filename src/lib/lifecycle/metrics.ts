/**
 * The five lifecycle metrics for /platform/growth, computed from source tables so they cover
 * history from before the automation existed:
 *
 *   businesses, business_billing_journey, billing_conversion_events, email_events, projects
 *   (delivery fallback), lifecycle_milestones and referral_rewards (v150; empty until applied).
 *
 * Read-only. Comped, demo and placeholder accounts are left out the same way the analytics pages
 * do (internalBusinessIds + ANALYTICS_EXCLUDED_BUSINESS_IDS, self-serve sign-ups only).
 */
import { createServiceClient } from "@/lib/supabase/server";
import { excludedBusinessIds, includeTestModePayments, internalBusinessIds } from "@/lib/analytics/report-data";
import { consoleDayKey } from "@/lib/platform-time";
import type { BusinessRec } from "@/lib/analytics/aggregate";

const DAY = 86_400_000;
const GRACE = 3 * DAY;
const PAGE = 1000;

export type LifecycleMetricKey = "trial_to_paid" | "first_gallery_7d" | "won_back" | "monthly_to_annual" | "referral_trials";

export type MetricDefinition = {
  key: LifecycleMetricKey;
  label: string;
  short: string;
  /** Target band as rates (0..1). */
  target: { low: number; high: number | null };
  targetLabel: string;
  numerator: string;
  denominator: string;
  definition: string;
};

export const LIFECYCLE_METRICS: MetricDefinition[] = [
  {
    key: "trial_to_paid",
    label: "Trial to paid",
    short: "Trials that paid",
    target: { low: 0.55, high: 0.6 },
    targetLabel: "55 to 60%",
    numerator: "Paid",
    denominator: "Trials ended",
    definition:
      "Trials whose trial ended in the period, and how many paid by trial end + 3 days. Trials that ended in the last 3 days and haven't paid yet are left out until their grace window closes.",
  },
  {
    key: "first_gallery_7d",
    label: "First gallery within 7 days",
    short: "Delivered in week one",
    target: { low: 0.7, high: null },
    targetLabel: "70%",
    numerator: "Delivered",
    denominator: "Trials started",
    definition:
      "Trials started in the period that delivered a first gallery within 7 days of signing up. A delivery is the first delivery email sent to a client (email_events), or else the first project marked delivered. Trials younger than 7 days that haven't delivered yet are left out.",
  },
  {
    key: "won_back",
    label: "Expired trials won back",
    short: "Paid after expiry",
    target: { low: 0.1, high: 0.15 },
    targetLabel: "10 to 15%",
    numerator: "Won back",
    denominator: "Expired (90 days)",
    definition:
      "Expired trials (no payment by trial end + 3 days) that paid for the first time in the period, over the trials that expired in the 90 days up to the period's end.",
  },
  {
    key: "monthly_to_annual",
    label: "Monthly to annual",
    short: "Switched to annual",
    target: { low: 0.2, high: 0.3 },
    targetLabel: "20 to 30%",
    numerator: "Switched",
    denominator: "Monthly payers",
    definition:
      "Businesses whose first annual payment came after a monthly one, with that annual payment in the period, over the businesses that paid monthly in the period or the 35 days before it.",
  },
  {
    key: "referral_trials",
    label: "New trials from customer referrals",
    short: "Referred trials",
    target: { low: 0.15, high: 0.2 },
    targetLabel: "15 to 20%",
    numerator: "Referred",
    denominator: "Trials started",
    definition:
      "Trials started in the period that signed up through a customer's referral link or gallery footer, over all trials started in the period. Partner referrals don't count here.",
  },
];

/* ---------------------------------------------------------------- source data */

type Subject = {
  id: string;
  name: string;
  createdAt: number;
  isTrial: boolean;
  trialStart: number;
  trialEnd: number | null;
  firstPaid: number | null;
  firstDelivery: number | null;
  /** First annual payment after a monthly one. */
  switchedToAnnual: number | null;
  /** Monthly payment instants. */
  monthlyPayments: number[];
  referred: boolean;
  referredAt: number | null;
};

export type MetricsData = { subjects: Subject[]; notes: string[]; loadedAt: number };

type PgError = { code?: string; message?: string } | null;
const missing = (e: PgError) => !!e && (e.code === "42P01" || e.code === "PGRST205" || e.code === "42703" || /does not exist|schema cache/i.test(e.message ?? ""));

async function paged<T>(label: string, notes: string[], build: (a: number, b: number) => PromiseLike<{ data: unknown[] | null; error: PgError }>, cap = 100_000): Promise<T[]> {
  const rows: T[] = [];
  try {
    for (let a = 0; a < cap; a += PAGE) {
      const { data, error } = await build(a, a + PAGE - 1);
      if (error) {
        if (!missing(error)) notes.push(`${label}: ${error.message}`);
        return rows;
      }
      const batch = (data ?? []) as T[];
      rows.push(...batch);
      if (batch.length < PAGE) return rows;
    }
    notes.push(`${label}: only the first ${cap.toLocaleString("en-US")} rows were read.`);
  } catch (err) {
    notes.push(`${label}: ${err instanceof Error ? err.message : String(err)}`);
  }
  return rows;
}

const ts = (v: string | null | undefined): number | null => {
  if (!v) return null;
  const t = Date.parse(v);
  return Number.isFinite(t) ? t : null;
};
const earliest = (map: Map<string, number>, id: string, t: number | null) => {
  if (t == null) return;
  const cur = map.get(id);
  if (cur == null || t < cur) map.set(id, t);
};

const PAID_EVENTS = ["subscription_payment_succeeded", "trial_converted_to_paid", "immediate_subscription_activated"];

export async function loadMetricsData(now = new Date()): Promise<MetricsData> {
  const notes: string[] = [];
  const db = await createServiceClient();

  type Biz = BusinessRec;
  type Journey = { business_id: string; signup_path: string | null; trial_started_at: string | null };
  type Billing = { business_id: string | null; event_type: string; properties: Record<string, unknown> | null; occurred_at: string };
  type Sent = { business_id: string | null; occurred_at: string };
  type Project = { business_id: string | null; delivery_date: string | null };
  type Milestone = { business_id: string; kind: string; occurred_at: string };
  type Reward = { referred_business_id: string; created_at: string };
  type Referred = { id: string; referred_by_business_id: string | null; created_at: string };

  const [businesses, journeys, billing, sent, projects, milestones, rewards, referredCol] = await Promise.all([
    paged<Biz>("Businesses", notes, (a, b) =>
      db
        .from("businesses")
        .select("id, name, slug, created_at, created_via, trial_ends_at, subscription_status, is_protected, deleted_at, comped_until, comped_reason, referred_by_partner_id")
        .eq("created_via", "signup")
        .order("created_at", { ascending: true })
        .range(a, b)
    ),
    paged<Journey>("Billing journey", notes, (a, b) => db.from("business_billing_journey").select("business_id, signup_path, trial_started_at").range(a, b)),
    paged<Billing>("Billing events", notes, (a, b) => {
      let q = db.from("billing_conversion_events").select("business_id, event_type, properties, occurred_at").in("event_type", PAID_EVENTS);
      if (!includeTestModePayments()) q = q.or("stripe_mode.is.null,stripe_mode.neq.test");
      return q.order("occurred_at", { ascending: true }).range(a, b);
    }),
    paged<Sent>("Delivery emails", notes, (a, b) =>
      db
        .from("email_events")
        .select("business_id, occurred_at")
        .eq("event_type", "sent")
        .in("email_type", ["deliverables_uploaded", "project_delivery"])
        .order("occurred_at", { ascending: true })
        .range(a, b)
    ),
    paged<Project>("Delivered projects", notes, (a, b) =>
      db.from("projects").select("business_id, delivery_date").eq("status", "delivered").not("delivery_date", "is", null).range(a, b)
    ),
    paged<Milestone>("Milestones", notes, (a, b) => db.from("lifecycle_milestones").select("business_id, kind, occurred_at").range(a, b)),
    paged<Reward>("Referral rewards", notes, (a, b) => db.from("referral_rewards").select("referred_business_id, created_at").neq("status", "void").range(a, b)),
    paged<Referred>("Referred businesses", notes, (a, b) =>
      db.from("businesses").select("id, referred_by_business_id, created_at").not("referred_by_business_id", "is", null).range(a, b)
    ),
  ]);

  // Same population as the analytics pages: self-serve sign-ups, not protected, not deleted,
  // not excluded by env, and not comped / demo / placeholder.
  const excluded = excludedBusinessIds();
  for (const id of internalBusinessIds(businesses, now)) excluded.add(id);
  const population = businesses.filter((b) => b.created_via === "signup" && !b.is_protected && !b.deleted_at && !excluded.has(b.id));

  const journeyById = new Map(journeys.map((j) => [j.business_id, j]));
  const firstPaid = new Map<string, number>();
  const firstDelivery = new Map<string, number>();
  const switched = new Map<string, number>();
  const monthly = new Map<string, number[]>();
  const sawMonthly = new Map<string, number>();
  const milestoneTrialStart = new Map<string, number>();
  const referredAt = new Map<string, number>();

  for (const e of billing) {
    if (!e.business_id) continue;
    const t = ts(e.occurred_at);
    if (t == null) continue;
    earliest(firstPaid, e.business_id, t);
    if (e.event_type !== "subscription_payment_succeeded") continue;
    const interval = typeof e.properties?.interval === "string" ? e.properties.interval : null;
    if (interval === "monthly" || interval === "month") {
      const list = monthly.get(e.business_id) ?? [];
      list.push(t);
      monthly.set(e.business_id, list);
      earliest(sawMonthly, e.business_id, t);
    } else if ((interval === "annual" || interval === "year") && sawMonthly.has(e.business_id) && !switched.has(e.business_id)) {
      switched.set(e.business_id, t);
    }
  }
  for (const s of sent) if (s.business_id) earliest(firstDelivery, s.business_id, ts(s.occurred_at));
  for (const p of projects) {
    // delivery_date is a DATE; noon UTC keeps it on the same calendar day in Central time.
    if (p.business_id && p.delivery_date && !firstDelivery.has(p.business_id)) earliest(firstDelivery, p.business_id, ts(`${p.delivery_date.slice(0, 10)}T12:00:00Z`));
  }
  for (const m of milestones) {
    const t = ts(m.occurred_at);
    if (m.kind === "first_paid") earliest(firstPaid, m.business_id, t);
    else if (m.kind === "first_delivery") earliest(firstDelivery, m.business_id, t);
    else if (m.kind === "switched_to_annual") earliest(switched, m.business_id, t);
    else if (m.kind === "trial_started") earliest(milestoneTrialStart, m.business_id, t);
    else if (m.kind === "referred_signup") earliest(referredAt, m.business_id, t);
  }
  for (const r of rewards) earliest(referredAt, r.referred_business_id, ts(r.created_at));
  for (const r of referredCol) earliest(referredAt, r.id, ts(r.created_at));

  const subjects: Subject[] = population.map((b) => {
    const j = journeyById.get(b.id);
    const createdAt = ts(b.created_at) ?? 0;
    const trialStart = ts(j?.trial_started_at) ?? milestoneTrialStart.get(b.id) ?? createdAt;
    const trialEnd = ts(b.trial_ends_at);
    const paid = firstPaid.get(b.id) ?? null;
    // A trial: has a trial end (or chose the trial path), and didn't pay up front at signup.
    const isTrial = (trialEnd != null || j?.signup_path === "trial") && j?.signup_path !== "subscribe";
    return {
      id: b.id,
      name: b.name,
      createdAt,
      isTrial,
      trialStart,
      trialEnd: trialEnd ?? (isTrial ? trialStart + 14 * DAY : null),
      firstPaid: paid,
      firstDelivery: firstDelivery.get(b.id) ?? null,
      switchedToAnnual: switched.get(b.id) ?? null,
      monthlyPayments: monthly.get(b.id) ?? [],
      referred: referredAt.has(b.id),
      referredAt: referredAt.get(b.id) ?? null,
    };
  });

  return { subjects, notes, loadedAt: now.getTime() };
}

/* ---------------------------------------------------------------- computation */

export type MetricRowOutcome = "yes" | "no";
export type MetricRow = { id: string; name: string; start: string | null; end: string | null; outcome: MetricRowOutcome; note: string };
export type MetricResult = { num: number; den: number; rate: number | null; rows: MetricRow[] };

const iso = (t: number | null) => (t == null ? null : new Date(t).toISOString());
const within = (t: number | null, from: number, to: number) => t != null && t >= from && t < to;

/** One metric over [from, to). `from` null = all time. */
export function computeMetric(key: LifecycleMetricKey, data: MetricsData, fromDate: Date | null, toDate: Date, now = data.loadedAt): MetricResult {
  const from = fromDate ? fromDate.getTime() : -Infinity;
  const to = toDate.getTime();
  const rows: MetricRow[] = [];
  let num = 0;
  let den = 0;
  const add = (s: Subject, ok: boolean, start: number | null, end: number | null, note: string, countDen = true) => {
    if (countDen) den += 1;
    if (ok) num += 1;
    rows.push({ id: s.id, name: s.name, start: iso(start), end: iso(end), outcome: ok ? "yes" : "no", note });
  };

  for (const s of data.subjects) {
    switch (key) {
      case "trial_to_paid": {
        if (!s.isTrial || s.trialEnd == null || !within(s.trialEnd, from, to) || s.trialEnd > now) break;
        const ok = s.firstPaid != null && s.firstPaid <= s.trialEnd + GRACE;
        if (!ok && s.trialEnd + GRACE > now) break; // still in the grace window
        add(s, ok, s.trialEnd, s.firstPaid, ok ? "Paid" : s.firstPaid ? "Paid later" : "Not paid");
        break;
      }
      case "first_gallery_7d": {
        if (!s.isTrial || !within(s.trialStart, from, to)) break;
        const ok = s.firstDelivery != null && s.firstDelivery - s.trialStart <= 7 * DAY;
        if (!ok && s.trialStart + 7 * DAY > now) break; // week one not over yet
        add(s, ok, s.trialStart, s.firstDelivery, ok ? "Delivered in week one" : s.firstDelivery ? "Delivered later" : "No delivery yet");
        break;
      }
      case "won_back": {
        if (!s.isTrial || s.trialEnd == null) break;
        const expiry = s.trialEnd + GRACE;
        const expired = expiry <= now && !(s.firstPaid != null && s.firstPaid <= expiry);
        if (!expired) break;
        const wonBack = s.firstPaid != null && s.firstPaid > expiry && within(s.firstPaid, from, to);
        const denFrom = fromDate ? to - 90 * DAY : -Infinity;
        const inDen = within(expiry, denFrom, to);
        if (!inDen && !wonBack) break;
        add(s, wonBack, s.trialEnd, s.firstPaid, wonBack ? "Won back" : "Expired", inDen);
        break;
      }
      case "monthly_to_annual": {
        const switchedIn = within(s.switchedToAnnual, from, to);
        const payerFrom = fromDate ? from - 35 * DAY : -Infinity;
        const monthlyPayer = s.monthlyPayments.some((t) => t >= payerFrom && t < to);
        if (!monthlyPayer && !switchedIn) break;
        const last = s.monthlyPayments.filter((t) => t < to).pop() ?? null;
        add(s, switchedIn, last, s.switchedToAnnual, switchedIn ? "Switched to annual" : "Monthly");
        break;
      }
      case "referral_trials": {
        if (!s.isTrial || !within(s.trialStart, from, to)) break;
        add(s, s.referred, s.trialStart, s.referredAt, s.referred ? "Customer referral" : "Other");
        break;
      }
    }
  }
  rows.sort((a, b) => (a.outcome === b.outcome ? ((b.start ?? "") < (a.start ?? "") ? -1 : 1) : a.outcome === "yes" ? -1 : 1));
  return { num, den, rate: den ? num / den : null, rows };
}

/* ---------------------------------------------------------------- weekly trend */

/** Midnight in America/Chicago for a YYYY-MM-DD day, as a UTC instant. */
function zoneMidnight(day: string): number {
  const noon = new Date(`${day}T12:00:00Z`);
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(noon);
  const n = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return noon.getTime() - (n("hour") * 60 + n("minute")) * 60_000;
}

function mondayKey(t: number): string {
  const key = consoleDayKey(t)!;
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const back = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - back);
  return date.toISOString().slice(0, 10);
}

export type WeeklyPoint = { week: string; num: number; den: number; rate: number | null };

/** Weeks (Monday start, Central time) ending at `to`: at least 12, at most 52, covering the period. */
export function weeklyTrend(key: LifecycleMetricKey, data: MetricsData, fromDate: Date | null, toDate: Date): WeeklyPoint[] {
  const to = toDate.getTime();
  const minStart = to - 12 * 7 * DAY;
  const maxStart = to - 52 * 7 * DAY;
  const start = Math.max(maxStart, Math.min(minStart, fromDate ? fromDate.getTime() : maxStart));
  const weeks: number[] = [];
  let cur = zoneMidnight(mondayKey(start));
  while (cur < to && weeks.length < 60) {
    weeks.push(cur);
    // Next Monday, re-anchored to local midnight across DST changes.
    cur = zoneMidnight(mondayKey(cur + 8 * DAY));
  }
  return weeks.map((w, i) => {
    const end = Math.min(weeks[i + 1] ?? to, to);
    const r = computeMetric(key, data, new Date(w), new Date(end));
    return { week: mondayKey(w + DAY / 2), num: r.num, den: r.den, rate: r.rate };
  });
}

export type LifecycleMetricReport = {
  def: MetricDefinition;
  current: MetricResult;
  previous: { num: number; den: number; rate: number | null } | null;
  weekly: WeeklyPoint[];
};

export async function loadLifecycleMetrics(period: { from: Date | null; to: Date; prevFrom: Date | null; prevTo: Date | null }, now = new Date()) {
  const data = await loadMetricsData(now);
  const reports: LifecycleMetricReport[] = LIFECYCLE_METRICS.map((def) => {
    const current = computeMetric(def.key, data, period.from, period.to);
    const prev = period.prevFrom && period.prevTo ? computeMetric(def.key, data, period.prevFrom, period.prevTo) : null;
    return {
      def,
      current,
      previous: prev ? { num: prev.num, den: prev.den, rate: prev.rate } : null,
      weekly: weeklyTrend(def.key, data, period.from, period.to),
    };
  });
  return { reports, notes: data.notes, businesses: data.subjects.length };
}
