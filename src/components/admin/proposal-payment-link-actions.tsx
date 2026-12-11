"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { InvoiceDraft, Payment, ProjectQuote } from "@/lib/types";
import { InvoiceEditor } from "@/components/admin/invoice-editor";
import { computeQuoteTotals } from "@/lib/quote-discounts";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import {
  canCreatePaymentFromQuote,
  defaultPaymentLinkDescription,
  isOpenPaymentStatus,
  openPaymentForQuote,
  paymentLinkTitle,
  quoteOutstandingBalanceCents,
} from "@/lib/payment-quote";
import { CreditCard, Copy, ExternalLink, Pencil } from "lucide-react";
import { toast } from "sonner";

interface ProposalPaymentLinkActionsProps {
  quote: ProjectQuote;
  projectId: string;
  clientId: string;
  projectName: string;
  clientName: string;
  propertyAddress: string;
  serviceType?: string;
  payments: Payment[];
  onPaymentCreated?: (payment: Payment) => void;
}

export function ProposalPaymentLinkActions({
  quote,
  projectId,
  clientId,
  clientName,
  propertyAddress,
  serviceType,
  payments,
  onPaymentCreated,
}: ProposalPaymentLinkActionsProps) {
  const router = useRouter();
  const [showEditor, setShowEditor] = useState(false);
  /** Unsent invoice drafts for this proposal (never visible to the client). */
  const [drafts, setDrafts] = useState<InvoiceDraft[]>([]);
  const [editingDraft, setEditingDraft] = useState<InvoiceDraft | null>(null);
  const [localPayment, setLocalPayment] = useState<Payment | null>(() =>
    openPaymentForQuote(payments, quote.id)
  );

  const linkTitle = paymentLinkTitle(clientName, propertyAddress, serviceType || "Service");
  const remainingCents = quoteOutstandingBalanceCents(quote, payments);

  useEffect(() => {
    setLocalPayment(openPaymentForQuote(payments, quote.id));
  }, [payments, quote.id]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/invoice-drafts?project_id=${encodeURIComponent(projectId)}`, { credentials: "include", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { drafts: [] }))
      .then((data: { drafts?: InvoiceDraft[] }) => {
        if (!cancelled) setDrafts((data.drafts ?? []).filter((d) => d.quote_id === quote.id));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [projectId, quote.id]);

  const linkedPayment =
    localPayment && isOpenPaymentStatus(localPayment.status)
      ? localPayment
      : openPaymentForQuote(payments, quote.id);
  const settledPayment = [...payments]
    .reverse()
    .find(
      (p) =>
        p.quote_id === quote.id &&
        p.status !== "cancelled" &&
        (p.payment_link_url || p.stripe_payment_link_url)
    );
  const displayPayment = linkedPayment ?? (remainingCents <= 0 ? settledPayment ?? null : null);
  const paymentUrl = displayPayment?.payment_link_url || displayPayment?.stripe_payment_link_url;
  const canCreate = canCreatePaymentFromQuote(quote) && remainingCents > 0 && !linkedPayment;
  const chargeCents = remainingCents > 0 ? remainingCents : quote.total_cents;

  if (!canCreate && !displayPayment) return null;

  function paymentCreated(payment: Payment) {
    setLocalPayment(payment);
    onPaymentCreated?.(payment);
    router.refresh();
  }

  function copyLink() {
    if (!paymentUrl) return;
    navigator.clipboard.writeText(paymentUrl);
    toast.success("Invoice link copied");
  }

  if (displayPayment && paymentUrl && !canCreate) {
    return (
      <div className="flex flex-wrap gap-2">
        <a href={paymentUrl} target="_blank" rel="noopener noreferrer">
          <Button variant="accent" size="sm" className="min-h-11">
            <ExternalLink className="h-4 w-4" /> View Invoice
          </Button>
        </a>
        <Button variant="outline" size="sm" className="min-h-11" onClick={copyLink}>
          <Copy className="h-4 w-4" /> Copy Invoice Link
        </Button>
      </div>
    );
  }

  if (!canCreate) return null;
  const draft = drafts[0] ?? null;

  return (
    <>
      {draft ? (
        <Button
          variant="accent"
          size="sm"
          className="min-h-11"
          onClick={() => {
            setEditingDraft(draft);
            setShowEditor(true);
          }}
        >
          <Pencil className="h-4 w-4" /> Continue Draft Invoice ({formatCurrency(draftTotal(draft))})
        </Button>
      ) : null}
      <Button
        variant={draft ? "outline" : "accent"}
        size="sm"
        className="min-h-11"
        onClick={() => {
          setEditingDraft(null);
          setShowEditor(true);
        }}
      >
        <CreditCard className="h-4 w-4" /> {draft ? "New Invoice" : "Create Invoice"}
      </Button>

      <InvoiceEditor
        open={showEditor}
        onClose={() => setShowEditor(false)}
        projectId={projectId}
        clientId={clientId}
        defaultTitle={linkTitle}
        defaultCheckoutNote={defaultPaymentLinkDescription(serviceType)}
        quote={quote}
        payments={payments}
        draft={editingDraft}
        onSent={paymentCreated}
        onDraftSaved={(saved) =>
          setDrafts((prev) => [saved, ...prev.filter((d) => d.id !== saved.id)])
        }
        onDraftDeleted={(id) => setDrafts((prev) => prev.filter((d) => d.id !== id))}
      />
    </>
  );
}

function draftTotal(draft: InvoiceDraft): number {
  return computeQuoteTotals(draft.line_items ?? [], draft.discount ?? null).totalCents;
}
