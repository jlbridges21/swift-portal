/**
 * Payment history import verification (no database, no network).
 * Exercises CSV parsing, Stripe export detection, money/date parsing, row skipping,
 * stable ids for files without an id column, server-side row sanitizing, and how
 * imported payments land in the Command Center revenue numbers.
 *
 * Run: npx tsx scripts/verify-payment-history-import.ts
 */

import {
  buildImportPreview,
  detectColumns,
  isStripeExport,
  parseCsv,
  parseExportDate,
  parseMoneyToCents,
  sanitizeImportRow,
} from "../src/lib/payment-history-import";
import { aggregateDashboardAnalytics } from "../src/lib/dashboard-analytics";

let failures = 0;
function check(name: string, cond: boolean, detail?: unknown) {
  if (cond) console.log(`  ok  ${name}`);
  else {
    failures++;
    console.error(`  FAIL ${name}`, detail ?? "");
  }
}
const eq = (name: string, actual: unknown, expected: unknown) =>
  check(name, JSON.stringify(actual) === JSON.stringify(expected), { actual, expected });

console.log("CSV");
const csv = parseCsv('﻿a,b,c\r\n1,"x, y","he said ""hi"""\n\n2,,"multi\nline"\n');
eq("rows/quotes/CRLF/BOM/multiline", csv, [["a", "b", "c"], ["1", "x, y", 'he said "hi"'], ["2", "", "multi\nline"]]);
eq("tab separated", parseCsv("Date\tAmount\n2024-01-02\t5"), [["Date", "Amount"], ["2024-01-02", "5"]]);

console.log("Money");
eq("$1,234.56", parseMoneyToCents("$1,234.56"), 123456);
eq("1234.5", parseMoneyToCents("1234.5"), 123450);
eq("(12.00)", parseMoneyToCents("(12.00)"), -1200);
eq("-3", parseMoneyToCents("-3"), -300);
eq("1.234,56 €", parseMoneyToCents("1.234,56 €"), 123456);
eq("blank", parseMoneyToCents(""), null);
eq("text", parseMoneyToCents("n/a"), null);

console.log("Dates");
eq("Stripe UTC", parseExportDate("2024-05-03 14:22:11"), "2024-05-03T14:22:11.000Z");
eq("ISO offset", parseExportDate("2024-05-03T10:00:00-04:00"), "2024-05-03T14:00:00.000Z");
eq("date only → noon UTC", parseExportDate("2024-05-03"), "2024-05-03T12:00:00.000Z");
eq("US slash", parseExportDate("5/3/2024"), "2024-05-03T12:00:00.000Z");
eq("day > 12 first", parseExportDate("25/3/2024"), "2024-03-25T12:00:00.000Z");
eq("US with pm", parseExportDate("5/3/24 2:05 PM"), "2024-05-03T14:05:00.000Z");
eq("month name", parseExportDate("May 3, 2024"), "2024-05-03T12:00:00.000Z");
eq("weekday month name", parseExportDate("Fri, Sept 6, 2024"), "2024-09-06T12:00:00.000Z");
eq("invalid day", parseExportDate("2024-02-30"), null);
eq("garbage", parseExportDate("yesterday"), null);

console.log("Stripe export");
const stripeCsv = [
  'id,Description,Seller Message,Created date (UTC),Amount,Amount Refunded,Currency,Converted Amount,Converted Amount Refunded,Fee,Converted Currency,Mode,Status,Customer ID,Customer Description,Customer Email,Captured,PaymentIntent ID',
  'ch_1,Real estate shoot,Payment complete.,2024-05-03 14:22:11,350.00,0.00,usd,350.00,0.00,10.45,usd,Live,Paid,cus_1,Jane Agent,Jane@Example.com,true,pi_1',
  'ch_2,Roof inspection,Payment complete.,2024-05-04 09:00:00,"1,200.00",200.00,usd,1200.00,200.00,35.10,usd,Live,Paid,cus_2,Bob Roof,bob@roof.co,true,pi_2',
  'ch_3,Declined,Card declined.,2024-05-05 09:00:00,100.00,0.00,usd,100.00,0.00,0,usd,Live,Failed,,,,false,pi_3',
  'ch_4,Test,Payment complete.,2024-05-06 09:00:00,50.00,0.00,usd,50.00,0.00,0,usd,Test,Paid,,,,true,pi_4',
  'ch_5,Canada client,Payment complete.,2024-05-07 09:00:00,200.00,0.00,cad,147.00,0.00,4,usd,Live,Paid,,,,true,pi_5',
  'ch_6,Euro no convert,Payment complete.,2024-05-08 09:00:00,200.00,0.00,eur,,,,,Live,Paid,,,,true,pi_6',
  'ch_7,Full refund,Payment complete.,2024-05-09 09:00:00,80.00,80.00,usd,80.00,80.00,2,usd,Live,Refunded,,,,true,pi_7',
  'ch_1,Duplicate line,Payment complete.,2024-05-03 14:22:11,350.00,0.00,usd,350.00,0.00,10.45,usd,Live,Paid,,,,true,pi_1',
].join("\n");
const sTable = parseCsv(stripeCsv);
const sMap = detectColumns(sTable[0]!);
check("detects Stripe export", isStripeExport(sTable[0]!, sMap));
eq("refunded not taken by amount", [sMap.amount, sMap.refunded, sMap.convertedAmount, sMap.convertedRefunded], [4, 5, 7, 8]);
eq("name ← Customer Description", sMap.name, 14);
const sPrev = buildImportPreview(sTable, sMap);
eq("source", sPrev.source, "stripe");
eq("imported ids", sPrev.rows.map((r) => r.externalId), ["ch_1", "ch_2", "ch_5", "ch_7"]);
eq("amounts", sPrev.rows.map((r) => [r.amountCents, r.refundedCents]), [[35000, 0], [120000, 20000], [14700, 0], [8000, 8000]]);
eq("email lowercased", sPrev.rows[0]!.customerEmail, "jane@example.com");
eq("payment intent", sPrev.rows[0]!.paymentIntentId, "pi_1");
eq("totals", [sPrev.grossCents, sPrev.refundedCents, sPrev.netCents], [177700, 28000, 149700]);
eq(
  "skip reasons",
  sPrev.skipped.map((s) => [s.line, s.reason.split(" ")[0]]),
  [[4, "Status"], [5, "Test-mode"], [7, "Currency"], [9, "Duplicate"]]
);

