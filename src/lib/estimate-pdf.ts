// pdf-lib + fontkit (~1 MB) load only when a PDF is actually built. Client components import
// the small helpers below (estimateReference, estimateInputForQuote…) on every project page;
// a static import here put the whole PDF engine in those pages' bundles.
import type { PDFFont, PDFImage, PDFPage, RGB } from "pdf-lib";
import {
  quotePaymentTermsText,
  resolveDepositCharge,
  resolveQuoteDepositTerms,
  type DepositTerms,
  type QuoteDepositColumns,
} from "@/lib/payment-quote";
import type { QuoteDiscount, QuoteLineItem } from "@/lib/types";
import { computeQuoteTotals, formatWholeCurrency } from "@/lib/quote-discounts";
import { estimateTotalPending, hasEstimateSections, parseEstimateDescription } from "@/lib/estimate-sections";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { DepositMode } from "@/lib/workflow-settings";

/**
 * One estimate PDF for the admin preview, the business download, and the
 * client download. Callers pass plain data. This file does not fetch logos
 * or fonts, so a missing asset cannot change the document layout twice.
 */

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN_X = 48;
const MARGIN_TOP = 44;
const MARGIN_BOTTOM = 40;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

export type EstimatePdfLogo = {
  bytes: Uint8Array;
  type: "png" | "jpg";
};

export type EstimatePdfAssets = {
  fontRegular: Uint8Array;
  fontBold: Uint8Array;
  logo?: EstimatePdfLogo | null;
};

export type EstimatePdfInput = {
  businessName: string;
  legalName: string;
  addressLines: string[];
  phone: string;
  email: string;
  website: string;
  brandPrimaryColor: string;
  /** Null until the quote has an id. The reference is the first 8 hex chars. */
  quoteId: string | null;
  /** Stable instant written into the PDF metadata so two renders match. */
  issuedAt: Date;
  /**
   * IANA zone for the printed issue date. The server renders the sent PDF with
   * the sender's zone so it shows the same date as the editor preview.
   */
  timeZone?: string | null;
  expiresAt: string | null;
  clientName: string;
  projectName: string;
  propertyAddress: string;
  title: string;
  description: string;
  notes: string;
  lineItems: QuoteLineItem[];
  /** Whole-estimate discount. Line discounts ride on lineItems. */
  discount?: QuoteDiscount | null;
  /** Portal total (after discounts). Deposit wording is computed from this, not a second sum. */
  totalCents: number;
  deposit: QuoteDepositColumns;
  depositFallback: DepositTerms;
};

type FontkitLike = {
  create: (buffer: Uint8Array | ArrayBuffer, postscriptName?: string) => unknown;
};

function resolveFontkit(fontkitNs: unknown): FontkitLike {
  const ns = fontkitNs as FontkitLike & { default?: FontkitLike };
  if (typeof ns.create === "function") return ns;
  if (ns.default && typeof ns.default.create === "function") return ns.default;
  throw new Error("Estimate font could not be loaded");
}

type PdfLib = typeof import("pdf-lib");

/** The module system caches dynamic imports, so this only downloads/evaluates once. */
async function loadPdfLib(): Promise<{ lib: PdfLib; fontkit: FontkitLike }> {
  const [lib, fontkitNs] = await Promise.all([import("pdf-lib"), import("@pdf-lib/fontkit")]);
  return { lib, fontkit: resolveFontkit(fontkitNs) };
}

/** EST- plus the first 8 hex characters of the quote id. No counter. */
export function estimateReference(quoteId: string): string {
  const hex = quoteId.replace(/[^a-fA-F0-9]/g, "").slice(0, 8).toUpperCase();
  return `EST-${hex}`;
}

/** "US", "USA", "U.S.", "United States (of America)": dropped from printed business addresses. */
export function isUnitedStatesCountry(country: string | null | undefined): boolean {
  const v = (country || "").trim().toLowerCase().replace(/[.\s]+/g, " ").trim();
  return v === "us" || v === "u s" || v === "usa" || v === "u s a" || v === "united states" || v === "united states of america";
}

/**
 * The business address as proposals, invoices and receipts print it. Empty unless the
 * business turned on "Show business address on invoices and receipts". A US country line is
 * left off (client and property addresses never show one either).
 */
