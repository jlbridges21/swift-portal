"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, Loader2, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PricingLinesEditor, estimateFormLineItemsPayload } from "@/components/projects/estimate-editor";
import { EmailSendConfirm } from "@/components/projects/proposal-send-confirm";
import { computeQuoteTotals } from "@/lib/quote-discounts";
import { paidCentsForQuote, quoteOutstandingBalanceCents } from "@/lib/payment-quote";
import type { InvoiceDraft, Payment, ProjectQuote, QuoteDiscount, QuoteLineItem } from "@/lib/types";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

type StartFrom = "proposal" | "balance" | "blank";

type InvoiceForm = {
  title: string;
  product_description: string;
  line_items: QuoteLineItem[];
  discount: QuoteDiscount | null;
  due_date: string;
  notes: string;
};

type EmailSummary = {
  recipients: number;
  sent: { email: string }[];
  failed: { email: string; error: string }[];
  skipped: { email: string; reason: string }[];
};

function proposalLines(quote: ProjectQuote): QuoteLineItem[] {
  const items = (quote.line_items ?? []) as QuoteLineItem[];
  return items.length ? items.map((item) => ({ ...item })) : [{ description: quote.title, amount_cents: quote.total_cents }];
}

/**
 * Create, edit and send one invoice. Starts from the proposal's own line items (or its remaining
 * balance), so services, prices and discounts can be changed without retyping. "Save as draft"
 * keeps it private: no pay link, nothing in the client's portal, no notification. "Send invoice"
 * shows the exact email first; only confirming creates the pay link and tells the client.
 */
