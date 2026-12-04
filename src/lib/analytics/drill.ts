import { CHANNEL_LABELS, type Channel } from "@/lib/analytics/channels";
import { inRange } from "@/lib/analytics/range";
import {
  isSignupCtaClick,
  type AttributionRec,
  type BillingEventRec,
  type BusinessLifecycle,
  type ReportInput,
} from "@/lib/analytics/aggregate";
import { consoleDate, consoleDayKey } from "@/lib/platform-time";

/**
 * Drill-downs for /platform/analytics: the businesses (or, for anonymous traffic, the breakdown)
 * behind a number. Pure and read-only: computed on the server from rows the analytics loaders
 * already hold, then passed to client charts so opening a panel is instant. Client-safe imports only.
 */

// ---------------------------------------------------------------- vocabulary

export type DrillEvent = "registered" | "trial_started" | "activated" | "first_paid";
export const DRILL_EVENTS: DrillEvent[] = ["registered", "trial_started", "activated", "first_paid"];

export const DRILL_EVENT_TEXT: Record<DrillEvent, { one: string; many: string; verb: string; column: string }> = {
  registered: { one: "sign-up", many: "sign-ups", verb: "signed up", column: "Signed up" },
  trial_started: { one: "trial", many: "trials", verb: "started", column: "Trial started" },
  activated: { one: "activation", many: "activations", verb: "created a first project", column: "First project" },
  first_paid: { one: "new paid customer", many: "new paid customers", verb: "paid", column: "First paid" },
};

/** Billing events and derived states the Signups list can filter by (?event=…). */
export const BILLING_FILTERS: Record<string, string> = {
  free_trial_started: "Free trial started",
  subscribe_now: "Chose Subscribe Now",
  immediate_subscription_activated: "Paid straight away",
  trial_converted_to_paid: "Trial converted to paid",
  trial_subscription_scheduled: "Plan scheduled during trial",
  trial_ended_unpaid: "Trial ended unpaid",
  subscription_payment_failed: "Payment failed",
};

export const channelName = (c: string | null | undefined) => (c ? CHANNEL_LABELS[c as Channel] ?? c : "Unknown");

/** "seo:crm:hero" → "seo · crm · hero" (CTA ids are short codes set on the marketing site). */
export const ctaName = (id: string | null | undefined) => (id ? id.replace(/:/g, " · ").replace(/[-_]+/g, " ") : "—");

export function firstTouchChannel(a: AttributionRec | null): string {
  return a?.status === "attributed" ? a.ft_channel ?? "unknown" : "unknown";
}
export function lastTouchChannel(a: AttributionRec | null): string {
  return a?.status === "attributed" ? a.lt_channel ?? "unknown" : "unknown";
}

/** One-line first-touch source: "Google organic · /blog/how-to-price" */
export function sourceText(a: AttributionRec | null): { label: string; detail: string | null } {
  if (a?.status !== "attributed") return { label: "Unknown", detail: null };
  const detail = a.ft_utm_source ?? a.ft_referrer_host ?? a.ft_landing_path ?? null;
  return { label: channelName(a.ft_channel), detail };
}

export function eventDate(l: BusinessLifecycle, event: DrillEvent): string | null {
  switch (event) {
    case "registered":
      return l.createdAt;
    case "trial_started":
      return l.trialStartedAt;
    case "activated":
      return l.activatedAt;
    case "first_paid":
      return l.firstPaidAt;
  }
}

const DAY_MS = 86_400_000;
export const daysBetween = (from: string, to: string) => Math.max(0, Math.floor((Date.parse(to) - Date.parse(from)) / DAY_MS));

// ---------------------------------------------------------------- first payment details

export type PaidDetail = { amountCents: number | null; interval: string | null; path: "trial" | "direct" };

