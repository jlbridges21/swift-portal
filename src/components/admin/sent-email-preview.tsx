"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Loader2, Mail } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";

type State =
  | { status: "loading" }
  | { status: "ready"; subject: string; html: string; from: string | null; to: string | null }
  | { status: "error"; message: string };

type OpenSentEmail = (projectId: string, emailId: string) => void;

const SentEmailPreviewContext = createContext<OpenSentEmail | null>(null);

/** Opens the exact email a client received. null outside a provider (no button shown). */
export function useOpenSentEmail(): OpenSentEmail | null {
  return useContext(SentEmailPreviewContext);
}

/** Owns the "Email preview" modal for everything inside it (Project activity, Messages). */
export function SentEmailPreviewProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State | null>(null);

  const open = useCallback<OpenSentEmail>((projectId, emailId) => {
    setState({ status: "loading" });
    void (async () => {
      try {
        const res = await fetch(
          `/api/projects/${projectId}/email-preview?emailId=${encodeURIComponent(emailId)}`,
          { credentials: "include" }
        );
        const data = (await res.json().catch(() => ({}))) as {
          subject?: string;
          html?: string;
          from?: string | null;
          to?: string | null;
          error?: string;
        };
        if (!res.ok || !data.html) {
          setState({ status: "error", message: data.error || "This email can't be previewed." });
          return;
        }
        setState({ status: "ready", subject: data.subject ?? "", html: data.html, from: data.from ?? null, to: data.to ?? null });
      } catch {
        setState({ status: "error", message: "This email can't be previewed right now." });
      }
    })();
  }, []);

  const value = useMemo(() => open, [open]);

  return (
    <SentEmailPreviewContext.Provider value={value}>
      {children}
      <Modal open={state !== null} onClose={() => setState(null)} title="Email preview" className="sm:max-w-3xl">
        {state?.status === "loading" ? (
          <div className="flex h-64 items-center justify-center text-muted">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : state?.status === "error" ? (
          <p className="py-8 text-center text-sm text-muted">{state.message}</p>
        ) : state?.status === "ready" ? (
          <div className="pb-4">
            <div className="mb-3 space-y-0.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted">
              {state.from ? (
                <p className="truncate">
                  <span className="font-medium text-foreground">From:</span> {state.from}
                </p>
              ) : null}
              {state.to ? (
                <p className="truncate">
                  <span className="font-medium text-foreground">To:</span> {state.to}
                </p>
              ) : null}
              <p className="truncate">
                <span className="font-medium text-foreground">Subject:</span> {state.subject}
              </p>
            </div>
            <EmailHtmlFrame html={state.html} title={state.subject || "Sent email"} />
          </div>
        ) : null}
      </Modal>
    </SentEmailPreviewContext.Provider>
  );
}

/** Small "Preview email" link button. */
export function PreviewEmailButton({ onClick, compact = false }: { onClick: () => void; compact?: boolean }) {
  return compact ? (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded px-1 font-medium text-accent underline-offset-2 hover:underline"
    >
      <Mail className="h-3 w-3" aria-hidden />
      Preview email
    </button>
  ) : (
    <button
      type="button"
      onClick={onClick}
      className="mt-1 inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-accent hover:bg-accent-subtle"
    >
      <Mail className="h-3.5 w-3.5" aria-hidden />
      Preview email
    </button>
  );
}
