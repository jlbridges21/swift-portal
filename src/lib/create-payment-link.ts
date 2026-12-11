import { cardFeeCents, CARD_FEE_LINE_NAME } from "@/lib/card-fee";
import { CLIENT_FEE_METADATA_KEY } from "@/lib/stripe-metadata";
import type Stripe from "stripe";
import { setProjectStatus } from "@/lib/status-automation";
import { getAppSettings } from "@/lib/app-settings";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getStripeForBusiness } from "@/lib/stripe-connect";
import { logWorkflowAudit, logWorkflowSkipped, portalLink, resolveProjectMessageTemplate } from "@/lib/workflow";
import { logProjectActivity } from "@/lib/activity";
import { buildStripePaymentMetadata } from "@/lib/stripe-metadata";
import { idempotencyKey } from "@/lib/idempotency";
import { hasPayLinkSecret, payLinkPath, signPayLinkToken } from "@/lib/pay-link";
import {
  blocksApprovalPayment,
  earlierCompetingPaymentRow,
  isOpenPaymentStatus,
  paidCentsForQuote,
  quoteOutstandingBalanceCents,
} from "@/lib/payment-quote";
import { formatCurrency } from "@/lib/utils";
import type { Payment, ProjectQuote, QuoteDiscount, QuoteLineItem } from "@/lib/types";
import { invoiceBreakdownText, invoiceTotalCents, stripeInvoiceLines, type InvoiceLines } from "@/lib/invoice-lines";
import { notifyProjectClients } from "@/lib/notifications";
import type { ProposalEmailSummary } from "@/lib/proposal-delivery";

export class PaymentLinkError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "PaymentLinkError";
    this.status = status;
  }
}

export type CreatePaymentLinkInput = {
  businessId: string;
  projectId: string;
  clientId: string;
  amount: number;
  description: string;
  productDescription?: string;
  quoteId?: string | null;
  actorUserId?: string | null;
  /**
   * approval — one payment per quote until that row is cancelled.
   * manual — an open row is returned; a later balance row is allowed after it is paid.
   */
  origin: "approval" | "manual";
  /** Approval copy acknowledges the proposal. Manual payments keep the existing request. */
  followUpToApproval?: boolean;
  quoteTotalCents?: number;
  isDeposit?: boolean;
  /** Itemized invoice: the charged amount is these lines' total, and Stripe lists each line. */
  lineItems?: QuoteLineItem[];
  discount?: QuoteDiscount | null;
  /** YYYY-MM-DD; defaults to the business's payment terms. */
  dueDate?: string | null;
  /** Note to the client shown with the invoice. */
  notes?: string | null;
  /**
   * The business clicked Send in the invoice editor and confirmed the email preview. The
   * invoice email goes to the client right away, whatever stage the project is in, and isn't
   * held to be confirmed again. Without it, the project-stage notification sends it (as before).
   */
  explicitSend?: { confirmed: boolean };
};

export type CreatePaymentLinkResult = {
  payment: Payment;
  created: boolean;
  /** Who the invoice email reached (explicit sends only). */
  email?: ProposalEmailSummary | null;
};

/** The invoice email: same template, title and link the project-stage notification uses. */
export async function invoiceEmailContent(args: {
  businessId: string;
  projectId: string;
  workflow: Awaited<ReturnType<typeof getAppSettings>>["workflow"];
  amount: number;
  title: string;
  lines: InvoiceLines | null;
}) {
  const amountStr = formatCurrency(args.amount);
  const link = `/dashboard/projects/${args.projectId}#payments`;
  const message = await resolveProjectMessageTemplate(
    args.workflow,
    "payment_request",
    args.projectId,
    {
      payment_amount: amountStr,
      portal_link: await portalLink(link, args.businessId),
    },
    `Complete your ${amountStr} payment to unlock your final downloads.`
  );
  return {
    type: "invoice_available" as const,
    eventKey: "payment_link_sent" as const,
    title: "Final Payment",
    body: `${message}\n\n${invoiceBreakdownText(args.title, args.lines, args.amount)}`,
    link,
  };
}

/** Insert/update that drops the v158 invoice columns when they aren't there yet. */
function isMissingInvoiceColumn(error: { message?: string; code?: string } | null | undefined): boolean {
  return Boolean(
    error &&
      (error.code === "42703" || error.code === "PGRST204") &&
      /line_items|discount|notes/.test(error.message ?? "")
  );
}