/** Amount of the first payment, monthly/annual and "from trial" vs "paid straight away". */
export function paidDetails(input: Pick<ReportInput, "payments" | "billingEvents">, lifecycles: BusinessLifecycle[]): Map<string, PaidDetail> {
  const firstAmount = new Map<string, { at: string; cents: number }>();
  for (const p of input.payments) {
    if (p.amount_paid_cents <= 0) continue;
    const cur = firstAmount.get(p.business_id);
    if (!cur || p.paid_at < cur.at) firstAmount.set(p.business_id, { at: p.paid_at, cents: p.amount_paid_cents });
  }
  const evt = new Map<string, BillingEventRec>();
  for (const e of input.billingEvents ?? []) {
    if (!e.business_id) continue;
    if (e.event_type !== "trial_converted_to_paid" && e.event_type !== "immediate_subscription_activated") continue;
    if (!evt.has(e.business_id)) evt.set(e.business_id, e);
  }
  const out = new Map<string, PaidDetail>();
  for (const l of lifecycles) {
    if (!l.firstPaidAt) continue;
    const e = evt.get(l.id);
    const interval = typeof e?.properties?.interval === "string" ? (e.properties.interval as string) : null;
    const path: PaidDetail["path"] = e
      ? e.event_type === "trial_converted_to_paid"
        ? "trial"
        : "direct"
      : l.trialStartedAt && Date.parse(l.trialStartedAt) <= Date.parse(l.firstPaidAt)
        ? "trial"
        : "direct";
    out.set(l.id, { amountCents: firstAmount.get(l.id)?.cents ?? null, interval, path });
  }
  return out;
}

// ---------------------------------------------------------------- overview payload

export type DrillAccount = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  ftChannel: string;
  ltChannel: string;
  source: string;
  sourceDetail: string | null;
  status: string | null;
  revenueCents: number;
  internal: boolean;
};

export type DrillHit = {
  id: string;
  at: string;
  /** Console day (YYYY-MM-DD) of `at`. */
  day: string;
  daysSinceSignup: number;
  amountCents?: number | null;
  interval?: string | null;
  path?: "trial" | "direct";
};

export type DrillPayload = {
  accounts: Record<string, DrillAccount>;
  hits: Record<DrillEvent, DrillHit[]>;
};

export function drillAccount(l: BusinessLifecycle): DrillAccount {
  const src = sourceText(l.attribution);
  return {
    id: l.id,
    name: l.name,
    slug: l.slug,
    createdAt: l.createdAt,
    ftChannel: firstTouchChannel(l.attribution),
    ltChannel: lastTouchChannel(l.attribution),
    source: src.label,
    sourceDetail: src.detail,
    status: l.subscriptionStatus,
    revenueCents: l.revenueCentsAllTime,
    internal: l.internal,
  };
}

/**
 * Businesses behind each lifecycle count in the range: who signed up, started a trial, created a
 * first project, or paid for the first time. Small by design: ids, names, dates, a few fields.
 */
export function buildDrillPayload(input: ReportInput, lifecycles: BusinessLifecycle[]): DrillPayload {
  const accounts: Record<string, DrillAccount> = {};
  const hits = { registered: [], trial_started: [], activated: [], first_paid: [] } as Record<DrillEvent, DrillHit[]>;
  const paid = paidDetails(input, lifecycles);
  for (const l of lifecycles) {
    for (const ev of DRILL_EVENTS) {
      const at = eventDate(l, ev);
      if (!at || !inRange(at, input.range)) continue;
      accounts[l.id] ??= drillAccount(l);
      const hit: DrillHit = { id: l.id, at, day: consoleDayKey(at) ?? "", daysSinceSignup: daysBetween(l.createdAt, at) };
      if (ev === "first_paid") {
        const d = paid.get(l.id);
        hit.amountCents = d?.amountCents ?? null;
        hit.interval = d?.interval ?? null;
        hit.path = d?.path ?? "direct";
      }
      hits[ev].push(hit);
    }
  }
  for (const ev of DRILL_EVENTS) hits[ev].sort((a, b) => b.at.localeCompare(a.at));
  return { accounts, hits };
}

export function paidSplit(hits: DrillHit[]): { direct: number; fromTrial: number } {
  let direct = 0;
  let fromTrial = 0;
  for (const h of hits) {
    if (h.path === "trial") fromTrial++;
    else direct++;
  }
  return { direct, fromTrial };
}

// ---------------------------------------------------------------- anonymous traffic breakdowns

export type BreakdownRow = { label: string; group: string; value: number };
export type TrafficBreakdownKey = "visitors" | "sessions" | "pageviews" | "blog" | "cta" | "signup_start";

function top(map: Map<string, number>, group: string, n: number, label: (k: string) => string = (k) => k): BreakdownRow[] {
  return [...map.entries()]
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([k, v]) => ({ label: label(k), group, value: v }));
}
const bump = (m: Map<string, number>, k: string, n = 1) => m.set(k, (m.get(k) ?? 0) + n);

/**
 * Visitors are anonymous, so the top of the funnel drills into where they came from (channel),
 * where they landed and which button they clicked, never into people.
 */
