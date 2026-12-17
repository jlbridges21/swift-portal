/**
 * Photography profit per shoot calculator. Pure: no React, no network.
 *
 * Revenue is the shoot price plus any travel fee charged. Costs are mileage (round-trip miles
 * x your cost per mile), the card fee (percent + fixed, on the whole amount, when the client
 * pays by card), outsourced editing, and software and other per-shoot costs. Hours are shoot
 * time + round-trip drive time + your own editing time + admin time. Effective hourly pay is
 * profit / hours. Everything is before income and self-employment tax.
 */

export type EditMode = "self" | "outsourced";

export type ProfitState = {
  /** Dollars. */
  price: number;
  /** Dollars, travel fee charged to the client (0 = none). */
  travelFee: number;
  shootHours: number;
  editMode: EditMode;
  /** Your own editing time, hours (used when editMode is "self"). */
  editHours: number;
  /** Dollars paid to an editor per shoot (used when editMode is "outsourced"). */
  editCost: number;
  /** Round-trip drive time, minutes. */
  driveMinutes: number;
  /** Round-trip driving miles. */
  driveMiles: number;
  /** Dollars per mile. */
  mileageRate: number;
  /** Client pays by card. */
  byCard: boolean;
  /** Percent, e.g. 2.9. */
  cardPct: number;
  /** Dollars per payment, e.g. 0.3. */
  cardFixed: number;
  /** Dollars per shoot: software, gallery, storage spread across your shoots. */
  software: number;
  /** Dollars per shoot: parking, assistant, batteries, anything else. */
  other: number;
  /** Booking, messages and delivery time, minutes. */
  adminMinutes: number;
};

/** IRS business standard mileage rates for 2026 (irs.gov, checked December 16, 2026). An example default only. */
export const IRS_MILEAGE_URL = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
export const IRS_MILEAGE_2026_H2_CENTS = 76;
export const IRS_MILEAGE_2026_H1_CENTS = 72.5;

/** Example numbers, not recommendations. Card fee matches Stripe's US online card rate (stripe.com/pricing). */
export const PROFIT_DEFAULTS: ProfitState = {
  price: 250,
  travelFee: 0,
  shootHours: 1.5,
  editMode: "self",
  editHours: 1,
  editCost: 40,
  driveMinutes: 60,
  driveMiles: 40,
  mileageRate: IRS_MILEAGE_2026_H2_CENTS / 100,
  byCard: true,
  cardPct: 2.9,
  cardFixed: 0.3,
  software: 8,
  other: 0,
  adminMinutes: 20,
};

const num = (v: unknown, d: number, min: number, max: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : d;
  return Math.min(max, Math.max(min, n));
};

export function sanitizeProfit(s: ProfitState): ProfitState {
  const d = PROFIT_DEFAULTS;
  return {
    price: num(s.price, d.price, 0, 100_000),
    travelFee: num(s.travelFee, d.travelFee, 0, 10_000),
    shootHours: num(s.shootHours, d.shootHours, 0, 24),
    editMode: s.editMode === "outsourced" ? "outsourced" : "self",
    editHours: num(s.editHours, d.editHours, 0, 100),
    editCost: num(s.editCost, d.editCost, 0, 10_000),
    driveMinutes: num(s.driveMinutes, d.driveMinutes, 0, 1_440),
    driveMiles: num(s.driveMiles, d.driveMiles, 0, 2_000),
    mileageRate: num(s.mileageRate, d.mileageRate, 0, 10),
    byCard: typeof s.byCard === "boolean" ? s.byCard : d.byCard,
    cardPct: num(s.cardPct, d.cardPct, 0, 10),
    cardFixed: num(s.cardFixed, d.cardFixed, 0, 5),
    software: num(s.software, d.software, 0, 10_000),
    other: num(s.other, d.other, 0, 10_000),
    adminMinutes: num(s.adminMinutes, d.adminMinutes, 0, 1_440),
  };
}

export type CostKey = "mileage" | "card" | "editing" | "software" | "other";
export const COST_LABELS: Record<CostKey, string> = {
  mileage: "Mileage",
  card: "Card fee",
  editing: "Outsourced editing",
  software: "Software",
  other: "Other costs",
};

