/**
 * Editable, deterministic templates (no AI): review replies and project posts.
 * Replies never mention project details, addresses or anything private — the owner adds
 * specifics themselves if they want to. Posts use only public portfolio facts.
 */

export type ReplyScenario = "positive" | "short_positive" | "detailed_positive" | "constructive" | "mixed" | "negative";

export const REPLY_SCENARIOS: { key: ReplyScenario; label: string }[] = [
  { key: "positive", label: "Positive" },
  { key: "short_positive", label: "Short thank-you" },
  { key: "detailed_positive", label: "Detailed positive" },
  { key: "constructive", label: "Constructive criticism" },
  { key: "mixed", label: "Mixed feedback" },
  { key: "negative", label: "Negative" },
];

/** First name only, and only when the reviewer chose to show a real-looking name. */
export function reviewerFirstName(displayName: string, anonymous: boolean): string {
  if (anonymous) return "";
  const first = displayName.trim().split(/\s+/)[0] ?? "";
  if (!first || /^a$/i.test(first) || /google user/i.test(displayName) || first.length > 30 || /[^\p{L}'-]/u.test(first)) return "";
  return first;
}

export function suggestScenario(stars: number, comment: string): ReplyScenario {
  const len = comment.trim().length;
  if (stars >= 5) return len === 0 ? "short_positive" : len > 220 ? "detailed_positive" : "positive";
  if (stars === 4) return len > 0 && /\bbut\b|however|wish|could have|only/i.test(comment) ? "mixed" : "positive";
  if (stars === 3) return "mixed";
  if (stars === 2) return "constructive";
  return "negative";
}

export function replyTemplate(scenario: ReplyScenario, ctx: { firstName: string; businessName: string; ownerName?: string }): string {
  const hi = ctx.firstName ? `Hi ${ctx.firstName}, ` : "";
  const Hi = ctx.firstName ? `Hi ${ctx.firstName}, t` : "T";
  const sign = ctx.ownerName ? `\n\n— ${ctx.ownerName}, ${ctx.businessName}` : `\n\n— ${ctx.businessName}`;
  switch (scenario) {
    case "short_positive":
      return `${Hi}hank you so much for the five stars! We really appreciate it.${sign}`;
    case "positive":
      return `${Hi}hank you for taking the time to share your experience. We appreciate your kind words and the opportunity to work with you.${sign}`;
    case "detailed_positive":
      return `${Hi}hank you for such a thoughtful review. It means a lot to our team to hear that the experience worked well for you, and we appreciate you taking the time to write it. We’d be glad to help again whenever you need us.${sign}`;
    case "mixed":
      return `${hi}${ctx.firstName ? "thank" : "Thank"} you for the honest feedback. We’re glad parts of the experience went well, and we take your other points seriously — we’re always looking for ways to improve. If you’d like to talk anything through, please reach out to us directly.${sign}`;
    case "constructive":
      return `${hi}${ctx.firstName ? "thank" : "Thank"} you for letting us know. We’re sorry the experience didn’t fully meet your expectations, and we appreciate the specific feedback. We’ve shared it with our team, and we’d welcome the chance to discuss it with you directly.${sign}`;
    case "negative":
      return `${hi}${ctx.firstName ? "we’re" : "We’re"} sorry to hear about your experience. This isn’t the standard we aim for, and we’d like to understand what happened and make it right where we can. Please contact us directly so we can follow up.${sign}`;
  }
}

/** Advisory checks before posting a public reply (never blocks; the owner decides). */
export function replyWarnings(text: string): string[] {
  const w: string[] = [];
  if (/\b\d{1,5}\s+[A-Za-z0-9.'-]+\s+(st|street|ave|avenue|rd|road|dr|drive|ln|lane|blvd|ct|court|way|pl|place)\b/i.test(text)) w.push("This looks like it includes a street address — keep client and property details private.");
  if (/\b(invoice|refund|paid|payment|\$\s?\d)/i.test(text)) w.push("Avoid discussing payments or invoices in a public reply.");
  if (/@[a-z0-9-]+\.[a-z]{2,}/i.test(text) || /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(text)) w.push("Replies are public. Consider whether to include contact details.");
  if (/\b(liar|lying|fake review|ridiculous|stupid)\b/i.test(text)) w.push("Keep the tone calm and respectful — future clients read replies too.");
  return w;
}

// ── Posts ───────────────────────────────────────────────────────────────────

export type PostTemplateInput = {
  businessName: string;
  projectTitle: string;
  projectDescription: string;
  category: string;
  place: string | null;
};

function lowerFirst(s: string): string {
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

/** Uses only public portfolio facts. No invented property details. */
export function projectPostText(p: PostTemplateInput): string {
  const what = p.category ? `${lowerFirst(p.category)}` : "photography";
  const where = p.place ? ` in ${p.place}` : "";
  const desc = p.projectDescription.replace(/\s+/g, " ").trim();
  const descLine = desc && desc.length <= 400 && !/https?:|www\./i.test(desc) ? ` ${desc.endsWith(".") ? desc : `${desc}.`}` : "";
  return `Recently completed: ${p.projectTitle} — ${what}${where}.${descLine} Explore the project on our website, and get in touch to book your next shoot with ${p.businessName}.`.slice(0, 1500);
}

export const POST_KINDS = [
  { key: "project", label: "Recent project" },
  { key: "service", label: "New service" },
  { key: "update", label: "Business update" },
  { key: "availability", label: "Seasonal availability" },
] as const;

export function genericPostText(kind: "service" | "update" | "availability", ctx: { businessName: string; serviceName?: string }): string {
  switch (kind) {
    case "service":
      return `${ctx.businessName} now offers ${ctx.serviceName || "[service]"}. Visit our website to learn more or request a booking.`;
    case "update":
      return `An update from ${ctx.businessName}: [your update]. Visit our website for details.`;
    case "availability":
      return `${ctx.businessName} has availability for [month or season]. Request a booking on our website to reserve your date.`;
  }
}

export const CTA_TYPES = [
  { key: "LEARN_MORE", label: "Learn more" },
  { key: "BOOK", label: "Book" },
  { key: "CALL", label: "Call now" },
  { key: "NONE", label: "No button" },
] as const;