export function estimateAddressLines(business: {
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  showAddressOnDocuments?: boolean | null;
}): string[] {
  if (business.showAddressOnDocuments !== true) return [];
  const cityLine = [business.city, business.state, business.postalCode]
    .map((part) => (part || "").trim())
    .filter(Boolean)
    .join(" ");
  const country = isUnitedStatesCountry(business.country) ? "" : business.country;
  return [business.addressLine1, business.addressLine2, cityLine, country]
    .map((line) => (line || "").trim())
    .filter(Boolean);
}

/**
 * The sentence the client already sees, when the resolved terms are a deposit or
 * "no payment due on approval". Null when approval charges the full total, so the
 * PDF does not invent wording.
 */
export function estimateDepositLine(
  totalCents: number,
  quote: QuoteDepositColumns,
  business: DepositTerms
): string | null {
  const terms = resolveQuoteDepositTerms(quote, business);
  if (terms.depositMode === "later") return totalCents > 0 ? quotePaymentTermsText(totalCents, terms) : null;
  if (!resolveDepositCharge(totalCents, terms).isDeposit) return null;
  return quotePaymentTermsText(totalCents, terms);
}

export function estimateLineItems(items: QuoteLineItem[]): QuoteLineItem[] {
  return items
    .map((item) => ({
      description: (item.description || "").trim(),
      amount_cents: Number(item.amount_cents) || 0,
      ...(item.discount ? { discount: item.discount } : {}),
    }))
    .filter((item) => item.description.length > 0 || item.amount_cents !== 0);
}

function calendarLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/** A zone Intl accepts, else null. Untrusted input (request bodies) is fine. */
export function safeTimeZone(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim() || value.length > 64) return null;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value.trim() });
    return value.trim();
  } catch {
    return null;
  }
}

function issuedDateLabel(issuedAt: Date, timeZone: string | null | undefined): string {
  const zone = safeTimeZone(timeZone);
  if (!zone) return formatDate(issuedAt);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: zone,
  }).format(issuedAt);
}

