/**
 * Photographer hourly rate (cost of doing business) calculator. Pure: no React, no network.
 *
 * 1. Business costs a year = gear cost / years it lasts + insurance + software + vehicle + other.
 * 2. Net profit P needed so that P - self-employment tax - income tax = your take-home goal.
 *    - Self-employment tax (IRS): 15.3% (12.4% Social Security + 2.9% Medicare) on 92.35% of
 *      net earnings; the Social Security part stops at the 2026 wage base of $184,500.
 *    - Income tax: your own estimated rate, applied to P minus the deductible half of SE tax.
 *    Solved by bisection (take-home rises with P).
 * 3. Revenue needed = P + business costs. Billable hours a year = hours a week x (1 - non-billable
 *    share) x weeks. Hourly rate = revenue / billable hours. Per-shoot price = rate x hours per shoot.
 *
 * An estimate for planning, not tax advice: ignores the additional 0.9% Medicare tax, deductions
 * and credits beyond the SE deduction, and state rules except through your own income tax rate.
 */

export const IRS_SE_TAX_URL = "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
export const IRS_TOPIC_554_URL = "https://www.irs.gov/taxtopics/tc554";
/** irs.gov, checked December 16, 2026. */
export const SE_TAX_RATE = 0.153;
export const SE_SS_RATE = 0.124;
export const SE_MEDICARE_RATE = 0.029;
export const SE_NET_EARNINGS_FACTOR = 0.9235;
export const SS_WAGE_BASE_2026 = 184_500;
export const SE_MIN_NET_EARNINGS = 400;

export type HourlyRateState = {
  /** Dollars a year you want to keep after business costs and taxes. */
  takeHome: number;
  /** Dollars: what your camera, drone, lenses and computer cost to replace. */
  gearCost: number;
  /** Years the gear lasts. */
  gearYears: number;
  /** Dollars a year. */
  insurance: number;
  software: number;
  vehicle: number;
  other: number;
  /** Your estimated income tax rate, percent (federal + state). */
  incomeTaxPct: number;
  includeSeTax: boolean;
  hoursPerWeek: number;
  weeksPerYear: number;
  /** Percent of working hours that can't be billed (marketing, admin, learning). */
  nonBillablePct: number;
  /** Billable hours in one shoot (shoot, drive and editing). */
  hoursPerShoot: number;
};

/** Example numbers only. Income tax rate has no default claim: it's yours to set. */
export const HOURLY_DEFAULTS: HourlyRateState = {
  takeHome: 60_000,
  gearCost: 9_000,
  gearYears: 3,
  insurance: 1_200,
  software: 1_500,
  vehicle: 4_000,
  other: 2_000,
  incomeTaxPct: 12,
  includeSeTax: true,
  hoursPerWeek: 40,
  weeksPerYear: 48,
  nonBillablePct: 40,
  hoursPerShoot: 3,
};

const num = (v: unknown, d: number, min: number, max: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : d;
  return Math.min(max, Math.max(min, n));
};

export function sanitizeHourly(s: HourlyRateState): HourlyRateState {
  const d = HOURLY_DEFAULTS;
  return {
    takeHome: num(s.takeHome, d.takeHome, 0, 5_000_000),
    gearCost: num(s.gearCost, d.gearCost, 0, 1_000_000),
    gearYears: num(s.gearYears, d.gearYears, 1, 20),
    insurance: num(s.insurance, d.insurance, 0, 1_000_000),
    software: num(s.software, d.software, 0, 1_000_000),
    vehicle: num(s.vehicle, d.vehicle, 0, 1_000_000),
    other: num(s.other, d.other, 0, 1_000_000),
    incomeTaxPct: num(s.incomeTaxPct, d.incomeTaxPct, 0, 60),
    includeSeTax: typeof s.includeSeTax === "boolean" ? s.includeSeTax : d.includeSeTax,
    hoursPerWeek: num(s.hoursPerWeek, d.hoursPerWeek, 1, 100),
    weeksPerYear: num(s.weeksPerYear, d.weeksPerYear, 1, 52),
    nonBillablePct: num(s.nonBillablePct, d.nonBillablePct, 0, 95),
    hoursPerShoot: num(s.hoursPerShoot, d.hoursPerShoot, 0.25, 24),
  };
}

/** Self-employment tax on a year's net profit (Schedule SE, simplified: no other wages). */
export function selfEmploymentTax(netProfit: number): number {
  const earnings = netProfit * SE_NET_EARNINGS_FACTOR;
  if (netProfit <= 0 || earnings < SE_MIN_NET_EARNINGS) return 0;
  return Math.min(earnings, SS_WAGE_BASE_2026) * SE_SS_RATE + earnings * SE_MEDICARE_RATE;
}

export function taxesOn(netProfit: number, s: Pick<HourlyRateState, "incomeTaxPct" | "includeSeTax">) {
  const se = s.includeSeTax ? selfEmploymentTax(netProfit) : 0;
  const taxable = Math.max(0, netProfit - se / 2);
  const income = (taxable * s.incomeTaxPct) / 100;
  return { se, income, takeHome: netProfit - se - income };
}

export type HourlyResult = {
  gearPerYear: number;
  businessCosts: number;
  netProfit: number;
  seTax: number;
  incomeTax: number;
  revenue: number;
  billableHoursPerWeek: number;
  billableHoursPerYear: number;
  hourly: number;
  perShoot: number;
  shootsPerYear: number;
  shootsPerWeek: number;
};

export function requiredRate(s: HourlyRateState): HourlyResult {
  const gearPerYear = s.gearCost / s.gearYears;
  const businessCosts = gearPerYear + s.insurance + s.software + s.vehicle + s.other;

  let lo = 0;
  let hi = Math.max(1_000, s.takeHome * 4 + 1_000);
  while (taxesOn(hi, s).takeHome < s.takeHome) hi *= 2;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (taxesOn(mid, s).takeHome < s.takeHome) lo = mid;
    else hi = mid;
  }
  const netProfit = s.takeHome <= 0 ? 0 : hi;
  const t = taxesOn(netProfit, s);
  const revenue = netProfit + businessCosts;
  const billableHoursPerWeek = s.hoursPerWeek * (1 - s.nonBillablePct / 100);
  const billableHoursPerYear = billableHoursPerWeek * s.weeksPerYear;
  const hourly = billableHoursPerYear > 0 ? revenue / billableHoursPerYear : 0;
  const shootsPerYear = billableHoursPerYear / s.hoursPerShoot;
  return {
    gearPerYear,
    businessCosts,
    netProfit,
    seTax: t.se,
    incomeTax: t.income,
    revenue,
    billableHoursPerWeek,
    billableHoursPerYear,
    hourly,
    perShoot: hourly * s.hoursPerShoot,
    shootsPerYear,
    shootsPerWeek: shootsPerYear / s.weeksPerYear,
  };
}

export function usd0(dollars: number): string {
  return dollars.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function usd2(dollars: number): string {
  return dollars.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
