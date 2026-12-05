/**
 * The ShootPortal price schedule: what a NEW subscriber pays, and when that changes.
 *
 * On 2027-01-30 at 12:00 AM Central the Studio plan goes from $29/mo ($288/yr) to $39/mo ($390/yr)
 * for new subscribers. Nothing here touches existing subscriptions: Stripe keeps every live
 * subscription on the Price it was created with, so everyone who subscribed before the change keeps
 * their price (monthly or annual) for as long as they stay subscribed. Someone who cancels and comes
 * back later pays the price in effect then.
 *
 * How the change happens (src/lib/pricing-schedule-server.ts, applyScheduledPriceChange): the first
 * lifecycle cron run or checkout after the moment updates the plan catalog and remaps the Stripe
 * Prices (the same path as editing the plan in /platform), then refreshes the marketing pages.
 *
 * Discounts keep the same dollar amounts on the new price: Subscribe & Save $5 off x 3 months or $25
 * off the first year (intro-offer.ts), partner links the same (partner_program_settings), the $25
 * friend referral. The comeback offer stays "$9 for your first month" (its coupon grows to $30 off).
 *
 * The "lock in $29" campaign (lifecycle sequence price_lock_in) runs from LOCK_IN_CAMPAIGN.startsAt
 * until the change.
 *
 * Pure and client-safe: no database, no Stripe.
 */

export type ListPrices = {
  /** Monthly plan, per month. */
  monthlyCents: number;
  /** Annual plan, per year. */
  annualCents: number;
};

export const PRICE_CHANGE = {
  /** Bump if a later change is scheduled, so its "applied" marker is new. */
  key: "studio-2027-01-30",
  planKey: "studio",
  /** 12:00 AM Central (CST, UTC-6) on January 30, 2027. */
  effectiveAt: "2027-01-30T06:00:00.000Z",
  before: { monthlyCents: 2900, annualCents: 28800 } satisfies ListPrices,
  after: { monthlyCents: 3900, annualCents: 39000 } satisfies ListPrices,
} as const;

export const LOCK_IN_CAMPAIGN = {
  /** 9:30 AM Central on December 30, 2026: the first emails go out in the morning. */
  startsAt: "2026-12-30T15:30:00.000Z",
  /** The campaign ends the moment the new price takes effect. */
  endsAt: PRICE_CHANGE.effectiveAt,
} as const;

/** The comeback offer is always this much for the first month, whatever the list price. */
export const COMEBACK_FIRST_MONTH_CENTS = 900;

/** Subscribe & Save and partner-link discounts keep these dollar amounts (see intro-offer.ts). */
export const INTRO_MONTHLY_OFF_CENTS = 500;
export const INTRO_MONTHLY_MONTHS = 3;
export const INTRO_ANNUAL_OFF_CENTS = 2500;

const ms = (iso: string) => new Date(iso).getTime();

export function isPriceChangeInEffect(at: Date = new Date()): boolean {
  return at.getTime() >= ms(PRICE_CHANGE.effectiveAt);
}

/** The list price a new subscriber pays at `at`. */
export function listPricesAt(at: Date = new Date()): ListPrices {
  return isPriceChangeInEffect(at) ? PRICE_CHANGE.after : PRICE_CHANGE.before;
}

/** True while the "lock in $29" campaign runs (and the old price can still be locked in). */
export function isLockInWindow(at: Date = new Date()): boolean {
  const t = at.getTime();
  return t >= ms(LOCK_IN_CAMPAIGN.startsAt) && t < ms(LOCK_IN_CAMPAIGN.endsAt);
}

/** True before the change: the current price can still be locked in (used for "price goes up" notes). */
export function canStillLockIn(at: Date = new Date()): boolean {
  return !isPriceChangeInEffect(at);
}

function usd(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars.toLocaleString("en-US")}` : `$${dollars.toFixed(2)}`;
}

/** Catalog cents as stored in plans (annual is stored as its monthly equivalent). */
export function catalogCents(p: ListPrices): { price_monthly_cents: number; price_annual_cents: number } {
  return { price_monthly_cents: p.monthlyCents, price_annual_cents: Math.round(p.annualCents / 12) };
}

/** Formatted figures for copy. Every value is derived, so a new schedule only edits PRICE_CHANGE. */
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

/** "January 30" */
export const PRICE_CHANGE_DAY_LABEL = "January 30";
/** The last day the current price can be locked in (Central time). */
export const LOCK_IN_LAST_DAY_LABEL = "January 29";