export type ProfitResult = {
  revenue: number;
  costs: Record<CostKey, number>;
  totalCosts: number;
  profit: number;
  /** Hours you spend on the job. */
  hours: number;
  hoursBreakdown: { shoot: number; drive: number; edit: number; admin: number };
  /** Profit per hour of your time; null when hours is 0. */
  hourly: number | null;
  /** Profit / revenue; null when revenue is 0. */
  margin: number | null;
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function profitPerShoot(s: ProfitState): ProfitResult {
  const revenue = s.price + s.travelFee;
  const costs: Record<CostKey, number> = {
    mileage: round2(s.driveMiles * s.mileageRate),
    card: s.byCard && revenue > 0 ? round2((revenue * s.cardPct) / 100 + s.cardFixed) : 0,
    editing: s.editMode === "outsourced" ? s.editCost : 0,
    software: s.software,
    other: s.other,
  };
  const totalCosts = round2(Object.values(costs).reduce((a, b) => a + b, 0));
  const profit = round2(revenue - totalCosts);
  const hoursBreakdown = {
    shoot: s.shootHours,
    drive: s.driveMinutes / 60,
    edit: s.editMode === "self" ? s.editHours : 0,
    admin: s.adminMinutes / 60,
  };
  const hours = hoursBreakdown.shoot + hoursBreakdown.drive + hoursBreakdown.edit + hoursBreakdown.admin;
  return {
    revenue,
    costs,
    totalCosts,
    profit,
    hours,
    hoursBreakdown,
    hourly: hours > 0 ? profit / hours : null,
    margin: revenue > 0 ? profit / revenue : null,
  };
}

export type Sensitivity = { id: string; label: string; profitDelta: number; hourlyDelta: number | null };

/** "What changes the most": small, realistic changes and what each does to profit and hourly pay. */
export function sensitivity(s: ProfitState): Sensitivity[] {
  const base = profitPerShoot(s);
  const milesPerMinute = s.driveMinutes > 0 ? s.driveMiles / s.driveMinutes : 2 / 3;
  const scenarios: { id: string; label: string; next: ProfitState }[] = [
    {
      id: "drive",
      label: `15 more minutes of driving (about ${Math.round(15 * milesPerMinute)} more miles)`,
      next: { ...s, driveMinutes: s.driveMinutes + 15, driveMiles: s.driveMiles + 15 * milesPerMinute },
    },
    s.editMode === "self"
      ? { id: "edit", label: "30 more minutes of editing", next: { ...s, editHours: s.editHours + 0.5 } }
      : { id: "edit", label: "Editor charges $10 more", next: { ...s, editCost: s.editCost + 10 } },
    { id: "admin", label: "15 fewer minutes of admin", next: { ...s, adminMinutes: Math.max(0, s.adminMinutes - 15) } },
    { id: "price25", label: "Charge $25 more", next: { ...s, price: s.price + 25 } },
    ...(s.byCard ? [{ id: "nocard", label: "No card fee on this job (for example, passed to the client)", next: { ...s, byCard: false } }] : []),
  ];
  return scenarios
    .map(({ id, label, next }) => {
      const r = profitPerShoot(next);
      return {
        id,
        label,
        profitDelta: round2(r.profit - base.profit),
        hourlyDelta: r.hourly != null && base.hourly != null ? r.hourly - base.hourly : null,
      };
    })
    .sort((a, b) => Math.abs(b.hourlyDelta ?? b.profitDelta) - Math.abs(a.hourlyDelta ?? a.profitDelta));
}

export function usd(dollars: number, opts: { cents?: boolean } = {}): string {
  const showCents = opts.cents ?? !Number.isInteger(Math.round(dollars * 100) / 100);
  return dollars.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  });
}

/** "+$4.20" / "-$4.20". */
export function signedUsd(dollars: number): string {
  const r = Math.round(dollars * 100) / 100;
  if (r === 0) return "$0";
  return `${r > 0 ? "+" : "-"}${usd(Math.abs(r), { cents: true })}`;
}

export function hoursText(h: number): string {
  const mins = Math.round(h * 60);
  const hh = Math.floor(mins / 60);
  const mm = mins % 60;
  if (hh === 0) return `${mm} min`;
  return mm === 0 ? `${hh} hr` : `${hh} hr ${mm} min`;
}
