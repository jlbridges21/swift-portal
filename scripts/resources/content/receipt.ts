import type { Block } from "../blocks";
import { BRAND, FOOTER_TEXT, type DocMeta } from "../brand";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";
import { calc, CURRENCY, DATE, emphasis, input, Workbook, XS, type XStyle } from "../xlsx";

const BASE = "photography-receipt-template";

const NOTE =
  "This receipt confirms a payment received. It is a starting point, not tax or legal advice. Receipt and sales tax rules differ by location, so check what applies to your business.";

function receiptSheet(book: Workbook): void {
  const s = book.sheet("Receipt");
  s.width("A", 2.5).width("B", 30).width("C", 22).width("D", 22).width("E", 20).width("F", 2.5);
  s.height(1, 14);

  const placeholder = (extra: Partial<XStyle> = {}) => input({ font: { size: 10, color: BRAND.muted }, ...extra });
  const metaLabel: XStyle = { font: { size: 9, color: BRAND.muted }, h: "right", indent: 1 };

  // Business block and title
  s.merge("B2:C2", "Your business name", input({ font: { bold: true, size: 14, color: BRAND.slate } })).height(2, 28);
  s.merge("B3:C3", "Street address, city, state, ZIP", placeholder());
  s.merge("B4:C4", "Phone · email · website", placeholder());
  s.merge("D2:E2", "Payment receipt", { font: { bold: true, size: 22, color: BRAND.indigo }, h: "right" });
  s.set("D3", "Receipt no.", metaLabel);
  s.set("E3", null, input({ h: "right" }));
  s.set("D4", "Date received", metaLabel);
  s.set("E4", null, input({ numFmt: DATE, h: "right" }));
  s.set("D5", "Invoice or quote no.", metaLabel);
  s.set("E5", null, input({ h: "right" }));
  for (const r of [3, 4, 5]) s.height(r, 21);

  // Received from / project
  s.set("B7", "Received from", XS.eyebrow);
  s.merge("D7:E7", "Project / property", XS.eyebrow);
  s.height(7, 22);
  s.merge("B8:C8", "Client name", placeholder());
  s.merge("B9:C9", "Company or brokerage", placeholder());
  s.merge("B10:C10", "Email", placeholder());
  s.merge("D8:E8", "Property address or project name", placeholder());
  s.merge("D9:E9", "Shoot date(s)", placeholder());
  s.merge("D10:E10", "Services covered", placeholder());
  for (const r of [8, 9, 10]) s.height(r, 21);

  // Payment details
  const label: XStyle = { font: { size: 10, color: BRAND.body }, border: { bottom: { color: BRAND.line } }, indent: 1 };
  s.set("B12", "Payment details", XS.eyebrow).height(12, 22);
  s.set("B13", "Payment for (deposit, balance, full payment, add-on)", label);
  s.merge("C13:E13", null, input());
  s.set("B14", "Payment method", label);
  s.merge("C14:E14", null, input());
  s.set("B15", "Reference (last 4 digits, check no., transaction ID)", label);
  s.merge("C15:E15", null, input());
  s.listValidation("C14:E14", '"Card,ACH bank transfer,Check,Cash,Other"', { title: "Payment method", text: "Card, ACH bank transfer, Check, Cash or Other" });
  for (const r of [13, 14, 15]) s.height(r, 22);

  // Amounts
  const amtLabel: XStyle = { ...label, h: "right" };
  s.set("D17", "Invoice or order total", amtLabel);
  s.set("E17", null, input({ numFmt: CURRENCY, h: "right" }));
  s.set("D18", "Paid before this receipt", amtLabel);
  s.set("E18", null, input({ numFmt: CURRENCY, h: "right" }));
  s.set("D19", "Amount received today", { ...amtLabel, font: { bold: true, size: 10, color: BRAND.slate } });
  s.set("E19", null, input({ numFmt: CURRENCY, h: "right", font: { bold: true, size: 10, color: BRAND.slate } }));
  s.set("D20", "Total paid to date", amtLabel);
  s.formula("E20", "E18+E19", calc({ numFmt: CURRENCY }), 0);
  s.set("D21", "Balance remaining", { ...emphasis(), h: "right" });
  s.formula("E21", "MAX(E17-E20,0)", emphasis({ numFmt: CURRENCY }), 0);
  s.formula("B22", 'IF(E17="","",IF(E20>=E17,"Paid in full. Thank you!","Balance due by: [date]"))', { font: { bold: true, size: 10, color: BRAND.green } }, "");
  for (let r = 17; r <= 20; r++) s.height(r, 21);
  s.height(21, 26).height(22, 22);

  s.set("B24", "Notes", XS.eyebrow);
  s.merge("B25:E26", "For example: deposit holds your shoot date; non-refundable inside 24 hours of the shoot. Final files are delivered when the balance is paid.", placeholder({ wrap: true, v: "top" }));
  s.height(25, 22).height(26, 22);
  s.merge("B28:C28", "Received by (name)", placeholder());
  s.height(28, 22);

  s.merge("B30:E30", NOTE, { ...XS.hint, font: { size: 8, color: BRAND.faint } }).height(30, 24);
  s.set("B32", FOOTER_TEXT, XS.footer);
  s.printArea = "$A$1:$F$32";
}

