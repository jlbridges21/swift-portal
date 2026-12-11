"use client";

import { createContext, useCallback, useContext, useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Payment, ProjectQuote } from "@/lib/types";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CreditCard, Landmark, Receipt } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { paymentCheckoutPath, paymentMethodLabel, paymentReceiptHref } from "@/lib/payment-status";
import { cardFeeCents } from "@/lib/card-fee";
import { computeQuoteTotals } from "@/lib/quote-discounts";
import { usePortalBrand } from "@/components/brand/brand-provider";
import { clientPayChoice, paidCentsForQuote, resolveQuoteDepositTerms } from "@/lib/payment-quote";
import type { PaymentAutomationSettings } from "@/lib/workflow-settings";
import { EmbeddedCheckoutModal, postStartCheckout, useCheckoutReturn } from "@/components/payments/embedded-checkout-modal";

/** Payment awaiting client action (link sent but not yet paid). */
export function isOutstandingPayment(status: string): boolean {
  return status === "pending" || status === "sent";
}

/** How this business takes payment: bank (ACH) when its Stripe account allows it, and whether clients pay the card fee. */
export type ClientPaymentOptions = { bankAvailable: boolean; passCardFee: boolean };

const PaymentOptionsContext = createContext<ClientPaymentOptions>({ bankAvailable: false, passCardFee: false });

export function PaymentOptionsProvider({ value, children }: { value: ClientPaymentOptions; children: ReactNode }) {
  return <PaymentOptionsContext.Provider value={value}>{children}</PaymentOptionsContext.Provider>;
}

type PayMethod = "card" | "bank";

