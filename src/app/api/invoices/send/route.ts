import { NextResponse } from "next/server";
import { StripeConnectNotReadyError } from "@/lib/stripe-connect";
import { createPaymentLink, PaymentLinkError } from "@/lib/create-payment-link";
import {
  canAccessInvoiceProject,
  draftsDb,
  invoiceActor,
  invoiceFieldsTotal,
  parseInvoiceFields,
} from "@/lib/invoice-drafts";

/**
 * POST — send an invoice from the invoice editor, after the business confirmed the email
 * preview. Creates the pay link and the invoice in the client's portal, emails the client,
 * and removes the draft it was sent from (if any).
 */
export async function POST(request: Request) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  if (!(await canAccessInvoiceProject(actor.profile, body.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const parsed = parseInvoiceFields(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const fields = parsed.fields;
  if (!fields.title) return NextResponse.json({ error: "Give the invoice a title." }, { status: 400 });
  if (!fields.line_items.length) return NextResponse.json({ error: "Add at least one line item." }, { status: 400 });
  if (invoiceFieldsTotal(fields) <= 0) return NextResponse.json({ error: "The invoice total must be more than $0." }, { status: 400 });

  try {
    const result = await createPaymentLink({
      businessId: actor.businessId,
      projectId: body.project_id as string,
      clientId: typeof body.client_id === "string" ? body.client_id : "",
      quoteId: typeof body.quote_id === "string" && body.quote_id ? body.quote_id : null,
      amount: invoiceFieldsTotal(fields),
      description: fields.title,
      productDescription: fields.product_description ?? undefined,
      lineItems: fields.line_items,
      discount: fields.discount,
      dueDate: fields.due_date,
      notes: fields.notes,
      actorUserId: actor.profile.id,
      origin: "manual",
      explicitSend: { confirmed: body.email_confirmed === true },
    });

    // The invoice is out: its draft is done. (A missing v158 table just means there was none.)
    if (typeof body.draft_id === "string" && body.draft_id) {
      const db = await draftsDb(actor.businessId);
      await db.from("invoice_drafts").delete().eq("id", body.draft_id).eq("project_id", body.project_id as string);
    }

    return NextResponse.json({ payment: result.payment, created: result.created, email: result.email ?? null });
  } catch (err) {
    if (err instanceof StripeConnectNotReadyError) return NextResponse.json({ error: err.message }, { status: 400 });
    if (err instanceof PaymentLinkError) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("[invoices] send failed:", err);
    return NextResponse.json({ error: "The invoice couldn't be sent. Check Stripe settings and try again." }, { status: 500 });
  }
}
