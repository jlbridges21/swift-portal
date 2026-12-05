/**
 * The ShootPortal price schedule: what a NEW subscriber pays, and when that changes.
 *
 * The Studio plan goes from $29/mo ($288/yr) to $39/mo ($390/yr) for new subscribers at 12:00 AM
 * Central on the change date. The date is a super admin setting (/platform/plans, stored in
 * platform_flags "price_schedule", loaded by loadPriceSchedule() in pricing-schedule-store.ts);
 * DEFAULT_PRICE_SCHEDULE holds the fallback, January 30, 2027. Everything that depends on the date
 * takes a PriceSchedule, so moving the date moves all of it: the switch itself, the lock-in
 * campaign's send dates and end, every "January 30" in an email, and the lock-in notes on the site.
 *
 * Nothing here touches existing subscriptions: Stripe keeps every live subscription on the Price it
 * was created with, so everyone who subscribes before the change keeps their price (monthly or
 * annual) for as long as they stay subscribed. Someone who cancels and comes back later pays the
 * price in effect then.
 *
 * The switch (pricing-schedule-server.ts, applyScheduledPriceChange): the first lifecycle cron run
 * or checkout after the moment updates the plan catalog, remaps the Stripe Prices and refreshes the
 * site. Marketing pages show the catalog price, so they flip at that moment with no date logic.
 *
 * Discounts keep the same dollar amounts on the new price: Subscribe & Save $5 off x 3 months or
 * $25 off the first year (intro-offer.ts), partner links the same (partner_program_settings), the
 * $25 friend referral. The comeback offer stays "$9 for your first month" (its coupon grows).
 *
 * Pure and client-safe: no database, no Stripe.
 */

export type ListPrices = {
  /** Monthly plan, per month. */
  monthlyCents: number;
  /** Annual plan, per year. */
  annualCents: number;
};

export type PriceSchedule = {
  /** Stable id of this change; the "applied" marker is keyed on it. */
  key: string;
  planKey: string;
  /** When new subscribers start paying `after` (12:00 AM Central on the change date). */
  effectiveAt: string;
  /** When the lock-in campaign and the "price goes up" notes start. */
  campaignStartsAt: string;
  before: ListPrices;
  after: ListPrices;
};

export const DEFAULT_PRICE_SCHEDULE: PriceSchedule = {
  key: "studio-29-to-39",
  planKey: "studio",
  effectiveAt: "2027-01-30T06:00:00.000Z",
  // 9:30 AM Central on December 5, 2026: the campaign starts right away.
  campaignStartsAt: "2026-12-05T15:30:00.000Z",
  before: { monthlyCents: 2900, annualCents: 28800 },
  after: { monthlyCents: 3900, annualCents: 39000 },
};

/** The before/after prices never move with the date; kept as a short name for callers. */
export const PRICE_CHANGE = DEFAULT_PRICE_SCHEDULE;

/** The comeback offer is always this much for the first month, whatever the list price. */
export const COMEBACK_FIRST_MONTH_CENTS = 900;

/** Subscribe & Save and partner-link discounts keep these dollar amounts (see intro-offer.ts). */
export const INTRO_MONTHLY_OFF_CENTS = 500;
export const INTRO_MONTHLY_MONTHS = 3;
export const INTRO_ANNUAL_OFF_CENTS = 2500;

export const PRICE_TIME_ZONE = "America/Chicago";

const ms = (iso: string) => new Date(iso).getTime();

export function isPriceChangeInEffect(at: Date = new Date(), s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): boolean {
  return at.getTime() >= ms(s.effectiveAt);
}

/** The list price a new subscriber pays at `at`. */
export function listPricesAt(at: Date = new Date(), s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): ListPrices {
  return isPriceChangeInEffect(at, s) ? s.after : s.before;
}

/** True while the lock-in campaign runs (and the old price can still be locked in). */
export function isLockInWindow(at: Date = new Date(), s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): boolean {
  const t = at.getTime();
  return t >= ms(s.campaignStartsAt) && t < ms(s.effectiveAt);
}

function usd(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars.toLocaleString("en-US")}` : `$${dollars.toFixed(2)}`;
}

/** Catalog cents as stored in plans (annual is stored as its monthly equivalent). */
export function catalogCents(p: ListPrices): { price_monthly_cents: number; price_annual_cents: number } {
  return { price_monthly_cents: p.monthlyCents, price_annual_cents: Math.round(p.annualCents / 12) };
}

/** Formatted figures for copy. Every value is derived from the two list prices. */
export function priceFigures(p: ListPrices) {
  const yearOfMonthly = p.monthlyCents * 12;
  return {
    monthly: usd(p.monthlyCents), // "$29"
    annual: usd(p.annualCents), // "$288"
    annualPerMonth: usd(p.annualCents / 12), // "$24"
    yearOfMonthly: usd(yearOfMonthly), // "$348"
    annualSavings: usd(yearOfMonthly - p.annualCents), // "$60"
    introMonthly: usd(p.monthlyCents - INTRO_MONTHLY_OFF_CENTS), // "$24"
    introAnnual: usd(p.annualCents - INTRO_ANNUAL_OFF_CENTS), // "$263"
    introAnnualVsMonthly: usd(yearOfMonthly - (p.annualCents - INTRO_ANNUAL_OFF_CENTS)), // "$85"
    comebackFirstMonth: usd(COMEBACK_FIRST_MONTH_CENTS), // "$9"
  };
}

export type PriceFigures = ReturnType<typeof priceFigures>;

function centralDate(iso: string, opts: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", { timeZone: PRICE_TIME_ZONE, ...opts }).format(new Date(iso));
}

/** "January 30": the day the new price starts (Central). */
export function priceChangeDayLabel(s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): string {
  return centralDate(s.effectiveAt, { month: "long", day: "numeric" });
}

/** "January 29": the last day the current price can be locked in (Central). */
export function lockInLastDayLabel(s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): string {
  return centralDate(new Date(ms(s.effectiveAt) - 60_000).toISOString(), { month: "long", day: "numeric" });
}

/** "2027-01-30": the change date as a date-input value (Central). */
export function priceChangeDateValue(s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: PRICE_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(s.effectiveAt));
  return parts; // en-CA formats as YYYY-MM-DD
}

/** 12:00 AM Central on a "YYYY-MM-DD" date, as an ISO instant (handles CST and CDT). Null if invalid. */
export function centralMidnightIso(date: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  // Central is UTC-6 (CST) or UTC-5 (CDT): try both, keep the one that reads 00:00 on that date.
  for (const offsetHours of [6, 5]) {
    const t = Date.UTC(y, mo - 1, d, offsetHours, 0, 0);
    const local = new Intl.DateTimeFormat("en-CA", {
      timeZone: PRICE_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date(t));
    if (local.startsWith(`${m[1]}-${m[2]}-${m[3]}`) && /\b00:00$/.test(local)) return new Date(t).toISOString();
  }
  return null;
}

/** The schedule with a different change date (the super admin setting). */
export function withChangeDate(effectiveAt: string, base: PriceSchedule = DEFAULT_PRICE_SCHEDULE): PriceSchedule {
  return { ...base, effectiveAt };
}
