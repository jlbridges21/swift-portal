import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext } from "@/lib/tenant";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { parseInvoiceLines, MAX_INVOICE_LINES, invoiceTotalCents } from "@/lib/invoice-lines";
import type { InvoiceDraft, Profile } from "@/lib/types";

export const DRAFTS_UNAVAILABLE =
  "Saving invoice drafts needs a database update (migration v158) that hasn't been applied yet. You can still send the invoice.";

export function isMissingDraftsTable(error: { message?: string; code?: string } | null | undefined): boolean {
  return Boolean(error && (error.code === "42P01" || error.code === "PGRST205" || /invoice_drafts/.test(error.message ?? "")));
}

/** Who may create, edit and send invoices: the owner, or staff allowed to send payment links. */
export async function invoiceActor(): Promise<
  { ok: true; profile: Profile; businessId: string } | { ok: false; response: NextResponse }
> {
  let profile: Profile;
  try {
    profile = await requireAdmin({ permission: "money.send_payment_links" });
  } catch (err) {
    const forbidden = err instanceof Error && err.message === "Forbidden";
    return {
      ok: false,
      response: NextResponse.json({ error: forbidden ? "Forbidden" : "Unauthorized" }, { status: forbidden ? 403 : 401 }),
    };
  }
  const tenant = await getTenantContext();
  if (!tenant) return { ok: false, response: NextResponse.json({ error: "No business" }, { status: 400 }) };
  return { ok: true, profile, businessId: tenant.businessId };
}

export async function canAccessInvoiceProject(profile: Profile, projectId: unknown): Promise<boolean> {
  if (typeof projectId !== "string" || !projectId) return false;
  const { canAccessProject } = await import("@/lib/project-access");
  return canAccessProject(profile, projectId);
}

export type InvoiceFields = {
  title: string;
  product_description: string | null;
  line_items: InvoiceDraft["line_items"];
  discount: InvoiceDraft["discount"];
  due_date: string | null;
  notes: string | null;
};

/** The editor's fields from a request body, validated. */
export function parseInvoiceFields(body: Record<string, unknown>): { ok: true; fields: InvoiceFields } | { ok: false; error: string } {
  const lines = parseInvoiceLines(body as { line_items?: unknown; discount?: unknown });
  if (lines.lineItems.some((item) => item.amount_cents < 0)) return { ok: false, error: "Line prices can't be negative." };
  if (lines.lineItems.length > MAX_INVOICE_LINES) {
    return { ok: false, error: `An invoice can have up to ${MAX_INVOICE_LINES} lines.` };
  }
  const due = typeof body.due_date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.due_date) ? body.due_date : null;
  const text = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
  return {
    ok: true,
    fields: {
      title: text(body.title, 250) ?? "",
      product_description: text(body.product_description, 500),
      line_items: lines.lineItems,
      discount: lines.discount,
      due_date: due,
      notes: text(body.notes, 2000),
    },
  };
}

export function invoiceFieldsTotal(fields: InvoiceFields): number {
  return invoiceTotalCents({ lineItems: fields.line_items, discount: fields.discount });
}

export async function draftsDb(businessId: string) {
  return createTenantServiceClient(businessId);
}