export function buildTrafficBreakdowns(input: Pick<ReportInput, "sessions" | "events" | "articles">): Record<TrafficBreakdownKey, BreakdownRow[]> {
  const chVisitors = new Map<string, Set<string>>();
  const chSessions = new Map<string, number>();
  const landSessions = new Map<string, number>();
  const landVisitors = new Map<string, Set<string>>();
  const sessionById = new Map(input.sessions.map((s) => [s.id, s]));
  for (const s of input.sessions) {
    (chVisitors.get(s.channel) ?? chVisitors.set(s.channel, new Set()).get(s.channel)!).add(s.visitor_key);
    bump(chSessions, s.channel);
    bump(landSessions, s.landing_path);
    (landVisitors.get(s.landing_path) ?? landVisitors.set(s.landing_path, new Set()).get(s.landing_path)!).add(s.visitor_key);
  }
  const pages = new Map<string, number>();
  const articles = new Map<string, number>();
  const ctaIds = new Map<string, number>();
  const ctaPages = new Map<string, number>();
  const signupSessions = new Set<string>();
  for (const e of input.events) {
    if (e.event_type === "pageview") {
      bump(pages, e.path);
      if (e.article_slug) bump(articles, e.article_slug);
    } else if (isSignupCtaClick(e)) {
      bump(ctaIds, e.cta_id ?? "unknown");
      bump(ctaPages, e.path);
    } else if (e.event_type === "signup_start") signupSessions.add(e.session_id);
  }
  const suChannel = new Map<string, number>();
  const suLanding = new Map<string, number>();
  for (const id of signupSessions) {
    const s = sessionById.get(id);
    bump(suChannel, s?.channel ?? "unknown");
    if (s) bump(suLanding, s.landing_path);
  }
  const titles = new Map(input.articles.map((a) => [a.slug, a.title]));
  const sizes = (m: Map<string, Set<string>>) => new Map([...m.entries()].map(([k, v]) => [k, v.size]));
  return {
    visitors: [...top(sizes(chVisitors), "Source", 12, channelName), ...top(sizes(landVisitors), "Landing page", 8)],
    sessions: [...top(chSessions, "Source", 12, channelName), ...top(landSessions, "Landing page", 8)],
    pageviews: top(pages, "Page", 15),
    blog: top(articles, "Article", 15, (k) => titles.get(k) ?? k),
    cta: [...top(ctaIds, "Button", 10, ctaName), ...top(ctaPages, "Page", 8)],
    signup_start: [...top(suChannel, "Source", 12, channelName), ...top(suLanding, "Landing page", 8)],
  };
}

// ---------------------------------------------------------------- Signups list filters

export type SignupFilters = {
  event: DrillEvent | keyof typeof BILLING_FILTERS | null;
  date: string | null;
  channel: string | null;
  article: string | null;
  partner: string | null;
  model: "first" | "last";
};

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

export function parseSignupFilters(sp: Record<string, string | undefined>): SignupFilters {
  const ev = sp.event ?? null;
  const event = ev && ((DRILL_EVENTS as string[]).includes(ev) || Object.hasOwn(BILLING_FILTERS, ev)) ? (ev as SignupFilters["event"]) : null;
  return {
    event,
    date: sp.date && DAY_RE.test(sp.date) ? sp.date : null,
    channel: sp.channel?.trim() || null,
    article: sp.article?.trim() || null,
    partner: sp.partner?.trim() || null,
    model: sp.model === "last" ? "last" : "first",
  };
}

export type SignupMatch = { lifecycle: BusinessLifecycle; at: string; detail: string | null };

/**
 * The businesses the Signups list shows for a set of filters. The event decides which date is
 * matched (signup by default); `date` narrows it to one console day, otherwise the range applies.
 */
