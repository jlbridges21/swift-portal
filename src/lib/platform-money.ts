/**
 * Read-only money figures for the Platform Console's Money pages (overview, revenue, margin).
 * Builds on the existing ledgers; never writes. Super-admin callers only.
 *
 *   platform_subscription_payments  paid ShootPortal invoices (via listShootPortalSubscriptionPayments)
 *   business_lifecycle_events       cancellations and failed payments (Stripe webhook history)
 *   billing_conversion_events       trial → paid conversions
 *   partner_commissions             partner commission ledger (earned, reversed, adjusted)
 *   business_billing_journey        current billing interval per business
 *
 * Every optional table is read defensively: a missing table returns `available: false` instead of
 * throwing, so pages can say "not included yet" rather than silently showing zero.
 */
import { createServiceClient } from "@/lib/supabase/server";
import {
  listShootPortalSubscriptionPayments,
  type SubscriptionPaymentRow,
} from "@/lib/platform-revenue";
import { consoleDayKey } from "@/lib/platform-time";
import type { ConsolePeriod } from "@/lib/platform-period";

const DAY = 86_400_000;

export type BillingKind = "monthly" | "annual";

export type SubscriptionLedgerRow = SubscriptionPaymentRow & {
  status: "paid" | "failed";
  billing: BillingKind;
  /** Charged amount spread over the months it covers (cents). */
  monthlyEquivalentCents: number;
  /** Stripe dashboard link for the invoice, when the id is a real invoice id. */
  invoiceUrl: string | null;
};

type Journey = { interval: BillingKind | null; amountCents: number | null };

async function loadJourneys(): Promise<Map<string, Journey>> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("business_billing_journey")
      .select("business_id, subscription_interval, subscription_amount_cents");
    if (error) return new Map();
    return new Map(
      (data ?? []).map((j) => [
        j.business_id as string,
        {
          interval:
            j.subscription_interval === "annual"
              ? "annual"
              : j.subscription_interval === "monthly"
                ? "monthly"
                : null,
          amountCents:
            typeof j.subscription_amount_cents === "number"
              ? j.subscription_amount_cents
              : null,
        },
      ]),
    );
  } catch {
    return new Map();
  }
}

/**
 * Was this invoice an annual charge? Compared with the plan's monthly list price when known
 * (an annual invoice is roughly 10–12 months of it); otherwise the business's current interval.
 */
function billingKind(
  amountCents: number,
  catalogMonthlyCents: number | null,
  journey: Journey | undefined,
): BillingKind {
  if (catalogMonthlyCents && catalogMonthlyCents > 0)
    return amountCents > catalogMonthlyCents * 3 ? "annual" : "monthly";
  return journey?.interval ?? "monthly";
}

export function stripeInvoiceUrl(
  invoiceId: string | null | undefined,
  mode: string | null | undefined,
): string | null {
  if (!invoiceId || !invoiceId.startsWith("in_")) return null;
  return `https://dashboard.stripe.com/${mode === "test" ? "test/" : ""}invoices/${invoiceId}`;
}

function enrich(
  rows: SubscriptionPaymentRow[],
  journeys: Map<string, Journey>,
): SubscriptionLedgerRow[] {
  return rows.map((r) => {
    const billing = billingKind(
      r.amountPaidCents,
      r.catalogMonthlyCents,
      journeys.get(r.businessId),
    );
    return {
      ...r,
      status: "paid",
      billing,
      monthlyEquivalentCents: Math.round(
        billing === "annual" ? r.amountPaidCents / 12 : r.amountPaidCents,
      ),
      invoiceUrl: stripeInvoiceUrl(r.stripeInvoiceId, r.stripeMode),
    };
  });
}

export type LifecycleEvent = {
  businessId: string;
  businessName: string;
  type: "subscription_canceled" | "payment_failed";
  occurredAt: string;
  amountCents: number | null;
  stripeMode: string | null;
};

