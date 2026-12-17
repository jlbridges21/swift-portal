import { PROPOSAL } from "../../../src/lib/resources/batch-A";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";

const BASE = "photography-proposal-template";

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Real estate and drone photography",
    title: "Proposal",
    subtitle: "Prepared for [Client name] · [Property address or project]",
    logoBox: true,
    meta: [{ label: "Proposal no." }, { label: "Date" }, { label: "Valid until" }],
  },
  {
    kind: "parties",
    parties: [
      { title: "From", fields: ["Business name", "Address", "Phone and email", "FAA Part 107 certificate no. (drone work)"] },
      { title: "Prepared for", fields: ["Client name and company", "Billing address", "Email and phone", "Property or job site address"] },
    ],
  },

  { kind: "section", number: 1, title: "Project overview" },
  { kind: "paragraph", text: PROPOSAL.overview },

  { kind: "section", number: 2, title: "Scope of work", intro: "Services included in this proposal:" },
  { kind: "checklist", columns: 2, items: [...PROPOSAL.scope] },
  { kind: "prompt", label: "Not included", guidance: "Anything the client might assume, e.g. virtual staging, extra edits after delivery, or flights where the airspace doesn't allow them.", lines: 2 },

  { kind: "section", number: 3, title: "Deliverables" },
  {
    kind: "table",
    columns: [
      { header: "Deliverable", width: 26 },
      { header: "Quantity", width: 20 },
      { header: "Format", width: 32 },
      { header: "Delivered", width: 22 },
    ],
    rows: PROPOSAL.deliverables.map((r) => [...r]),
    blankRows: 2,
    note: "Bracketed values are examples. Use your own counts and turnaround.",
  },

  { kind: "section", number: 4, title: "Timeline" },
  {
    kind: "table",
    columns: [
      { header: "Step", width: 62 },
      { header: "Date", width: 38 },
    ],
    rows: PROPOSAL.timeline.map((r) => [...r]),
  },

  { kind: "section", number: 5, title: "Investment", pageBreakBefore: true },
  {
    kind: "table",
    columns: [
      { header: "Service", width: 52 },
      { header: "Qty", width: 12, align: "right" },
      { header: "Rate", width: 18, align: "right" },
      { header: "Amount", width: 18, align: "right" },
    ],
    rows: PROPOSAL.pricing.map((r) => [...r]),
    blankRows: 2,
    totals: [
      { label: "Subtotal" },
      { label: "Discount" },
      { label: "Total", strong: true },
      { label: "Deposit due on approval", emphasis: true },
      { label: "Balance due [when]" },
    ],
    aside: { title: "Payment", fields: ["Accepted payment methods", "Deposit: percent or amount", "Balance due date"] },
    note: "Service labels are examples, not recommended services or prices.",
  },

  { kind: "section", number: 6, title: "Terms summary", intro: "A summary of the main terms. [The full terms are in the attached agreement.]" },
  { kind: "bullets", items: [...PROPOSAL.terms] },

  { kind: "section", number: 7, title: "Acceptance" },
  { kind: "paragraph", text: PROPOSAL.acceptance },
  { kind: "signature", items: ["Client signature", "Printed name", "Date"] },
  { kind: "signature", items: ["[Business name] signature", "Printed name", "Date"] },
  { kind: "spacer", size: 6 },
  { kind: "paragraph", text: "This template is a starting point, not legal, tax or financial advice. Requirements differ by location, so have a local attorney review your terms before you use them.", muted: true },
];

export async function buildProposal(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Photography proposal template",
    subject: "Real estate and drone photography proposal with scope, deliverables, timeline, pricing table, terms summary and acceptance",
    description: "Editable photography proposal template. Not legal advice.",
    keywords: ["photography proposal template", "real estate photography proposal", "drone photography proposal"],
    runningTitle: "Photography proposal",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "photography-proposal",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
