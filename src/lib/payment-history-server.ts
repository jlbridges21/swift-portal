import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { sanitizeImportRow, type ImportRow, type ImportSource } from "@/lib/payment-history-import";

/**
 * Imported payment history (migration v145): storage, summary, and the rows the
 * Command Center analytics add to "Payments received".
 *
 * Tables are service-role only; every query goes through the tenant service client,
 * which pins business_id. Without the migration, reads return "not ready" / no rows
 * and writes return a clear error.
 */

export const IMPORT_MIGRATION_FILE = "supabase/migration-v145-imported-payments.sql";

function isMissingTable(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
}

export class PaymentImportNotReadyError extends Error {
  constructor() {
    super(`Payment history import needs a database update (${IMPORT_MIGRATION_FILE}).`);
  }
}

export interface ImportBatchSummary {
  id: string;
  fileName: string;
  source: string;
  rowCount: number;
  totalCents: number;
  createdAt: string;
}

export interface PaymentHistorySummary {
  ready: boolean;
  count: number;
  netCents: number;
  firstPaidAt: string | null;
  lastPaidAt: string | null;
  batches: ImportBatchSummary[];
}

const PAGE = 1000;

export async function getPaymentHistorySummary(businessId: string): Promise<PaymentHistorySummary> {
  const db = await createTenantServiceClient(businessId);
  const empty: PaymentHistorySummary = { ready: true, count: 0, netCents: 0, firstPaidAt: null, lastPaidAt: null, batches: [] };

  const { data: batches, error } = await db
    .from("imported_payment_batches")
    .select("id, file_name, source, row_count, total_cents, created_at")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) {
    if (isMissingTable(error)) return { ...empty, ready: false };
    throw new Error(`[payment-history] batches: ${error.message}`);
  }

  const out = { ...empty };
  out.batches = (batches ?? []).map((b) => ({
    id: b.id as string,
    fileName: (b.file_name as string) || "Imported file",
    source: b.source as string,
    rowCount: Number(b.row_count) || 0,
    totalCents: Number(b.total_cents) || 0,
    createdAt: b.created_at as string,
  }));
  if (!out.batches.length) return out;

  for (let from = 0; from < 100_000; from += PAGE) {
    const { data, error: rowsError } = await db
      .from("imported_payments")
      .select("amount, refunded_amount, paid_at")
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (rowsError) throw new Error(`[payment-history] rows: ${rowsError.message}`);
    for (const r of data ?? []) {
      out.count++;
      out.netCents += (Number(r.amount) || 0) - (Number(r.refunded_amount) || 0);
      const at = r.paid_at as string;
      if (!out.firstPaidAt || at < out.firstPaidAt) out.firstPaidAt = at;
      if (!out.lastPaidAt || at > out.lastPaidAt) out.lastPaidAt = at;
    }
    if ((data ?? []).length < PAGE) break;
  }
  return out;
}

