/**
 * Pure checks for the sequence graphs and their copy. No I/O: call validateSequences() from a
 * test, a script or the console and read the issues it returns (an empty list means all good).
 *
 * Graph: unique step keys, the entry exists, every next/yes/no/onEvent/onTimeout resolves, every
 * step is reachable from the entry, no cycles, waits are sane.
 * Copy (DESIGN.md rules): subject 30 to 50 characters and preheader 40 to 90 after filling the
 * variables with sample values; no em or en dashes; no "!" in subjects; no ALL CAPS words; at
 * most one emoji and only in the A5 / F1 celebration subjects; only known {{variables}} and
 * link:keys; billing stream only in dunning, cancellation, data retention and the founder alerts; letters have no headline/eyebrow.
 */
import type {
  EmailStep,
  LifecycleLinkKey,
  LifecycleVariable,
  SequenceDefinition,
  SequenceStep,
} from "@/lib/lifecycle/types";
import { SEQUENCES } from "./index";

export type SequenceIssue = {
  sequence: string;
  step?: string;
  level: "error" | "warning";
  message: string;
};

/** Representative values used to measure subject and preheader lengths. */
export const SAMPLE_VARIABLES: Record<LifecycleVariable, string> = {
  firstName: "Sam",
  businessName: "Coastal Light Media",
  planName: "Studio",
  price: "$29",
  projectCount: "9",
  deliveryCount: "12",
  clientCount: "5",
  bookingRequestCount: "3",
  photoCount: "1,240",
  paymentsCollected: "$1,240",
  featureCount: "2",
  setupDone: "3",
  trialEndDate: "December 18",
  trialEndDay: "Friday",
  daysLeft: "3",
  pauseDate: "December 19",
  endDate: "December 19",
  renewalDate: "January 15",
  renewalAmount: "$288",
  amount: "$29",
  cardLast4: "4242",
  cardExpiry: "03/27",
  milestone: "50",
  month: "November",
  partnerName: "Taylor",
  commissionRatePct: "20",
  payoutAmount: "$58",
  payableAmount: "$58",
  periodLabel: "November 2026",
  clicks: "14",
  trials: "2",
  earned: "$58",
  deletionDate: "March 4, 2027",
  daysUntilDeletion: "30",
  accessEndedDate: "December 4, 2026",
  storageSize: "4.2 GB",
  priceAnnual: "$288",
  priceAnnualMonthly: "$24",
  priceYearOfMonthly: "$348",
  annualSavings: "$60",
  introPrice: "$24",
  introAnnualPrice: "$263",
  introAnnualSavings: "$85",
  comebackPrice: "$9",
  lockInPrice: "$29",
  newPrice: "$39",
  newPriceAnnual: "$390",
  priceChangeDate: "January 30",
  lockInLastDay: "January 29",
  lockInYearlySavings: "$120",
  customerYears: "2",
  accountName: "Maya Torres",
  accountEmail: "maya@coastallightmedia.com",
  signupDate: "December 6, 2026 at 2:14 PM CT",
  signupPath: "Started the 14-day free trial (ends December 20, 2026)",
  referredBy: "Direct signup",
  billingInterval: "Monthly",
  recurringPrice: "$29 a month",
  firstCharge: "$24 on December 15, 2026 (a discount or offer was applied)",
  conversionPath: "Converted from the free trial on day 9",
};

const KNOWN_VARIABLES = new Set<string>(Object.keys(SAMPLE_VARIABLES));

const KNOWN_LINKS = new Set<string>([
  "dashboard", "newProject", "branding", "bookingPage", "payments", "website", "team", "billing",
  "seoVisibility", "calendar", "media", "propertyWebsites", "photoEditor",
  "checkoutIntro", "checkoutAnnual", "checkoutComeback", "checkoutBest", "switchAnnual", "updateCard", "keepAccount",
  "extend", "reopen", "reason:price", "reason:time", "reason:feature", "reason:switch",
  "nps:0", "nps:1", "nps:2", "nps:3", "nps:4", "nps:5", "nps:6", "nps:7", "nps:8", "nps:9", "nps:10",
  "keepPosted", "stopEmails", "academy", "walkthroughVideo", "setupCall", "featureRequest", "compare",
  "referral", "review", "partnerDashboard", "partnerKit", "partnerPayouts", "partnerPayoutSetup",
] satisfies LifecycleLinkKey[]);