export function InvoiceEditor({
  open,
  onClose,
  projectId,
  clientId,
  defaultTitle,
  defaultCheckoutNote,
  quote,
  payments,
  draft,
  onSent,
  onDraftSaved,
  onDraftDeleted,
}: {
  open: boolean;
  onClose: () => void;
  projectId: string;
  clientId: string | null;
  defaultTitle: string;
  defaultCheckoutNote?: string;
  /** The proposal this invoice bills (prefills it). Null for a stand-alone invoice. */
  quote: ProjectQuote | null;
  payments: Payment[];
  /** Reopening a saved draft. */
  draft?: InvoiceDraft | null;
  onSent: (payment: Payment) => void;
  onDraftSaved: (draft: InvoiceDraft) => void;
  onDraftDeleted?: (id: string) => void;
}) {
  const uid = useId();
  const paidCents = quote ? paidCentsForQuote(payments, quote.id) : 0;
  const balanceCents = quote ? quoteOutstandingBalanceCents(quote, payments) : 0;

  function formFor(start: StartFrom): InvoiceForm {
    const base = {
      title: defaultTitle,
      product_description: defaultCheckoutNote ?? "",
      due_date: "",
      notes: "",
    };
    if (quote && start === "proposal") {
      return { ...base, line_items: proposalLines(quote), discount: quote.discount ?? null };
    }
    if (quote && start === "balance") {
      return {
        ...base,
        line_items: [{ description: `Remaining balance: ${quote.title}`, amount_cents: balanceCents }],
        discount: null,
      };
    }
    return { ...base, line_items: [{ description: "", amount_cents: 0 }], discount: null };
  }

  const initialStart: StartFrom = quote ? (paidCents > 0 ? "balance" : "proposal") : "blank";
  const [startFrom, setStartFrom] = useState<StartFrom>(initialStart);
  const [form, setForm] = useState<InvoiceForm>(() => formFor(initialStart));
  const [draftId, setDraftId] = useState<string | null>(draft?.id ?? null);
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sending, setSending] = useState(false);

  // Each time the editor opens: the saved draft as it was, or a fresh start from the proposal.
  useEffect(() => {
    if (!open) return;
    setConfirmOpen(false);
    if (draft) {
      setDraftId(draft.id);
      setForm({
        title: draft.title || defaultTitle,
        product_description: draft.product_description ?? "",
        line_items: draft.line_items?.length ? draft.line_items : [{ description: "", amount_cents: 0 }],
        discount: draft.discount ?? null,
        due_date: draft.due_date ?? "",
        notes: draft.notes ?? "",
      });
    } else {
      setDraftId(null);
      setStartFrom(initialStart);
      setForm(formFor(initialStart));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset only when opened or switched to another draft
  }, [open, draft?.id]);

  const totals = useMemo(() => computeQuoteTotals(form.line_items, form.discount), [form.line_items, form.discount]);
  const totalCents = totals.totalCents;
  const linkedQuoteId = quote && startFrom !== "blank" ? quote.id : (draft?.quote_id ?? null);
  const overBalance = Boolean(quote && linkedQuoteId && totalCents > balanceCents);
  const canSend = Boolean(form.title.trim()) && totalCents > 0 && Boolean(clientId);

  const payload = () => ({
    project_id: projectId,
    client_id: clientId,
    quote_id: linkedQuoteId,
    title: form.title.trim(),
    product_description: form.product_description.trim(),
    line_items: estimateFormLineItemsPayload(form.line_items),
    discount: form.discount,
    due_date: form.due_date || null,
    notes: form.notes.trim(),
  });

  function pickStart(next: StartFrom) {
    setStartFrom(next);
    const fresh = formFor(next);
    // Keep what was typed in the other fields; only the pricing restarts.
    setForm((f) => ({ ...f, line_items: fresh.line_items, discount: fresh.discount }));
  }

  async function saveDraft() {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch(draftId ? `/api/invoice-drafts/${draftId}` : "/api/invoice-drafts", {
        method: draftId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload()),
      });
      const data = (await res.json().catch(() => ({}))) as InvoiceDraft & { error?: string };
      if (!res.ok) {
        toast.error(data.error || "The draft couldn't be saved. Try again.");
        return;
      }
      setDraftId(data.id);
      onDraftSaved(data);
      toast.success("Invoice draft saved. Your client hasn't been sent anything.");
      onClose();
    } finally {
      setSaving(false);
    }
  }

  async function deleteDraft() {
    if (!draftId || saving) return;
    if (!confirm("Delete this draft invoice? It was never sent, so nothing else changes.")) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/invoice-drafts/${draftId}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) {
        toast.error("The draft couldn't be deleted. Try again.");
        return;
      }
      onDraftDeleted?.(draftId);
      toast.success("Draft deleted");
      onClose();
    } finally {
      setSaving(false);
    }
  }

  async function send() {
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/invoices/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        // Only reached from the confirm window, where the business saw this exact email.
        body: JSON.stringify({ ...payload(), draft_id: draftId, email_confirmed: true }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        payment?: Payment;
        email?: EmailSummary | null;
        error?: string;
      };
      if (!res.ok || !data.payment) {
        toast.error(data.error || "The invoice couldn't be sent. Try again.");
        setConfirmOpen(false);
        return;
      }
      reportEmail(data.email ?? null);
      if (draftId) onDraftDeleted?.(draftId);
      onSent(data.payment);
      setConfirmOpen(false);
      onClose();
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Modal
        open={open && !confirmOpen}
        onClose={() => {
          if (!saving) onClose();
        }}
        title={draftId ? "Edit draft invoice" : "New invoice"}
        className="sm:max-w-5xl"
      >
        <div className="grid gap-6 pb-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] lg:items-start">
          <div className="min-w-0 space-y-5">
            {quote && !draft ? (
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-heading">Start from</legend>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["proposal", `Proposal items (${formatCurrency(quote.total_cents)})`],
                      ["balance", `Remaining balance (${formatCurrency(balanceCents)})`],
                      ["blank", "Blank invoice"],
                    ] as [StartFrom, string][]
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => pickStart(value)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-sm ring-1 ring-inset transition-colors",
                        startFrom === value
                          ? "bg-accent text-white ring-accent"
                          : "bg-card text-heading ring-border hover:bg-subtle"
                      )}
                      aria-pressed={startFrom === value}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {paidCents > 0 ? (
                  <p className="text-xs text-muted">
                    {formatCurrency(paidCents)} of this proposal is already paid.
                  </p>
                ) : null}
              </fieldset>
            ) : null}

            <div className="space-y-2">
              <Label htmlFor={`${uid}-title`}>Invoice title</Label>
              <Input
                id={`${uid}-title`}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Aerial photography: 123 Main St"
              />
            </div>

            <PricingLinesEditor
              lineItems={form.line_items}
              discount={form.discount}
              discountNoun="invoice"
              onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
            />

            {overBalance ? (
              <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 surface-dark:border-amber-500/30 surface-dark:bg-amber-500/10 surface-dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                {`This invoice is ${formatCurrency(totalCents - balanceCents)} more than the ${formatCurrency(balanceCents)} left on the proposal.`} That&apos;s fine if you added services; your client will be charged exactly this total.
              </p>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`${uid}-due`}>Due date</Label>
                <Input
                  id={`${uid}-due`}
                  type="date"
                  value={form.due_date}
                  onChange={(e) => setForm((f) => ({ ...f, due_date: e.target.value }))}
                />
                <p className="text-xs text-muted">Leave empty to use your default payment terms.</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${uid}-notes`}>Note to your client (optional)</Label>
              <Textarea
                id={`${uid}-notes`}
                value={form.notes}
                rows={3}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                placeholder="Thanks for your business!"
              />
              <p className="text-xs text-muted">Shown with the invoice in their portal.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${uid}-checkout`}>Checkout description (optional)</Label>
              <Textarea
                id={`${uid}-checkout`}
                value={form.product_description}
                rows={2}
                onChange={(e) => setForm((f) => ({ ...f, product_description: e.target.value }))}
              />
              <p className="text-xs text-muted">Shown under the first line in Stripe checkout.</p>
            </div>

            {!clientId ? (
              <p className="text-sm text-red-700">Add a client to this project before sending an invoice.</p>
            ) : null}

            <div className="flex flex-wrap gap-2 border-t border-border pt-4">
              <Button variant="accent" disabled={!canSend || saving} onClick={() => setConfirmOpen(true)}>
                <Send className="h-4 w-4" /> Send invoice
              </Button>
              <Button variant="outline" disabled={saving || !form.title.trim()} onClick={() => void saveDraft()}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {draftId ? "Save draft" : "Save as draft"}
              </Button>
              <Button variant="outline" disabled={saving} onClick={onClose}>
                Cancel
              </Button>
              {draftId ? (
                <Button variant="ghost" className="ml-auto text-red-700" disabled={saving} onClick={() => void deleteDraft()}>
                  <Trash2 className="h-4 w-4" /> Delete draft
                </Button>
              ) : null}
            </div>
            <p className="text-xs text-muted">
              Save as draft keeps it private: no pay link, nothing in your client&apos;s portal, no notification. Send invoice
              shows you the email first.
            </p>
          </div>

          <InvoicePreviewCard form={form} totals={totals} />
        </div>
      </Modal>

      <EmailSendConfirm
        open={open && confirmOpen}
        requestKey={JSON.stringify(payload())}
        loadPreview={() =>
          fetch("/api/invoices/email-preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(payload()),
          })
        }
        heading="Send this invoice to your client?"
        intro={(noEmail) => (
          <>
            {`Nothing has been sent yet. Sending creates the ${formatCurrency(totalCents)} pay link, puts the invoice in your client's portal`}
            {noEmail ? ", but no email goes out (see below)." : " and emails them the message below."}
          </>
        )}
        confirmLabel="Send invoice"
        noEmailNotice="No email will go out: no client on this project has portal access yet. The invoice will still be in their portal."
        sending={sending}
        onConfirm={() => void send()}
        onClose={() => setConfirmOpen(false)}
      />
    </>
  );
}

