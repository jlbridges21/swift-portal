/**
 * Checks the January 30, 2027 price change and the "lock in $29" campaign without a database or
 * Stripe: the schedule boundaries, every derived price, the comeback coupon, the campaign trigger,
 * the dated waits, and the rendered emails before and after the change (by moving the clock).
 *
 *   npx tsx scripts/verify-price-schedule.ts [out-dir]   (out-dir: also writes the rendered HTML)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RealDate = Date;
let fakeNow: number | null = null;
/** Moves "now" for everything (new Date(), Date.now()). */
function setNow(iso: string | null) {
  fakeNow = iso ? new RealDate(iso).getTime() : null;
}
class FakeDate extends RealDate {
  constructor(...args: unknown[]) {
    if (args.length === 0) super(fakeNow ?? RealDate.now());
    else super(...(args as [string]));
  }
  static now() {
    return fakeNow ?? RealDate.now();
  }
}
globalThis.Date = FakeDate as DateConstructor;

let failures = 0;
let passed = 0;
function check(name: string, cond: boolean, detail?: unknown) {
  if (cond) passed++;
  else {
    failures++;
    console.error(`FAIL ${name}`, detail ?? "");
  }
}

async function main() {
  const out = process.argv[2] ?? null;
  if (out) mkdirSync(out, { recursive: true });

  const ps = await import("@/lib/pricing-schedule");
  const { comebackOfferTerms } = await import("@/lib/comeback-offer");
  const { priceVariables, sampleBusinessContext } = await import("@/lib/lifecycle/context");
  const { findTriggerCandidates } = await import("@/lib/lifecycle/triggers");
  const { waitTarget } = await import("@/lib/lifecycle/engine");
  const { getSequence } = await import("@/lib/lifecycle/registry");
  const { renderLifecycleEmail } = await import("@/lib/lifecycle/render");
  const { buildLinkResolver, buildFooterLinks } = await import("@/lib/lifecycle/links");
  const { validateSequences } = await import("@/lib/lifecycle/sequences/validate");

  // 1. Schedule boundaries.
  check("before change", !ps.isPriceChangeInEffect(new Date("2027-01-30T05:59:59Z")));
  check("at change", ps.isPriceChangeInEffect(new Date("2027-01-30T06:00:00Z")));
  check("list before", ps.listPricesAt(new Date("2027-01-29T12:00:00Z")).monthlyCents === 2900);
  check("list after", ps.listPricesAt(new Date("2027-01-30T06:00:00Z")).monthlyCents === 3900);
  check("window not yet", !ps.isLockInWindow(new Date("2026-12-05T15:29:59Z")));
  check("window open", ps.isLockInWindow(new Date("2026-12-05T15:30:00Z")));
  check("labels default", ps.priceChangeDayLabel() === "January 30" && ps.lockInLastDayLabel() === "January 29", [ps.priceChangeDayLabel(), ps.lockInLastDayLabel()]);
  check("date value", ps.priceChangeDateValue() === "2027-01-30", ps.priceChangeDateValue());

  // 1b. Moving the date (the /platform/plans setting).
  check("central midnight CST", ps.centralMidnightIso("2027-02-27") === "2027-02-27T06:00:00.000Z", ps.centralMidnightIso("2027-02-27"));
  check("central midnight CDT", ps.centralMidnightIso("2027-04-15") === "2027-04-15T05:00:00.000Z", ps.centralMidnightIso("2027-04-15"));
  check("central midnight invalid", ps.centralMidnightIso("2027-02-30") === null && ps.centralMidnightIso("soon") === null);
  const moved = ps.withChangeDate(ps.centralMidnightIso("2027-02-27")!);
  check("moved labels", ps.priceChangeDayLabel(moved) === "February 27" && ps.lockInLastDayLabel(moved) === "February 26");
  check("moved: still $29 on Jan 30", ps.listPricesAt(new Date("2027-01-30T12:00:00Z"), moved).monthlyCents === 2900);
  check("moved: $39 on Feb 27", ps.listPricesAt(new Date("2027-02-27T06:00:00Z"), moved).monthlyCents === 3900);
  check("moved: window open Feb 10", ps.isLockInWindow(new Date("2027-02-10T12:00:00Z"), moved));
  check("window last second", ps.isLockInWindow(new Date("2027-01-30T05:59:59Z")));
  check("window closed", !ps.isLockInWindow(new Date("2027-01-30T06:00:00Z")));
  check("catalog after", JSON.stringify(ps.catalogCents(ps.PRICE_CHANGE.after)) === JSON.stringify({ price_monthly_cents: 3900, price_annual_cents: 3250 }));
  check("catalog before", JSON.stringify(ps.catalogCents(ps.PRICE_CHANGE.before)) === JSON.stringify({ price_monthly_cents: 2900, price_annual_cents: 2400 }));

  // 2. Every derived figure.
  const before = ps.priceFigures(ps.PRICE_CHANGE.before);
  const after = ps.priceFigures(ps.PRICE_CHANGE.after);
  const expectBefore = { monthly: "$29", annual: "$288", annualPerMonth: "$24", yearOfMonthly: "$348", annualSavings: "$60", introMonthly: "$24", introAnnual: "$263", introAnnualVsMonthly: "$85", comebackFirstMonth: "$9" };
  const expectAfter = { monthly: "$39", annual: "$390", annualPerMonth: "$32.50", yearOfMonthly: "$468", annualSavings: "$78", introMonthly: "$34", introAnnual: "$365", introAnnualVsMonthly: "$103", comebackFirstMonth: "$9" };
  check("figures before", JSON.stringify(before) === JSON.stringify(expectBefore), before);
  check("figures after", JSON.stringify(after) === JSON.stringify(expectAfter), after);
  const pv = priceVariables(ps.PRICE_CHANGE.after);
  check("lock-in vars", pv.lockInPrice === "$29" && pv.newPrice === "$39" && pv.newPriceAnnual === "$390" && pv.lockInYearlySavings === "$120", pv);

  // 3. Comeback: always $9 for the first month.
  check("comeback before", comebackOfferTerms(new Date("2027-01-29T12:00:00Z")).amountOffCents === 2000);
  check("comeback after", comebackOfferTerms(new Date("2027-01-30T06:00:00Z")).amountOffCents === 3000);

  // 4. Campaign trigger: who enters, and when.
  const biz = (id: string, status: string, extra: Record<string, unknown> = {}) => ({
    id, name: id, status: "active", deleted_at: null, subscription_status: status, trial_ends_at: "2027-01-05T00:00:00Z",
    comped_until: null, comped_reason: null, subscription_current_period_end: null, subscription_cancel_at_period_end: false,
    billing_email: `${id}@example.com`, lifecycle_emails_suppressed: false, owner_user_id: null, created_at: "2026-12-01T00:00:00Z", ...extra,
  });
  const snapshot = (nowIso: string) => ({
    now: new Date(nowIso),
    businesses: [
      biz("trialing", "trialing"),
      biz("expired", "trial_expired", { trial_ends_at: "2026-10-01T00:00:00Z" }),
      biz("canceled", "canceled"),
      biz("active", "active"),
      biz("pastdue", "past_due"),
      biz("comped", "comped", { comped_until: "2030-01-01T00:00:00Z" }),
      biz("suppressed", "trialing", { lifecycle_emails_suppressed: true }),
      biz("lateTrial", "trialing", { created_at: "2027-01-15T00:00:00Z", trial_ends_at: "2027-01-29T00:00:00Z" }),
    ],
    journey: new Map(), firstPaidAt: new Map(), lastFailedAt: new Map(), firstDelivery: new Map(), partners: [],
    priceSchedule: ps.DEFAULT_PRICE_SCHEDULE,
  });
   
  const ids = async (nowIso: string) => (await findTriggerCandidates("price_lock_in_window", snapshot(nowIso) as any)).map((c) => c.subjectId).sort();
  check("trigger before window", (await ids("2026-12-04T12:00:00Z")).length === 0);
   
  const movedIds = (await findTriggerCandidates("price_lock_in_window", { ...snapshot("2027-02-10T12:00:00Z"), priceSchedule: moved } as any)).length;
  check("trigger follows moved date", movedIds > 0 && (await ids("2027-02-10T12:00:00Z")).length === 0, movedIds);
  const inWindow = await ids("2027-01-16T12:00:00Z");
  check("trigger in window", JSON.stringify(inWindow) === JSON.stringify(["canceled", "expired", "lateTrial", "trialing"]), inWindow);
  check("trigger after window", (await ids("2027-01-30T06:00:00Z")).length === 0);
   
  const late = (await findTriggerCandidates("price_lock_in_window", snapshot("2027-01-16T12:00:00Z") as any)).find((c) => c.subjectId === "lateTrial");
  check("late trial enters at its start", late?.triggeredAt === "2027-01-15T00:00:00.000Z", late);

  // 5. Dated waits land at 9:30 AM Central.
  const seq = getSequence("price_lock_in")!;
  const ctx = sampleBusinessContext(new Date("2026-12-30T16:00:00Z"));
  const wt = (key: string) => {
    const s = seq.steps.find((x) => x.key === key);
     
    return new RealDate(waitTarget(s as any, ctx, new RealDate("2026-12-30T16:00:00Z").getTime())!).toISOString();
  };
  check("L2 Jan 20 9:30 CT", wt("l_wait_10") === "2027-01-20T15:30:00.000Z", wt("l_wait_10"));
  check("L3 Jan 27 9:30 CT", wt("l_wait_3") === "2027-01-27T15:30:00.000Z", wt("l_wait_3"));
  check("L4 Jan 29 9:30 CT", wt("l_wait_1") === "2027-01-29T15:30:00.000Z", wt("l_wait_1"));
  check("end at change", wt("l_wait_change") === "2027-01-30T06:00:00.000Z", wt("l_wait_change"));
  check("L2 3 weeks Jan 9 9:30 CT", wt("l_wait_21") === "2027-01-09T15:30:00.000Z", wt("l_wait_21"));
  const movedCtx = sampleBusinessContext(new Date("2026-12-30T16:00:00Z"), moved);
  const s1 = seq.steps.find((x) => x.key === "l_wait_1");
   
  const movedLast = new RealDate(waitTarget(s1 as any, movedCtx, new RealDate("2026-12-30T16:00:00Z").getTime())!).toISOString();
  check("moved: last-day email Feb 26", movedLast === "2027-02-26T15:30:00.000Z", movedLast);
  const { sequenceWindow } = await import("@/lib/lifecycle/schedule");
  const win = sequenceWindow(seq, moved);
  check("moved: campaign ends Feb 27", win?.endsAt === new RealDate("2027-02-27T06:00:00.000Z").getTime(), win);
  check("sequences valid", validateSequences().length === 0, validateSequences());

  // 6. Rendered copy, before and after the change.
  const render = (seqKey: string, stepKey: string, nowIso: string, tweak?: (c: ReturnType<typeof sampleBusinessContext>) => void, schedule = ps.DEFAULT_PRICE_SCHEDULE) => {
    setNow(nowIso);
    const s = getSequence(seqKey)!;
    const step = s.steps.find((x) => x.key === stepKey);
    if (!step || step.kind !== "email") throw new Error(`no email ${seqKey}:${stepKey}`);
    const c = sampleBusinessContext(new Date(nowIso), schedule);
    tweak?.(c);
    const link = buildLinkResolver({ ctx: c, sequenceKey: s.key, stepKey: step.key, preview: true });
    const r = renderLifecycleEmail({ step, content: step.content, ctx: c, link, footer: buildFooterLinks({ ctx: c, preview: true }) });
    setNow(null);
    if (out) writeFileSync(join(out, `${seqKey}--${stepKey}--${nowIso.slice(0, 10)}.html`), r.html);
    return r;
  };
  const expired = (c: ReturnType<typeof sampleBusinessContext>) => {
    c.flags.on_trial = false;
    if (c.meta) c.meta.subscriptionStatus = "trial_expired";
  };

  const l1 = render("price_lock_in", "l1_announce", "2026-12-30T16:00:00Z");
  check("L1 subject", l1.subject === "Lock in $29 a month before January 30", l1.subject);
  check("L1 card", l1.text.includes("Before January 30: $29/mo") && l1.text.includes("From January 30: $39/mo"), l1.text);
  check("L1 trial offer", l1.text.includes("$24/mo for 3 months") && l1.text.includes("plan=monthly"), l1.text);
  check("L1 no duplicate lock-in line", !l1.text.includes("Subscribe before January 30 and keep"), l1.text);
  const l1x = render("price_lock_in", "l1_announce", "2026-12-30T16:00:00Z", expired);
  check("L1 expired gets comeback", l1x.text.includes("$9 for your first month") && l1x.text.includes("offer=comeback"), l1x.text);
  const l4 = render("price_lock_in", "l4_last_day", "2027-01-29T16:00:00Z");
  check("L5 subject", l4.subject === "Last day to lock in $29 a month", l4.subject);
  const l1Moved = render("price_lock_in", "l1_announce", "2027-01-10T16:00:00Z", undefined, moved);
  check("moved: L1 says February 27", l1Moved.subject === "Lock in $29 a month before February 27" && l1Moved.text.includes("Before February 27"), l1Moved.subject);
  const b6Moved = render("trial_conversion", "b6_offer", "2027-02-05T16:00:00Z", undefined, moved);
  check("moved: B6 on Feb 5 still $24/$29 with lock-in", b6Moved.text.includes("$24 a month for your first 3 months") && b6Moved.text.includes("keep $29/mo"), b6Moved.text);

  const b6In = render("trial_conversion", "b6_offer", "2027-01-10T16:00:00Z");
  check("B6 in window shows lock-in", b6In.text.includes("Subscribe before January 30 and keep $29/mo"), b6In.text);
  const b6After = render("trial_conversion", "b6_offer", "2027-02-05T16:00:00Z");
  check("B6 after: $34 intro, $39 then", b6After.text.includes("$34 a month for your first 3 months") && b6After.text.includes("then $39"), b6After.text);
  check("B6 after: no lock-in", !b6After.text.includes("keep $29"), b6After.text);
  check("B6 after: annual $365/$390", b6After.text.includes("$365 for your first year (normally $390)"), b6After.text);
  const c4After = render("winback", "c4_comeback", "2027-02-05T16:00:00Z", expired);
  check("C4 after: $9 then $39", c4After.text.includes("$9 for your first month") && c4After.text.includes("Then $39/mo"), c4After.text);

  // A grandfathered customer (paid before the change) still sees their prices after it.
  const f3Old = render("customer_growth", "f3_annual_m2", "2027-03-01T16:00:00Z", (c) => {
    if (c.meta) c.meta.isPaying = true;
    Object.assign(c.vars, priceVariables(ps.PRICE_CHANGE.before));
  });
  check("F3 grandfathered keeps $288/$60", f3Old.subject === "Switch to annual and save $60 a year" && f3Old.text.includes("$288 a year"), f3Old.text);
  const f3New = render("customer_growth", "f3_annual_m2", "2027-04-01T16:00:00Z", (c) => {
    if (c.meta) c.meta.isPaying = true;
    Object.assign(c.vars, priceVariables(ps.PRICE_CHANGE.after));
  });
  check("F3 new customer $390/$78", f3New.subject === "Switch to annual and save $78 a year" && f3New.text.includes("$32.50 a month"), f3New.text);

  console.log(`verify-price-schedule: ${passed} checks passed, ${failures} failed`);
  if (failures) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
