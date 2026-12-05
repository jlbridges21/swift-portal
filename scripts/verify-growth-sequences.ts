/**
 * Checks the growth-gap sequences (src/lib/lifecycle/sequences/growth.ts) without a database or
 * Stripe: the snapshot-only triggers (who enters and when), the step graphs, and every new email
 * rendered for sample subjects with no empty variables or typed prices.
 *
 *   npx tsx scripts/verify-growth-sequences.ts [out-dir]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

let failures = 0;
let passed = 0;
function check(name: string, cond: boolean, detail?: unknown) {
  if (cond) passed++;
  else {
    failures++;
    console.error(`FAIL ${name}`, detail ?? "");
  }
}

const DAY = 86_400_000;

async function main() {
  const out = process.argv[2] ?? null;
  if (out) mkdirSync(out, { recursive: true });
  const { findTriggerCandidates } = await import("@/lib/lifecycle/triggers");
  const { GROWTH_SEQUENCES } = await import("@/lib/lifecycle/sequences/growth");
  const { SEQUENCES } = await import("@/lib/lifecycle/sequences");
  const { validateSequences } = await import("@/lib/lifecycle/sequences/validate");
  const { sampleBusinessContext, samplePartnerContext } = await import("@/lib/lifecycle/context");
  const { renderLifecycleEmail } = await import("@/lib/lifecycle/render");
  const { buildLinkResolver, buildFooterLinks } = await import("@/lib/lifecycle/links");
  const { DEFAULT_PRICE_SCHEDULE } = await import("@/lib/pricing-schedule");

  const now = new Date("2027-03-10T16:00:00Z");
  const t = (offsetDays: number) => new Date(now.getTime() + offsetDays * DAY).toISOString();
  const biz = (id: string, status: string, extra: Record<string, unknown> = {}) => ({
    id, name: id, status: "active", deleted_at: null, subscription_status: status, trial_ends_at: null,
    comped_until: null, comped_reason: null, subscription_current_period_end: null, subscription_cancel_at_period_end: false,
    billing_email: `${id}@example.com`, lifecycle_emails_suppressed: false, owner_user_id: null, created_at: t(-30), ...extra,
  });
  const snapshot = {
    now,
    businesses: [
      biz("abandoned", "trial_expired", { trial_ends_at: t(-20) }),
      biz("abandonedFresh", "trialing", { trial_ends_at: t(10) }),
      biz("abandonedOld", "trialing", { trial_ends_at: t(10) }),
      biz("subscribeSignup", "incomplete", { created_at: t(-1) }),
      biz("customer", "active", { subscription_current_period_end: t(20) }),
      biz("annualYear1", "active", { subscription_current_period_end: t(20) }),
      biz("annualSoon", "active", { subscription_current_period_end: t(20) }),
      biz("annualCanceling", "active", { subscription_current_period_end: t(20), subscription_cancel_at_period_end: true }),
      biz("anniversary", "active"),
      biz("anniversaryLate", "active"),
    ],
    journey: new Map<string, Record<string, unknown>>([
      ["abandoned", { last_checkout_at: t(-1) }],
      ["abandonedFresh", { last_checkout_at: new Date(now.getTime() - 30 * 60_000).toISOString() }],
      ["abandonedOld", { last_checkout_at: t(-20) }],
      ["subscribeSignup", { signup_path: "subscribe" }],
      ["customer", { last_checkout_at: t(-1), subscription_interval: "monthly" }],
      ["annualYear1", { subscription_interval: "annual" }],
      ["annualSoon", { subscription_interval: "annual" }],
      ["annualCanceling", { subscription_interval: "annual" }],
    ]),
    firstPaidAt: new Map<string, string>([
      ["customer", t(-100)],
      ["annualYear1", t(-345)],
      ["annualSoon", t(-710)],
      ["annualCanceling", t(-710)],
      ["anniversary", t(-735)],
      ["anniversaryLate", t(-800)],
    ]),
    lastFailedAt: new Map(),
    firstDelivery: new Map(),
    partners: [
      { id: "partnerOld", status: "active", approved_at: t(-300), email: "p1@example.com" },
      { id: "partnerNew", status: "active", approved_at: t(-60), email: "p2@example.com" },
    ],
    priceSchedule: DEFAULT_PRICE_SCHEDULE,
  };
   
  const ids = async (trigger: string) => (await findTriggerCandidates(trigger as any, snapshot as any)).map((c) => `${c.subjectId}|${c.cycleKey}`).sort();

  const abandoned = await ids("checkout_abandoned");
  check(
    "checkout_abandoned: 2h to 14d, never paid",
    JSON.stringify(abandoned.map((x) => x.split("|")[0])) === JSON.stringify(["abandoned", "subscribeSignup"]),
    abandoned
  );
  const renewals = await ids("annual_renewal_upcoming");
  check("annual_renewal_upcoming: year two on, not canceling", JSON.stringify(renewals.map((x) => x.split("|")[0])) === JSON.stringify(["annualSoon"]), renewals);
  const anniversaries = await ids("paying_anniversary");
  check("paying_anniversary: within 30 days of the anniversary", JSON.stringify(anniversaries) === JSON.stringify(["anniversary|year-2"]), anniversaries);
  const quarters = await ids("partner_quarter");
  check("partner_quarter: 200+ days only", JSON.stringify(quarters) === JSON.stringify(["partnerOld|2027-Q1"]), quarters);

  check("all sequences valid", validateSequences().length === 0, validateSequences());
  check("10 growth sequences registered", GROWTH_SEQUENCES.every((g) => SEQUENCES.some((s) => s.key === g.key)) && GROWTH_SEQUENCES.length === 10);

  // Every new email renders with no empty placeholder and no typed plan price.
  let rendered = 0;
  for (const seq of GROWTH_SEQUENCES) {
    for (const step of seq.steps) {
      if (step.kind !== "email") continue;
      const ctx = seq.audience === "partner" ? samplePartnerContext(now) : sampleBusinessContext(now);
      const link = buildLinkResolver({ ctx, sequenceKey: seq.key, stepKey: step.key, preview: true });
      const r = renderLifecycleEmail({ step, content: step.content, ctx, link, footer: buildFooterLinks({ ctx, preview: true }) });
      rendered++;
      const all = `${r.subject}\n${r.preheader}\n${r.text}`;
      check(`${seq.key}:${step.key} no empty placeholder`, !/\{\{|undefined|NaN/.test(all), all.slice(0, 300));
      const typed = JSON.stringify(step.content).match(/\$(29|39|24|34|288|390|263|365)\b/);
      check(`${seq.key}:${step.key} no typed plan price`, !typed, typed?.[0]);
      if (out) writeFileSync(join(out, `${seq.key}--${step.key}.html`), r.html);
    }
  }
  console.log(`verify-growth-sequences: ${passed} checks passed, ${failures} failed (${rendered} emails rendered)`);
  if (failures) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