/** What the client will see: the invoice as it will appear in their portal and at checkout. */
function InvoicePreviewCard({ form, totals }: { form: InvoiceForm; totals: ReturnType<typeof computeQuoteTotals> }) {
  const rows = totals.lines.filter((line) => line.description.trim() || line.originalCents);
  return (
    <aside className="min-w-0 rounded-2xl bg-slate-50 p-5 ring-1 ring-black/[0.05] surface-dark:bg-subtle lg:sticky lg:top-4">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">What your client sees</p>
      <p className="mt-2 break-words text-lg font-semibold text-heading">{form.title.trim() || "Untitled invoice"}</p>
      {form.due_date ? <p className="text-sm text-muted">Due {formatDate(form.due_date)}</p> : null}
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map((line, i) => (
          <div key={i} className="flex items-start justify-between gap-4">
            <dt className="min-w-0 break-words text-heading">{line.description.trim() || "Item"}</dt>
            <dd className="shrink-0 text-right tabular-nums text-heading">
              {line.discountCents > 0 ? (
                <span className="mr-1.5 text-xs text-muted line-through">{formatCurrency(line.originalCents)}</span>
              ) : null}
              {formatCurrency(line.netCents)}
            </dd>
          </div>
        ))}
        {totals.quoteDiscountCents > 0 ? (
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted">Discount {totals.quoteDiscountLabel ? `(${totals.quoteDiscountLabel})` : ""}</dt>
            <dd className="shrink-0 tabular-nums text-emerald-700 surface-dark:text-emerald-300">
              −{formatCurrency(totals.quoteDiscountCents)}
            </dd>
          </div>
        ) : null}
        <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
          <dt className="font-semibold text-heading">Total due</dt>
          <dd className="text-xl font-semibold tabular-nums text-heading">{formatCurrency(totals.totalCents)}</dd>
        </div>
      </dl>
      {form.notes.trim() ? (
        <p className="mt-4 whitespace-pre-wrap rounded-lg bg-white px-3 py-2 text-sm text-slate-700 ring-1 ring-black/[0.04] surface-dark:bg-card surface-dark:text-foreground">
          {form.notes.trim()}
        </p>
      ) : null}
      <p className="mt-4 text-xs text-muted">Stripe checkout lists each line the same way.</p>
    </aside>
  );
}

function reportEmail(email: EmailSummary | null) {
  if (!email) {
    toast.success("Invoice sent.");
    return;
  }
  const list = (rows: { email: string }[]) => rows.map((r) => r.email || "a client").join(", ");
  if (email.failed.length) {
    toast.error(`The invoice is in the client's portal, but the email to ${list(email.failed)} failed: ${email.failed[0].error}`);
  } else if (email.sent.length) {
    toast.success(`Invoice emailed to ${list(email.sent)}.`);
  } else if (email.recipients === 0) {
    toast.info("The invoice is in the client's portal, but no email went out: no client on this project has portal access yet.");
  } else {
    toast.info(`The invoice is in the client's portal, but no email went out (${email.skipped[0]?.reason ?? "skipped"}).`);
  }
}
