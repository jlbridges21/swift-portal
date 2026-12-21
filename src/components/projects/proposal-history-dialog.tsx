"use client";

import { parseEstimateDescription } from "@/lib/estimate-sections";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Copy, Download, Eye, Loader2, Pencil, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { PdfPages } from "@/components/projects/pdf-pages";
import { downloadEstimatePdf, renderEstimatePdf } from "@/components/projects/estimate-pdf-client";
import { fetchStoredProposalPdf } from "@/components/projects/estimate-pdf-preview";
import { estimateReference, type EstimatePdfInput } from "@/lib/estimate-pdf";
import {
  getQuoteIntroText,
  isArchivedQuote,
  isPreliminaryQuote,
  parseQuoteIncludes,
} from "@/lib/quote-display";
import type { ProjectQuote } from "@/lib/types";
import { computeQuoteTotals } from "@/lib/quote-discounts";
import { canOfferQuoteDelete } from "@/lib/quote-delete";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

type StatusTone = "slate" | "blue" | "emerald" | "amber" | "rose" | "sky" | "zinc";

const TONE_CLASS: Record<StatusTone, string> = {
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  rose: "bg-rose-50 text-rose-700 ring-rose-200",
  sky: "bg-sky-50 text-sky-700 ring-sky-200",
  zinc: "bg-zinc-100 text-zinc-500 ring-zinc-200",
};

/**
 * Statuses the proposal system stores, plus the two it can derive exactly:
 * Superseded (archived by a newer official) and Expired (sent, past expires_at).
 * There is no "viewed" or "declined" record, so those are never shown.
 */
export function proposalHistoryStatus(quote: ProjectQuote, now = Date.now()): { label: string; tone: StatusTone } {
  if (isArchivedQuote(quote)) return { label: "Superseded", tone: "zinc" };
  if (isPreliminaryQuote(quote)) return { label: "Preliminary", tone: "sky" };
  switch (quote.status) {
    case "approved":
      return { label: "Accepted", tone: "emerald" };
    case "changes_requested":
      return { label: "Changes requested", tone: "amber" };
    case "sent":
      if (quote.expires_at && new Date(quote.expires_at).getTime() < now) return { label: "Expired", tone: "rose" };
      return { label: "Sent", tone: "blue" };
    default:
      return { label: "Draft", tone: "slate" };
  }
}

function proposalSummary(quote: ProjectQuote): string {
  const parsed = parseEstimateDescription(quote.description);
  if (parsed.sections.length) return parsed.sections.map((section) => section.heading).join(" · ");
  const intro = getQuoteIntroText(quote.description);
  if (intro) return intro.replace(/\s+/g, " ");
  const includes = parseQuoteIncludes(quote.description);
  if (includes.length) return includes.join(" · ");
  const items = (quote.line_items ?? []).map((item) => item.description).filter(Boolean);
  return items.length ? items.join(" · ") : "No description";
}

function proposalDateLabel(quote: ProjectQuote, withTime = false): string {
  const at = quote.sent_at || quote.created_at;
  const time = withTime
    ? ` · ${new Date(at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`
    : "";
  return `${quote.sent_at ? "Sent" : "Created"} ${formatDate(at)}${time}`;
}

function newestFirst(quotes: ProjectQuote[]): ProjectQuote[] {
  return [...quotes].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

type ViewState = {
  quote: ProjectQuote;
  bytes: Uint8Array | null;
  source: "stored" | "rebuilt" | null;
  failed: boolean;
};

/** Stored copy for anything that was sent; drafts and legacy rows rebuild from their own saved fields. */
function useProposalPdf(pdfInputFor: (quote: ProjectQuote) => EstimatePdfInput, logoUrl: string) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  async function pdfFor(quote: ProjectQuote): Promise<{ bytes: Uint8Array; source: "stored" | "rebuilt" }> {
    const stored = quote.sent_at ? await fetchStoredProposalPdf(quote.id) : null;
    if (stored) return { bytes: stored, source: "stored" };
    return { bytes: await renderEstimatePdf(pdfInputFor(quote), logoUrl), source: "rebuilt" };
  }

  async function download(quote: ProjectQuote) {
    if (downloadingId) return;
    setDownloadingId(quote.id);
    try {
      const { bytes } = await pdfFor(quote);
      downloadEstimatePdf(bytes, `${estimateReference(quote.id)}.pdf`);
    } catch {
      toast.error("Could not create the PDF. Try again.");
    } finally {
      setDownloadingId(null);
    }
  }

  return { pdfFor, download, downloadingId };
}

