"use client";

import { useState, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CurrencyInput } from "@/components/ui/currency-input";
import { ProposalCard } from "@/components/projects/proposal-card";
import { usePortalBrand } from "@/components/brand/brand-provider";
import type { Payment, ProjectQuote, QuoteLineItem } from "@/lib/types";
import {
  getProjectActiveQuote,
  getAdminWorkingQuote,
  getLatestPreliminaryQuote,
  hasOfficialProposal,
  isArchivedQuote,
  isSharedOfficialQuote,
  isPreliminaryQuote,
  ARCHIVED_QUOTE_NOTE,
} from "@/lib/quote-display";
import { normalizeQuoteDiscount } from "@/lib/quote-discounts";
import { quoteCollectsPaymentOnApproval, quotePaymentTermsText } from "@/lib/payment-quote";
import type { ApprovalPaymentResult } from "@/lib/approval-payment";
import { formatCurrency } from "@/lib/utils";
import type { DepositMode } from "@/lib/workflow-settings";
import {
  FileText, Plus, Trash2, Send, Check, MessageSquare,
  Copy, Pencil, AlertTriangle, CheckCircle2, CreditCard, Loader2,
  History,
} from "lucide-react";
import { toast } from "sonner";
import { ProposalPaymentLinkActions } from "@/components/admin/proposal-payment-link-actions";
import { BankPaymentsNotice } from "@/components/admin/bank-payments-notice";
import {
  DownloadEstimatePdfButton,
  EstimatePdfPreview,
} from "@/components/projects/estimate-pdf-preview";
import {
  estimateAddressLines,
  estimateInputForQuote,
  estimateInputFromFields,
  estimateIssuedAt,
  type EstimatePdfInput,
} from "@/lib/estimate-pdf";
import { ProposalHistoryDialog, ProposalHistoryList } from "@/components/projects/proposal-history-dialog";
import { ProposalSendConfirm, type ProposalSendRequest } from "@/components/projects/proposal-send-confirm";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  EstimateEditor,
  estimateFormLineItemsPayload,
  estimateFormTotalCents,
  type EstimateFormState,
} from "@/components/projects/estimate-editor";
import type { ProposalDelivery } from "@/lib/proposal-delivery";

interface QuoteSectionProps {
  projectId: string;
  quotes: ProjectQuote[];
  isAdmin: boolean;
  /** Admin viewing the client page: show the client's view, read-only. */
  previewMode?: boolean;
  allowClientProposalChanges?: boolean;
  onStatusChange?: (status: string) => void;
  /** Admin-only: for one-click payment link from proposal */
  clientId?: string;
  clientName?: string;
  projectName?: string;
  propertyAddress?: string;
  serviceType?: string;
  payments?: Payment[];
  onPaymentCreated?: (payment: Payment) => void;
  /** Business default. The form pre-fills from this and can override it for one proposal. */
  depositMode?: DepositMode;
  depositPercent?: number;
  depositAmountCents?: number;
  /** Admin-only control rendered beside the section title (e.g. client visibility toggle). */
  titleAccessory?: ReactNode;
  /**
   * Workspace layout: the section is drawn as a card with these classes, and its version
   * history as a second full-width card of the same style below it.
   */
  cardClassName?: string;
  /** Admin: Proposal History modal, opened from the workspace's Proposals tile. */
  historyOpen?: boolean;
  onHistoryOpenChange?: (open: boolean) => void;
  /**
   * Business proposal settings, so the preview prints the expiration date the
   * server will set when the proposal is sent.
   */
  proposalExpiration?: { autoSetOnSend: boolean; defaultDays: number };
  /**
   * Client: the business makes payment available as soon as a proposal is approved
   * (Payment automation setting). The proposal's own terms can still say "invoice later".
   */
  payOnApproval?: boolean;
  /** Client: payments are visible on this project (the approval invoice can be retried here). */
  paymentsVisible?: boolean;
  /** Client: a proposal changed here (approved). Lets the page update without a reload. */
  onQuoteChange?: (quote: ProjectQuote) => void;
  /** Client: the approval invoice, as soon as the server returns it. */
  onPaymentChange?: (payment: Payment) => void;
}

type QuoteResponse = ProjectQuote & {
  delivery?: ProposalDelivery | null;
  duplicate_request?: boolean;
  approval_payment?: ApprovalPaymentResult | null;
};

function browserTimeZone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    return undefined;
  }
}

function newQuoteId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (Number(c) ^ (Math.floor(Math.random() * 256) & (15 >> (Number(c) / 4)))).toString(16)
      );
}

/** Same rule as addProposalExpiration on the server. */
function defaultExpiry(days: number): string | null {
  if (!days || days <= 0) return null;
  const expires = new Date();
  expires.setDate(expires.getDate() + days);
  return expires.toISOString();
}

/** Strip delivery fields before the row goes into state. */
function quoteRow(response: QuoteResponse): ProjectQuote {
  const { delivery: _delivery, duplicate_request: _duplicate, approval_payment: _payment, ...row } = response;
  return row;
}

const SKIP_REASON_TEXT: Record<string, string> = {
  opted_out: "turned off email notifications",
  email_turned_off: "proposal emails are turned off in Automated Emails",
  no_email: "has no email address",
  business_not_live: "this business can't send email right now",
};

type QuoteFormState = EstimateFormState;

