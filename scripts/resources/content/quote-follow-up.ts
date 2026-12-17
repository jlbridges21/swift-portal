import { QUOTE_FOLLOW_UPS } from "../../../src/lib/resources/batch-A";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";
import { emailDocBlocks } from "./email-templates";

const BASE = "photography-quote-follow-up-emails";

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Client emails",
    title: "Quote follow-up emails",
    subtitle: "Follow-ups at 24 hours, 3 days and 7 days after a quote, plus a final email that closes the loop. Replace everything in [brackets] before you send.",
  },
  {
    kind: "table",
    columns: [
      { header: "Email", width: 24 },
      { header: "When", width: 32 },
      { header: "Goal", width: 44 },
    ],
    rows: [
      ["Follow-up 1", "24 hours after the quote", "Confirm it arrived and answer questions"],
      ["Follow-up 2", "3 days after the quote", "Give a reason to decide: the date you're holding"],
      ["Follow-up 3", "7 days after the quote", "Make yes, not yet, and no equally easy"],
      ["Closing email", "Around the valid-until date", "Close the quote and release the date"],
    ],
    note: "Stop as soon as the client replies, even if the answer is no.",
  },
  ...QUOTE_FOLLOW_UPS.flatMap((e, i) => emailDocBlocks(e, i + 1, i === 2)),
];

export async function buildQuoteFollowUp(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Photography quote follow-up email templates",
    subject: "Quote follow-up emails at 24 hours, 3 days and 7 days, plus a closing email",
    description: "Four editable quote follow-up emails for photographers and drone pilots.",
    keywords: ["photography quote follow up email", "quote follow-up", "proposal follow-up", "photography"],
    runningTitle: "Quote follow-up emails",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "photography-quote-follow-up-email",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