function parseBrandColor(hex: string, rgb: PdfLib["rgb"]): RGB {
  const match = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return rgb(0.035, 0.08, 0.16);
  const value = Number.parseInt(match[1], 16);
  return rgb(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255);
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.replace(/\r\n/g, "\n").split("\n");
  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter((word) => word.length > 0);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = "";
    for (const word of words) {
      const pieces = splitLongWord(word, font, size, maxWidth);
      for (const piece of pieces) {
        const next = current ? `${current} ${piece}` : piece;
        if (font.widthOfTextAtSize(next, size) <= maxWidth) {
          current = next;
        } else {
          if (current) lines.push(current);
          current = piece;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines.length > 0 ? lines : [""];
}

function splitLongWord(word: string, font: PDFFont, size: number, maxWidth: number): string[] {
  if (font.widthOfTextAtSize(word, size) <= maxWidth) return [word];
  const parts: string[] = [];
  let current = "";
  for (const char of Array.from(word)) {
    const next = current + char;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      current = next;
    } else {
      if (current) parts.push(current);
      current = char;
    }
  }
  if (current) parts.push(current);
  return parts;
}

type Cursor = {
  page: PDFPage;
  y: number;
  pages: PDFPage[];
};

/**
 * pdf-lib names embedded images with Math.random. A fixed sequence keeps two
 * renders of the same estimate byte-for-byte identical.
 */
async function withStableRandom<T>(run: () => Promise<T>): Promise<T> {
  const original = Math.random;
  let state = 0x5eed;
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  try {
    return await run();
  } finally {
    Math.random = original;
  }
}

export async function buildEstimatePdf(
  input: EstimatePdfInput,
  assets: EstimatePdfAssets
): Promise<Uint8Array> {
  return withStableRandom(() => buildEstimatePdfUnstable(input, assets));
}

async function buildEstimatePdfUnstable(
  input: EstimatePdfInput,
  assets: EstimatePdfAssets
): Promise<Uint8Array> {
  const {
    lib: { PDFDocument, rgb },
    fontkit,
  } = await loadPdfLib();
  const doc = await PDFDocument.create({ updateMetadata: false });
  doc.registerFontkit(fontkit as unknown as Parameters<typeof doc.registerFontkit>[0]);
  const regular = await doc.embedFont(assets.fontRegular, { subset: true, customName: "EstimateText" });
  const bold = await doc.embedFont(assets.fontBold, { subset: true, customName: "EstimateText-Bold" });
  const brand = parseBrandColor(input.brandPrimaryColor, rgb);
  const ink = rgb(0.07, 0.09, 0.13);
  const muted = rgb(0.33, 0.37, 0.43);
  const reference = input.quoteId ? estimateReference(input.quoteId) : null;
  const displayName = input.legalName.trim() || input.businessName.trim() || "Estimate";
  const items = estimateLineItems(input.lineItems);
  const totals = computeQuoteTotals(items, input.discount);
  const depositLine = estimateDepositLine(input.totalCents, input.deposit, input.depositFallback);

  doc.setTitle(reference ? `${reference} ${input.title}`.trim() : input.title || "Estimate");
  doc.setAuthor(displayName);
  doc.setCreationDate(input.issuedAt);
  doc.setModificationDate(input.issuedAt);

  const cursor: Cursor = {
    page: doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]),
    y: PAGE_HEIGHT - MARGIN_TOP,
    pages: [],
  };
  cursor.pages.push(cursor.page);

  function newPage() {
    cursor.page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    cursor.pages.push(cursor.page);
    cursor.y = PAGE_HEIGHT - MARGIN_TOP;
    const continued = reference ? `Estimate ${reference}` : "Estimate";
    draw(continued, { font: bold, size: 10, color: brand });
    draw(displayName, { font: regular, size: 9, color: muted, gap: 8 });
  }

  function ensure(height: number) {
    if (cursor.y - height < MARGIN_BOTTOM) newPage();
  }

  function draw(
    text: string,
    options: { font: PDFFont; size: number; color: RGB; gap?: number; x?: number }
  ) {
    const gap = options.gap ?? 4;
    const lines = wrapText(text, options.font, options.size, CONTENT_WIDTH - ((options.x ?? MARGIN_X) - MARGIN_X));
    const lineHeight = options.size + 3;
    for (const line of lines) {
      ensure(lineHeight);
      if (line) {
        cursor.page.drawText(line, {
          x: options.x ?? MARGIN_X,
          y: cursor.y - options.size,
          size: options.size,
          font: options.font,
          color: options.color,
        });
      }
      cursor.y -= lineHeight;
    }
    cursor.y -= gap;
  }

  let logo: PDFImage | null = null;
  if (assets.logo?.bytes && assets.logo.type) {
    try {
      logo =
        assets.logo.type === "png"
          ? await doc.embedPng(assets.logo.bytes)
          : await doc.embedJpg(assets.logo.bytes);
    } catch {
      logo = null;
    }
  }

  if (logo) {
    const scale = Math.min(150 / logo.width, 46 / logo.height, 1);
    const width = logo.width * scale;
    const height = logo.height * scale;
    ensure(height + 12);
    cursor.page.drawImage(logo, {
      x: MARGIN_X,
      y: cursor.y - height,
      width,
      height,
    });
    cursor.y -= height + 14;
  }

  draw(displayName, { font: bold, size: 14, color: ink, gap: 2 });
  for (const line of input.addressLines) {
    draw(line, { font: regular, size: 9, color: muted, gap: 0 });
  }
  const contact = [input.phone, input.email, input.website].map((value) => value.trim()).filter(Boolean);
  for (const line of contact) {
    draw(line, { font: regular, size: 9, color: muted, gap: 0 });
  }
  cursor.y -= 8;
  ensure(8);
  cursor.page.drawLine({
    start: { x: MARGIN_X, y: cursor.y },
    end: { x: PAGE_WIDTH - MARGIN_X, y: cursor.y },
    thickness: 1.25,
    color: brand,
  });
  cursor.y -= 18;

  ensure(28);
  cursor.page.drawText("Estimate", {
    x: MARGIN_X,
    y: cursor.y - 20,
    size: 20,
    font: bold,
    color: brand,
  });
  if (reference) {
    const refWidth = bold.widthOfTextAtSize(reference, 11);
    cursor.page.drawText(reference, {
      x: PAGE_WIDTH - MARGIN_X - refWidth,
      y: cursor.y - 16,
      size: 11,
      font: bold,
      color: ink,
    });
  }
  cursor.y -= 32;

  draw(`Date: ${issuedDateLabel(input.issuedAt, input.timeZone)}`, { font: regular, size: 10, color: ink, gap: 1 });
  const expires = calendarLabel(input.expiresAt);
  if (expires) draw(`Expires: ${expires}`, { font: regular, size: 10, color: ink, gap: 1 });
  draw(`Client: ${input.clientName.trim() || "Client"}`, { font: regular, size: 10, color: ink, gap: 1 });
  draw(`Project: ${input.projectName.trim() || "Project"}`, { font: regular, size: 10, color: ink, gap: 1 });
  draw(`Property: ${input.propertyAddress.trim() || "—"}`, { font: regular, size: 10, color: ink, gap: 8 });

  if (input.title.trim()) {
    draw(input.title.trim(), { font: bold, size: 13, color: ink, gap: 4 });
  }
  if (input.description.trim() && hasEstimateSections(input.description)) {
    // Grouped deliverables: one block per service (heading, label, bullets, notes).
    const parsed = parseEstimateDescription(input.description);
    if (parsed.intro) draw(parsed.intro, { font: regular, size: 10, color: ink, gap: 8 });
    const bulletX = MARGIN_X + 16;
    for (const section of parsed.sections) {
      // Keep a heading with its label and first deliverable on one page.
      ensure(50);
      draw(section.heading, { font: bold, size: 11, color: ink, gap: 2 });
      for (const line of section.lines) {
        if (line.kind === "label") {
          draw(line.text, { font: bold, size: 9, color: brand, gap: 3 });
        } else if (line.kind === "bullet") {
          const wrapped = wrapText(line.text, regular, 10, CONTENT_WIDTH - (bulletX - MARGIN_X));
          wrapped.forEach((text, index) => {
            ensure(13);
            if (index === 0) {
              cursor.page.drawText("•", { x: MARGIN_X + 5, y: cursor.y - 10, size: 10, font: regular, color: brand });
            }
            cursor.page.drawText(text, { x: bulletX, y: cursor.y - 10, size: 10, font: regular, color: ink });
            cursor.y -= 13;
          });
          cursor.y -= 1;
        } else {
          draw(line.text, { font: regular, size: 9, color: muted, gap: 3 });
        }
      }
      cursor.y -= 8;
    }
    cursor.y -= 2;
  } else if (input.description.trim()) {
    draw(input.description.trim(), { font: regular, size: 10, color: ink, gap: 10 });
  }

  const amountWidth = 96;
  const descWidth = CONTENT_WIDTH - amountWidth - 12;
  const rowSize = 10;
  const rowLeading = 14;

  function drawTableHeader() {
    ensure(22);
    cursor.page.drawText("Description", {
      x: MARGIN_X,
      y: cursor.y - 11,
      size: 9,
      font: bold,
      color: brand,
    });
    const amountHeader = "Amount";
    const amountHeaderWidth = bold.widthOfTextAtSize(amountHeader, 9);
    cursor.page.drawText(amountHeader, {
      x: PAGE_WIDTH - MARGIN_X - amountHeaderWidth,
      y: cursor.y - 11,
      size: 9,
      font: bold,
      color: brand,
    });
    cursor.y -= 16;
    cursor.page.drawLine({
      start: { x: MARGIN_X, y: cursor.y },
      end: { x: PAGE_WIDTH - MARGIN_X, y: cursor.y },
      thickness: 0.6,
      color: brand,
    });
    cursor.y -= 8;
  }

  drawTableHeader();

  const discountTint = rgb(0.86, 0.93, 0.88);
  const discountInk = rgb(0.09, 0.45, 0.25);
  const strikeInk = rgb(0.55, 0.58, 0.63);

  /** Rounded "20% off" pill whose left edge is at x and top at yTop. Returns its width. */
  function drawDiscountPill(label: string, x: number, yTop: number): number {
    const size = 7.5;
    const height = 12;
    const width = bold.widthOfTextAtSize(label, size) + 12;
    const r = height / 2;
    cursor.page.drawSvgPath(
      `M ${r} 0 L ${width - r} 0 A ${r} ${r} 0 0 1 ${width - r} ${height} L ${r} ${height} A ${r} ${r} 0 0 1 ${r} 0 Z`,
      { x, y: yTop, color: discountTint }
    );
    cursor.page.drawText(label, { x: x + 6, y: yTop - 8.6, size, font: bold, color: discountInk });
    return width;
  }

  /** Right-aligned "$X.XX" with a strike through it, ending at `right`. Returns its width. */
  function drawStruckAmount(cents: number, right: number, baseline: number, size: number): number {
    const text = formatCurrency(cents);
    const width = regular.widthOfTextAtSize(text, size);
    cursor.page.drawText(text, { x: right - width, y: baseline, size, font: regular, color: strikeInk });
    cursor.page.drawLine({
      start: { x: right - width - 0.5, y: baseline + size * 0.32 },
      end: { x: right + 0.5, y: baseline + size * 0.32 },
      thickness: 0.7,
      color: strikeInk,
    });
    return width;
  }

  /** A line with its own discount: description + pill, then ~~original~~ and the net price. */
  function drawDiscountedRow(description: string, originalCents: number, netCents: number, label: string) {
    const net = formatCurrency(netCents);
    const netWidth = regular.widthOfTextAtSize(net, rowSize);
    const struckWidth = regular.widthOfTextAtSize(formatCurrency(originalCents), rowSize - 1);
    const width = Math.min(descWidth, CONTENT_WIDTH - netWidth - struckWidth - 26);
    const descLines = wrapText(description, regular, rowSize, width);
    for (let index = 0; index < descLines.length; index++) {
      if (cursor.y - rowLeading < MARGIN_BOTTOM) {
        newPage();
        drawTableHeader();
      }
      const baseline = cursor.y - rowSize;
      cursor.page.drawText(descLines[index], { x: MARGIN_X, y: baseline, size: rowSize, font: regular, color: ink });
      if (index === 0) {
        const right = PAGE_WIDTH - MARGIN_X;
        cursor.page.drawText(net, { x: right - netWidth, y: baseline, size: rowSize, font: regular, color: ink });
        drawStruckAmount(originalCents, right - netWidth - 8, baseline, rowSize - 1);
      }
      cursor.y -= rowLeading;
    }
    if (cursor.y - 17 < MARGIN_BOTTOM) {
      newPage();
      drawTableHeader();
    }
    drawDiscountPill(label, MARGIN_X, cursor.y - 1);
    cursor.y -= 17;
  }

  const rows = items.length > 0 ? items : [{ description: "—", amount_cents: 0 }];
  for (const [rowIndex, item] of rows.entries()) {
    const line = items.length > 0 ? totals.lines[rowIndex] : null;
    if (line?.discountLabel) {
      drawDiscountedRow(line.description || "—", line.originalCents, line.netCents, line.discountLabel);
      continue;
    }
    const descLines = wrapText(item.description || "—", regular, rowSize, descWidth);
    const amount = formatCurrency(item.amount_cents);
    for (let index = 0; index < descLines.length; index++) {
      if (cursor.y - rowLeading < MARGIN_BOTTOM) {
        newPage();
        drawTableHeader();
      }
      cursor.page.drawText(descLines[index], {
        x: MARGIN_X,
        y: cursor.y - rowSize,
        size: rowSize,
        font: regular,
        color: ink,
      });
      if (index === 0) {
        const width = regular.widthOfTextAtSize(amount, rowSize);
        cursor.page.drawText(amount, {
          x: PAGE_WIDTH - MARGIN_X - width,
          y: cursor.y - rowSize,
          size: rowSize,
          font: regular,
          color: ink,
        });
      }
      cursor.y -= rowLeading;
    }
    cursor.y -= 2;
  }

  cursor.y -= 4;
  ensure(20);
  cursor.page.drawLine({
    start: { x: MARGIN_X, y: cursor.y },
    end: { x: PAGE_WIDTH - MARGIN_X, y: cursor.y },
    thickness: 0.6,
    color: brand,
  });
  cursor.y -= 16;
  // A combined estimate with a Custom Quote service is never printed as the final total.
  const totalPending = estimateTotalPending(input.notes);
  if (totals.hasDiscounts) {
    drawDiscountTotals(totalPending);
  } else {
    const total = `${totalPending ? "Estimated subtotal" : "Total"} ${formatCurrency(input.totalCents)}`;
    const totalWidth = bold.widthOfTextAtSize(total, 12);
    ensure(totalPending ? 30 : 16);
    cursor.page.drawText(total, {
      x: PAGE_WIDTH - MARGIN_X - totalWidth,
      y: cursor.y - 12,
      size: 12,
      font: bold,
      color: ink,
    });
    cursor.y -= 22;
  }

  /**
   * Totals for a discounted estimate, as a small right-hand column:
   *   Subtotal          $250.00
   *   Discount [40% off] −$100.00
   *   Total             $150.00
   *   You save $100
   * Subtotal and Discount appear only with a whole-estimate discount; "You save" covers both kinds.
   */
  function drawDiscountTotals(pending: boolean) {
    const right = PAGE_WIDTH - MARGIN_X;
    const left = right - 230;
    ensure(totals.quoteDiscount ? 76 : 40);
    if (totals.quoteDiscount && totals.quoteDiscountLabel) {
      const subtotal = formatCurrency(totals.subtotalCents);
      cursor.page.drawText("Subtotal", { x: left, y: cursor.y - 10, size: 10, font: regular, color: muted });
      cursor.page.drawText(subtotal, {
        x: right - regular.widthOfTextAtSize(subtotal, 10),
        y: cursor.y - 10,
        size: 10,
        font: regular,
        color: ink,
      });
      cursor.y -= 17;
      const off = `−${formatCurrency(totals.quoteDiscountCents)}`;
      cursor.page.drawText("Discount", { x: left, y: cursor.y - 10, size: 10, font: regular, color: muted });
      drawDiscountPill(totals.quoteDiscountLabel, left + regular.widthOfTextAtSize("Discount", 10) + 6, cursor.y - 0.5);
      cursor.page.drawText(off, {
        x: right - regular.widthOfTextAtSize(off, 10),
        y: cursor.y - 10,
        size: 10,
        font: regular,
        color: discountInk,
      });
      cursor.y -= 17;
      cursor.page.drawLine({
        start: { x: left, y: cursor.y },
        end: { x: right, y: cursor.y },
        thickness: 0.4,
        color: rgb(0.8, 0.82, 0.86),
      });
      cursor.y -= 8;
    }
    const label = pending ? "Estimated subtotal" : "Total";
    const amount = formatCurrency(input.totalCents);
    cursor.page.drawText(label, { x: left, y: cursor.y - 12, size: 12, font: bold, color: ink });
    cursor.page.drawText(amount, {
      x: right - bold.widthOfTextAtSize(amount, 12),
      y: cursor.y - 12,
      size: 12,
      font: bold,
      color: ink,
    });
    cursor.y -= 18;
    const savedCents = totals.lineDiscountCents + totals.quoteDiscountCents;
    const saved = `You save ${formatWholeCurrency(savedCents)}`;
    cursor.page.drawText(saved, {
      x: right - bold.widthOfTextAtSize(saved, 9),
      y: cursor.y - 9,
      size: 9,
      font: bold,
      color: discountInk,
    });
    cursor.y -= 18;
  }
  if (totalPending) {
    const pendingLine = "Full total pending a custom quote";
    const pendingWidth = regular.widthOfTextAtSize(pendingLine, 9);
    cursor.page.drawText(pendingLine, {
      x: PAGE_WIDTH - MARGIN_X - pendingWidth,
      y: cursor.y - 6,
      size: 9,
      font: regular,
      color: muted,
    });
    cursor.y -= 16;
  }

  // Deposit wording quotes "Total …": skip it while the full total is still pending.
  if (depositLine && !totalPending) {
    draw(depositLine, { font: regular, size: 10, color: ink, gap: 8 });
  }

  if (input.notes.trim()) {
    cursor.y -= 6;
    ensure(8);
    cursor.page.drawLine({
      start: { x: MARGIN_X, y: cursor.y },
      end: { x: PAGE_WIDTH - MARGIN_X, y: cursor.y },
      thickness: 0.4,
      color: rgb(0.8, 0.82, 0.86),
    });
    cursor.y -= 14;
    draw("Notes", { font: bold, size: 10, color: brand, gap: 2 });
    draw(input.notes.trim(), { font: regular, size: 10, color: ink, gap: 0 });
  }

  const pageCount = cursor.pages.length;
  cursor.pages.forEach((page, index) => {
    const label = `Page ${index + 1} of ${pageCount}`;
    const width = regular.widthOfTextAtSize(label, 8);
    page.drawText(label, {
      x: PAGE_WIDTH - MARGIN_X - width,
      y: 22,
      size: 8,
      font: regular,
      color: muted,
    });
  });

  return doc.save({ useObjectStreams: false });
}

