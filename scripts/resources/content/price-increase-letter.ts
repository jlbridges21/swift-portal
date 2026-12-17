import { PRICE_LETTERS } from "../../../src/lib/resources/batch-A";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";
import { emailDocBlocks } from "./email-templates";

const BASE = "photography-price-increase-letter-templates";

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Client letters",
    title: "Price increase letters",
    subtitle: "Three versions: warm, direct, and for brokerages and volume clients. Replace everything in [brackets] before you send.",
  },
  {
    kind: "note",
    title: "Before you send",
    text: "Set your new prices and one start date first. Many photographers give about 30 to 60 days' notice, keep the current price for work already booked or quoted, and call their biggest clients before the letter arrives.",
    tone: "info",
  },
  {
    kind: "checklist",
    columns: 1,
    items: [
      "New prices checked against your costs",
      "Start date chosen (for example, the first of a month)",
      "Rule for work already booked or quoted",
      "Largest clients called first",
      "Website, price sheet and quote templates updated the day the letters go out",
    ],
  },
  ...PRICE_LETTERS.flatMap((e, i) => emailDocBlocks(e, i + 1, i > 0)),
];

export async function buildPriceIncreaseLetter(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Photography price increase letter templates",
    subject: "Warm, direct and brokerage price increase letters for photographers, with timing checklist",
    description: "Three editable price increase letters for photography clients.",
    keywords: ["photography price increase letter", "price increase email", "real estate photography", "client letter"],
    runningTitle: "Price increase letters",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "photography-price-increase-letter",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