async function loadLifecycleEvents(
  since: Date | null,
): Promise<{ events: LifecycleEvent[]; available: boolean }> {
  try {
    const db = await createServiceClient();
    let q = db
      .from("business_lifecycle_events")
      .select("business_id, event_type, occurred_at, amount_cents, stripe_mode")
      .in("event_type", ["subscription_canceled", "payment_failed"])
      .order("occurred_at", { ascending: false })
      .limit(5000);
    if (since) q = q.gte("occurred_at", since.toISOString());
    const { data, error } = await q;
    if (error) return { events: [], available: false };
    const ids = [...new Set((data ?? []).map((e) => e.business_id as string))];
    const { data: biz } = ids.length
      ? await db.from("businesses").select("id, name").in("id", ids)
      : { data: [] as { id: string; name: string }[] };
    const names = new Map(
      (biz ?? []).map((b) => [b.id as string, b.name as string]),
    );
    return {
      available: true,
      events: (data ?? []).map((e) => ({
        businessId: e.business_id as string,
        businessName: names.get(e.business_id as string) ?? "Unknown business",
        type: e.event_type as LifecycleEvent["type"],
        occurredAt: e.occurred_at as string,
        amountCents: typeof e.amount_cents === "number" ? e.amount_cents : null,
        stripeMode: (e.stripe_mode as string | null) ?? null,
      })),
    };
  } catch {
    return { events: [], available: false };
  }
}

/** Paid invoices plus failed payment attempts, newest first, for the Subscriptions page. */
export async function listSubscriptionLedger(
  period: Pick<ConsolePeriod, "from" | "to">,
): Promise<{ rows: SubscriptionLedgerRow[]; failedAvailable: boolean }> {
  const [paid, journeys, lifecycle] = await Promise.all([
    listShootPortalSubscriptionPayments(),
    loadJourneys(),
    loadLifecycleEvents(period.from),
  ]);
  const inP = (iso: string) => {
    const t = new Date(iso).getTime();
    return (
      (!period.from || t >= period.from.getTime()) && t < period.to.getTime()
    );
  };
  const paidRows = enrich(
    paid.filter((r) => inP(r.paidAt)),
    journeys,
  );
  const catalogByBiz = new Map(
    paid.map((r) => [
      r.businessId,
      { plan: r.plan, catalog: r.catalogMonthlyCents },
    ]),
  );
  const failedRows: SubscriptionLedgerRow[] = lifecycle.events
    .filter((e) => e.type === "payment_failed" && inP(e.occurredAt))
    .map((e, i) => {
      const amount = e.amountCents ?? 0;
      const known = catalogByBiz.get(e.businessId);
      const billing = billingKind(
        amount,
        known?.catalog ?? null,
        journeys.get(e.businessId),
      );
      return {
        id: `failed-${e.businessId}-${e.occurredAt}-${i}`,
        businessId: e.businessId,
        businessName: e.businessName,
        plan: known?.plan ?? "—",
        amountPaidCents: amount,
        catalogMonthlyCents: known?.catalog ?? null,
        currency: "usd",
        paidAt: e.occurredAt,
        stripeInvoiceId: "",
        stripeSubscriptionId: null,
        stripeMode: e.stripeMode ?? "live",
        status: "failed",
        billing,
        monthlyEquivalentCents: Math.round(
          billing === "annual" ? amount / 12 : amount,
        ),
        invoiceUrl: null,
      };
    });
  const rows = [...paidRows, ...failedRows].sort((a, b) =>
    b.paidAt.localeCompare(a.paidAt),
  );
  return { rows, failedAvailable: lifecycle.available };
}

// ---------------------------------------------------------------------------
// Partner commissions (read-only view of the ledger)
// ---------------------------------------------------------------------------

export type CommissionTotals = {
  available: boolean;
  /** Net of commissions, reversals and adjustments earned in the window (cents). */
  netCents: number;
  earnedCents: number;
  reversedCents: number;
};

