/**
 * Checks the founder alert sequences (O1, O2): graph + copy rules, the alert variables for each
 * signup / conversion path, and renders both emails with sample data to HTML files.
 * Pure: no database reads or writes, no email sent.
 *
 *   npx tsx scripts/verify-founder-alerts.ts [outDir]
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { validateSequences } from "@/lib/lifecycle/sequences/validate";
import { founderNewCustomer, founderNewSignup } from "@/lib/lifecycle/sequences/founder-alerts";
import { founderAlertContext, founderAlertVars, type FounderAlertFacts } from "@/lib/lifecycle/founder-alerts";
import { sampleBusinessContext } from "@/lib/lifecycle/context";
import { buildFooterLinks, buildLinkResolver } from "@/lib/lifecycle/links";
import { renderLifecycleEmail } from "@/lib/lifecycle/render";

let failures = 0;
const check = (ok: boolean, label: string) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}`);
  if (!ok) failures += 1;
};

const issues = validateSequences().filter((i) => i.sequence.startsWith("founder_"));
for (const i of issues) console.log(`  ${i.level} ${i.sequence}/${i.step ?? ""}: ${i.message}`);
check(!issues.some((i) => i.level === "error"), "O1/O2 pass the sequence validator");

const base: FounderAlertFacts = {
  businessName: "Gulf Air Media",
  ownerName: "Sam Lee",
  ownerEmail: "sam@gulfair.com",
  createdAt: "2026-12-01T20:14:00Z",
  trialStartedAt: "2026-12-01T20:14:00Z",
  trialEndsAt: "2026-12-15T20:14:00Z",
  signupPath: "trial",
  partnerReferred: false,
  customerReferred: false,
  interval: null,
  recurringCents: null,
  firstChargeCents: null,
  firstPaidAt: null,
  paidAtSignup: false,
  conversionTiming: null,
};

const trial = founderAlertVars(base);
check(trial.signupPath === "Started the 14-day free trial (ends December 15, 2026)", `trial signup path: ${trial.signupPath}`);
check(trial.signupDate === "December 1, 2026 at 2:14 PM CT", `signup date: ${trial.signupDate}`);

const payNow = founderAlertVars({ ...base, signupPath: "subscribe", trialEndsAt: null, trialStartedAt: null });
check(payNow.signupPath === "Chose to pay now and skip the free trial", `pay-now signup path: ${payNow.signupPath}`);

const monthly = founderAlertVars({ ...base, interval: "monthly", recurringCents: 2900, firstChargeCents: 2400, firstPaidAt: "2026-12-09T15:00:00Z", conversionTiming: "during_trial" });
check(monthly.billingInterval === "Monthly", `monthly interval: ${monthly.billingInterval}`);
check(monthly.recurringPrice === "$29 a month", `monthly price: ${monthly.recurringPrice}`);
check(monthly.firstCharge === "$24 on December 9, 2026 (a discount or offer was applied)", `first charge: ${monthly.firstCharge}`);
check(monthly.conversionPath === "Converted from the free trial on day 8", `conversion: ${monthly.conversionPath}`);

const annualNow = founderAlertVars({ ...base, signupPath: "subscribe", trialEndsAt: null, interval: "annual", recurringCents: 28800, firstChargeCents: 28800, firstPaidAt: "2026-12-01T20:20:00Z", paidAtSignup: true });
check(annualNow.billingInterval === "Annual", `annual interval: ${annualNow.billingInterval}`);
check(annualNow.recurringPrice === "$288 a year ($24 a month)", `annual price: ${annualNow.recurringPrice}`);
check(annualNow.conversionPath === "Paid right away at signup, no free trial", `paid at signup: ${annualNow.conversionPath}`);

const late = founderAlertVars({ ...base, interval: "monthly", recurringCents: 2900, firstChargeCents: 900, firstPaidAt: "2027-01-20T15:00:00Z", conversionTiming: "after_expiry" });
check(late.conversionPath === "Came back and paid 35 days after the trial ended", `win-back: ${late.conversionPath}`);

const unknown = founderAlertVars({ ...base, businessName: "", ownerName: null });
check(Object.values(unknown).every((v) => typeof v === "string" && v.length > 0), "no alert variable is ever empty");

async function main() {
  const outDir = process.argv[2] || "/tmp";
  mkdirSync(outDir, { recursive: true });
  for (const seq of [founderNewSignup, founderNewCustomer]) {
    const step = seq.steps[0];
    if (step.kind !== "email") continue;
    const ctx = await founderAlertContext(sampleBusinessContext());
    check(ctx.recipients.length === 1 && ctx.recipients[0] === "jackson@shootportal.app", `${seq.letter} goes to ${ctx.recipients.join(", ")}`);
    const link = buildLinkResolver({ ctx, sequenceKey: seq.key, stepKey: step.key, preview: true });
    const out = renderLifecycleEmail({ step, content: step.content, ctx, link, footer: buildFooterLinks({ ctx, preview: true }) });
    check(!/\{\{/.test(out.html + out.subject), `${seq.letter} has no unfilled variables`);
    check(!/Unsubscribe/i.test(out.html), `${seq.letter} has no unsubscribe footer`);
    console.log(`     subject: ${out.subject}\n     preheader: ${out.preheader}`);
    writeFileSync(join(outDir, `${step.code}.html`), out.html);
    writeFileSync(join(outDir, `${step.code}.txt`), out.text);
  }
  console.log(failures ? `\n${failures} failed` : "\nall good");
  process.exit(failures ? 1 : 0);
}
void main();