function logSheet(book: Workbook): void {
  const s = book.sheet("Payment log");
  s.landscape = true;
  s.width("A", 14).width("B", 14).width("C", 26).width("D", 30).width("E", 22).width("F", 16).width("G", 16).width("H", 24);
  s.merge("A1:E1", "Receipt log", XS.title).height(1, 32);
  s.merge("A2:H2", "One row per payment you receive, so every receipt number is used once and you can match payments to invoices.", XS.subtitle).height(2, 20);
  const heads = ["Receipt no.", "Date", "Client", "Project / property", "Payment for", "Method", "Amount", "Invoice no."];
  heads.forEach((h, i) => s.set(`${"ABCDEFGH"[i]}4`, h, i === 6 ? XS.headRight : XS.head));
  s.height(4, 24);
  for (let r = 5; r <= 104; r++) {
    s.set(`A${r}`, null, input());
    s.set(`B${r}`, null, input({ numFmt: DATE, h: "left" }));
    for (const c of ["C", "D", "E", "F", "H"]) s.set(`${c}${r}`, null, input());
    s.set(`G${r}`, null, input({ numFmt: CURRENCY, h: "right" }));
    s.height(r, 20);
  }
  s.set("F106", "Total received", { ...XS.labelBold, h: "right" });
  s.formula("G106", "SUM(G5:G104)", calc({ numFmt: CURRENCY, font: { bold: true, size: 10, color: BRAND.slate } }), 0);
  s.freeze = { col: 0, row: 4 };
  s.printTitles = "$4:$4";
  s.set("A108", FOOTER_TEXT, XS.footer);
}

function guideSheet(book: Workbook): void {
  const s = book.sheet("How to use");
  s.tabColor = BRAND.lineStrong;
  s.width("A", 2.5).width("B", 4).width("C", 90);
  s.merge("B2:C2", "How to use this receipt", XS.title).height(2, 30);
  const steps = [
    "Fill the shaded cells and replace the gray placeholder text. The totals and balance calculate on their own.",
    "Use the next receipt number from the Payment log tab, so each number is used once.",
    "Enter the invoice total, anything paid before, and the amount received today. The balance remaining updates.",
    "Write the payment method and a reference the client will recognize, such as the last 4 digits of a card or a check number. Never write a full card or bank account number.",
    "Save as PDF (File, then Save as PDF or Download as PDF) and send it to the client the same day.",
    "Add a row to the Payment log for every payment so you can match receipts to invoices at tax time.",
  ];
  steps.forEach((t, i) => {
    const r = 4 + i;
    s.set(`B${r}`, i + 1, { font: { bold: true, size: 10, color: BRAND.indigo }, h: "center", v: "top" });
    s.set(`C${r}`, t, { font: { size: 10, color: BRAND.text }, wrap: true, v: "top" });
    s.height(r, 30);
  });
  s.set("B11", FOOTER_TEXT, XS.footer);
}

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Photography services",
    title: "Payment receipt",
    logoBox: true,
    meta: [{ label: "Receipt no." }, { label: "Date received" }, { label: "Invoice or quote no." }, { label: "Project / property" }],
  },
  {
    kind: "parties",
    parties: [
      { title: "From", fields: ["Business name", "Address", "Phone and email"] },
      { title: "Received from", fields: ["Client name and company", "Email", "Shoot date(s)"] },
    ],
  },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Payment for (deposit, balance, full payment, add-on)", span: 2 },
      { label: "Payment method (card, ACH, check, cash)" },
      { label: "Reference (last 4 digits, check no., transaction ID)" },
    ],
  },
  {
    kind: "table",
    columns: [
      { header: "Services covered", width: 70 },
      { header: "Amount", width: 30, align: "right" },
    ],
    blankRows: 2,
    rowHeight: 23,
    totals: [
      { label: "Invoice or order total" },
      { label: "Paid before this receipt" },
      { label: "Amount received today", strong: true },
      { label: "Total paid to date" },
      { label: "Balance remaining", emphasis: true },
    ],
    aside: { title: "Status", fields: ["Paid in full  /  Balance due by: ____________", "Received by (name)"] },
  },
  { kind: "prompt", label: "Notes", guidance: "For example, what the deposit covers, or when final files are delivered.", lines: 2 },
  { kind: "paragraph", text: `Thank you for your payment. ${NOTE}`, muted: true },
];

export async function buildReceipt(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Photography receipt template",
    subject: "Payment receipt for photography deposits and final payments, with a receipt log",
    description: "Editable photography payment receipt with balance formulas and a payment log. Not tax or legal advice.",
    keywords: ["photography receipt template", "payment receipt", "deposit receipt", "photography"],
    runningTitle: "Payment receipt",
  };
  const book = new Workbook();
  receiptSheet(book);
  logSheet(book);
  guideSheet(book);
  const xlsx = await book.build(meta);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "photography-receipt",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "xlsx", filename: `${BASE}.xlsx`, bytes: xlsx, label: LABELS.xlsx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
