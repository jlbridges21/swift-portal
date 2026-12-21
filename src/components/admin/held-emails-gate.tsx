"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Loader2, MailCheck, MailX } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { EmailHtmlFrame } from "@/components/admin/email-html-frame";

/** Must match HOLD_EMAILS_HEADER in src/lib/held-emails.ts (server-only module). */
const HOLD_HEADER = "x-sp-confirm-emails";

/** While a stage change is saving, look for its email this often (and stop after POLL_MAX_MS). */
const POLL_MS = 250;
const POLL_MAX_MS = 20_000;

type HeldEmail = {
  id: string;
  projectId: string | null;
  label: string | null;
  to: string;
  subject: string;
  html: string;
  createdAt: string;
};

type ProjectClient = { name: string; email: string | null };

function isMutatingApiCall(input: RequestInfo | URL, init?: RequestInit): string | null {
  if (input instanceof Request) return null;
  const method = (init?.method ?? "GET").toUpperCase();
  if (method === "GET" || method === "HEAD") return null;
  const url = typeof input === "string" ? input : input.toString();
  let path: string;
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.origin !== window.location.origin) return null;
    path = parsed.pathname;
  } catch {
    return null;
  }
  if (!path.startsWith("/api/") || path.startsWith("/api/held-emails")) return null;
  return path;
}

/** All emails held by one change to one project (one per client contact) get one question. */
function groupKey(e: HeldEmail): string {
  return `${e.projectId ?? e.id}|${e.subject}`;
}

/**
 * Lives in the admin shell. Every change the business makes through the portal's API is
 * marked so automated client emails it triggers are held, not sent. After each change this
 * checks for held emails and shows each one exactly as the client would get it, with
 * "Send email to client" or "Don't send".
 */