/** Card or bank choice, shown only when the business accepts bank payments. */
function PayMethodPicker({ method, onChange, sampleCents }: { method: PayMethod; onChange: (m: PayMethod) => void; sampleCents: number }) {
  const { bankAvailable, passCardFee } = useContext(PaymentOptionsContext);
  const labelId = useId();
  const fee = passCardFee ? cardFeeCents(sampleCents) : 0;
  if (!bankAvailable) {
    return fee > 0 ? (
      <p className="text-xs text-muted">A {formatCurrency(fee)} card processing fee is added at checkout.</p>
    ) : null;
  }
  const options: { value: PayMethod; title: string; detail: string; icon: typeof CreditCard }[] = [
    { value: "card", title: "Card", detail: fee > 0 ? `+${formatCurrency(fee)} card fee` : "Credit or debit", icon: CreditCard },
    { value: "bank", title: "Bank account", detail: "No fee · ACH", icon: Landmark },
  ];
  return (
    <div className="space-y-2">
      <p id={labelId} className="text-xs font-medium text-muted">
        Pay with
      </p>
      <div role="radiogroup" aria-labelledby={labelId} className="grid grid-cols-2 gap-2">
        {options.map((o) => {
          const on = method === o.value;
          const Icon = o.icon;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.value)}
              className={cn(
                "flex min-h-12 items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                on ? "border-accent bg-accent/5 ring-1 ring-accent" : "border-border bg-background hover:border-accent/50"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", on ? "text-accent" : "text-muted")} aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-heading">{o.title}</span>
                <span className="block text-xs text-muted">{o.detail}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-xs leading-relaxed text-muted" aria-live="polite">
        {method === "bank"
          ? "Connect your bank securely through Stripe. Your payment shows as processing and usually clears in a few business days."
          : fee > 0
            ? `Includes a card processing fee. Pay by bank account to avoid it.`
            : "Pay securely by card through Stripe."}
      </p>
    </div>
  );
}

interface PaymentsSectionProps {
  payments: Payment[];
  quotes?: ProjectQuote[];
  isPreview?: boolean;
  alwaysShow?: boolean;
  depositMode?: PaymentAutomationSettings["depositMode"];
  depositPercent?: number;
  depositAmountCents?: number;
  allowClientPayInFull?: boolean;
  /** Downloads already open (business default or project override) — drop the "pay to unlock" line. */
  downloadsUnlocked?: boolean;
  /**
   * Open payments that are optional Marketing Kit add-ons (linked through marketing_kit_purchases).
   * Listed apart from required project charges, in calm blue, and never tied to downloads.
   */
  optionalPaymentIds?: string[];
  /** Short item labels for optional payments ("Property Website", …), keyed by payment id. */
  optionalPaymentLabels?: Record<string, string>;
  /**
   * Open payments whose Pay button is shown elsewhere on the page (the client portal's
   * Payment due panel). Listed here as status rows without a second set of pay buttons.
   */
  payElsewhereIds?: string[];
}

function quoteForPayment(quotes: ProjectQuote[], payment: Payment): ProjectQuote | undefined {
  if (!payment.quote_id) return undefined;
  return quotes.find((quote) => quote.id === payment.quote_id);
}

/** Status endpoint the checkout modal polls; verified on the server against Stripe. */
function checkoutStatusUrl(paymentId: string) {
  return (sessionId: string | null) =>
    `${paymentCheckoutPath(paymentId)}/status${sessionId ? `?session_id=${encodeURIComponent(sessionId)}` : ""}`;
}

/**
 * Where "Download media" (after a payment unlocks downloads) takes the client. The tabbed client
 * portal sets this to open its gallery; without it the classic page scrolls to #photo-gallery.
 */
const ShowMediaAfterPaymentContext = createContext<(() => void) | null>(null);

export function ShowMediaAfterPaymentProvider({ value, children }: { value: () => void; children: ReactNode }) {
  return <ShowMediaAfterPaymentContext.Provider value={value}>{children}</ShowMediaAfterPaymentContext.Provider>;
}

/** After paying: refresh server data (payment status, unlocked downloads), optionally jump to media. */
function useAfterPayment() {
  const router = useRouter();
  const showMedia = useContext(ShowMediaAfterPaymentContext);
  return useCallback(
    (scrollToMedia = false) => {
      router.refresh();
      if (scrollToMedia && showMedia) {
        showMedia();
        return;
      }
      if (scrollToMedia) {
        window.setTimeout(() => {
          document.getElementById("photo-gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 400);
      }
    },
    [router, showMedia]
  );
}

export function CheckoutChoiceButtons({
  payment,
  choice,
  downloadsLocked = false,
}: {
  payment: Pick<Payment, "id" | "amount">;
  choice: { depositCents: number; totalCents: number; rowIsFull: boolean; offerPayInFull: boolean } | null;
  /** Client downloads are still locked — the success screen announces the unlock when the server confirms it. */
  downloadsLocked?: boolean;
}) {
  const { passCardFee } = useContext(PaymentOptionsContext);
  const [pending, setPending] = useState<"full" | "deposit" | "default" | null>(null);
  const [method, setMethod] = useState<PayMethod>("card");
  const [checkout, setCheckout] = useState<{ choice: "full" | "deposit" | "default"; method: PayMethod } | null>(null);
  const afterPayment = useAfterPayment();

  function start(next: "full" | "deposit" | "default") {
    if (pending) return;
    setPending(next);
    setCheckout({ choice: next, method });
  }

  const startCheckout = useCallback(
    ({ method: m, first }: { method: PayMethod; first: boolean }) => {
      const choiceBody = checkout && checkout.choice !== "default" && first ? { choice: checkout.choice } : {};
      // Embedded checkout: amounts are computed on the server from the payment row.
      return postStartCheckout(paymentCheckoutPath(payment.id), { ...choiceBody, method: m, embedded: true });
    },
    [checkout, payment.id]
  );

  /** Button label; card payments show the fee the client will pay on top. */
  const label = (text: string, cents: number) => {
    const fee = method === "card" && passCardFee ? cardFeeCents(cents) : 0;
    return fee > 0 ? `${text} + ${formatCurrency(fee)} fee` : text;
  };
  const busyLabel = "Opening secure checkout…";

  const buttons: { key: "full" | "deposit" | "default"; text: string; cents: number; primary: boolean }[] = [];
  if (!choice) {
    buttons.push({ key: "default", text: `Pay ${formatCurrency(payment.amount)}`, cents: payment.amount, primary: true });
  } else {
    const reverting = payment.amount > choice.depositCents;
    const depositText = reverting ? `Pay ${formatCurrency(choice.depositCents)} deposit instead` : `Pay ${formatCurrency(payment.amount)} deposit`;
    const fullText = `Pay ${formatCurrency(choice.totalCents)} in full`;
    if (!choice.offerPayInFull) {
      buttons.push({ key: "deposit", text: depositText, cents: reverting ? choice.depositCents : payment.amount, primary: true });
    } else if (choice.rowIsFull) {
      buttons.push({ key: "default", text: fullText, cents: choice.totalCents, primary: true });
      buttons.push({ key: "deposit", text: depositText, cents: choice.depositCents, primary: false });
    } else {
      buttons.push({ key: "default", text: depositText, cents: payment.amount, primary: true });
      buttons.push({ key: "full", text: fullText, cents: choice.totalCents, primary: false });
    }
  }

  return (
    <div className="flex w-full flex-col gap-3 sm:w-80">
      <EmbeddedCheckoutModal
        open={checkout != null}
        onClose={() => {
          setCheckout(null);
          setPending(null);
          afterPayment();
        }}
        startCheckout={startCheckout}
        statusUrl={checkoutStatusUrl(payment.id)}
        title="Project payment"
        initialMethod={checkout?.method ?? method}
        onSettled={() => afterPayment()}
        downloadsWereLocked={downloadsLocked}
        onDownloadMedia={() => {
          setCheckout(null);
          setPending(null);
          afterPayment(true);
        }}
        fallbackReceiptHref={paymentReceiptHref(payment.id)}
        doneLabel="Return to project"
      />
      <PayMethodPicker method={method} onChange={setMethod} sampleCents={buttons[0]?.cents ?? payment.amount} />
      <div className="flex flex-col gap-2">
        {buttons.map((b) => (
          <Button
            key={b.key}
            variant={b.primary ? "accent" : "outline"}
            className="min-h-11 w-full px-6"
            disabled={pending != null}
            onClick={() => start(b.key)}
          >
            {pending === b.key ? busyLabel : label(b.text, b.cents)}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Card / bank choice and Pay button(s) for one open payment, with its proposal's deposit options. */
export function PayChoices({
  payment,
  quote,
  paidCents,
  depositMode,
  depositPercent,
  depositAmountCents,
  allowClientPayInFull,
  downloadsLocked,
}: {
  payment: Payment;
  downloadsLocked?: boolean;
  quote?: ProjectQuote;
  paidCents: number;
  depositMode: PaymentAutomationSettings["depositMode"];
  depositPercent: number;
  depositAmountCents: number;
  allowClientPayInFull: boolean;
}) {
  const choice = quote
    ? clientPayChoice({
        terms: resolveQuoteDepositTerms(quote, { depositMode, depositPercent, depositAmountCents }),
        allowClientPayInFull,
        payment,
        quoteTotalCents: quote.total_cents,
        paidCents,
      })
    : null;

  return <CheckoutChoiceButtons payment={payment} choice={choice} downloadsLocked={downloadsLocked} />;
}

export function PaymentsSection({
  payments,
  quotes = [],
  isPreview,
  alwaysShow,
  depositMode = "none",
  depositPercent = 50,
  depositAmountCents = 0,
  allowClientPayInFull = false,
  downloadsUnlocked = false,
  optionalPaymentIds,
  optionalPaymentLabels = {},
  payElsewhereIds,
}: PaymentsSectionProps) {
  const brand = usePortalBrand();
  const optionalIds = new Set(optionalPaymentIds ?? []);
  const outstandingAll = payments.filter((p) => isOutstandingPayment(p.status));
  const paidElsewhere = new Set(payElsewhereIds ?? []);
  const outstanding = outstandingAll.filter((p) => !optionalIds.has(p.id) && !paidElsewhere.has(p.id));
  const awaiting = outstandingAll.filter((p) => !optionalIds.has(p.id) && paidElsewhere.has(p.id));
  const optionalOutstanding = outstandingAll.filter((p) => optionalIds.has(p.id));
  const processing = payments.filter((p) => p.status === "processing");
  const paid = payments.filter((p) => p.status === "paid");
  const cancelled = payments.filter((p) => p.status === "cancelled");

  if (!payments.length && !alwaysShow) return null;

  return (
    <section id="payments">
      {!isPreview ? <CheckoutReturnResume payments={payments} downloadsLocked={!downloadsUnlocked} /> : null}
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-heading">
        <CreditCard className="h-5 w-5" /> Payments
      </h2>

      {!payments.length ? (
        <EmptyState
          icon={CreditCard}
          title="No payment requested yet"
          description={`No payment has been requested yet. When payment is due, your invoice from ${brand.name} will appear here. You'll be able to pay online${downloadsUnlocked ? "." : " and immediately unlock your high-resolution downloads."}`}
        />
      ) : (
      <div className="space-y-6">
        {awaiting.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">Awaiting payment</h3>
            <Card className="shadow-sm overflow-hidden">
              <div className="divide-y divide-border">
                {awaiting.map((p) => (
                  <div key={p.id} className="flex items-start justify-between gap-3 p-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50">
                        <CreditCard className="h-4 w-4 text-red-600" aria-hidden />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-heading">{formatCurrency(p.amount)}</p>
                        <p className="text-sm text-muted">{p.description}</p>
                        <p className="text-xs text-muted mt-0.5">
                          Requested {formatDate(p.created_at)}
                          {p.due_date ? ` · Due ${formatDate(p.due_date)}` : ""}
                        </p>
                        <InvoiceDetails payment={p} />
                      </div>
                    </div>
                    <Badge variant="danger" className="shrink-0">Due</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {outstanding.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">Outstanding</h3>
            <div className="space-y-3">
              {outstanding.map((p) => (
                <Card key={p.id} className="border-orange-200 bg-gradient-to-r from-orange-50/80 to-white shadow-sm surface-dark:from-background surface-dark:to-background">
                  <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xl font-bold text-heading">{formatCurrency(p.amount)}</p>
                      <p className="text-sm text-muted mt-0.5">{p.description}</p>
                      {p.due_date && (
                        <p className="text-xs text-muted mt-1">Due {formatDate(p.due_date)}</p>
                      )}
                      <InvoiceDetails payment={p} />
                    </div>
                    {!isPreview && (
                      <PayChoices
                        payment={p}
                        quote={quoteForPayment(quotes, p)}
                        paidCents={p.quote_id ? paidCentsForQuote(payments, p.quote_id) : 0}
                        depositMode={depositMode}
                        depositPercent={depositPercent}
                        depositAmountCents={depositAmountCents}
                        allowClientPayInFull={allowClientPayInFull}
                        downloadsLocked={!downloadsUnlocked}
                      />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {optionalOutstanding.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-1">Optional add-ons</h3>
            <p className="mb-3 text-sm text-muted">
              Marketing Kit items you started. Complete checkout whenever you&apos;re ready — your project media isn&apos;t affected.
            </p>
            <div className="space-y-3">
              {optionalOutstanding.map((p) => (
                <Card key={p.id} className="border-accent/25 bg-gradient-to-r from-accent-subtle to-white shadow-sm surface-dark:from-background surface-dark:to-background">
                  <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xl font-bold text-heading">{formatCurrency(p.amount)}</p>
                        <Badge className="bg-accent-subtle text-accent">Optional</Badge>
                      </div>
                      <p className="text-sm text-muted mt-0.5">{optionalPaymentLabels[p.id] || p.description}</p>
                    </div>
                    {!isPreview && (
                      <PayChoices
                        payment={p}
                        quote={undefined}
                        paidCents={0}
                        depositMode={depositMode}
                        depositPercent={depositPercent}
                        depositAmountCents={depositAmountCents}
                        allowClientPayInFull={allowClientPayInFull}
                        downloadsLocked={false}
                      />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {processing.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">Processing</h3>
            <div className="space-y-3">
              {processing.map((p) => (
                <Card key={p.id} className="border-sky-200 bg-gradient-to-r from-sky-50/80 to-white shadow-sm surface-dark:from-background surface-dark:to-background">
                  <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100">
                        <Clock className="h-4 w-4 text-sky-700" aria-hidden />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-heading">{formatCurrency(p.amount)}</p>
                        <p className="text-sm text-muted mt-0.5">{p.description}</p>
                        <p className="text-xs text-muted mt-1">
                          Bank payment{p.processing_started_at ? ` started ${formatDate(p.processing_started_at)}` : ""} · usually clears in a few business days
                        </p>
                      </div>
                    </div>
                    <Badge variant="warning" className="self-start sm:self-center">Processing</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {paid.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">Payment History</h3>
            <Card className="shadow-sm overflow-hidden">
              <div className="divide-y divide-border">
                {paid.map((p) => (
                  <div key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                        <Receipt className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-heading">{formatCurrency(p.amount)}</p>
                        <p className="text-sm text-muted">{p.description}</p>
                        <p className="text-xs text-muted mt-0.5">
                          Paid {p.paid_at ? formatDate(p.paid_at) : "—"}
                          {paymentMethodLabel(p) ? ` · ${paymentMethodLabel(p)}` : ""}
                          {p.client_fee_cents ? ` · plus ${formatCurrency(p.client_fee_cents)} card fee` : ""}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:shrink-0">
                      <Badge variant="success">Paid</Badge>
                      {/* ShootPortal's own receipt page. Stripe-hosted receipt links expire. */}
                      <a href={paymentReceiptHref(p.id)}>
                        <Button variant="outline" size="sm">
                          View receipt
                        </Button>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {cancelled.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">Cancelled</h3>
            <div className="space-y-2">
              {cancelled.map((p) => (
                <Card key={p.id} className="opacity-60 shadow-sm">
                  <CardContent className="flex items-center justify-between p-4 text-sm">
                    <span>{formatCurrency(p.amount)} — {p.description}</span>
                    <Badge>Cancelled</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
      )}
    </section>
  );
}

/**
 * A redirect-based payment method (some wallets and banks) sent the client back here.
 * Reopen the checkout in "confirming" mode; it verifies the session with the server.
 */
function CheckoutReturnResume({ payments, downloadsLocked }: { payments: Payment[]; downloadsLocked: boolean }) {
  const returned = useCheckoutReturn((id) => payments.some((p) => p.id === id && p.status !== "paid"));
  const [dismissed, setDismissed] = useState(false);
  const afterPayment = useAfterPayment();
  const payment = returned ? payments.find((p) => p.id === returned.paymentId) : undefined;
  const startCheckout = useCallback(
    ({ method }: { method: PayMethod }) =>
      postStartCheckout(paymentCheckoutPath(payment?.id ?? ""), { method, embedded: true }),
    [payment?.id]
  );
  if (!returned || !payment || dismissed) return null;
  return (
    <EmbeddedCheckoutModal
      open
      onClose={() => {
        setDismissed(true);
        afterPayment();
      }}
      startCheckout={startCheckout}
      statusUrl={checkoutStatusUrl(payment.id)}
      resumeSessionId={returned.sessionId}
      title="Project payment"
      onSettled={() => afterPayment()}
      downloadsWereLocked={downloadsLocked}
      onDownloadMedia={() => {
        setDismissed(true);
        afterPayment(true);
      }}
      fallbackReceiptHref={paymentReceiptHref(payment.id)}
      doneLabel="Return to project"
    />
  );
}

/** An itemized invoice's lines (after discounts) and the business's note, under its amount. */
function InvoiceDetails({ payment }: { payment: Payment }) {
  const items = payment.line_items ?? [];
  if (!items.length && !payment.notes) return null;
  const totals = computeQuoteTotals(items, payment.discount ?? null);
  const rows = totals.lines.filter((line) => line.description.trim() || line.netCents);
  return (
    <div className="mt-2 max-w-md space-y-2">
      {rows.length > 1 || totals.quoteDiscountCents > 0 ? (
        <dl className="space-y-1 text-sm">
          {rows.map((line, i) => (
            <div key={i} className="flex justify-between gap-4">
              <dt className="min-w-0 text-foreground">{line.description.trim() || "Item"}</dt>
              <dd className="shrink-0 tabular-nums text-foreground">{formatCurrency(line.netCents)}</dd>
            </div>
          ))}
          {totals.quoteDiscountCents > 0 ? (
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Discount</dt>
              <dd className="shrink-0 tabular-nums text-emerald-700 surface-dark:text-emerald-300">
                −{formatCurrency(totals.quoteDiscountCents)}
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      {payment.notes ? <p className="whitespace-pre-wrap text-sm text-muted">{payment.notes}</p> : null}
    </div>
  );
}