export async function sumPartnerCommissions(
  from: Date | null,
  to: Date,
): Promise<CommissionTotals> {
  try {
    const db = await createServiceClient();
    let q = db
      .from("partner_commissions")
      .select("kind, amount_cents, earned_at")
      .lt("earned_at", to.toISOString())
      .limit(20000);
    if (from) q = q.gte("earned_at", from.toISOString());
    const { data, error } = await q;
    if (error)
      return {
        available: false,
        netCents: 0,
        earnedCents: 0,
        reversedCents: 0,
      };
    let earned = 0;
    let reversed = 0;
    let net = 0;
    for (const r of data ?? []) {
      const amt = Number(r.amount_cents) || 0;
      net += amt;
      if (r.kind === "commission") earned += amt;
      else if (r.kind === "reversal") reversed += amt;
    }
    return {
      available: true,
      netCents: net,
      earnedCents: earned,
      reversedCents: reversed,
    };
  } catch {
    return { available: false, netCents: 0, earnedCents: 0, reversedCents: 0 };
  }
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

/**
 * Invoice-based MRR at instant `t`: each business's latest paid invoice before `t`, spread over the
 * months it covers, counted while that coverage lasts (monthly ≈ 35 days, annual ≈ 370 days) and
 * not after a later cancellation.
 */
function mrrAt(
  t: Date,
  paid: SubscriptionLedgerRow[],
  cancels: LifecycleEvent[],
): { cents: number; customers: number; byBusiness: Map<string, number> } {
  const latest = new Map<string, SubscriptionLedgerRow>();
  for (const r of paid) {
    if (new Date(r.paidAt).getTime() >= t.getTime()) continue;
    const cur = latest.get(r.businessId);
    if (!cur || r.paidAt > cur.paidAt) latest.set(r.businessId, r);
  }
  const byBusiness = new Map<string, number>();
  for (const [biz, r] of latest) {
    const paidAt = new Date(r.paidAt).getTime();
    const window = (r.billing === "annual" ? 370 : 35) * DAY;
    if (t.getTime() - paidAt > window) continue;
    const canceledAfter = cancels.some(
      (c) =>
        c.businessId === biz &&
        new Date(c.occurredAt).getTime() > paidAt &&
        new Date(c.occurredAt).getTime() < t.getTime(),
    );
    if (canceledAfter) continue;
    byBusiness.set(biz, r.monthlyEquivalentCents);
  }
  let cents = 0;
  for (const v of byBusiness.values()) cents += v;
  return { cents, customers: byBusiness.size, byBusiness };
}

export type MoneyFigure = { current: number; previous: number | null };

export type ChurnRow = {
  businessId: string;
  businessName: string;
  occurredAt: string;
  mrrLostCents: number | null;
};

export type MoneyOverview = {
  periodEndsToday: boolean;
  mrrStartCents: number;
  mrrEndCents: number;
  mrrPrevStartCents: number | null;
  payingStart: number;
  payingEnd: number;
  netNewMrr: MoneyFigure;
  churnCount: MoneyFigure;
  churnMrr: MoneyFigure;
  churnAvailable: boolean;
  churnRows: ChurnRow[];
  trialConversions: MoneyFigure;
  conversionsAvailable: boolean;
  failedPayments: MoneyFigure;
  collected: MoneyFigure;
  collectedCount: MoneyFigure;
  collectedPayments: SubscriptionLedgerRow[];
  commissions: { current: CommissionTotals; previous: CommissionTotals | null };
  months: { month: string; collectedCents: number; gmvCents: number }[];
  /** Days covered by the period (for prorating monthly costs). */
  days: number;
  prevDays: number | null;
};

export async function loadMoneyOverview(
  period: ConsolePeriod,
  gmvLines: { paidAt: string | null; createdAt: string; amountCents: number }[],
): Promise<MoneyOverview> {
  const now = new Date();
  const db = await createServiceClient();
  const [paidAll, journeys, lifecycle, conversions] = await Promise.all([
    listShootPortalSubscriptionPayments(),
    loadJourneys(),
    loadLifecycleEvents(null),
    (async () => {
      try {
        let q = db
          .from("billing_conversion_events")
          .select("business_id, occurred_at")
          .eq("event_type", "trial_converted_to_paid")
          .lt("occurred_at", period.to.toISOString())
          .limit(20000);
        if (period.prevFrom)
          q = q.gte("occurred_at", period.prevFrom.toISOString());
        const { data, error } = await q;
        if (error)
          return { rows: [] as { occurred_at: string }[], available: false };
        return {
          rows: (data ?? []) as { occurred_at: string }[],
          available: true,
        };
      } catch {
        return { rows: [] as { occurred_at: string }[], available: false };
      }
    })(),
  ]);
  const paid = enrich(paidAll, journeys);
  const cancels = lifecycle.events.filter(
    (e) => e.type === "subscription_canceled",
  );
  const failed = lifecycle.events.filter((e) => e.type === "payment_failed");

  const inWin = (
    iso: string | null | undefined,
    from: Date | null,
    to: Date | null,
  ) => {
    if (!iso || !to) return false;
    const t = new Date(iso).getTime();
    return (!from || t >= from.getTime()) && t < to.getTime();
  };
  const hasPrev = Boolean(period.prevFrom && period.prevTo);
  const count = <T>(
    xs: T[],
    at: (x: T) => string | null | undefined,
  ): MoneyFigure => ({
    current: xs.filter((x) => inWin(at(x), period.from, period.to)).length,
    previous: hasPrev
      ? xs.filter((x) => inWin(at(x), period.prevFrom, period.prevTo)).length
      : null,
  });
  const sum = <T>(
    xs: T[],
    at: (x: T) => string | null | undefined,
    val: (x: T) => number,
  ): MoneyFigure => ({
    current: xs
      .filter((x) => inWin(at(x), period.from, period.to))
      .reduce((s, x) => s + val(x), 0),
    previous: hasPrev
      ? xs
          .filter((x) => inWin(at(x), period.prevFrom, period.prevTo))
          .reduce((s, x) => s + val(x), 0)
      : null,
  });

  const firstPaid = paid.length
    ? paid.reduce((m, r) => (r.paidAt < m ? r.paidAt : m), paid[0]!.paidAt)
    : null;
  const start = period.from ?? (firstPaid ? new Date(firstPaid) : period.to);
  const end = period.to.getTime() > now.getTime() ? now : period.to;
  const mStart = mrrAt(start, paid, cancels);
  const mEnd = mrrAt(end, paid, cancels);
  const mPrevStart = period.prevFrom
    ? mrrAt(period.prevFrom, paid, cancels)
    : null;

  // MRR lost to each cancellation: what that business contributed just before it canceled.
  const lostFor = (c: LifecycleEvent) => {
    const before = mrrAt(new Date(c.occurredAt), paid, []).byBusiness.get(
      c.businessId,
    );
    if (before != null) return before;
    const j = journeys.get(c.businessId);
    if (j?.amountCents != null)
      return Math.round(
        j.interval === "annual" ? j.amountCents / 12 : j.amountCents,
      );
    return null;
  };
  const churnRows: ChurnRow[] = cancels
    .filter((c) => inWin(c.occurredAt, period.from, period.to))
    .map((c) => ({
      businessId: c.businessId,
      businessName: c.businessName,
      occurredAt: c.occurredAt,
      mrrLostCents: lostFor(c),
    }));

  const [commCur, commPrev] = await Promise.all([
    sumPartnerCommissions(period.from, period.to),
    hasPrev
      ? sumPartnerCommissions(period.prevFrom, period.prevTo!)
      : Promise.resolve(null),
  ]);

  // Twelve calendar months ending with the period's last month (console time zone).
  const endKey =
    consoleDayKey(new Date(end.getTime() - 1)) ?? consoleDayKey(now)!;
  const [ey, em] = endKey.split("-").map(Number) as [number, number];
  const monthKeys: string[] = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.UTC(ey, em - 1 - i, 1));
    monthKeys.push(
      `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-01`,
    );
  }
  const monthOf = (iso: string | null | undefined) => {
    const k = consoleDayKey(iso);
    return k ? `${k.slice(0, 7)}-01` : null;
  };
  const collectedByMonth = new Map<string, number>();
  for (const r of paid) {
    const m = monthOf(r.paidAt);
    if (m)
      collectedByMonth.set(
        m,
        (collectedByMonth.get(m) ?? 0) + r.amountPaidCents,
      );
  }
  const gmvByMonth = new Map<string, number>();
  for (const l of gmvLines) {
    const m = monthOf(l.paidAt ?? l.createdAt);
    if (m) gmvByMonth.set(m, (gmvByMonth.get(m) ?? 0) + l.amountCents);
  }

  const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / DAY));
  return {
    periodEndsToday: period.to.getTime() >= now.getTime(),
    mrrStartCents: mStart.cents,
    mrrEndCents: mEnd.cents,
    mrrPrevStartCents: mPrevStart?.cents ?? null,
    payingStart: mStart.customers,
    payingEnd: mEnd.customers,
    netNewMrr: {
      current: mEnd.cents - mStart.cents,
      previous: mPrevStart ? mStart.cents - mPrevStart.cents : null,
    },
    churnCount: count(cancels, (c) => c.occurredAt),
    churnMrr: sum(
      cancels,
      (c) => c.occurredAt,
      (c) => lostFor(c) ?? 0,
    ),
    churnAvailable: lifecycle.available,
    churnRows,
    trialConversions: count(conversions.rows, (r) => r.occurred_at),
    conversionsAvailable: conversions.available,
    failedPayments: count(failed, (f) => f.occurredAt),
    collected: sum(
      paid,
      (r) => r.paidAt,
      (r) => r.amountPaidCents,
    ),
    collectedCount: count(paid, (r) => r.paidAt),
    collectedPayments: paid.filter((r) =>
      inWin(r.paidAt, period.from, period.to),
    ),
    commissions: { current: commCur, previous: commPrev },
    months: monthKeys.map((m) => ({
      month: m,
      collectedCents: collectedByMonth.get(m) ?? 0,
      gmvCents: gmvByMonth.get(m) ?? 0,
    })),
    days,
    prevDays:
      period.prevFrom && period.prevTo
        ? Math.max(
            1,
            Math.round(
              (period.prevTo.getTime() - period.prevFrom.getTime()) / DAY,
            ),
          )
        : null,
  };
}

