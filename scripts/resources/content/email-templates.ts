import { EMAIL_PACK, type EmailTemplate } from "../../../src/lib/resources/batch-A";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";

const BASE = "photography-email-templates";

/** One email as document blocks: numbered section (title + when), subject, body, sign-off. */
export function emailDocBlocks(e: EmailTemplate, number: number, pageBreakBefore = false): Block[] {
  const blocks: Block[] = [
    { kind: "section", number, title: e.title, intro: e.when, pageBreakBefore },
    { kind: "fields", columns: 1, items: [{ label: "Subject line", value: e.subject }] },
  ];
  for (const part of e.body) {
    blocks.push(typeof part === "string" ? { kind: "paragraph", text: part } : { kind: "bullets", items: part.list });
  }
  blocks.push({ kind: "paragraph", text: e.signoff.join("\n") });
  return blocks;
}

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Client emails",
    title: "Photography email templates",
    subtitle: "Seven ready-to-send client emails, from booking confirmation to review request. Replace everything in [brackets] before you send.",
  },
  {
    kind: "note",
    title: "How to use these emails",
    text: "Fill in the parts that never change (your name, business, phone and policies) once, then save each email as a draft or template in your email app. Before each send, replace the remaining [brackets] with that job's details.",
    tone: "info",
  },
  ...EMAIL_PACK.flatMap((e, i) => emailDocBlocks(e, i + 1)),
];

export async function buildEmailTemplates(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Photography email templates",
    subject: "Booking confirmation, shoot reminder, prep checklist, delivery, payment receipt, review request and reschedule emails",
    description: "Seven editable client email templates for photographers.",
    keywords: ["photography email templates", "client emails", "real estate photography", "booking confirmation email"],
    runningTitle: "Photography email templates",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "photography-email-templates",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