export type ProposalHistoryActions = {
  /** Id of the proposal shown in the Estimates & Proposals card. */
  currentId: string | null;
  /** Id of the proposal the client has in their portal, if any. */
  clientSeesId?: string | null;
  busy: boolean;
  onView: (quote: ProjectQuote) => void;
  onDuplicate: (quote: ProjectQuote) => void;
  onEditDraft: (quote: ProjectQuote) => void;
  onRestore: (quote: ProjectQuote) => void;
  /** Id being restored right now. */
  restoringId?: string | null;
  /** Ask to delete a proposal (accepted ones are never offered). */
  onDelete?: (quote: ProjectQuote) => void;
};

/**
 * Every proposal on the project, newest first, with its actions as visible buttons.
 * Used by the history card under Estimates & Proposals and by the Proposal History window.
 */
export function ProposalHistoryList({
  quotes,
  pdfInputFor,
  logoUrl,
  actions,
  limit,
}: {
  quotes: ProjectQuote[];
  pdfInputFor: (quote: ProjectQuote) => EstimatePdfInput;
  logoUrl: string;
  actions: ProposalHistoryActions;
  /** Show this many, with a "Show all" button for the rest. */
  limit?: number;
}) {
  const rows = useMemo(() => newestFirst(quotes), [quotes]);
  const [expanded, setExpanded] = useState(false);
  const { download, downloadingId } = useProposalPdf(pdfInputFor, logoUrl);
  const visible = limit && !expanded ? rows.slice(0, limit) : rows;

  if (rows.length === 0) return <p className="text-sm text-muted">No proposals yet.</p>;

  return (
    <div>
      <ul className="space-y-3" aria-label="Proposals, newest first">
        {visible.map((quote) => {
          const current = quote.id === actions.currentId;
          const clientSees = quote.id === actions.clientSeesId;
          const preliminary = isPreliminaryQuote(quote);
          const archived = isArchivedQuote(quote);
          const editableDraft = !preliminary && quote.status === "draft" && !archived;
          const totals = computeQuoteTotals(quote.line_items ?? [], quote.discount ?? null);
          const savedCents = totals.lineDiscountCents + totals.quoteDiscountCents;
          const restoring = actions.restoringId === quote.id;
          return (
            <li
              key={quote.id}
              className={cn(
                "rounded-xl bg-card px-4 py-3",
                current ? "ring-2 ring-accent" : "ring-1 ring-border"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <button
                  type="button"
                  className="min-w-0 flex-1 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  onClick={() => actions.onView(quote)}
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <StatusBadge quote={quote} />
                    {current ? (
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">
                        Shown above
                      </span>
                    ) : null}
                    {clientSees ? <span className="text-xs text-muted">Client sees this</span> : null}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block truncate text-sm font-medium",
                      archived ? "text-muted" : "text-heading"
                    )}
                  >
                    {quote.title || "Untitled proposal"}
                  </span>
                  <span className="block text-xs text-muted">{proposalDateLabel(quote, true)}</span>
                </button>
                <div className="shrink-0 text-right">
                  <p className={cn("text-lg font-semibold tabular-nums", archived ? "text-muted" : "text-heading")}>
                    {formatCurrency(quote.total_cents)}
                  </p>
                  {savedCents > 0 ? (
                    <p className="text-xs text-emerald-700 surface-dark:text-emerald-300">
                      Saves {formatCurrency(savedCents)}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
                {current && editableDraft ? (
                  <Button variant="outline" size="sm" onClick={() => actions.onEditDraft(quote)}>
                    <Pencil className="h-4 w-4" /> Edit Draft
                  </Button>
                ) : null}
                {!preliminary && !current ? (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={actions.busy || Boolean(actions.restoringId)}
                    onClick={() => actions.onRestore(quote)}
                  >
                    {restoring ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4" />}
                    Restore
                  </Button>
                ) : null}
                <Button variant="outline" size="sm" onClick={() => actions.onView(quote)}>
                  <Eye className="h-4 w-4" /> View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={downloadingId !== null}
                  onClick={() => void download(quote)}
                >
                  <Download className="h-4 w-4" /> {downloadingId === quote.id ? "Preparing…" : "Download PDF"}
                </Button>
                {editableDraft && !current ? (
                  <Button variant="outline" size="sm" onClick={() => actions.onEditDraft(quote)}>
                    <Pencil className="h-4 w-4" /> Edit Draft
                  </Button>
                ) : null}
                {!preliminary ? (
                  <Button variant="outline" size="sm" disabled={actions.busy} onClick={() => actions.onDuplicate(quote)}>
                    <Copy className="h-4 w-4" /> Duplicate &amp; Revise
                  </Button>
                ) : null}
                {actions.onDelete && canOfferQuoteDelete(quote.status) ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted hover:text-red-700"
                    disabled={actions.busy}
                    onClick={() => actions.onDelete?.(quote)}
                    aria-label={`Delete ${quote.title || "proposal"}`}
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </Button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      {limit && rows.length > limit ? (
        <div className="mt-3 text-center">
          <Button variant="outline" size="sm" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Show fewer" : `Show all ${rows.length} versions`}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export function ProposalHistoryDialog({
  open,
  onClose,
  quotes,
  pdfInputFor,
  logoUrl,
  actions,
  initialView,
}: {
  open: boolean;
  onClose: () => void;
  quotes: ProjectQuote[];
  pdfInputFor: (quote: ProjectQuote) => EstimatePdfInput;
  logoUrl: string;
  actions: Omit<ProposalHistoryActions, "onView">;
  /** Open straight to this proposal's PDF (View from the history card). */
  initialView?: ProjectQuote | null;
}) {
  const [view, setView] = useState<ViewState | null>(null);
  const { pdfFor, download, downloadingId } = useProposalPdf(pdfInputFor, logoUrl);

  async function openView(quote: ProjectQuote) {
    setView({ quote, bytes: null, source: null, failed: false });
    try {
      const { bytes, source } = await pdfFor(quote);
      setView((prev) => (prev?.quote.id === quote.id ? { quote, bytes, source, failed: false } : prev));
    } catch {
      setView((prev) => (prev?.quote.id === quote.id ? { ...prev, failed: true } : prev));
    }
  }

  useEffect(() => {
    if (!open) setView(null);
    else if (initialView) void openView(initialView);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- open/initialView drive it; openView is stable in effect
  }, [open, initialView]);

  // A proposal deleted while open goes back to the list.
  const viewGone = view !== null && !quotes.some((q) => q.id === view.quote.id);
  useEffect(() => {
    if (viewGone) setView(null);
  }, [viewGone]);

  const count = quotes.length;
  const title = view
    ? view.quote.title || "Proposal"
    : `Proposal History — ${count} ${count === 1 ? "Proposal" : "Proposals"}`;

  return (
    <Modal open={open} onClose={onClose} title={title} className={view ? "sm:max-w-3xl" : "sm:max-w-2xl"}>
      {view ? (
        <div className="space-y-4 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button variant="ghost" size="sm" onClick={() => setView(null)}>
              <ArrowLeft className="h-4 w-4" /> All proposals
            </Button>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge quote={view.quote} />
              {!isPreliminaryQuote(view.quote) && view.quote.id !== actions.currentId ? (
                <Button
                  variant="accent"
                  size="sm"
                  disabled={actions.busy || Boolean(actions.restoringId)}
                  onClick={() => actions.onRestore(view.quote)}
                >
                  <RotateCcw className="h-4 w-4" /> Restore
                </Button>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                disabled={downloadingId !== null}
                onClick={() => void download(view.quote)}
              >
                <Download className="h-4 w-4" /> {downloadingId ? "Preparing…" : "Download PDF"}
              </Button>
              {actions.onDelete && canOfferQuoteDelete(view.quote.status) ? (
                <Button variant="outline" size="sm" disabled={actions.busy} onClick={() => actions.onDelete?.(view.quote)}>
                  <Trash2 className="h-4 w-4" /> Delete
                </Button>
              ) : null}
            </div>
          </div>
          <p className="text-xs text-muted">
            {estimateReference(view.quote.id)} · {proposalDateLabel(view.quote)} · Read-only
            {view.source === "stored" ? " · The PDF stored when it was sent" : ""}
            {view.source === "rebuilt" ? " · Rebuilt from this proposal’s saved details" : ""}
          </p>
          <div className="rounded-xl bg-slate-100 p-3 ring-1 ring-black/[0.05] sm:p-5">
            {view.failed ? (
              <p className="py-10 text-center text-sm text-red-700">This proposal couldn’t be displayed. Try downloading it instead.</p>
            ) : view.bytes ? (
              <PdfPages bytes={view.bytes} label={`${view.quote.title} PDF`} className="mx-auto max-w-[680px]" />
            ) : (
              <p className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading proposal…
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="pb-3">
          <ProposalHistoryList
            quotes={quotes}
            pdfInputFor={pdfInputFor}
            logoUrl={logoUrl}
            actions={{ ...actions, onView: (quote) => void openView(quote) }}
          />
        </div>
      )}
    </Modal>
  );
}

function StatusBadge({ quote }: { quote: ProjectQuote }) {
  const status = proposalHistoryStatus(quote);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset",
        TONE_CLASS[status.tone]
      )}
    >
      {status.label}
    </span>
  );
}