// ---------------------------------------------------------------------------
// Economics helpers (pure)
// ---------------------------------------------------------------------------

type AllowanceRow = {
  isPaying: boolean;
  status: string;
  deleted: boolean;
  allowanceGb: number | null;
  storageBytes: number;
};

/**
 * Storage allowance sold vs used. "paying" counts paying businesses only (trial-expired and
 * free-access accounts excluded); "all" counts every live business.
 */
export function allowanceSummary(
  rows: AllowanceRow[],
  scope: "paying" | "all",
) {
  const GB = 1024 ** 3;
  const set = rows.filter((r) =>
    scope === "paying" ? r.isPaying : r.status === "active" && !r.deleted,
  );
  const allowanceBytes = set.reduce((s, r) => s + (r.allowanceGb ?? 0) * GB, 0);
  const usedBytes = set
    .filter((r) => r.allowanceGb != null)
    .reduce((s, r) => s + r.storageBytes, 0);
  return {
    businesses: set.length,
    allowanceBytes,
    usedBytes,
    consumed: allowanceBytes > 0 ? usedBytes / allowanceBytes : null,
  };
}

type DiscountRow = {
  isPaying: boolean;
  referredByPartner: boolean;
  mrr: number;
  lastInvoiceMonthly: number | null;
};

/** Monthly referral discount (dollars): list price − last invoice, for paying partner-referred businesses. */
export function referralDiscountMonthly(rows: DiscountRow[]): {
  dollars: number;
  businesses: number;
} {
  let dollars = 0;
  let businesses = 0;
  for (const r of rows) {
    if (!r.isPaying || !r.referredByPartner || r.lastInvoiceMonthly == null)
      continue;
    const gap = r.mrr - r.lastInvoiceMonthly;
    if (gap > 0.005) {
      dollars += gap;
      businesses += 1;
    }
  }
  return { dollars, businesses };
}