export function HeldEmailsGate() {
  // Studio is a full-screen editor and never emails clients, so there is nothing to confirm there.
  const inStudio = usePathname()?.startsWith("/admin/studio") ?? false;
  const [queue, setQueue] = useState<HeldEmail[]>([]);
  /** Recipient display names by lowercased address, and every client on each held email's project. */
  const [names, setNames] = useState<Record<string, string>>({});
  const [projectClients, setProjectClients] = useState<Record<string, ProjectClient[]>>({});
  /** Held email ids the business unticked in the recipient picker (those are discarded, not sent). */
  const [unticked, setUnticked] = useState<Set<string>>(() => new Set());
  const [busy, setBusy] = useState<"send" | "discard" | null>(null);
  const timers = useRef<number[]>([]);
  /** Emails already answered in this tab never come back, even if a re-check races the decision. */
  const answered = useRef<Set<string>>(new Set());

  const inFlight = useRef(false);
  const again = useRef(false);
  const check = useCallback(async () => {
    // One request at a time; a check asked for meanwhile runs right after, so none is lost.
    if (inFlight.current) {
      again.current = true;
      return;
    }
    inFlight.current = true;
    try {
      do {
        again.current = false;
        try {
          const res = await fetch("/api/held-emails", { credentials: "include", cache: "no-store" });
          if (res.ok) {
            const data = (await res.json()) as {
              emails?: HeldEmail[];
              names?: Record<string, string>;
              projectClients?: Record<string, ProjectClient[]>;
            };
            // The server's list is the truth: a newer stage change replaces an older unanswered ask.
            setQueue((data.emails ?? []).filter((e) => !answered.current.has(e.id)));
            setNames(data.names ?? {});
            setProjectClients(data.projectClients ?? {});
          }
        } catch {
          /* offline: try again after the next change */
        }
      } while (again.current);
    } finally {
      inFlight.current = false;
    }
  }, []);

  useEffect(() => {
    if (inStudio) return;
    const original = window.fetch;
    const patched: typeof window.fetch = (input, init) => {
      if (!isMutatingApiCall(input, init)) return original(input, init);
      const headers = new Headers(init?.headers);
      headers.set(HOLD_HEADER, "1");
      const result = original(input, { ...init, headers });
      // A stage change holds its email partway through the request, before the rest of the save
      // (activity, staff notifications) finishes. Look while it's still running so the question
      // appears the moment the email is ready, not after the whole save.
      const stageChange = typeof init?.body === "string" && /"status"\s*:/.test(init.body);
      const poll = stageChange ? window.setInterval(() => void check(), POLL_MS) : 0;
      const stopPoll = window.setTimeout(() => window.clearInterval(poll), POLL_MAX_MS);
      void result.finally(() => {
        window.clearInterval(poll);
        window.clearTimeout(stopPoll);
        void check();
        // Emails queued by background work after the response.
        timers.current.push(window.setTimeout(() => void check(), 2000));
      });
      return result;
    };
    window.fetch = patched;
    void check();
    const pending = timers.current;
    return () => {
      if (window.fetch === patched) window.fetch = original;
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, [check, inStudio]);

  const groups: HeldEmail[][] = [];
  for (const e of queue) {
    const g = groups.find((x) => groupKey(x[0]!) === groupKey(e));
    if (g) g.push(e);
    else groups.push([e]);
  }
  const group = groups[0] ?? null;
  // One held email per client address (each is rendered for that client: its own one-click link).
  const byRecipient = new Map<string, HeldEmail[]>();
  for (const e of group ?? []) {
    const key = e.to.trim().toLowerCase();
    byRecipient.set(key, [...(byRecipient.get(key) ?? []), e]);
  }
  const recipientRows = [...byRecipient.entries()].map(([key, emails]) => ({
    key,
    to: emails[0]!.to,
    name: names[key] ?? null,
    ids: emails.map((e) => e.id),
    checked: !emails.some((e) => unticked.has(e.id)),
  }));
  const chosen = recipientRows.filter((r) => r.checked);
  const recipients = chosen.map((r) => r.to);
  // Preview the email as the first ticked client gets it.
  const current = (chosen[0] ? group?.find((e) => e.id === chosen[0]!.ids[0]) : null) ?? group?.[0] ?? null;
  // Project clients this email isn't going to (no portal login or email, or emails turned off).
  const notEmailed = (group?.[0]?.projectId ? projectClients[group[0].projectId] ?? [] : []).filter(
    (c) => !c.email || !byRecipient.has(c.email.trim().toLowerCase())
  );

  function toggleRecipient(ids: string[], checked: boolean) {
    setUnticked((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (checked ? next.delete(id) : next.add(id)));
      return next;
    });
  }

  async function decide(requested: "send" | "discard") {
    if (!group || busy) return;
    const ids = group.map((e) => e.id);
    // Sending goes only to the ticked clients; the rest of this change's emails are dropped.
    const sendIds = new Set(requested === "send" ? chosen.flatMap((r) => r.ids) : []);
    const action = sendIds.size > 0 ? "send" : "discard";
    setBusy(action);
    ids.forEach((id) => answered.current.add(id));
    // Declining closes the window right away; the server catches up in the background.
    if (action === "discard") setQueue((prev) => prev.filter((e) => !ids.includes(e.id)));
    try {
      const results = await Promise.all(
        ids.map(async (id) => {
          const res = await fetch(`/api/held-emails/${id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ action: sendIds.has(id) ? "send" : "discard" }),
          });
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          return { id, ok: res.ok || res.status === 404, error: data.error };
        })
      );
      const failed = results.filter((r) => !r.ok);
      if (failed.length) {
        failed.forEach((r) => answered.current.delete(r.id));
        toast.error(failed[0]!.error || "Something went wrong. Please try again.");
      } else {
        toast.success(action === "send" ? `Email sent to ${recipients.join(", ")}` : "Email not sent");
      }
      setQueue((prev) => prev.filter((e) => !ids.includes(e.id) || failed.some((r) => r.id === e.id)));
    } finally {
      setBusy(null);
    }
  }

  if (inStudio) return null;
  return (
    <Modal
      open={current !== null}
      // Closing the window (X, Escape, backdrop) means "Don't send".
      onClose={() => void decide("discard")}
      title="Email your client about this?"
      className="sm:max-w-3xl"
      footer={
        current ? (
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              className="min-h-11"
              disabled={busy !== null}
              onClick={() => void decide("discard")}
            >
              {busy === "discard" ? <Loader2 className="h-4 w-4 animate-spin" /> : <MailX className="h-4 w-4" />}
              Don&apos;t send email
            </Button>
            <Button
              variant="accent"
              className="min-h-11"
              disabled={busy !== null || chosen.length === 0}
              onClick={() => void decide("send")}
            >
              {busy === "send" ? <Loader2 className="h-4 w-4 animate-spin" /> : <MailCheck className="h-4 w-4" />}
              {recipientRows.length > 1
                ? `Send to ${chosen.length} client${chosen.length === 1 ? "" : "s"}`
                : "Send email to client"}
            </Button>
          </div>
        ) : null
      }
    >
      {current ? (
        <div className="pb-2">
          <p className="mb-3 text-sm text-muted">
            Your change will send {current.label ? <>the <strong className="text-foreground">{current.label}</strong> email</> : "this email"}{" "}
            to your client. Here&apos;s exactly what lands in their inbox. Closing this window won&apos;t send it.
            {groups.length > 1 ? <span className="ml-1 font-medium text-foreground">(1 of {groups.length})</span> : null}
          </p>
          <div className="mb-3 space-y-0.5 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted">
            <p className="truncate">
              <span className="font-medium text-foreground">To:</span>{" "}
              {recipients.length ? recipients.join(", ") : "No one selected"}
            </p>
            <p className="truncate">
              <span className="font-medium text-foreground">Subject:</span> {current.subject}
            </p>
          </div>
          <EmailHtmlFrame html={current.html} title={current.subject} />
          {recipientRows.length > 1 || notEmailed.length > 0 ? (
            <fieldset className="mt-4 rounded-lg border border-border bg-card px-3 py-2">
              <legend className="px-1 text-xs font-semibold text-foreground">Send to</legend>
              <ul className="divide-y divide-border">
                {recipientRows.map((r) => (
                  <li key={r.key}>
                    <label className="flex min-h-11 cursor-pointer items-center gap-3 py-1.5 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4 shrink-0 rounded border-border"
                        checked={r.checked}
                        disabled={busy !== null || recipientRows.length < 2}
                        onChange={(e) => toggleRecipient(r.ids, e.target.checked)}
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-foreground">{r.name ?? r.to}</span>
                        {r.name ? <span className="block truncate text-xs text-muted">{r.to}</span> : null}
                      </span>
                    </label>
                  </li>
                ))}
                {notEmailed.map((c, i) => (
                  <li
                    key={`not-${c.email ?? i}`}
                    className="flex min-h-11 items-center gap-3 py-1.5 text-sm text-muted"
                    title="They have no portal login or email address yet, or they turned off email notifications."
                  >
                    <input type="checkbox" className="h-4 w-4 shrink-0 rounded border-border" checked={false} disabled readOnly />
                    <span className="min-w-0">
                      <span className="block truncate">{c.name}</span>
                      <span className="block truncate text-xs">
                        {c.email ? `${c.email} · ` : ""}doesn&apos;t get automated emails
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </fieldset>
          ) : null}
        </div>
      ) : null}
    </Modal>
  );
}