function approvalNotice(input: CreatePaymentLinkInput, payUrl: string): { title: string; body: string } {
  const due = formatCurrency(input.amount);
  const total = formatCurrency(input.quoteTotalCents ?? input.amount);
  if (input.isDeposit) {
    return {
      title: "Proposal approved — deposit ready",
      body: `You approved the proposal. A ${due} deposit is due now. The full project total is ${total}. Pay here: ${payUrl}`,
    };
  }
  return {
    title: "Proposal approved — payment ready",
    body: `You approved the proposal. ${due} is ready to pay. Pay here: ${payUrl}`,
  };
}

/**
 * Create a Stripe payment link and the portal payment row.
 * Callers enforce their own permission gates. This function only writes
 * rows for the given business.
 */
export async function createPaymentLink(inputArg: CreatePaymentLinkInput): Promise<CreatePaymentLinkResult> {
  let input = inputArg;
  if (input.projectId && !input.clientId) {
    // Orphaned project (its client was deleted) — nobody to bill until a client is added.
    throw new PaymentLinkError("Add a client to this project before creating an invoice.", 400);
  }
  const lines: InvoiceLines | null = input.lineItems?.length
    ? { lineItems: input.lineItems, discount: input.discount ?? null }
    : null;
  if (lines) input = { ...input, amount: invoiceTotalCents(lines) };
  if (!input.projectId || !input.clientId || !input.amount || !input.description) {
    throw new PaymentLinkError("Missing required fields", 400);
  }
  if (!Number.isInteger(input.amount) || input.amount <= 0) {
    throw new PaymentLinkError("Payment amount must be a positive number of cents.", 400);
  }

  const db = await createTenantServiceClient(input.businessId);
  const { data: project } = await db
    .from("projects")
    .select("id, project_name, client_id")
    .eq("id", input.projectId)
    .maybeSingle();
  if (!project) throw new PaymentLinkError("Not found", 404);

  let amount = input.amount;
  if (input.quoteId) {
    const { data: quote } = await db
      .from("project_quotes")
      .select("id, project_id, total_cents")
      .eq("id", input.quoteId)
      .maybeSingle();
    if (!quote || quote.project_id !== input.projectId) {
      throw new PaymentLinkError("Not found", 404);
    }

    const { data: existingRows, error: existingError } = await db
      .from("payments")
      .select("*")
      .eq("quote_id", input.quoteId)
      .order("created_at", { ascending: true });
    if (existingError) throw new PaymentLinkError(existingError.message, 500);

    const existing = (existingRows ?? []) as Payment[];
    const open = existing.filter((p) => isOpenPaymentStatus(p.status));
    if (input.origin === "approval") {
      const live = existing.filter((p) => blocksApprovalPayment(p.status));
      if (live.length) return { payment: live[0], created: false };
    } else if (open.length) {
      if (input.explicitSend) {
        throw new PaymentLinkError(
          `This proposal already has an unpaid invoice for ${formatCurrency(open[0].amount)}. Cancel or delete it before sending another.`,
          409
        );
      }
      return { payment: open[0], created: false };
    }

    const remaining = quoteOutstandingBalanceCents(quote as Pick<ProjectQuote, "id" | "total_cents">, existing);
    if (remaining <= 0) {
      throw new PaymentLinkError("This quote is already paid in full.", 400);
    }
    // An itemized invoice is charged exactly as written: the business saw the total.
    if (amount > remaining && !lines) {
      console.warn("[payment] amount above quote balance, charging the remaining balance", {
        businessId: input.businessId,
        quoteId: input.quoteId,
        requested: amount,
        remaining,
      });
      amount = remaining;
    }
    if (!lines && paidCentsForQuote(existing, input.quoteId) === 0 && amount > quote.total_cents) {
      amount = quote.total_cents;
    }
  }

  const appSettings = await getAppSettings(input.businessId);
  const due = new Date();
  due.setDate(due.getDate() + appSettings.workflow.businessDefaults.defaultPaymentDueDays);
  const dueDate =
    typeof input.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)
      ? input.dueDate
      : due.toISOString().split("T")[0];

  const { stripe, requestOptions, stripeAccountId } = await getStripeForBusiness(input.businessId);

  const baseRow = {
    project_id: input.projectId,
    client_id: input.clientId,
    quote_id: input.quoteId || null,
    amount,
    description: input.description,
    due_date: dueDate,
    status: "pending",
    stripe_account_id: stripeAccountId,
  };
  const invoiceColumns = {
    ...(lines ? { line_items: lines.lineItems, discount: lines.discount } : {}),
    ...(input.notes?.trim() ? { notes: input.notes.trim().slice(0, 2000) } : {}),
  };
  let inserted = await db.from("payments").insert({ ...baseRow, ...invoiceColumns }).select().single();
  if (Object.keys(invoiceColumns).length && isMissingInvoiceColumn(inserted.error)) {
    // Before v158: the invoice still goes out itemized in Stripe; only the stored breakdown is lost.
    console.warn("[payment] v158 invoice columns missing; saving the invoice without its breakdown");
    inserted = await db.from("payments").insert(baseRow).select().single();
  }
  const { data: paymentRow, error: insertError } = inserted;

  if (insertError || !paymentRow) {
    throw new PaymentLinkError(insertError?.message || "Failed to create payment", 500);
  }

  if (input.quoteId) {
    // Two requests can pass the pre-check at once (double click, retry, two tabs). Both rows
    // now exist, so both requests see the same set; only the earliest survives. This runs
    // before Stripe is called, so the losing request leaves nothing behind in Stripe.
    const earlier = await earlierCompetingPayment(db, input.quoteId, input.origin, paymentRow as Payment);
    if (earlier) {
      await db.from("payments").delete().eq("id", paymentRow.id);
      return { payment: earlier, created: false };
    }
  }

  const productDescription = input.productDescription?.trim().slice(0, 500) || undefined;
  const stripeMetadata = buildStripePaymentMetadata({
    paymentId: paymentRow.id,
    businessId: input.businessId,
    projectId: input.projectId,
    clientId: input.clientId,
  });
  const tenantOrigin = await resolvePortalOrigin(input.businessId);
  // Card fee pass-through: the emailed Stripe link is card-only with a fee line (clients who
  // want to pay by bank do it from the portal, where they choose the method). Otherwise the
  // link offers whatever the business enabled in Stripe, bank (ACH) included.
  const feeCents = appSettings.workflow.payments.passCardFeeToClient ? cardFeeCents(amount) : 0;
  const feeMetadata: Record<string, string> = feeCents > 0 ? { [CLIENT_FEE_METADATA_KEY]: String(feeCents) } : {};
  const invoiceLines = stripeInvoiceLines(lines, amount, input.description);
  const paymentLinkParams: Stripe.PaymentLinkCreateParams = {
    line_items: [
      ...invoiceLines.map((line, i) => {
        // One line: the business's checkout note goes under it (as before). Itemized: under the first.
        const description = line.description ?? (i === 0 ? productDescription : undefined);
        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: line.name,
              ...(description ? { description: description.slice(0, 500) } : {}),
            },
            unit_amount: line.amountCents,
          },
          quantity: 1,
        };
      }),
      ...(feeCents > 0
        ? [
            {
              price_data: {
                currency: "usd",
                product_data: { name: CARD_FEE_LINE_NAME, description: "Pay by bank from your project page to avoid this fee." },
                unit_amount: feeCents,
              },
              quantity: 1,
            },
          ]
        : []),
    ],
    ...(feeCents > 0 ? { payment_method_types: ["card" as const] } : {}),
    metadata: {
      ...stripeMetadata,
      ...feeMetadata,
      project_name: project.project_name || "",
      ...(input.quoteId ? { quote_id: input.quoteId } : {}),
    },
    payment_intent_data: {
      metadata: { ...stripeMetadata, ...feeMetadata },
    },
    after_completion: {
      type: "redirect" as const,
      redirect: {
        url: `${tenantOrigin}/dashboard/projects/${input.projectId}?payment=success#payments`,
      },
    },
  };

  let paymentLink;
  try {
    paymentLink = requestOptions
      ? await stripe.paymentLinks.create(paymentLinkParams, requestOptions)
      : await stripe.paymentLinks.create(paymentLinkParams);
  } catch (err) {
    await db.from("payments").delete().eq("id", paymentRow.id);
    throw err;
  }

  // Clients get the branded ShootPortal pay page (embedded Stripe checkout, no login). The
  // Stripe Payment Link stays on the row as the fallback and keeps working for links already sent.
  const brandedPayUrl = hasPayLinkSecret() ? `${tenantOrigin}${payLinkPath(signPayLinkToken(paymentRow.id, input.businessId))}` : null;

  const { data: payment, error } = await db
    .from("payments")
    .update({
      stripe_payment_link_id: paymentLink.id,
      stripe_payment_link_url: paymentLink.url,
      payment_link_url: brandedPayUrl ?? paymentLink.url,
      status: "sent",
    })
    .eq("id", paymentRow.id)
    .select()
    .single();

  if (error || !payment) {
    await db.from("payments").delete().eq("id", paymentRow.id);
    throw new PaymentLinkError(error?.message || "Failed to save payment link", 500);
  }

  const amountStr = formatCurrency(amount);
  const payWorkflow = appSettings.workflow.payments;
  const payUrl = brandedPayUrl ?? paymentLink.url;

  let email: ProposalEmailSummary | null = null;
  if (input.explicitSend) {
    // Sent from the invoice editor: move the stage quietly, then email the invoice itself.
    if (payWorkflow.autoMoveOnPaymentLink) {
      await setProjectStatus({
        projectId: input.projectId,
        status: "awaiting_payment",
        activityType: "invoice_sent",
        activityDescription: `Invoice sent for ${amountStr}`,
        skipIfSame: true,
        notifyClient: false,
        idempotencyKey: `payment:link:${paymentRow.id}`,
      });
    }
    const content = await invoiceEmailContent({
      businessId: input.businessId,
      projectId: input.projectId,
      workflow: appSettings.workflow,
      amount,
      title: input.description,
      lines,
    });
    const result = await notifyProjectClients({
      businessId: input.businessId,
      projectId: input.projectId,
      type: content.type,
      eventKey: content.eventKey,
      title: content.title,
      body: content.body,
      link: content.link,
      idempotencyKey: `invoice-email:${paymentRow.id}`,
      skipHold: input.explicitSend.confirmed,
      bodyFinal: true,
      templateVars: { payment_amount: amountStr },
    });
    const { summarizeClientEmails } = await import("@/lib/proposal-delivery");
    email = summarizeClientEmails(result.emails, result.recipients, result.skippedReason === "duplicate");
  } else if (payWorkflow.autoMoveOnPaymentLink) {
    const clientBody = input.followUpToApproval
      ? approvalNotice({ ...input, amount }, payUrl).body
      : await resolveProjectMessageTemplate(
          appSettings.workflow,
          "payment_request",
          input.projectId,
          {
            payment_amount: amountStr,
            portal_link: await portalLink(`/dashboard/projects/${input.projectId}#payments`, input.businessId),
          },
          `Complete your ${amountStr} payment to unlock your final downloads.`
        );
    const clientTitle = input.followUpToApproval
      ? approvalNotice({ ...input, amount }, payUrl).title
      : "Final Payment";

    await setProjectStatus({
      projectId: input.projectId,
      status: "awaiting_payment",
      activityType: "invoice_sent",
      activityDescription: input.followUpToApproval
        ? `Invoice created after proposal approval for ${amountStr}`
        : `Invoice sent for ${amountStr}`,
      skipIfSame: true,
      skipWorkflowAudit: Boolean(input.followUpToApproval),
      notifyClient: true,
      clientEventKey: input.followUpToApproval ? undefined : "payment_link_sent",
      clientTitle,
      clientBody,
      // Built from the Payment request template above (with the amount): send it as is.
      clientBodyFinal: !input.followUpToApproval,
      clientTemplateVars: { payment_amount: amountStr },
      link: `/dashboard/projects/${input.projectId}#payments`,
      idempotencyKey: `payment:link:${paymentRow.id}`,
    });
    if (!input.followUpToApproval) {
      await logWorkflowAudit(
        input.projectId,
        "Workflow automatically moved project to Approved – Awaiting Payment when payment link was created.",
        { idempotencyKey: `workflow:payment-link:${paymentRow.id}` }
      );
    }
  } else {
    await logWorkflowSkipped(
      input.projectId,
      "Automatic move to Awaiting Payment skipped — disabled in Payment Automation settings.",
      `workflow:payment-link-skipped:${paymentRow.id}`
    );
  }

  if (!input.followUpToApproval) {
    await logProjectActivity("invoice_sent", `Invoice created for ${amountStr}`, {
      businessId: input.businessId,
      projectId: input.projectId,
      userId: input.actorUserId ?? null,
      idempotencyKey: idempotencyKey("payment", "link", paymentRow.id),
      metadata: { paymentId: paymentRow.id, amount, origin: input.origin },
    });
  }

  return { payment: payment as Payment, created: true, email };
}

type TenantDb = Awaited<ReturnType<typeof createTenantServiceClient>>;

/**
 * The row that wins over `mine` for this quote, or null when `mine` is the earliest.
 * approval: any row that could still be paid (or was) competes. manual: only open rows compete.
 */
async function earlierCompetingPayment(
  db: TenantDb,
  quoteId: string,
  origin: CreatePaymentLinkInput["origin"],
  mine: Payment
): Promise<Payment | null> {
  const { data, error } = await db
    .from("payments")
    .select("*")
    .eq("quote_id", quoteId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error || !data) return null;
  return earlierCompetingPaymentRow(data as Payment[], mine.id, origin);
}

async function resolvePortalOrigin(businessId: string): Promise<string> {
  const { getBusinessPortalOriginById } = await import("@/lib/portal-url");
  return getBusinessPortalOriginById(businessId);
}