/** Plan codes allowed one emoji in the subject (celebrations). */
const EMOJI_SUBJECT_CODES = new Set(["A5", "F1"]);
const BILLING_SEQUENCES = new Set(["dunning", "cancellation", "data_retention", "card_expiring", "annual_renewal", "founder_new_signup", "founder_new_customer"]);
/** Upper-case words that are fine (acronyms). */
const CAPS_ALLOWED = new Set(["OK", "SEO", "MLS", "GIF", "NPS", "PS", "FAQ", "QR", "RAW", "HDR", "NEF", "ARW", "DNG", "CSV", "PDF"]);

const EMOJI_RE = new RegExp("\\p{Extended_Pictographic}", "gu");
const DASH_RE = /[–—]/;

export function fillSample(text: string): string {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) =>
    name in SAMPLE_VARIABLES ? SAMPLE_VARIABLES[name as LifecycleVariable] : `{{${name}}}`
  );
}

/** Characters as a reader counts them (an emoji is one). */
function visibleLength(text: string): number {
  return Array.from(text).length;
}

function nextKeys(step: SequenceStep): string[] {
  switch (step.kind) {
    case "email":
    case "wait":
      return step.next ? [step.next] : [];
    case "condition":
      return [step.yes, step.no];
    case "waitFor":
      return [step.onEvent, step.onTimeout];
    case "exit":
      return [];
  }
}

function emailTexts(step: EmailStep): Array<[string, string]> {
  const c = step.content;
  const out: Array<[string, string]> = [
    ["subject", c.subject],
    ["preheader", c.preheader],
    ["body", c.body],
  ];
  if (c.eyebrow) out.push(["eyebrow", c.eyebrow]);
  if (c.headline) out.push(["headline", c.headline]);
  if (c.cta) out.push(["cta", c.cta.label]);
  if (c.secondary) out.push(["secondary", c.secondary.label]);
  if (c.ps) out.push(["ps", c.ps]);
  return out;
}

/** Copy checks for one email step. `sequenceKey` is used for the stream rule and issue labels. */
export function validateEmailStep(step: EmailStep, sequenceKey: string): SequenceIssue[] {
  const issues: SequenceIssue[] = [];
  const add = (level: SequenceIssue["level"], message: string) =>
    issues.push({ sequence: sequenceKey, step: step.key, level, message });
  const c = step.content;

  const subject = fillSample(c.subject);
  const subjectLen = visibleLength(subject);
  if (subjectLen < 30 || subjectLen > 50) add("error", `subject is ${subjectLen} chars (30 to 50): "${subject}"`);
  const preheader = fillSample(c.preheader);
  const preLen = visibleLength(preheader);
  if (preLen < 40 || preLen > 90) add("error", `preheader is ${preLen} chars (40 to 90): "${preheader}"`);
  if (c.subject.trim().toLowerCase() === c.preheader.trim().toLowerCase()) add("error", "preheader repeats the subject");
  if (c.subject.includes("!")) add("error", "subject has an exclamation mark");

  for (const [field, text] of emailTexts(step)) {
    if (DASH_RE.test(text)) add("error", `${field} has an em or en dash`);
    const emojis = text.match(EMOJI_RE) ?? [];
    if (emojis.length > 0) {
      const allowed = field === "subject" && EMOJI_SUBJECT_CODES.has(step.code) && emojis.length === 1;
      if (!allowed) add("error", `${field} has an emoji (only one, only in A5/F1 subjects)`);
    }
    for (const word of text.replace(/\{\{[^}]*\}\}/g, " ").replace(/\]\([^)]*\)/g, "]").match(/\b[A-Z]{2,}\b/g) ?? []) {
      if (!CAPS_ALLOWED.has(word)) add("error", `${field} has an ALL CAPS word "${word}"`);
    }
    for (const m of text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)) {
      if (!KNOWN_VARIABLES.has(m[1])) add("error", `${field} uses unknown variable {{${m[1]}}}`);
    }
    for (const m of text.matchAll(/\]\(link:([^)]+)\)/g)) {
      if (!KNOWN_LINKS.has(m[1])) add("error", `${field} links to unknown key "${m[1]}"`);
    }
  }

  if (step.stream === "billing" && !BILLING_SEQUENCES.has(sequenceKey)) {
    add("error", "billing stream is only for dunning and cancellation");
  }
  if (step.template === "letter" && (c.headline || c.eyebrow)) add("warning", "letters don't render a headline or eyebrow");
  if (!c.cta && !/\]\((link:|https?:)/.test(c.body) && !(c.blocks && c.blocks.length > 0)) {
    add("warning", "no call to action, link or action block");
  }
  if (!step.label.trim()) add("error", "empty label");
  return issues;
}

