/**
 * Payment history import — CSV parsing and row normalization.
 *
 * Pure module (no I/O, no server-only imports): used by the Settings → Payments
 * importer in the browser, by the import API to re-validate rows, and by
 * scripts/verify-payment-history-import.ts.
 *
 * Supported files:
 *   - Stripe Dashboard → Payments → Export (any column set that includes the
 *     charge id, created date and amount). Detected from its headers; failed,
 *     uncaptured and test-mode charges are skipped, refunds are subtracted, and
 *     each row is keyed by its Stripe id so re-uploading adds nothing twice.
 *   - Any other spreadsheet with a date column and an amount column (Square,
 *     PayPal, QuickBooks, a hand-made sheet). Columns are guessed from common
 *     header names; the owner can change the guess in the importer.
 *
 * Money is integer cents in the business currency.
 */

export const IMPORT_MAX_ROWS = 25_000;
/** Rows per POST to the import API. */
export const IMPORT_CHUNK_ROWS = 1_000;
export const IMPORT_MAX_FILE_BYTES = 15 * 1024 * 1024;
/** Largest single payment accepted ($10M), to catch a mis-mapped column. */
export const IMPORT_MAX_AMOUNT_CENTS = 1_000_000_000;

export type ImportSource = "stripe" | "csv";

export type ColumnKey =
  | "id"
  | "paymentIntentId"
  | "date"
  | "amount"
  | "refunded"
  | "refundedDate"
  | "currency"
  | "convertedAmount"
  | "convertedRefunded"
  | "convertedCurrency"
  | "status"
  | "captured"
  | "mode"
  | "email"
  | "name"
  | "description";

/** Column index per field; -1 when the file has no such column. */
export type ColumnMap = Record<ColumnKey, number>;

export interface ImportRow {
  externalId: string;
  /** Stripe PaymentIntent id when the file has one (used to skip payments already in ShootPortal). */
  paymentIntentId: string | null;
  paidAt: string;
  amountCents: number;
  refundedCents: number;
  refundedAt: string | null;
  currency: string;
  customerName: string | null;
  customerEmail: string | null;
  description: string | null;
}

export interface SkippedRow {
  /** 1-based line number in the file (the header is line 1). */
  line: number;
  reason: string;
}

export interface ImportPreview {
  source: ImportSource;
  rows: ImportRow[];
  skipped: SkippedRow[];
  grossCents: number;
  refundedCents: number;
  netCents: number;
  firstPaidAt: string | null;
  lastPaidAt: string | null;
}

// ---------------------------------------------------------------------------
// CSV
// ---------------------------------------------------------------------------

