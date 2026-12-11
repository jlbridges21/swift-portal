import { NextResponse } from "next/server";
import { getAppSettings } from "@/lib/app-settings";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { invoiceEmailContent } from "@/lib/create-payment-link";
import { renderClientEmailPreview } from "@/lib/client-email-notifications";
import { previewProjectClientEmailRecipients } from "@/lib/notifications";
import { getStatusOrder, normalizeStatus } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { canAccessInvoiceProject, invoiceActor, invoiceFieldsTotal, parseInvoiceFields } from "@/lib/invoice-drafts";

/**
 * POST — the invoice email exactly as Send will deliver it (template, subject, breakdown,
 * branding, button), and who gets it, for the confirm-before-send window. Reads only:
 * nothing is sent, held, saved or created in Stripe.
 */
export async function POST(request: Request) {
  const actor = await invoiceActor();
  if (!actor.ok) return actor.response;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const projectId = body.project_id as string;
  if (!(await canAccessInvoiceProject(actor.profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const parsed = parseInvoiceFields(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const fields = parsed.fields;
  const amount = invoiceFieldsTotal(fields);

  try {
    const businessId = actor.businessId;
    const appSettings = await getAppSettings(businessId);
    const db = await createTenantServiceClient(businessId);
    const { data: project } = await db.from("projects").select("project_name, status").eq("id", projectId).maybeSingle();
    const row = (project ?? {}) as { project_name?: string | null; status?: string | null };
    const current = normalizeStatus(row.status ?? "new_request");
    // Sending moves the project forward to Awaiting Payment first (when that automation is on).
    const projectStatus =
      appSettings.workflow.payments.autoMoveOnPaymentLink && getStatusOrder(current) < getStatusOrder("awaiting_payment")
        ? "awaiting_payment"
        : current;

    const content = await invoiceEmailContent({
      businessId,
      projectId,
      workflow: appSettings.workflow,
      amount,
      title: fields.title,
      lines: fields.line_items.length ? { lineItems: fields.line_items, discount: fields.discount } : null,
    });
    const [rendered, who] = await Promise.all([
      renderClientEmailPreview({
        businessId,
        clientId: null,
        title: content.title,
        message: content.body,
        url: content.link,
        eventType: content.type,
        eventKey: content.eventKey,
        projectId,
        projectName: row.project_name || undefined,
        projectStatus,
        bodyFinal: true,
        templateVars: { payment_amount: formatCurrency(amount) },
      }),
      previewProjectClientEmailRecipients({ businessId, projectId, type: content.type, eventKey: content.eventKey }),
    ]);
    return NextResponse.json(
      { subject: rendered.subject, html: rendered.html, attachment: null, recipients: who.recipients },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("[invoices] email preview failed", { projectId, error });
    return NextResponse.json({ error: "The email preview couldn't be loaded." }, { status: 500 });
  }
}