export function applySignupFilters(input: ReportInput, lifecycles: BusinessLifecycle[], f: SignupFilters): SignupMatch[] {
  const within = (iso: string | null | undefined) => {
    if (!iso) return false;
    return f.date ? consoleDayKey(iso) === f.date : inRange(iso, input.range);
  };
  const billing = new Map<string, BillingEventRec[]>();
  for (const e of input.billingEvents ?? []) {
    if (!e.business_id) continue;
    (billing.get(e.business_id) ?? billing.set(e.business_id, []).get(e.business_id)!).push(e);
  }
  const paid = f.event === "first_paid" ? paidDetails(input, lifecycles) : null;

  const out: SignupMatch[] = [];
  for (const l of lifecycles) {
    let at: string | null = null;
    let detail: string | null = null;
    if (!f.event || (DRILL_EVENTS as string[]).includes(f.event)) {
      at = eventDate(l, (f.event as DrillEvent | null) ?? "registered");
      if (f.event === "first_paid" && paid) {
        const d = paid.get(l.id);
        if (d) detail = [d.path === "trial" ? "From trial" : "Paid straight away", d.interval ? (d.interval === "annual" ? "Annual" : "Monthly") : null].filter(Boolean).join(" · ");
      }
    } else if (f.event === "trial_ended_unpaid") {
      const unpaid = !l.firstPaidAt && (l.subscriptionStatus === "trialing" || l.subscriptionStatus === "trial_expired");
      if (l.trialEndsAt && unpaid && Date.parse(l.trialEndsAt) <= input.now.getTime()) at = l.trialEndsAt;
    } else {
      const want = f.event === "subscribe_now" ? "signup_path_selected" : f.event;
      const evs = (billing.get(l.id) ?? []).filter(
        (e) => e.event_type === want && (f.event !== "subscribe_now" || e.properties?.signup_path === "subscribe") && within(e.occurred_at)
      );
      at = evs[0]?.occurred_at ?? null;
      if (evs.length > 1) detail = `${evs.length} times`;
    }
    if (!within(at)) continue;
    if (f.channel) {
      const ch = f.model === "last" ? lastTouchChannel(l.attribution) : firstTouchChannel(l.attribution);
      if (ch !== f.channel) continue;
    }
    if (f.article) {
      const a = l.attribution;
      if (a?.status !== "attributed") continue;
      if (a.first_article_slug !== f.article && a.last_article_slug !== f.article && !(a.articles_viewed ?? []).includes(f.article)) continue;
    }
    if (f.partner && l.partnerId !== f.partner) continue;
    out.push({ lifecycle: l, at: at!, detail });
  }
  return out.sort((a, b) => b.at.localeCompare(a.at));
}

// ---------------------------------------------------------------- journey timeline

export type JourneyStep = { label: string; at: string | null; detail: string | null; done: boolean };

/** sessions → button → sign-up → trial → first project → paid, from attribution + lifecycle. */
export function buildJourney(l: BusinessLifecycle, paid?: PaidDetail | null): JourneyStep[] {
  const a = l.attribution?.status === "attributed" ? l.attribution : null;
  const steps: JourneyStep[] = [];
  if (a) {
    steps.push({ label: "First visit", at: a.ft_at, detail: [channelName(a.ft_channel), a.ft_utm_campaign, a.ft_landing_path].filter(Boolean).join(" · "), done: true });
    const visits = a.sessions_before_signup ?? 0;
    if (a.lt_at && a.lt_at !== a.ft_at) {
      steps.push({
        label: `Last visit before sign-up${visits > 1 ? ` (${visits} visits in all)` : ""}`,
        at: a.lt_at,
        detail: [channelName(a.lt_channel), a.lt_utm_campaign, a.lt_landing_path].filter(Boolean).join(" · "),
        done: true,
      });
    }
    const read = a.articles_viewed ?? [];
    if (read.length) steps.push({ label: `Read ${read.length} blog ${read.length === 1 ? "article" : "articles"}`, at: null, detail: read.slice(0, 4).join(", ") + (read.length > 4 ? "…" : ""), done: true });
    if (a.signup_cta_id) steps.push({ label: "Clicked a sign-up button", at: null, detail: [ctaName(a.signup_cta_id), a.signup_cta_path].filter(Boolean).join(" on "), done: true });
  } else {
    steps.push({ label: "Visits before sign-up", at: null, detail: "Not tracked (no analytics consent, or signed up before tracking began)", done: false });
  }
  steps.push({ label: "Signed up", at: l.createdAt, detail: null, done: true });
  steps.push({
    label: "Trial started",
    at: l.trialStartedAt,
    detail: l.trialStartedAt && l.trialEndsAt ? `Ends ${consoleDate(l.trialEndsAt)}` : l.trialStartedAt ? null : "No trial",
    done: !!l.trialStartedAt,
  });
  steps.push({ label: "First project", at: l.activatedAt, detail: l.activatedAt ? null : "Not yet", done: !!l.activatedAt });
  steps.push({
    label: "First payment",
    at: l.firstPaidAt,
    detail: l.firstPaidAt
      ? [paid?.path === "trial" ? "From trial" : paid ? "Paid straight away" : null, paid?.interval ? (paid.interval === "annual" ? "Annual" : "Monthly") : null].filter(Boolean).join(" · ") || null
      : "Not yet",
    done: !!l.firstPaidAt,
  });
  return steps;
}