export function validateSequence(seq: SequenceDefinition): SequenceIssue[] {
  const issues: SequenceIssue[] = [];
  const add = (level: SequenceIssue["level"], message: string, step?: string) =>
    issues.push({ sequence: seq.key, step, level, message });

  const byKey = new Map<string, SequenceStep>();
  for (const step of seq.steps) {
    if (byKey.has(step.key)) add("error", `duplicate step key "${step.key}"`, step.key);
    byKey.set(step.key, step);
  }
  if (!byKey.has(seq.entry)) add("error", `entry "${seq.entry}" is not a step`);

  for (const step of seq.steps) {
    for (const target of nextKeys(step)) {
      if (!byKey.has(target)) add("error", `points at missing step "${target}"`, step.key);
    }
    if (step.kind === "wait") {
      const w = step.wait;
      if ("until" in w) {
        if (!Number.isFinite(w.offsetDays)) add("error", "until wait needs a numeric offsetDays", step.key);
      } else if (!((w.days ?? 0) > 0 || (w.hours ?? 0) > 0)) {
        add("error", "wait has no duration", step.key);
      }
    }
    if (step.kind === "email") issues.push(...validateEmailStep(step, seq.key));
    if (step.kind === "email" && seq.audience === "partner" && step.category === "offers") {
      add("warning", "partner emails should use category account or tips", step.key);
    }
  }

  // Reachability and cycles (iterative DFS with colors).
  const color = new Map<string, 0 | 1 | 2>();
  const stack: Array<{ key: string; i: number }> = [];
  if (byKey.has(seq.entry)) {
    stack.push({ key: seq.entry, i: 0 });
    color.set(seq.entry, 1);
  }
  while (stack.length > 0) {
    const top = stack[stack.length - 1];
    const step = byKey.get(top.key);
    const nexts = step ? nextKeys(step).filter((k) => byKey.has(k)) : [];
    if (top.i < nexts.length) {
      const k = nexts[top.i++];
      const c = color.get(k) ?? 0;
      if (c === 1) add("error", `cycle: "${top.key}" loops back to "${k}"`, top.key);
      else if (c === 0) {
        color.set(k, 1);
        stack.push({ key: k, i: 0 });
      }
    } else {
      color.set(top.key, 2);
      stack.pop();
    }
  }
  for (const step of seq.steps) {
    if (!color.has(step.key)) add("error", "unreachable from the entry", step.key);
  }
  return issues;
}

export function validateSequences(seqs: SequenceDefinition[] = SEQUENCES): SequenceIssue[] {
  const issues: SequenceIssue[] = [];
  const seen = new Set<string>();
  for (const seq of seqs) {
    if (seen.has(seq.key)) issues.push({ sequence: seq.key, level: "error", message: "duplicate sequence key" });
    seen.add(seq.key);
    issues.push(...validateSequence(seq));
  }
  return issues;
}