export interface ImportChunkResult {
  batchId: string;
  inserted: number;
  duplicates: number;
  alreadyInShootPortal: number;
  invalid: number;
  linkedToClients: number;
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

/**
 * Stores one chunk of rows. The first chunk (batchId null) creates the batch.
 * Skips rows already imported (same source + id), and Stripe payments that were
 * taken through ShootPortal itself (matched on PaymentIntent / charge id) so a
 * payment never counts twice.
 */
export async function importPaymentChunk(
  businessId: string,
  userId: string | null,
  input: { batchId: string | null; fileName: string; source: ImportSource; rows: unknown[] }
): Promise<ImportChunkResult> {
  const db = await createTenantServiceClient(businessId);
  const source: ImportSource = input.source === "stripe" ? "stripe" : "csv";

  const rows: ImportRow[] = [];
  let invalid = 0;
  for (const raw of input.rows) {
    const row = sanitizeImportRow(raw);
    if (row) rows.push(row);
    else invalid++;
  }

  let batchId = input.batchId;
  if (batchId) {
    const { data, error } = await db.from("imported_payment_batches").select("id").eq("id", batchId).maybeSingle();
    if (error) {
      if (isMissingTable(error)) throw new PaymentImportNotReadyError();
      throw new Error(error.message);
    }
    if (!data) throw new Error("That import was removed. Start the upload again.");
  } else {
    const { data, error } = await db
      .from("imported_payment_batches")
      .insert({ file_name: input.fileName.slice(0, 200), source, created_by: userId })
      .select("id")
      .single();
    if (error) {
      if (isMissingTable(error)) throw new PaymentImportNotReadyError();
      throw new Error(error.message);
    }
    batchId = data.id as string;
  }

  // Payments already recorded by ShootPortal (paid through its checkout).
  let alreadyInShootPortal = 0;
  const stripeIds = [...new Set(rows.flatMap((r) => [r.paymentIntentId, r.externalId]).filter((v): v is string => Boolean(v && /^(pi|ch|py)_/.test(v))))];
  const known = new Set<string>();
  for (const part of chunk(stripeIds, 200)) {
    const { data, error } = await db.from("payments").select("stripe_payment_intent_id").in("stripe_payment_intent_id", part);
    if (error) throw new Error(`[payment-history] payments lookup: ${error.message}`);
    for (const p of data ?? []) if (p.stripe_payment_intent_id) known.add(p.stripe_payment_intent_id as string);
  }
  const fresh = rows.filter((r) => {
    const hit = (r.paymentIntentId && known.has(r.paymentIntentId)) || known.has(r.externalId);
    if (hit) alreadyInShootPortal++;
    return !hit;
  });

  // Link to existing clients by email (never creates clients).
  const emails = [...new Set(fresh.map((r) => r.customerEmail).filter((e): e is string => Boolean(e)))];
  const clientByEmail = new Map<string, string>();
  for (const part of chunk(emails, 200)) {
    const { data, error } = await db.from("clients").select("id, email").is("deleted_at", null).in("email", part);
    if (error) throw new Error(`[payment-history] clients lookup: ${error.message}`);
    for (const c of data ?? []) {
      const e = String(c.email ?? "").toLowerCase();
      if (e && !clientByEmail.has(e)) clientByEmail.set(e, c.id as string);
    }
  }

  let inserted = 0;
  let linkedToClients = 0;
  for (const part of chunk(fresh, 500)) {
    const payload = part.map((r) => ({
      batch_id: batchId,
      source,
      external_id: r.externalId,
      paid_at: r.paidAt,
      amount: r.amountCents,
      refunded_amount: r.refundedCents,
      refunded_at: r.refundedAt,
      currency: r.currency,
      customer_name: r.customerName,
      customer_email: r.customerEmail,
      description: r.description,
      client_id: r.customerEmail ? clientByEmail.get(r.customerEmail) ?? null : null,
    }));
    const { data, error } = await db
      .from("imported_payments")
      .upsert(payload, { onConflict: "business_id,source,external_id", ignoreDuplicates: true })
      .select("id, client_id");
    if (error) {
      if (isMissingTable(error)) throw new PaymentImportNotReadyError();
      throw new Error(`[payment-history] insert: ${error.message}`);
    }
    inserted += (data ?? []).length;
    linkedToClients += (data ?? []).filter((d) => d.client_id).length;
  }

  await refreshBatchTotals(businessId, batchId);

  return {
    batchId,
    inserted,
    duplicates: fresh.length - inserted,
    alreadyInShootPortal,
    invalid,
    linkedToClients,
  };
}

async function refreshBatchTotals(businessId: string, batchId: string): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  let count = 0;
  let total = 0;
  for (let from = 0; from < 100_000; from += PAGE) {
    const { data, error } = await db
      .from("imported_payments")
      .select("amount, refunded_amount")
      .eq("batch_id", batchId)
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`[payment-history] totals: ${error.message}`);
    for (const r of data ?? []) {
      count++;
      total += (Number(r.amount) || 0) - (Number(r.refunded_amount) || 0);
    }
    if ((data ?? []).length < PAGE) break;
  }
  await db.from("imported_payment_batches").update({ row_count: count, total_cents: total }).eq("id", batchId);
}

/** Removes one import and every payment it added. Empty batches (nothing new) are removed the same way. */
export async function deleteImportBatch(businessId: string, batchId: string): Promise<boolean> {
  const db = await createTenantServiceClient(businessId);
  const { data, error } = await db.from("imported_payment_batches").delete().eq("id", batchId).select("id");
  if (error) {
    if (isMissingTable(error)) throw new PaymentImportNotReadyError();
    throw new Error(error.message);
  }
  return (data ?? []).length > 0;
}

export interface ImportedAnalyticsRow {
  id: string;
  business_id: string;
  amount: number;
  refunded_amount: number;
  paid_at: string;
  refunded_at: string | null;
}

/**
 * Imported payments that touch [start, end): paid in the range, or refunded in it.
 * Returns [] before the migration is applied.
 */
export async function loadImportedPaymentsForRange(businessId: string, start: string, end: string): Promise<ImportedAnalyticsRow[]> {
  const db = await createTenantServiceClient(businessId);
  const out: ImportedAnalyticsRow[] = [];
  for (let from = 0; from < 50_000; from += PAGE) {
    const { data, error } = await db
      .from("imported_payments")
      .select("id, business_id, amount, refunded_amount, paid_at, refunded_at")
      .or(`and(paid_at.gte."${start}",paid_at.lt."${end}"),and(refunded_at.gte."${start}",refunded_at.lt."${end}")`)
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) {
      if (isMissingTable(error)) return [];
      throw new Error(`[payment-history] analytics: ${error.message}`);
    }
    for (const r of data ?? []) {
      out.push({
        id: r.id as string,
        business_id: r.business_id as string,
        amount: Number(r.amount) || 0,
        refunded_amount: Number(r.refunded_amount) || 0,
        paid_at: r.paid_at as string,
        refunded_at: (r.refunded_at as string | null) ?? null,
      });
    }
    if ((data ?? []).length < PAGE) break;
  }
  return out;
}