/** RFC 4180 CSV (quotes, escaped quotes, CRLF, BOM). Tab-separated files are accepted too. */
export function parseCsv(text: string): string[][] {
  const src = text.replace(/^﻿/, "");
  const firstLine = src.slice(0, src.search(/\r?\n|$/));
  const delimiter = !firstLine.includes(",") && firstLine.includes("\t") ? "\t" : firstLine.includes(";") && !firstLine.includes(",") ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i]!;
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
      continue;
    }
    if (c === '"' && field === "") quoted = true;
    else if (c === delimiter) {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

// ---------------------------------------------------------------------------
// Column detection
// ---------------------------------------------------------------------------

function normHeader(h: string): string {
  return h.toLowerCase().replace(/\(utc\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

/** Header names per field, most specific first. Matched after normHeader. */
const HEADER_ALIASES: Record<ColumnKey, string[]> = {
  id: ["id", "charge id", "payment id", "transaction id", "reference id"],
  paymentIntentId: ["paymentintent id", "payment intent id", "payment intent"],
  date: ["created date", "created", "date", "payment date", "paid date", "date paid", "transaction date", "created at", "paid at"],
  amount: ["amount", "gross", "gross amount", "total", "amount paid", "total collected", "gross sales", "payment amount"],
  refunded: ["amount refunded", "refunded amount", "refunded", "refunds"],
  refundedDate: ["refunded date", "refund date", "refunded at"],
  currency: ["currency"],
  convertedAmount: ["converted amount"],
  convertedRefunded: ["converted amount refunded"],
  convertedCurrency: ["converted currency"],
  status: ["status", "payment status"],
  captured: ["captured"],
  mode: ["mode", "livemode"],
  email: ["customer email", "email", "receipt email", "client email", "from email address", "payer email"],
  name: ["customer name", "customer description", "card name", "name", "client", "client name", "customer", "billing name"],
  description: ["description", "memo", "item", "items", "note", "notes", "statement descriptor"],
};

export const COLUMN_LABELS: Record<ColumnKey, string> = {
  id: "Payment ID",
  paymentIntentId: "PaymentIntent ID",
  date: "Date paid",
  amount: "Amount",
  refunded: "Amount refunded",
  refundedDate: "Refund date",
  currency: "Currency",
  convertedAmount: "Converted amount",
  convertedRefunded: "Converted amount refunded",
  convertedCurrency: "Converted currency",
  status: "Status",
  captured: "Captured",
  mode: "Mode",
  email: "Customer email",
  name: "Customer name",
  description: "Description",
};

/** Fields the owner can re-map in the importer (the rest are Stripe-specific). */
export const MAPPABLE_COLUMNS: ColumnKey[] = ["date", "amount", "refunded", "email", "name", "description", "id"];

export function detectColumns(headers: string[]): ColumnMap {
  const norm = headers.map(normHeader);
  const used = new Set<number>();
  const map = {} as ColumnMap;
  // Specific fields first so "amount" doesn't take "amount refunded", etc.
  const order: ColumnKey[] = [
    "paymentIntentId",
    "convertedRefunded",
    "convertedAmount",
    "convertedCurrency",
    "refundedDate",
    "refunded",
    "id",
    "date",
    "amount",
    "currency",
    "status",
    "captured",
    "mode",
    "email",
    "name",
    "description",
  ];
  for (const key of order) {
    map[key] = -1;
    for (const alias of HEADER_ALIASES[key]) {
      const i = norm.findIndex((h, idx) => h === alias && !used.has(idx));
      if (i >= 0) {
        map[key] = i;
        used.add(i);
        break;
      }
    }
  }
  return map;
}

/** A Stripe Payments export: has Stripe's own id + created date + amount columns. */
export function isStripeExport(headers: string[], map: ColumnMap): boolean {
  const norm = headers.map(normHeader);
  const hasStripeShape =
    norm.includes("created date") ||
    norm.includes("seller message") ||
    norm.includes("paymentintent id") ||
    norm.includes("converted amount");
  return hasStripeShape && map.id >= 0 && map.date >= 0 && map.amount >= 0;
}

// ---------------------------------------------------------------------------
// Values
// ---------------------------------------------------------------------------

/** "$1,234.56", "1234.5", "(12.00)", "-3", "1.234,56 €" → cents. null when not a number. */
export function parseMoneyToCents(raw: string | undefined): number | null {
  if (raw == null) return null;
  let s = raw.trim();
  if (!s) return null;
  let negative = false;
  if (/^\(.*\)$/.test(s)) {
    negative = true;
    s = s.slice(1, -1);
  }
  s = s.replace(/[^\d.,-]/g, "");
  if (s.startsWith("-")) {
    negative = !negative;
    s = s.slice(1);
  }
  if (!/\d/.test(s) || s.includes("-")) return null;
  // Decide the decimal separator: the last of . or , followed by 1–2 digits.
  const lastDot = s.lastIndexOf(".");
  const lastComma = s.lastIndexOf(",");
  let normalized: string;
  if (lastComma > lastDot && /,\d{1,2}$/.test(s)) normalized = s.replace(/\./g, "").replace(",", ".");
  else normalized = s.replace(/,/g, "");
  if (!/^\d*\.?\d*$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value)) return null;
  const cents = Math.round(value * 100);
  return negative ? -cents : cents;
}

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

function validYmd(y: number, m: number, d: number): boolean {
  if (y < 1990 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function to24h(h: number, ampm: string | undefined): number {
  if (!ampm) return h;
  const pm = ampm.toLowerCase().startsWith("p");
  if (h === 12) return pm ? 12 : 0;
  return pm ? h + 12 : h;
}

/**
 * Parses an export date into an ISO instant.
 *   With a time: read as UTC (Stripe exports are UTC) unless an offset is given.
 *   Date only: stored at 12:00 UTC, which is the same calendar day everywhere in the Americas and Europe.
 * Slash dates are read month-first (US), unless the first number is over 12.
 */
export function parseExportDate(raw: string | undefined): string | null {
  if (raw == null) return null;
  const s = raw.trim();
  if (!s) return null;

  let y: number, mo: number, d: number;
  let rest = "";

  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(.*)$/);
  if (m) {
    y = +m[1]!; mo = +m[2]!; d = +m[3]!; rest = m[4]!;
  } else if ((m = s.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{2,4})(.*)$/))) {
    let a = +m[1]!, b = +m[2]!;
    y = +m[3]!;
    if (y < 100) y += 2000;
    if (a > 12 && b <= 12) [a, b] = [b, a];
    mo = a; d = b; rest = m[4]!;
  } else if ((m = s.match(/^(?:[A-Za-z]+,?\s+)?([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})(.*)$/))) {
    const mon = MONTHS[m[1]!.slice(0, m[1]!.toLowerCase().startsWith("sept") ? 4 : 3).toLowerCase()];
    if (!mon) return null;
    mo = mon; d = +m[2]!; y = +m[3]!; rest = m[4]!;
  } else if ((m = s.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})(.*)$/))) {
    const mon = MONTHS[m[2]!.slice(0, 3).toLowerCase()];
    if (!mon) return null;
    d = +m[1]!; mo = mon; y = +m[3]!; rest = m[4]!;
  } else return null;

  if (!validYmd(y, mo, d)) return null;

  const t = rest.replace(/^[T\s,]+/, "").match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*([AaPp]\.?[Mm]\.?)?\s*(Z|UTC|GMT|[+-]\d{2}:?\d{2})?/);
  if (!t) {
    if (rest.trim() && !/^[T\s,]*$/.test(rest)) {
      // Unrecognized trailing text: keep the date, ignore the rest.
    }
    return new Date(Date.UTC(y, mo - 1, d, 12)).toISOString();
  }
  const hh = to24h(+t[1]!, t[4]?.replace(/\./g, ""));
  const mm = +t[2]!;
  const ss = t[3] ? +t[3] : 0;
  if (hh > 23 || mm > 59 || ss > 59) return null;
  let ms = Date.UTC(y, mo - 1, d, hh, mm, ss);
  const tz = t[5];
  if (tz && /^[+-]/.test(tz)) {
    const sign = tz.startsWith("-") ? -1 : 1;
    const digits = tz.slice(1).replace(":", "");
    ms -= sign * (+digits.slice(0, 2) * 60 + +digits.slice(2, 4)) * 60_000;
  }
  return new Date(ms).toISOString();
}