console.log("Generic spreadsheet");
const genCsv = ["Date,Client,Total,Memo", "1/5/2023,Acme,$250,Listing", "1/5/2023,Acme,$250,Listing", "1/6/2023,Zed,-$50,Refund", "1/7/2023,Kim,$0,Comp", ",Nobody,$10,"].join("\n");
const gTable = parseCsv(genCsv);
const gMap = detectColumns(gTable[0]!);
check("not Stripe", !isStripeExport(gTable[0]!, gMap));
eq("guessed columns", [gMap.date, gMap.name, gMap.amount, gMap.description, gMap.id], [0, 1, 2, 3, -1]);
const gPrev = buildImportPreview(gTable, gMap);
eq("two identical same-day payments both import", gPrev.rows.length, 2);
check("distinct stable ids", gPrev.rows[0]!.externalId !== gPrev.rows[1]!.externalId && gPrev.rows[0]!.externalId.endsWith(":1"));
eq("re-parse gives same ids", buildImportPreview(gTable, gMap).rows.map((r) => r.externalId), gPrev.rows.map((r) => r.externalId));
eq("skips negative, zero, no date", gPrev.skipped.map((s) => s.line), [4, 5, 6]);
const noAmount = buildImportPreview(gTable, { ...gMap, amount: -1 });
eq("no amount column → nothing imports", noAmount.rows.length, 0);

console.log("Server sanitizing");
const good = sPrev.rows[1]!;
check("accepts parsed row", sanitizeImportRow(JSON.parse(JSON.stringify(good))) !== null);
eq("rejects refund > amount", sanitizeImportRow({ ...good, refundedCents: good.amountCents + 1 }), null);
eq("rejects zero amount", sanitizeImportRow({ ...good, amountCents: 0 }), null);
eq("rejects float cents", sanitizeImportRow({ ...good, amountCents: 10.5 }), null);
eq("rejects future date", sanitizeImportRow({ ...good, paidAt: "2099-01-01T00:00:00Z" }), null);
eq("rejects missing id", sanitizeImportRow({ ...good, externalId: "" }), null);
eq("drops bad email", sanitizeImportRow({ ...good, customerEmail: "nope" })?.customerEmail, null);

console.log("Dashboard revenue");
const base = {
  businessId: "biz",
  range: { from: "2024-05-01", to: "2024-05-31" },
  timeZone: "America/New_York",
  refunds: [],
  refundsTracked: false,
  leads: [],
  services: [],
};
const projectPayment = {
  id: "p1",
  business_id: "biz",
  project_id: "proj1",
  amount: 10000,
  status: "paid",
  paid_at: "2024-05-10T15:00:00Z",
  created_at: "2024-05-10T15:00:00Z",
  updated_at: "2024-05-10T15:00:00Z",
};
const a = aggregateDashboardAnalytics({
  ...base,
  payments: [projectPayment],
  projects: [],
  imported: [
    { id: "i1", business_id: "biz", amount: 35000, refunded_amount: 0, paid_at: "2024-05-03T14:22:11Z", refunded_at: null },
    { id: "i2", business_id: "biz", amount: 120000, refunded_amount: 20000, paid_at: "2024-05-04T13:00:00Z", refunded_at: "2024-05-20T13:00:00Z" },
    { id: "i3", business_id: "biz", amount: 5000, refunded_amount: 0, paid_at: "2024-04-30T12:00:00Z", refunded_at: null },
    { id: "i4", business_id: "other", amount: 99999, refunded_amount: 0, paid_at: "2024-05-05T12:00:00Z", refunded_at: null },
    { id: "i1", business_id: "biz", amount: 35000, refunded_amount: 0, paid_at: "2024-05-03T14:22:11Z", refunded_at: null },
  ],
});
eq("net includes imported", a.summary.paymentsNetCents, 10000 + 35000 + 120000 - 20000);
eq("imported net / count", [a.summary.importedNetCents, a.summary.importedCount], [135000, 2]);
eq("paid on paid day", a.revenue.payments[2], 35000);
eq("refund on refund day", a.revenue.payments[19], -20000);
eq("invoices untouched", a.summary.invoicesCents, 10000);
eq("avg per paid project excludes imported", a.summary.avgPerPaidProjectCents, 10000);
eq("foreign imported row dropped", a.foreignRowsDropped, 1);
const b = aggregateDashboardAnalytics({
  ...base,
  payments: [],
  projects: [],
  imported: [{ id: "i5", business_id: "biz", amount: 8000, refunded_amount: 8000, paid_at: "2024-05-09T13:00:00Z", refunded_at: null }],
});
eq("refund without date nets to 0 on paid day", [b.revenue.payments[8], b.summary.paymentsNetCents], [0, 0]);
const c = aggregateDashboardAnalytics({ ...base, payments: [projectPayment], projects: [] });
eq("no imports → unchanged", [c.summary.paymentsNetCents, c.summary.importedCount], [10000, 0]);

if (failures) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll payment history import checks passed.");
