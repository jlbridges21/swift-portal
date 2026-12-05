/**
 * Renders every lifecycle sequence email with the Coastal Light Media sample data into one folder
 * of HTML files plus an index page, for a visual and copy review. No database, no sends.
 *
 *   npx tsx scripts/render-lifecycle-emails.ts <out-dir>
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SEQUENCES, G1_CARD_EXPIRING, G9_LOW_USAGE } from "@/lib/lifecycle/sequences";
import { sampleBusinessContext, samplePartnerContext } from "@/lib/lifecycle/context";
import { buildFooterLinks, buildLinkResolver } from "@/lib/lifecycle/links";
import { renderLifecycleEmail } from "@/lib/lifecycle/render";
import type { EmailStep } from "@/lib/lifecycle/types";

const out = process.argv[2];
if (!out) {
  console.error("Usage: npx tsx scripts/render-lifecycle-emails.ts <out-dir>");
  process.exit(1);
}
mkdirSync(out, { recursive: true });

const now = new Date();
const rows: string[] = [];
let count = 0;

function renderOne(seqKey: string, seqName: string, audience: "business" | "partner", step: EmailStep) {
  const ctx = audience === "partner" ? samplePartnerContext(now) : sampleBusinessContext(now);
  const link = buildLinkResolver({ ctx, sequenceKey: seqKey, stepKey: step.key, preview: true });
  const footer = buildFooterLinks({ ctx, preview: true });
  const r = renderLifecycleEmail({ step, content: step.content, ctx, link, footer });
  const file = `${seqKey}--${step.key}.html`;
  writeFileSync(join(out, file), r.html);
  writeFileSync(join(out, `${seqKey}--${step.key}.txt`), `Subject: ${r.subject}\nPreheader: ${r.preheader}\n\n${r.text}`);
  rows.push(
    `<tr><td>${seqName}</td><td>${step.code}</td><td><a href="${file}">${r.subject.replace(/</g, "&lt;")}</a></td><td>${r.preheader.replace(/</g, "&lt;")}</td><td>${r.subject.length}</td></tr>`
  );
  count++;
}

for (const seq of SEQUENCES) {
  for (const step of seq.steps) if (step.kind === "email") renderOne(seq.key, seq.name, seq.audience, step);
}
renderOne("dunning", "Unwired", "business", G1_CARD_EXPIRING);
renderOne("cancellation", "Unwired", "business", G9_LOW_USAGE);

writeFileSync(
  join(out, "index.html"),
  `<!doctype html><meta charset="utf-8"><title>Lifecycle emails</title><style>body{font:14px system-ui;margin:24px}td,th{padding:6px 10px;border-bottom:1px solid #eee;text-align:left;vertical-align:top}</style><h1>${count} lifecycle emails</h1><table><tr><th>Sequence</th><th>Code</th><th>Subject</th><th>Preheader</th><th>Len</th></tr>${rows.join("")}</table>`
);
console.log(`Rendered ${count} emails to ${out}`);