/** Small stable string hash (FNV-1a, 2×32-bit) for rows without an id column. */
export function stableHash(text: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193 ^ 0x5bd1e995;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

function cell(row: string[], i: number): string {
  return i >= 0 ? (row[i] ?? "").trim() : "";
}

function clip(value: string, max: number): string | null {
  const v = value.trim();
  return v ? v.slice(0, max) : null;
}

const SKIP_STATUSES = /^(failed|canceled|cancelled|incomplete|requires|uncaptured|pending|blocked|declined|expired|void|disputed lost)/i;

// ---------------------------------------------------------------------------
// Rows
// ---------------------------------------------------------------------------

export function buildImportPreview(
  table: string[][],
  map: ColumnMap,
  opts: { currency?: string; source?: ImportSource } = {}
): ImportPreview {
  const currency = (opts.currency || "usd").toLowerCase();
  const [headers = [], ...body] = table;
  const source: ImportSource = opts.source ?? (isStripeExport(headers, map) ? "stripe" : "csv");
  const rows: ImportRow[] = [];
  const skipped: SkippedRow[] = [];
  const seenIds = new Set<string>();
  const hashCounts = new Map<string, number>();

  body.slice(0, IMPORT_MAX_ROWS).forEach((r, idx) => {
    const line = idx + 2;
    const skip = (reason: string) => skipped.push({ line, reason });

    const status = cell(r, map.status);
    if (status && SKIP_STATUSES.test(status)) return skip(`Status is “${status}”`);
    const captured = cell(r, map.captured).toLowerCase();
    if (captured === "false" || captured === "no") return skip("Not captured");
    const mode = cell(r, map.mode).toLowerCase();
    if (mode === "test" || mode === "false") return skip("Test-mode payment");

    const paidAt = parseExportDate(cell(r, map.date));
    if (!paidAt) return skip(cell(r, map.date) ? `Unreadable date “${cell(r, map.date)}”` : "No date");

    // Amounts: the business currency, or Stripe's converted amount when that is.
    const rowCurrency = (cell(r, map.currency) || currency).toLowerCase();
    let amount: number | null;
    let refunded: number | null;
    if (rowCurrency === currency) {
      amount = parseMoneyToCents(cell(r, map.amount));
      refunded = parseMoneyToCents(cell(r, map.refunded));
    } else if (map.convertedAmount >= 0 && (cell(r, map.convertedCurrency) || "").toLowerCase() === currency) {
      amount = parseMoneyToCents(cell(r, map.convertedAmount));
      refunded = parseMoneyToCents(cell(r, map.convertedRefunded));
    } else {
      return skip(`Currency is ${rowCurrency.toUpperCase()}, not ${currency.toUpperCase()}`);
    }
    if (amount === null) return skip(cell(r, map.amount) ? `Unreadable amount “${cell(r, map.amount)}”` : "No amount");
    if (amount < 0) return skip("Negative amount (a refund or payout row)");
    if (amount === 0) return skip("Amount is $0");
    if (amount > IMPORT_MAX_AMOUNT_CENTS) return skip("Amount is over $10,000,000");
    const refundedCents = Math.min(amount, Math.max(0, Math.abs(refunded ?? 0)));

    const name = cell(r, map.name);
    const email = cell(r, map.email).toLowerCase();
    const description = cell(r, map.description);
    const rawId = cell(r, map.id);

    let externalId: string;
    if (rawId) {
      externalId = rawId.slice(0, 200);
      if (seenIds.has(externalId)) return skip(`Duplicate of an earlier row (${externalId})`);
      seenIds.add(externalId);
    } else {
      // No id column: key on the row's content. Identical rows on the same day are
      // numbered so two real $250 payments that day both import (and re-import as the same two).
      const base = stableHash([paidAt, amount, email, name, description].join("|"));
      const n = (hashCounts.get(base) ?? 0) + 1;
      hashCounts.set(base, n);
      externalId = `h:${base}:${n}`;
    }

    rows.push({
      externalId,
      paymentIntentId: clip(cell(r, map.paymentIntentId), 200),
      paidAt,
      amountCents: amount,
      refundedCents,
      refundedAt: refundedCents > 0 ? parseExportDate(cell(r, map.refundedDate)) : null,
      currency,
      customerName: clip(name, 200),
      customerEmail: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email.slice(0, 320) : null,
      description: clip(description, 500),
    });
  });

  if (body.length > IMPORT_MAX_ROWS) {
    skipped.push({ line: IMPORT_MAX_ROWS + 2, reason: `Only the first ${IMPORT_MAX_ROWS.toLocaleString()} rows are read per file. Split the rest into another file.` });
  }

  let gross = 0;
  let refundedTotal = 0;
  let first: string | null = null;
  let last: string | null = null;
  for (const r of rows) {
    gross += r.amountCents;
    refundedTotal += r.refundedCents;
    if (!first || r.paidAt < first) first = r.paidAt;
    if (!last || r.paidAt > last) last = r.paidAt;
  }

  return {
    source,
    rows,
    skipped,
    grossCents: gross,
    refundedCents: refundedTotal,
    netCents: gross - refundedTotal,
    firstPaidAt: first,
    lastPaidAt: last,
  };
}

/** Server-side re-validation of one posted row. Returns null when it is not acceptable. */
export function sanitizeImportRow(value: unknown): ImportRow | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  const str = (x: unknown, max: number): string | null => (typeof x === "string" && x.trim() ? x.trim().slice(0, max) : null);
  const int = (x: unknown): number | null => (typeof x === "number" && Number.isInteger(x) ? x : null);

  const externalId = str(v.externalId, 200);
  const paidAt = typeof v.paidAt === "string" && !Number.isNaN(Date.parse(v.paidAt)) ? new Date(v.paidAt).toISOString() : null;
  const amount = int(v.amountCents);
  const refunded = int(v.refundedCents) ?? 0;
  if (!externalId || !paidAt || amount === null) return null;
  if (amount <= 0 || amount > IMPORT_MAX_AMOUNT_CENTS || refunded < 0 || refunded > amount) return null;
  const year = new Date(paidAt).getUTCFullYear();
  if (year < 1990 || Date.parse(paidAt) > Date.now() + 2 * 86_400_000) return null;
  const refundedAt =
    refunded > 0 && typeof v.refundedAt === "string" && !Number.isNaN(Date.parse(v.refundedAt))
      ? new Date(v.refundedAt).toISOString()
      : null;
  const email = str(v.customerEmail, 320)?.toLowerCase() ?? null;
  const currency = str(v.currency, 3)?.toLowerCase() ?? "usd";

  return {
    externalId,
    paymentIntentId: str(v.paymentIntentId, 200),
    paidAt,
    amountCents: amount,
    refundedCents: refunded,
    refundedAt,
    currency: /^[a-z]{3}$/.test(currency) ? currency : "usd",
    customerName: str(v.customerName, 200),
    customerEmail: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null,
    description: str(v.description, 500),
  };
}