export function QuoteSection({
  projectId,
  quotes: initialQuotes,
  isAdmin,
  previewMode = false,
  allowClientProposalChanges = true,
  onStatusChange,
  clientId,
  clientName,
  projectName,
  propertyAddress,
  serviceType,
  payments = [],
  onPaymentCreated,
  depositMode = "none",
  depositPercent = 50,
  depositAmountCents = 0,
  titleAccessory,
  historyOpen = false,
  cardClassName,
  onHistoryOpenChange,
  proposalExpiration,
  payOnApproval = true,
  paymentsVisible = false,
  onQuoteChange,
  onPaymentChange,
}: QuoteSectionProps) {
  const router = useRouter();
  const brand = usePortalBrand();
  const [quotes, setQuotes] = useState(initialQuotes);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [requestingChanges, setRequestingChanges] = useState(false);
  const [showChangeForm, setShowChangeForm] = useState(false);
  const [converting, setConverting] = useState(false);
  /** Client: approval saved but payment couldn't be opened; shown beside Pay Now. */
  const [payNotice, setPayNotice] = useState<string | null>(null);
  /** Client: approval invoice the server returned, until the page's payment list includes it. */
  const [approvalPayment, setApprovalPayment] = useState<Payment | null>(null);
  /**
   * Id the official proposal is sent with from a preliminary estimate. Kept until a send
   * succeeds, so a double click or retry finds the proposal already sent.
   */
  const [officialSendId, setOfficialSendId] = useState<string>(() => newQuoteId());
  const [changeFeedback, setChangeFeedback] = useState("");
  const businessDeposit = {
    deposit_mode: depositMode,
    deposit_percent: depositPercent,
    deposit_amount_cents: depositAmountCents,
  };

  function blankForm(): QuoteFormState {
    return {
      title: "",
      description: "",
      notes: "",
      expires_at: "",
      line_items: [{ description: "", amount_cents: 0 }],
      discount: null,
      ...businessDeposit,
    };
  }

  const [form, setForm] = useState<QuoteFormState>(blankForm);
  /** Id a new proposal will be created with: the preview shows its real reference, and retries reuse it. */
  const [draftId, setDraftId] = useState<string | null>(null);
  /** Send Estimate waits here on the confirm dialog (exact email preview) before anything is sent. */
  const [pendingSend, setPendingSend] = useState<(ProposalSendRequest & { run: () => Promise<void> }) | null>(null);
  const [confirmingSend, setConfirmingSend] = useState(false);
  const [restoringId, setRestoringId] = useState<string | null>(null);
  /** History card → View opens the history window straight to that proposal. */
  const [historyView, setHistoryView] = useState<ProjectQuote | null>(null);
  /** Proposal waiting on the delete confirmation. */
  const [pendingDelete, setPendingDelete] = useState<ProjectQuote | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setQuotes(initialQuotes);
  }, [initialQuotes]);

  const asAdmin = isAdmin && !previewMode;

  // Business: a sent proposal is waiting on the client. Check its status quietly (every 20s
  // while this tab is visible, and when the tab regains focus) and refresh the page data when
  // the client approves or asks for changes, so the approval and its invoice show up without a
  // manual reload. One small indexed read; stops as soon as nothing is awaiting the client.
  const awaitingClientKey = asAdmin
    ? quotes
        .filter((q) => q.status === "sent" && !isPreliminaryQuote(q))
        .map((q) => q.id)
        .join(",")
    : "";
  useEffect(() => {
    if (!awaitingClientKey) return;
    const waiting = new Set(awaitingClientKey.split(","));
    let inFlight = false;
    let done = false;
    async function check() {
      if (done || inFlight || document.visibilityState !== "visible") return;
      inFlight = true;
      try {
        const res = await fetch(`/api/quotes?project_id=${encodeURIComponent(projectId)}`, {
          credentials: "include",
          cache: "no-store",
        });
        if (!res.ok) return;
        const rows = (await res.json()) as ProjectQuote[];
        if (rows.some((r) => waiting.has(r.id) && r.status !== "sent")) {
          done = true;
          router.refresh();
        }
      } catch {
        // Offline or navigating away: try again on the next tick.
      } finally {
        inFlight = false;
      }
    }
    const timer = window.setInterval(check, 20_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [awaitingClientKey, projectId, router]);
  /** What the client sees (also what the admin card falls back to). */
  const clientDisplay = getProjectActiveQuote(quotes, "client");
  // The business sees what it's working on: the most recently edited or restored proposal, draft or sent.
  const activeDisplay = asAdmin ? getAdminWorkingQuote(quotes) : clientDisplay;
  /** The client has a different proposal than the one shown to the business (e.g. a newer unsent draft). */
  const clientSeesOther =
    asAdmin &&
    activeDisplay?.kind === "official" &&
    clientDisplay?.kind === "official" &&
    clientDisplay.quote.id !== activeDisplay.quote.id
      ? clientDisplay.quote
      : null;
  const preliminaryQuote = getLatestPreliminaryQuote(quotes);

  const changesRequestedQuote =
    clientDisplay &&
    !isPreliminaryQuote(clientDisplay.quote) &&
    clientDisplay.quote.status === "changes_requested"
      ? clientDisplay.quote
      : null;

  const editingQuote = editingId ? quotes.find((q) => q.id === editingId) ?? null : null;
  /** An unsent revision drafted after the client's change request (Duplicate no longer archives the original). */
  const pendingRevision = changesRequestedQuote
    ? quotes.find(
        (q) =>
          !isPreliminaryQuote(q) &&
          q.status === "draft" &&
          !isArchivedQuote(q) &&
          new Date(q.created_at).getTime() > new Date(changesRequestedQuote.updated_at || changesRequestedQuote.created_at).getTime()
      ) ?? null
    : null;
  const editingPreliminary = !!editingQuote && isPreliminaryQuote(editingQuote);
  const depositFallback = {
    depositMode,
    depositPercent,
    depositAmountCents,
  };

  function estimateFields(quote: ProjectQuote): EstimatePdfInput {
    return estimateInputForQuote({
      brand,
      quote,
      clientName: clientName || "Client",
      projectName: projectName || "",
      propertyAddress: propertyAddress || "",
      depositFallback,
      timeZone: browserTimeZone(),
    });
  }

  /** What the server will print as the expiration once this form is sent. */
  const previewExpiresAt = (() => {
    const typed = form.expires_at || null;
    if (!proposalExpiration || editingPreliminary) return typed;
    if (editingId) {
      return proposalExpiration.autoSetOnSend ? defaultExpiry(proposalExpiration.defaultDays) : typed;
    }
    return typed || defaultExpiry(proposalExpiration.defaultDays);
  })();
  // Day precision is all the PDF prints; recomputing per render must not re-trigger the preview.
  const previewExpiresDay = previewExpiresAt ? previewExpiresAt.slice(0, 10) : null;

  const editingCreatedAt = editingQuote?.created_at;
  const previewInput = useMemo(
    () =>
      estimateInputFromFields({
        businessName: brand.name,
        legalName: brand.legalName,
        addressLines: estimateAddressLines(brand),
        phone: brand.phoneNumber,
        email: brand.contactEmail,
        website: brand.websiteUrl,
        brandPrimaryColor: brand.primaryColor,
        quoteId: editingId ?? draftId,
        issuedAt: estimateIssuedAt(editingCreatedAt),
        timeZone: browserTimeZone(),
        expiresAt: previewExpiresDay,
        clientName: clientName || "Client",
        projectName: projectName || "",
        propertyAddress: propertyAddress || "",
        title: form.title,
        description: form.description,
        notes: form.notes,
        lineItems: form.line_items,
        discount: form.discount,
        depositMode: form.deposit_mode,
        depositPercent: form.deposit_percent,
        depositAmountCents: form.deposit_amount_cents,
        depositFallback: {
          depositMode,
          depositPercent,
          depositAmountCents,
        },
      }),
    [
      brand,
      clientName,
      depositAmountCents,
      depositMode,
      depositPercent,
      draftId,
      editingCreatedAt,
      editingId,
      form,
      previewExpiresDay,
      projectName,
      propertyAddress,
    ]
  );

  const totalCents = estimateFormTotalCents(form.line_items, form.discount);
  const formTerms =
    totalCents > 0
      ? quotePaymentTermsText(totalCents, {
          depositMode: form.deposit_mode,
          depositPercent: form.deposit_percent,
          depositAmountCents: form.deposit_amount_cents,
        })
      : null;

  function depositFieldsFor(quote?: ProjectQuote) {
    if (quote?.deposit_mode) {
      return {
        deposit_mode: quote.deposit_mode,
        deposit_percent: quote.deposit_percent ?? depositPercent,
        deposit_amount_cents: quote.deposit_amount_cents ?? depositAmountCents,
      };
    }
    return businessDeposit;
  }

  function openCreateForm() {
    setEditingId(null);
    setDraftId(newQuoteId());
    setForm(blankForm());
    setShowForm(true);
  }

  function openEditForm(quote: ProjectQuote) {
    setEditingId(quote.id);
    setDraftId(null);
    setForm({
      title: quote.title,
      description: quote.description || "",
      notes: quote.notes || "",
      expires_at: quote.expires_at ? quote.expires_at.split("T")[0] : "",
      line_items: (quote.line_items as QuoteLineItem[]).map((i) => ({ ...i })),
      discount: normalizeQuoteDiscount(quote.discount),
      ...depositFieldsFor(quote),
    });
    setShowForm(true);
  }

  async function duplicateQuote(source: ProjectQuote) {
    setLoading(true);
    const res = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: source.id, action: "duplicate" }),
    });
    setLoading(false);
    if (res.ok) {
      const draft = await res.json();
      // The source proposal is untouched; older proposals are archived only when this draft is sent.
      setQuotes((prev) => [draft, ...prev]);
      onHistoryOpenChange?.(false);
      openEditForm(draft);
      toast.success("Draft revision created. The original proposal is unchanged.");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      toast.error(data.error || "Failed to duplicate proposal");
    }
  }

  /** The editor and the card open at the top of the section; history actions start lower down. */
  function scrollToSection() {
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /** Make a proposal from history the one shown in the card. Nothing reaches the client. */
  async function restoreQuote(source: ProjectQuote) {
    if (restoringId) return;
    setRestoringId(source.id);
    try {
      const res = await fetch("/api/quotes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id: source.id, action: "restore" }),
      });
      const data = (await res.json().catch(() => ({}))) as ProjectQuote & { error?: string };
      if (!res.ok) {
        toast.error(data.error || "The proposal couldn't be restored. Try again.");
        return;
      }
      setQuotes((prev) => prev.map((q) => (q.id === data.id ? data : q)));
      setHistoryView(null);
      onHistoryOpenChange?.(false);
      toast.success("Restored. It's shown above. Your client hasn't been sent anything.");
      scrollToSection();
      router.refresh();
    } finally {
      setRestoringId(null);
    }
  }

  /** Remove a proposal from Estimates & Proposals (the server refuses accepted / invoiced ones). */
  async function confirmDeleteQuote() {
    const target = pendingDelete;
    if (!target || deleting) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/quotes/${target.id}`, { method: "DELETE", credentials: "include" });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(data.error || "The proposal couldn't be deleted. Try again.");
        return;
      }
      setQuotes((prev) => prev.filter((q) => q.id !== target.id));
      if (editingId === target.id) {
        setShowForm(false);
        setEditingId(null);
      }
      setHistoryView((v) => (v?.id === target.id ? null : v));
      setPendingDelete(null);
      toast.success("Proposal deleted.");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  /** Superseded locally the way the server archives on send. */
  function withSentQuote(prev: ProjectQuote[], sent: ProjectQuote): ProjectQuote[] {
    const archived = prev.map((q) =>
      !isPreliminaryQuote(q) &&
      q.id !== sent.id &&
      q.status !== "approved" &&
      !isArchivedQuote(q)
        ? { ...q, status: "draft" as const, notes: ARCHIVED_QUOTE_NOTE }
        : q
    );
    return archived.some((q) => q.id === sent.id)
      ? archived.map((q) => (q.id === sent.id ? sent : q))
      : [sent, ...archived];
  }

  async function retryProposalEmail(quoteId: string, userIds: string[]) {
    const res = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: quoteId, action: "resend_email", user_ids: userIds, time_zone: browserTimeZone() }),
    });
    const data = (await res.json().catch(() => ({}))) as QuoteResponse & { error?: string };
    if (!res.ok) {
      toast.error(data.error || "The email couldn't be sent. Try again.");
      return;
    }
    reportDelivery(data, "retry");
  }

  /**
   * Tell the business exactly what happened. Success only when the email
   * provider accepted the message; failures keep a Retry that emails only the
   * recipients that failed.
   */
  function reportDelivery(response: QuoteResponse, context: "send" | "retry") {
    const delivery = response.delivery;
    if (!delivery) {
      if (response.duplicate_request) toast.info("This proposal was already sent. Nothing was sent again.");
      return;
    }
    const { email, pdf } = delivery;
    const names = (list: { email: string }[]) => list.map((r) => r.email || "a client").join(", ");
    if (email.duplicate) {
      toast.info("This proposal email was already sent.");
    } else if (email.failed.length) {
      const ids = email.failed.map((f) => f.userId);
      toast.error(
        `${context === "send" ? "The proposal is marked sent in the portal, but the email" : "The email"} to ${names(email.failed)} failed: ${email.failed[0].error}`,
        {
          duration: 20000,
          action: { label: "Retry email", onClick: () => void retryProposalEmail(response.id, ids) },
        }
      );
      if (email.sent.length) toast.success(`Emailed ${names(email.sent)} with the PDF attached.`);
    } else if (email.sent.length) {
      toast.success(`Proposal emailed to ${names(email.sent)} with the PDF attached.`);
    } else if (email.recipients === 0) {
      toast.warning(
        "The proposal is in the client portal, but no email went out: no client on this project has portal access yet."
      );
    } else if (email.skipped.length) {
      const first = email.skipped[0];
      toast.warning(
        `The proposal is in the client portal, but no email went out: ${first.email || "the client"} ${SKIP_REASON_TEXT[first.reason] ?? `was skipped (${first.reason})`}.`
      );
    }
    if (!pdf.stored) {
      toast.warning("The PDF was attached, but its archive copy couldn't be saved. Downloads will rebuild it from the proposal.");
    }
  }

  async function sendDraft(quoteId: string): Promise<QuoteResponse | null> {
    const sendRes = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      // Only reached from the confirm dialog, where the business saw this exact email.
      body: JSON.stringify({ id: quoteId, action: "send", email_confirmed: true, time_zone: browserTimeZone() }),
    });
    const data = (await sendRes.json().catch(() => ({}))) as QuoteResponse & { error?: string };
    if (!sendRes.ok) {
      toast.error(data.error || "Failed to send proposal");
      return null;
    }
    const row = quoteRow(data);
    setQuotes((prev) => (row.status === "sent" ? withSentQuote(prev, row) : prev.map((q) => (q.id === row.id ? row : q))));
    if (row.status === "sent") onStatusChange?.("quote_sent");
    reportDelivery(data, "send");
    return data;
  }

  async function submitQuote(send: boolean) {
    setLoading(true);

    const payload = {
      title: form.title,
      description: form.description,
      notes: form.notes,
      expires_at: form.expires_at || null,
      line_items: estimateFormLineItemsPayload(form.line_items),
      discount: form.discount,
      deposit_mode: form.deposit_mode,
      deposit_percent: form.deposit_percent,
      deposit_amount_cents: form.deposit_amount_cents,
    };

    if (editingId) {
      const updateRes = await fetch("/api/quotes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id: editingId, action: "update", ...payload }),
      });
      if (!updateRes.ok) {
        setLoading(false);
        const data = await updateRes.json().catch(() => ({}));
        toast.error((data as { error?: string }).error || "Failed to update draft");
        return;
      }
      if (send) {
        const saved = (await updateRes.json()) as ProjectQuote;
        setQuotes((prev) => prev.map((q) => (q.id === editingId ? saved : q)));
        const sent = await sendDraft(editingId);
        setLoading(false);
        if (sent) {
          setShowForm(false);
          setEditingId(null);
          setForm(blankForm());
          router.refresh();
        }
        return;
      }
      const updated = await updateRes.json();
      setQuotes((prev) => prev.map((q) => (q.id === editingId ? updated : q)));
      setLoading(false);
      toast.success("Draft saved. Your client hasn't been sent anything.");
      setShowForm(false);
      router.refresh();
      return;
    }

    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        project_id: projectId,
        ...payload,
        send,
        ...(send ? { email_confirmed: true } : {}),
        ...(draftId ? { id: draftId } : {}),
        time_zone: browserTimeZone(),
      }),
    });
    setLoading(false);
    const data = (await res.json().catch(() => ({}))) as QuoteResponse & { error?: string };
    if (res.ok) {
      const quote = quoteRow(data);
      const wasSent = quote.status === "sent";
      // A draft replaces nothing: the client keeps the proposal they have until this one is sent.
      setQuotes((prev) =>
        wasSent ? withSentQuote(prev, quote) : prev.some((q) => q.id === quote.id) ? prev : [quote, ...prev]
      );
      if (wasSent) {
        onStatusChange?.("quote_sent");
        reportDelivery(data, "send");
      } else {
        toast.success("Draft saved. Your client hasn't been sent anything.");
      }
      setShowForm(false);
      setDraftId(null);
      setForm(blankForm());
      router.refresh();
    } else {
      // The form stays open with the same id, so trying again cannot create a second proposal.
      toast.error(data.error || "Failed to save quote");
    }
  }

  function nextOfficialSendId(): string {
    return officialSendId;
  }

  /** The official proposal is out: show it, and start fresh for the next send. */
  function finishEstimateSend(data: QuoteResponse) {
    setOfficialSendId(newQuoteId());
    const official = quoteRow(data);
    setQuotes((prev) => withSentQuote(prev, official));
    if (official.status === "sent") onStatusChange?.("quote_sent");
    if (data.duplicate_request) toast.info("This estimate was already sent. Nothing was sent again.");
    else reportDelivery(data, "send");
  }

  /** Send Estimate from the preliminary card: sends it as reviewed, as the official proposal. */
  async function sendPreliminaryEstimate(quote: ProjectQuote) {
    if (converting) return;
    setConverting(true);
    const res = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        id: quote.id,
        action: "convert_to_official",
        official_id: nextOfficialSendId(),
        email_confirmed: true,
        time_zone: browserTimeZone(),
      }),
    });
    setConverting(false);
    if (res.ok) {
      finishEstimateSend((await res.json()) as QuoteResponse);
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      toast.error((data as { error?: string }).error || "The estimate couldn't be sent. Try again.");
    }
  }

  /** Send Estimate from the editor: the business's edits become the official proposal. */
  async function sendEditedEstimate() {
    if (!preliminaryQuote || converting) return;
    setConverting(true);
    const res = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        id: preliminaryQuote.id,
        action: "convert_to_official",
        official_id: nextOfficialSendId(),
        email_confirmed: true,
        title: form.title || undefined,
        description: form.description || undefined,
        notes: form.notes || undefined,
        expires_at: form.expires_at || null,
        line_items: estimateFormLineItemsPayload(form.line_items),
        discount: form.discount,
        deposit_mode: form.deposit_mode,
        deposit_percent: form.deposit_percent,
        deposit_amount_cents: form.deposit_amount_cents,
        time_zone: browserTimeZone(),
      }),
    });
    setConverting(false);
    if (res.ok) {
      finishEstimateSend((await res.json()) as QuoteResponse);
      setShowForm(false);
      setEditingId(null);
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      toast.error(data.error || "The estimate couldn't be sent. Try again.");
    }
  }

  async function savePreliminaryEdits() {
    if (!preliminaryQuote) return;
    setLoading(true);
    const res = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        id: preliminaryQuote.id,
        action: "update",
        title: form.title,
        description: form.description,
        notes: form.notes,
        expires_at: form.expires_at || null,
        line_items: estimateFormLineItemsPayload(form.line_items),
        discount: form.discount,
        deposit_mode: form.deposit_mode,
        deposit_percent: form.deposit_percent,
        deposit_amount_cents: form.deposit_amount_cents,
      }),
    });
    setLoading(false);
    if (res.ok) {
      const updated = await res.json();
      setQuotes((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
      // Still preliminary: nothing is sent and the client is not notified.
      toast.success("Preliminary estimate saved. Nothing was sent.");
      setShowForm(false);
      setEditingId(null);
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      toast.error((data as { error?: string }).error || "Failed to save estimate");
    }
  }

  /**
   * Client: bring the one place to pay into view (the Payment due panel, else the Payments
   * list) and outline it briefly, so the next step is obvious without a reload or a pop-up.
   */
  function revealPayment() {
    window.setTimeout(() => {
      const target = document.getElementById("pay-now") ?? document.getElementById("payments");
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("ring-2", "ring-accent", "ring-offset-2");
      window.setTimeout(() => target.classList.remove("ring-2", "ring-accent", "ring-offset-2"), 2400);
    }, 150);
  }

  /** Client: what approving did about payment, and the next step on screen. */
  function applyApprovalPayment(result: ApprovalPaymentResult | null | undefined, wasRetry: boolean) {
    if (!result) return;
    if (result.status === "ready") {
      setPayNotice(null);
      setApprovalPayment(result.payment);
      onPaymentChange?.(result.payment);
      revealPayment();
      toast.success(wasRetry ? "Your payment is ready." : "Proposal approved. Your payment is ready.");
    } else if (result.status === "unavailable") {
      setPayNotice(result.message);
      toast.warning(wasRetry ? result.message : `Proposal approved. ${result.message}`);
    } else if (!wasRetry) {
      toast.success("Proposal approved!");
    }
  }

  async function quoteAction(id: string, action: string, feedback?: string, options: { payRetry?: boolean } = {}) {
    if (action === "approve" && approving) return;
    if (action === "request_changes" && requestingChanges) return;
    if (action === "approve") setApproving(true);
    if (action === "request_changes") setRequestingChanges(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, action, feedback }),
      });
      const data = (await res.json().catch(() => ({}))) as QuoteResponse & { error?: string };
      if (res.ok) {
        const updated = quoteRow(data);
        setQuotes((prev) => prev.map((q) => (q.id === id ? updated : q)));
        onQuoteChange?.(updated);
        if (action === "approve") {
          if (!options.payRetry) onStatusChange?.("proposal_approved");
          applyApprovalPayment(data.approval_payment, Boolean(options.payRetry));
        } else {
          setShowChangeForm(false);
          setChangeFeedback("");
          toast.success("Your feedback was sent — we'll send a revised proposal soon.");
        }
        router.refresh();
      } else {
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      // Network drop: the approval may or may not have landed. Retrying is safe (idempotent).
      toast.error("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setApproving(false);
      setRequestingChanges(false);
    }
  }

  /** The title a preliminary estimate is sent under (mirrors convert_to_official). */
  function officialTitleFor(title: string): string {
    const t = title.replace(/^Preliminary Estimate — /, "Official Proposal — ");
    return t.startsWith("Official Proposal") ? t : `Official Proposal — ${t}`;
  }

  /** Open the confirm dialog; `run` sends only after the business clicks Send to client. */
  function askToSend(quoteId: string | null | undefined, title: string, path: ProposalSendRequest["path"], run: () => Promise<void>) {
    if (!quoteId) return;
    const replacesLive = quotes.some(
      (q) => q.id !== quoteId && isSharedOfficialQuote(q) && !isArchivedQuote(q) && q.status !== "approved"
    );
    setPendingSend({ quoteId, title, path, replacesLive, run });
  }

  async function confirmPendingSend() {
    if (!pendingSend || confirmingSend) return;
    setConfirmingSend(true);
    try {
      await pendingSend.run();
    } finally {
      setConfirmingSend(false);
      setPendingSend(null);
    }
  }

  function renderAdminActions(quote: ProjectQuote) {
    const preliminary = isPreliminaryQuote(quote);

    if (preliminary) {
      return (
        <>
          <Button
            variant="accent"
            size="sm"
            disabled={converting || loading}
            onClick={() =>
              askToSend(officialSendId, officialTitleFor(quote.title), "official", () => sendPreliminaryEstimate(quote))
            }
          >
            <Send className="h-4 w-4" /> {converting ? "Sending…" : "Send Estimate"}
          </Button>
          <Button variant="outline" size="sm" disabled={converting} onClick={() => openEditForm(quote)}>
            <Pencil className="h-4 w-4" /> Edit Estimate
          </Button>
        </>
      );
    }

    if (quote.status === "draft") {
      return (
        <>
          <Button variant="outline" size="sm" onClick={() => openEditForm(quote)}>
            <Pencil className="h-4 w-4" /> Edit Draft
          </Button>
          <Button variant="outline" size="sm" disabled={loading} onClick={() => duplicateQuote(quote)}>
            <Copy className="h-4 w-4" /> Duplicate & Revise
          </Button>
          <DownloadEstimatePdfButton input={estimateFields(quote)} logoUrl={brand.documentLogoUrl || brand.logoUrl} />
          <Button variant="outline" size="sm" disabled={loading || deleting} onClick={() => setPendingDelete(quote)}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
          <Button
            variant="accent"
            size="sm"
            disabled={loading}
            onClick={() =>
              askToSend(quote.id, quote.title, "draft", async () => {
                setLoading(true);
                const sent = await sendDraft(quote.id);
                setLoading(false);
                if (sent) router.refresh();
              })
            }
          >
            <Send className="h-4 w-4" /> {loading ? "Sending…" : "Send Estimate"}
          </Button>
        </>
      );
    }

    if (quote.status !== "approved") {
      return (
        <>
          <Button variant="outline" size="sm" disabled={loading} onClick={() => duplicateQuote(quote)}>
            <Copy className="h-4 w-4" /> Duplicate & Revise
          </Button>
          <DownloadEstimatePdfButton input={estimateFields(quote)} logoUrl={brand.documentLogoUrl || brand.logoUrl} preferStoredCopy />
          {clientId && clientName && propertyAddress && (
            <ProposalPaymentLinkActions
              quote={quote}
              projectId={projectId}
              clientId={clientId}
              projectName={projectName || ""}
              clientName={clientName}
              propertyAddress={propertyAddress}
              serviceType={serviceType}
              payments={payments}
              onPaymentCreated={onPaymentCreated}
            />
          )}
          <Button variant="outline" size="sm" disabled={loading || deleting} onClick={() => setPendingDelete(quote)}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        </>
      );
    }

    return (
      <>
        <DownloadEstimatePdfButton input={estimateFields(quote)} logoUrl={brand.documentLogoUrl || brand.logoUrl} preferStoredCopy />
        {clientId && clientName && propertyAddress && (
          <ProposalPaymentLinkActions
            quote={quote}
            projectId={projectId}
            clientId={clientId}
            projectName={projectName || ""}
            clientName={clientName}
            propertyAddress={propertyAddress}
            serviceType={serviceType}
            payments={payments}
            onPaymentCreated={onPaymentCreated}
          />
        )}
      </>
    );
  }

  function renderClientActions(quote: ProjectQuote) {
    if (quote.status === "changes_requested") {
      return (
        <p className="text-sm text-muted">
          Your change request was submitted. {brand.name} will send a revised proposal soon.
        </p>
      );
    }
    if (quote.status === "sent") {
      return (
        <div className="flex flex-col gap-3 w-full">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="accent"
              disabled={previewMode || approving || requestingChanges}
              className="min-h-11"
              onClick={() => quoteAction(quote.id, "approve")}
            >
              {approving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}{" "}
              {approving ? "Approving…" : collectsOnApproval(quote) ? "Approve & Continue" : "Approve Proposal"}
            </Button>
            {allowClientProposalChanges && !showChangeForm && (
              <Button
                variant="outline"
                disabled={previewMode || approving || requestingChanges}
                className="min-h-11"
                onClick={() => setShowChangeForm(true)}
              >
                <MessageSquare className="h-4 w-4" /> Request Changes
              </Button>
            )}
            <DownloadEstimatePdfButton
              input={estimateFields(quote)}
              logoUrl={brand.documentLogoUrl || brand.logoUrl}
              className="min-h-11"
              preferStoredCopy
            />
          </div>
          {previewMode && (
            <p className="text-xs text-muted">
              The client sees these buttons enabled. They are disabled in admin preview.
            </p>
          )}
          {showChangeForm && allowClientProposalChanges && (
            <div className="space-y-2 rounded-lg border border-border bg-white surface-dark:bg-card p-3">
              <Label htmlFor="change-feedback">What would you like changed?</Label>
              <Textarea
                id="change-feedback"
                value={changeFeedback}
                onChange={(e) => setChangeFeedback(e.target.value)}
                rows={3}
                placeholder="Describe the changes you'd like to the proposal…"
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="accent"
                  size="sm"
                  className="min-h-11"
                  disabled={!changeFeedback.trim() || requestingChanges}
                  onClick={() => quoteAction(quote.id, "request_changes", changeFeedback.trim())}
                >
                  {requestingChanges ? "Sending…" : "Submit Feedback"}
                </Button>
                <Button variant="outline" size="sm" className="min-h-11" onClick={() => { setShowChangeForm(false); setChangeFeedback(""); }}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      );
    }
    if (quote.status === "approved") {
      return (
        <div className="flex w-full flex-col gap-3">
          {renderApprovedPayment(quote)}
          <div className="flex flex-wrap gap-2">
            <DownloadEstimatePdfButton
              input={estimateFields(quote)}
              logoUrl={brand.documentLogoUrl || brand.logoUrl}
              className="min-h-11"
              preferStoredCopy
            />
          </div>
        </div>
      );
    }
    return null;
  }

  function collectsOnApproval(quote: ProjectQuote): boolean {
    return quoteCollectsPaymentOnApproval(quote, {
      autoCreateOnApproval: payOnApproval,
      business: depositFallback,
    });
  }

  /**
   * Client, approved proposal. Paying happens in one place (the Payment due panel at the top
   * of Estimate & Pay, or the Payments list), never a second set of pay buttons here. The one
   * exception: payment was expected but no invoice exists yet (Stripe hiccup, tab closed
   * mid-approval). Pay Now asks the server to make it available. Idempotent — never a second invoice.
   */
  function renderApprovedPayment(quote: ProjectQuote) {
    if (!paymentsVisible) return null;
    const known = payments.some((p) => p.id === approvalPayment?.id);
    const all = approvalPayment && approvalPayment.quote_id === quote.id && !known ? [approvalPayment, ...payments] : payments;
    if (all.some((p) => p.quote_id === quote.id) || !collectsOnApproval(quote)) return null;
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-accent/25 bg-accent-subtle/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-heading">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Proposal approved
          </p>
          <p className="mt-1 text-sm text-muted">{payNotice ?? "Your payment is ready when you are."}</p>
        </div>
        <Button
          variant="accent"
          className="min-h-11 px-6"
          disabled={previewMode || approving}
          onClick={() => quoteAction(quote.id, "approve", undefined, { payRetry: true })}
        >
          {approving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}{" "}
          {approving ? "Preparing payment…" : "Pay Now"}
        </Button>
      </div>
    );
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(blankForm());
  }

  /** One editor for both: preliminary estimates and official proposals differ only in their actions. */
  function renderQuoteForm() {
    if (editingPreliminary) {
      return (
        <EstimateEditor
          heading="Review estimate"
          badge={<Badge>Preliminary</Badge>}
          intro="Adjust pricing, scope and payment terms. Send Estimate sends it to the client as the official proposal for approval. Save Without Sending keeps it preliminary and notifies no one."
          form={form}
          setForm={setForm}
          paymentTerms={formTerms}
          previewInput={previewInput}
          logoUrl={brand.documentLogoUrl || brand.logoUrl}
          actions={
            <>
              <Button
                variant="accent"
                disabled={converting || loading || !form.title}
                onClick={() => askToSend(officialSendId, officialTitleFor(form.title), "official", sendEditedEstimate)}
              >
                <Send className="h-4 w-4" /> {converting ? "Sending…" : "Send Estimate"}
              </Button>
              <Button variant="outline" disabled={loading || converting || !form.title} onClick={savePreliminaryEdits}>
                {loading ? "Saving…" : "Save Without Sending"}
              </Button>
              <Button variant="outline" onClick={closeForm}>
                Cancel
              </Button>
            </>
          }
        />
      );
    }
    return (
      <EstimateEditor
        heading={editingId ? "Edit draft proposal" : "New proposal"}
        form={form}
        setForm={setForm}
        paymentTerms={formTerms}
        previewInput={previewInput}
        logoUrl={brand.documentLogoUrl || brand.logoUrl}
        actions={
          <>
            <Button
              variant="accent"
              disabled={loading || !form.title}
              onClick={() =>
                askToSend(editingId ?? draftId, form.title, editingId ? "draft" : "official", () => submitQuote(true))
              }
            >
              <Send className="h-4 w-4" /> {loading ? "Sending…" : "Send Estimate"}
            </Button>
            {/* Saves privately: the client sees nothing and no email goes out until Send Estimate. */}
            <Button variant="outline" disabled={loading || !form.title} onClick={() => submitQuote(false)}>
              {loading ? "Saving…" : "Save as Draft"}
            </Button>
            <Button variant="outline" onClick={closeForm}>
              Cancel
            </Button>
          </>
        }
      />
    );
  }

  const sectionTitle = asAdmin
    ? "Estimates & Proposals"
    : activeDisplay?.kind === "official"
      ? "Official Proposal"
      : "Preliminary Estimate";

  const showHistory = asAdmin && !showForm && quotes.length > 1;
  const historyList = (
    <ProposalHistoryList
      quotes={quotes}
      pdfInputFor={estimateFields}
      logoUrl={brand.documentLogoUrl || brand.logoUrl}
      limit={5}
      actions={{
        currentId: activeDisplay?.quote.id ?? null,
        clientSeesId: clientDisplay?.kind === "official" ? clientDisplay.quote.id : null,
        busy: loading,
        restoringId,
        onView: (quote) => setHistoryView(quote),
        onDuplicate: (quote) => {
          void duplicateQuote(quote);
          scrollToSection();
        },
        onEditDraft: (quote) => {
          openEditForm(quote);
          scrollToSection();
        },
        onRestore: (quote) => void restoreQuote(quote),
        onDelete: (quote) => setPendingDelete(quote),
      }}
    />
  );
  const historyHeading = (
    <div className="mb-4">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-heading sm:text-xl">
        <History className="h-5 w-5 text-accent" /> Estimate &amp; proposal history
      </h2>
      <p className="mt-1 text-sm text-muted">
        {quotes.length} versions, newest first. Restore one to show it above, then send it, revise it or invoice it.
        Restoring never sends anything to your client.
      </p>
    </div>
  );
  const historyCard = showHistory ? (
    cardClassName ? (
      <section aria-label="Estimate and proposal history" className={cardClassName}>
        {historyHeading}
        {historyList}
      </section>
    ) : (
      <div className="mx-auto w-full max-w-2xl rounded-2xl p-4 ring-1 ring-black/[0.04] lg:max-w-xl">
        {historyHeading}
        {historyList}
      </div>
    )
  ) : null;

  const main = (
    <section id="quote" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-slate-900 surface-dark:text-heading sm:text-2xl">
            <FileText className="h-5 w-5 text-accent" />
            {sectionTitle}
          </h2>
          {asAdmin && titleAccessory}
        </div>
        {asAdmin && !showForm && (
          <Button variant="outline" size="sm" onClick={openCreateForm}>
            {hasOfficialProposal(quotes) ? "New Official Proposal" : "Create Official Proposal"}
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {asAdmin && changesRequestedQuote && !showForm && (
          <Card className="border-amber-200/80 bg-amber-50/50 shadow-none">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-900">Client requested changes</p>
                  {changesRequestedQuote.changes_feedback && (
                    <p className="text-sm text-amber-800 mt-1">&ldquo;{changesRequestedQuote.changes_feedback}&rdquo;</p>
                  )}
                </div>
              </div>
              {pendingRevision ? (
                <Button variant="accent" size="sm" onClick={() => openEditForm(pendingRevision)}>
                  <Pencil className="h-4 w-4" /> Continue Revised Proposal
                </Button>
              ) : (
                <Button variant="accent" size="sm" disabled={loading} onClick={() => duplicateQuote(changesRequestedQuote)}>
                  <Copy className="h-4 w-4" /> Create Revised Proposal
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {activeDisplay && !showForm && (
          <div className="mx-auto w-full max-w-2xl lg:max-w-xl">
          {clientSeesOther ? (
            <p className="mb-3 rounded-lg border border-border bg-slate-50 px-3 py-2 text-sm text-muted surface-dark:bg-subtle">
              Your client still sees{" "}
              <span className="font-medium text-heading">
                {clientSeesOther.title} ({formatCurrency(clientSeesOther.total_cents)},{" "}
                {clientSeesOther.status === "approved" ? "approved" : clientSeesOther.status.replace("_", " ")})
              </span>
              .{" "}
              {activeDisplay.quote.status === "draft"
                ? "This draft stays private until you send it."
                : "Restore it from the history below to work on it."}
            </p>
          ) : null}
          <ProposalCard
            quote={activeDisplay.quote}
            kind={activeDisplay.kind}
            isAdmin={asAdmin}
            depositFallback={{
              depositMode,
              depositPercent,
              depositAmountCents,
            }}
            actions={
              asAdmin
                ? renderAdminActions(activeDisplay.quote)
                : activeDisplay.kind === "official"
                  ? renderClientActions(activeDisplay.quote)
                  : null
            }
          />
          {asAdmin && activeDisplay.kind === "official" ? <BankPaymentsNotice className="mt-3" /> : null}
          </div>
        )}

        {!activeDisplay && !showForm && (
          <Card className="border-0 bg-slate-50/50 surface-dark:bg-subtle/50 shadow-none ring-1 ring-black/[0.04]">
            <CardContent className="py-12 text-center">
              <p className="text-sm text-muted">
                {asAdmin
                  ? "No estimate yet. Create an official proposal when you're ready."
                  : "Pricing will appear here when your studio shares an estimate."}
              </p>
            </CardContent>
          </Card>
        )}

        {showForm && renderQuoteForm()}

        {!cardClassName ? historyCard : null}

      </div>

      {asAdmin ? (
        <ProposalSendConfirm
          request={pendingSend}
          projectId={projectId}
          sending={confirmingSend}
          onConfirm={() => void confirmPendingSend()}
          onClose={() => setPendingSend(null)}
        />
      ) : null}

      {asAdmin ? (
        <ProposalHistoryDialog
          open={historyOpen || historyView !== null}
          onClose={() => {
            setHistoryView(null);
            onHistoryOpenChange?.(false);
          }}
          initialView={historyView}
          quotes={quotes}
          pdfInputFor={estimateFields}
          logoUrl={brand.documentLogoUrl || brand.logoUrl}
          actions={{
            currentId: activeDisplay?.quote.id ?? null,
            busy: loading,
            restoringId,
            onDuplicate: (quote) => {
              setHistoryView(null);
              void duplicateQuote(quote);
            },
            onEditDraft: (quote) => {
              setHistoryView(null);
              onHistoryOpenChange?.(false);
              openEditForm(quote);
            },
            onRestore: (quote) => void restoreQuote(quote),
            onDelete: (quote) => setPendingDelete(quote),
          }}
        />
      ) : null}

      {asAdmin ? (
        <ConfirmDialog
          open={pendingDelete !== null}
          onClose={() => setPendingDelete(null)}
          onConfirm={() => void confirmDeleteQuote()}
          title="Delete this proposal?"
          confirmLabel="Delete proposal"
          destructive
          busy={deleting}
        >
          <p>
            <span className="font-medium text-heading">{pendingDelete?.title || "Untitled proposal"}</span> will be removed
            from Estimates &amp; Proposals. This can&apos;t be undone.
          </p>
          {pendingDelete && pendingDelete.status !== "draft" && !isArchivedQuote(pendingDelete) ? (
            <p className="text-muted">Your client will no longer see it in their portal. Nothing is emailed to them.</p>
          ) : null}
        </ConfirmDialog>
      ) : null}
    </section>
  );

  if (!cardClassName) return main;
  // Workspace layout: the proposal card and, below it, the history as its own full-width card.
  return (
    <>
      <div className={cardClassName}>{main}</div>
      {historyCard}
    </>
  );
}
