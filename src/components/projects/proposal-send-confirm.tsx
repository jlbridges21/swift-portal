"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, FileText, Loader2, Send } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";

type RecipientPreview = {
  userId: string;
  email: string;
  name: string | null;
  willEmail: boolean;
  reason?: string;
};

type ProposalEmailPreview = {
  subject: string;
  html: string;
  attachment: string | null;
  recipients: RecipientPreview[];
};

/** Why a client won't get the email (same wording as the after-send report). */
const SKIP_REASON_TEXT: Record<string, string> = {
  opted_out: "turned off email notifications",
  email_turned_off: "proposal emails are turned off in Automated Emails",
  no_email: "has no email address",
  business_not_live: "this business can't send email right now",
};

export type ProposalSendRequest = {
  /** Id the proposal is (or will be) sent with. */
  quoteId: string;
  title: string;
  /** Which send this is: a new or preliminary proposal, or a saved draft. */
  path: "official" | "draft";
  /** Another proposal is live for the client and will be replaced. */
  replacesLive: boolean;
};

/**
 * The step between clicking Send and anything happening: shows the email exactly as the client
 * will get it, who gets it, and what sending does. Nothing is saved or sent until the confirm
 * button is clicked. Used for proposals and invoices.
 */
export function EmailSendConfirm({
  open,
  requestKey,
  loadPreview,
  heading,
  intro,
  confirmLabel,
  noEmailNotice,
  sending,
  onConfirm,
  onClose,
}: {
  open: boolean;
  /** Changes whenever a different thing is about to be sent (reloads the preview). */
  requestKey: string;
  loadPreview: () => Promise<Response>;
  heading: string;
  /** What sending does; `noEmail` is true when nobody will get the email. */
  intro: (noEmail: boolean) => React.ReactNode;
  confirmLabel: string;
  noEmailNotice: string;
  sending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const [preview, setPreview] = useState<ProposalEmailPreview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const load = useRef(loadPreview);
  useEffect(() => {
    load.current = loadPreview;
  });

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setPreview(null);
    setError(null);
    load
      .current()
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as ProposalEmailPreview & { error?: string };
        if (cancelled) return;
        if (!res.ok) setError(data.error || "The email preview couldn't be loaded.");
        else setPreview(data);
      })
      .catch(() => {
        if (!cancelled) setError("The email preview couldn't be loaded.");
      });
    return () => {
      cancelled = true;
    };
  }, [open, requestKey, attempt]);

  const emailed = preview?.recipients.filter((r) => r.willEmail) ?? [];
  const skipped = preview?.recipients.filter((r) => !r.willEmail) ?? [];
  const noEmail = preview !== null && emailed.length === 0;

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!sending) onClose();
      }}
      title={heading}
      className="sm:max-w-3xl"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" className="min-h-11" disabled={sending} onClick={onClose}>
            Keep editing
          </Button>
          <Button
            variant="accent"
            className="min-h-11"
            disabled={sending || (!preview && !error)}
            onClick={onConfirm}
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {sending ? "Sending…" : noEmail ? "Send without email" : confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="space-y-3 pb-2">
        <p className="text-sm text-muted">{intro(noEmail)}</p>

        {!preview && !error ? (
          <div className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card py-16 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading the email preview…
          </div>
        ) : null}

        {error ? (
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 surface-dark:border-amber-500/30 surface-dark:bg-amber-500/10 surface-dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span className="min-w-0 flex-1">{error}</span>
            <Button variant="outline" size="sm" onClick={() => setAttempt((n) => n + 1)}>
              Try again
            </Button>
          </div>
        ) : null}

        {preview ? (
          <>
            <div className="space-y-1 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted">
              <p className="truncate">
                <span className="font-medium text-foreground">To:</span>{" "}
                {emailed.length ? emailed.map((r) => r.email).join(", ") : "No one"}
              </p>
              <p className="truncate">
                <span className="font-medium text-foreground">Subject:</span> {preview.subject}
              </p>
              {preview.attachment ? (
                <p className="flex items-center gap-1 truncate">
                  <span className="font-medium text-foreground">Attached:</span>
                  <FileText className="h-3.5 w-3.5 shrink-0" /> {preview.attachment}
                </p>
              ) : null}
            </div>

            {preview.recipients.length === 0 ? <Notice>{noEmailNotice}</Notice> : null}
            {skipped.map((r) => (
              <Notice key={r.userId}>
                {r.email || r.name || "A client"} won&apos;t get this email:{" "}
                {SKIP_REASON_TEXT[r.reason ?? ""] ?? "it can't be sent to them"}.
              </Notice>
            ))}

            <EmailHtmlFrame html={preview.html} title={preview.subject} />
          </>
        ) : null}
      </div>
    </Modal>
  );
}

/** Send Estimate's confirm step for proposals. */
export function ProposalSendConfirm({
  request,
  projectId,
  sending,
  onConfirm,
  onClose,
}: {
  request: ProposalSendRequest | null;
  projectId: string;
  sending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const quoteId = request?.quoteId ?? "";
  const path = request?.path ?? "official";
  const title = request?.title ?? "";
  return (
    <EmailSendConfirm
      open={request !== null}
      requestKey={`${quoteId}|${path}|${title}`}
      loadPreview={() =>
        fetch(
          `/api/quotes/email-preview?${new URLSearchParams({ project_id: projectId, quote_id: quoteId, path, title }).toString()}`,
          { credentials: "include", cache: "no-store" }
        )
      }
      heading="Send this proposal to your client?"
      intro={(noEmail) => (
        <>
          Nothing has been sent yet. Sending puts this proposal in your client&apos;s portal for approval
          {request?.replacesLive ? ", replaces the proposal they have now," : ""}
          {noEmail ? " but no email goes out (see below)." : " and emails them the message below with the PDF attached."}
        </>
      )}
      confirmLabel="Send to client"
      noEmailNotice="No email will go out: no client on this project has portal access yet. The proposal will still be in their portal."
      sending={sending}
      onConfirm={onConfirm}
      onClose={onClose}
    />
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 surface-dark:border-amber-500/30 surface-dark:bg-amber-500/10 surface-dark:text-amber-200">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