export function estimateIssuedAt(createdAt: string | null | undefined, now = new Date()): Date {
  if (createdAt) {
    const parsed = new Date(createdAt);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function estimateInputFromFields(fields: {
  businessName: string;
  legalName: string;
  addressLines: string[];
  phone: string;
  email: string;
  website: string;
  brandPrimaryColor: string;
  quoteId: string | null;
  issuedAt: Date;
  timeZone?: string | null;
  expiresAt: string | null;
  clientName: string;
  projectName: string;
  propertyAddress: string;
  title: string;
  description: string;
  notes: string;
  lineItems: QuoteLineItem[];
  discount?: QuoteDiscount | null;
  depositMode: DepositMode | null;
  depositPercent: number | null;
  depositAmountCents: number | null;
  depositFallback: DepositTerms;
  totalCents?: number;
}): EstimatePdfInput {
  const lineItems = fields.lineItems.map((item) => ({
    description: item.description || "",
    amount_cents: Number(item.amount_cents) || 0,
    ...(item.discount ? { discount: item.discount } : {}),
  }));
  const discount = fields.discount ?? null;
  const sum = computeQuoteTotals(estimateLineItems(lineItems), discount).totalCents;
  return {
    businessName: fields.businessName,
    legalName: fields.legalName,
    addressLines: fields.addressLines,
    phone: fields.phone,
    email: fields.email,
    website: fields.website,
    brandPrimaryColor: fields.brandPrimaryColor,
    quoteId: fields.quoteId,
    issuedAt: fields.issuedAt,
    timeZone: fields.timeZone ?? null,
    expiresAt: fields.expiresAt,
    clientName: fields.clientName,
    projectName: fields.projectName,
    propertyAddress: fields.propertyAddress,
    title: fields.title,
    description: fields.description,
    notes: fields.notes,
    lineItems,
    ...(discount ? { discount } : {}),
    totalCents: fields.totalCents ?? sum,
    deposit: {
      deposit_mode: fields.depositMode,
      deposit_percent: fields.depositPercent,
      deposit_amount_cents: fields.depositAmountCents,
    },
    depositFallback: fields.depositFallback,
  };
}

/** Business identity the PDF prints. PortalBrand on the client, the same mapping on the server. */
export type EstimateBrandFields = {
  name: string;
  legalName: string;
  phoneNumber: string;
  contactEmail: string;
  websiteUrl: string;
  primaryColor: string;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  showAddressOnDocuments?: boolean | null;
};

/** Notes as they read when the proposal was sent (archiving prepends a marker). */
export function notesWithoutArchiveMarker(notes: string | null | undefined): string {
  return (notes || "")
    .replace(/^Archived — superseded by a newer official proposal\.\s*/u, "")
    .trim();
}

/**
 * The one mapping from a saved quote to PDF input. The admin download, the
 * history preview and the server-rendered attachment all call this, so the
 * emailed PDF cannot drift from what the business previewed.
 */
export function estimateInputForQuote(args: {
  brand: EstimateBrandFields;
  quote: {
    id: string;
    created_at: string | null;
    expires_at: string | null;
    title: string;
    description: string | null;
    notes: string | null;
    line_items: QuoteLineItem[];
    total_cents: number;
    discount?: QuoteDiscount | null;
    deposit_mode?: DepositMode | null;
    deposit_percent?: number | null;
    deposit_amount_cents?: number | null;
  };
  clientName: string;
  projectName: string;
  propertyAddress: string;
  depositFallback: DepositTerms;
  timeZone?: string | null;
}): EstimatePdfInput {
  const { brand, quote } = args;
  return estimateInputFromFields({
    businessName: brand.name,
    legalName: brand.legalName,
    addressLines: estimateAddressLines(brand),
    phone: brand.phoneNumber,
    email: brand.contactEmail,
    website: brand.websiteUrl,
    brandPrimaryColor: brand.primaryColor,
    quoteId: quote.id,
    issuedAt: estimateIssuedAt(quote.created_at),
    timeZone: args.timeZone ?? null,
    expiresAt: quote.expires_at,
    clientName: args.clientName || "Client",
    projectName: args.projectName || "",
    propertyAddress: args.propertyAddress || "",
    title: quote.title,
    description: quote.description || "",
    notes: notesWithoutArchiveMarker(quote.notes),
    lineItems: quote.line_items,
    discount: quote.discount ?? null,
    depositMode: quote.deposit_mode ?? null,
    depositPercent: quote.deposit_percent ?? null,
    depositAmountCents: quote.deposit_amount_cents ?? null,
    depositFallback: args.depositFallback,
    totalCents: quote.total_cents,
  });
}
