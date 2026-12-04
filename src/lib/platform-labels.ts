/**
 * Plain-language labels and colours for raw values shown in the super-admin console
 * ("trial_expired" → "Trial expired"). Pure data, so pages and tables share one vocabulary.
 */

export type ConsoleTone = "neutral" | "good" | "warn" | "bad" | "info" | "accent";

type Label = { label: string; tone: ConsoleTone };

const SUBSCRIPTION: Record<string, Label> = {
  active: { label: "Paying", tone: "good" },
  trialing: { label: "Trialing", tone: "info" },
  trial_expired: { label: "Trial expired", tone: "warn" },
  past_due: { label: "Past due", tone: "bad" },
  unpaid: { label: "Unpaid", tone: "bad" },
  canceled: { label: "Canceled", tone: "neutral" },
  cancelled: { label: "Canceled", tone: "neutral" },
  incomplete: { label: "Incomplete", tone: "warn" },
  incomplete_expired: { label: "Incomplete (expired)", tone: "neutral" },
  paused: { label: "Paused", tone: "neutral" },
  comped: { label: "Free access", tone: "accent" },
  paywalled: { label: "Paywalled", tone: "warn" },
  none: { label: "No plan", tone: "neutral" },
};

const BUSINESS_STATUS: Record<string, Label> = {
  active: { label: "Active", tone: "good" },
  suspended: { label: "Suspended", tone: "bad" },
  deleted: { label: "Deleted", tone: "neutral" },
  soft_deleted: { label: "Deleted", tone: "neutral" },
  archived: { label: "Archived", tone: "neutral" },
};

const STRIPE: Record<string, Label> = {
  active: { label: "Stripe connected", tone: "good" },
  connected: { label: "Stripe connected", tone: "good" },
  restricted: { label: "Stripe needs info", tone: "warn" },
  pending: { label: "Stripe pending", tone: "warn" },
  not_connected: { label: "Stripe not connected", tone: "neutral" },
  disabled: { label: "Stripe disabled", tone: "bad" },
};

const PAYMENT: Record<string, Label> = {
  paid: { label: "Paid", tone: "good" },
  succeeded: { label: "Paid", tone: "good" },
  refunded: { label: "Refunded", tone: "neutral" },
  partially_refunded: { label: "Partly refunded", tone: "warn" },
  failed: { label: "Failed", tone: "bad" },
  pending: { label: "Pending", tone: "warn" },
  open: { label: "Open", tone: "warn" },
  void: { label: "Void", tone: "neutral" },
  uncollectible: { label: "Uncollectible", tone: "bad" },
};

const SOURCE: Record<string, Label> = {
  signup: { label: "Self sign-up", tone: "neutral" },
  platform: { label: "Created by you", tone: "neutral" },
  admin: { label: "Created by you", tone: "neutral" },
  demo: { label: "Demo", tone: "neutral" },
  partner: { label: "Partner referral", tone: "accent" },
};

/** Fallback: "not_connected" → "Not connected". */
export function humanize(raw: string | null | undefined): string {
  if (!raw) return "—";
  const s = String(raw).replace(/[_-]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function pick(map: Record<string, Label>, raw: string | null | undefined): Label {
  const key = String(raw ?? "").toLowerCase();
  return map[key] ?? { label: humanize(raw), tone: "neutral" };
}

export const subscriptionLabel = (raw: string | null | undefined) => pick(SUBSCRIPTION, raw);
export const businessStatusLabel = (raw: string | null | undefined) => pick(BUSINESS_STATUS, raw);
export const stripeLabel = (raw: string | null | undefined) => pick(STRIPE, raw);
export const paymentLabel = (raw: string | null | undefined) => pick(PAYMENT, raw);
export const sourceLabel = (raw: string | null | undefined) => pick(SOURCE, raw);

/** "1 seat" / "2 seats" */
export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
}

/**
 * Change vs the previous period. At low volume a percentage is misleading ("↗1750%"), so below
 * `minBase` it shows the two counts instead ("37 vs 2").
 */
export function changeLabel(current: number, previous: number | null | undefined, minBase = 10): { text: string; tone: ConsoleTone } | null {
  if (previous == null) return null;
  const tone: ConsoleTone = current > previous ? "good" : current < previous ? "bad" : "neutral";
  if (previous < minBase) return { text: `${current.toLocaleString("en-US")} vs ${previous.toLocaleString("en-US")}`, tone };
  const pct = ((current - previous) / previous) * 100;
  const sign = pct > 0 ? "+" : "";
  return { text: `${sign}${Math.round(pct)}% vs prior`, tone };
}
