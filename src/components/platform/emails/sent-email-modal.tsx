"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Info, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { consoleDateTime } from "@/lib/platform-time";
import type { ConsoleTone } from "@/lib/platform-labels";

type Ready = {
  subject: string;
  html: string;
  from: string | null;
  to: string | null;
  sentAt: string | null;
  origin: "saved" | "resend" | "rebuilt";
  lastEvent: string | null;
};
type State = { status: "loading" } | ({ status: "ready" } & Ready) | { status: "error"; message: string };

type OpenSentEmail = (rowKey: string) => void;

const Ctx = createContext<OpenSentEmail | null>(null);

/** Opens the "Email preview" modal for a Sent emails row (key = "business:<id>", "partner:<id>" or "automation:<event id>"). */
export function useOpenPlatformEmail(): OpenSentEmail | null {
  return useContext(Ctx);
}

const DELIVERY: Record<string, { label: string; tone: ConsoleTone }> = {
  delivered: { label: "Delivered", tone: "good" },
  opened: { label: "Opened", tone: "good" },
  clicked: { label: "Clicked", tone: "good" },
  sent: { label: "Sent", tone: "neutral" },
  queued: { label: "Queued", tone: "neutral" },
  scheduled: { label: "Scheduled", tone: "neutral" },
  delivery_delayed: { label: "Delayed", tone: "warn" },
  bounced: { label: "Bounced", tone: "bad" },
  complained: { label: "Marked as spam", tone: "bad" },
  failed: { label: "Failed", tone: "bad" },
  canceled: { label: "Canceled", tone: "warn" },
};

/**
 * Same "Email preview" modal the studio app uses in Project activity: From / To / Subject, then the
 * email's own HTML in an isolated frame, exactly as it reached the inbox.
 */
export function PlatformEmailPreviewProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State | null>(null);
  const [key, setKey] = useState<string | null>(null);

  const open = useCallback<OpenSentEmail>((rowKey) => {
    setKey(rowKey);
  }, []);

  useEffect(() => {
    if (!key) return;
    const [source, id] = key.split(":");
    const controller = new AbortController();
    setState({ status: "loading" });
    // Automation sends live in lifecycle_step_events (numeric ids) and have their own route.
    const url = source === "automation" ? `/api/platform/automations/sends/${id}` : `/api/platform/emails/${source}/${id}`;
    fetch(url, { credentials: "include", cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as Partial<Ready> & { error?: string };
        if (!res.ok || !data.html) {
          setState({ status: "error", message: data.error || "This email can't be previewed." });
          return;
        }
        setState({
          status: "ready",
          subject: data.subject ?? "",
          html: data.html,
          from: data.from ?? null,
          to: data.to ?? null,
          sentAt: data.sentAt ?? null,
          origin: data.origin ?? "saved",
          lastEvent: data.lastEvent ?? null,
        });
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setState({ status: "error", message: "This email can't be previewed right now." });
      });
    return () => controller.abort();
  }, [key]);

  const close = () => {
    setKey(null);
    setState(null);
  };

  const delivery = state?.status === "ready" && state.lastEvent ? DELIVERY[state.lastEvent] ?? { label: state.lastEvent, tone: "neutral" as const } : null;

  return (
    <Ctx.Provider value={open}>
      {children}
      <Modal open={state !== null} onClose={close} title="Email preview" className="sm:max-w-3xl">
        {state?.status === "loading" ? (
          <div className="flex h-64 items-center justify-center text-muted">
            <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading email" />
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
              {state.sentAt ? (
                <p className="flex flex-wrap items-center gap-2">
                  <span>
                    <span className="font-medium text-foreground">Sent:</span> {consoleDateTime(state.sentAt)} CT
                  </span>
                  {delivery ? <ConsoleBadge tone={delivery.tone}>{delivery.label}</ConsoleBadge> : null}
                </p>
              ) : null}
            </div>
            {state.origin === "rebuilt" ? (
              <p className="mb-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                No copy was kept of this older email, so this is rebuilt from today&apos;s template with the business&apos;s details on the send date. Wording may differ from what was sent.
              </p>
            ) : null}
            <EmailHtmlFrame html={state.html} title={state.subject || "Sent email"} />
          </div>
        ) : null}
      </Modal>
    </Ctx.Provider>
  );
}
