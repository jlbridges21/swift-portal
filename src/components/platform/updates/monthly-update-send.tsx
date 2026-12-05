"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Megaphone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import type { BroadcastStatus } from "@/lib/lifecycle/broadcast";

const n = (v: number) => v.toLocaleString("en-US");

/** The send panel: who gets it, a test send, and the one-click send with a confirm step. */
export function MonthlyUpdateSend({ initial, monthLabel }: { initial: BroadcastStatus; monthLabel: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(initial);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState<"send" | "test" | null>(null);
  const [message, setMessage] = useState<{ tone: "good" | "bad"; text: string } | null>(null);

  const sendTest = async () => {
    setBusy("test");
    setMessage(null);
    try {
      const res = await fetch("/api/platform/automations/monthly_update/steps/u1_update/test-send", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; to?: string };
      setMessage(res.ok ? { tone: "good", text: `Test sent${data.to ? ` to ${data.to}` : " to you"}. Check your inbox.` } : { tone: "bad", text: data.error ?? "The test didn't send." });
    } catch {
      setMessage({ tone: "bad", text: "The test didn't send. Check your connection." });
    } finally {
      setBusy(null);
    }
  };

  const send = async () => {
    setBusy("send");
    setMessage(null);
    try {
      const res = await fetch("/api/platform/updates/monthly", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm: true, expected: status.toSend }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        status?: BroadcastStatus;
        result?: { enrolled: number; sent: number; skipped: number; errors: string[] };
      };
      if (data.status) setStatus(data.status);
      if (!res.ok || !data.result) {
        setMessage({ tone: "bad", text: data.error ?? "Nothing was sent." });
      } else {
        const r = data.result;
        const later = Math.max(0, r.enrolled - r.sent - r.skipped);
        setMessage({
          tone: r.errors.length ? "bad" : "good",
          text: `Sent to ${n(r.sent)} ${r.sent === 1 ? "person" : "people"}.${r.skipped ? ` ${n(r.skipped)} skipped (unsubscribed, offers or tips off, or no email address).` : ""}${
            later ? ` ${n(later)} got another email in the last 20 hours, so theirs goes out on a later run today or tomorrow.` : ""
          }${r.errors.length ? ` Errors: ${r.errors.join("; ")}` : ""}`,
        });
        router.refresh();
      }
    } catch {
      setMessage({ tone: "bad", text: "The send didn't go through. Check your connection; nobody was emailed twice." });
    } finally {
      setBusy(null);
      setConfirming(false);
    }
  };

  const allSent = status.toSend === 0 && status.alreadyThisMonth > 0;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden>
            <Megaphone className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-heading">{monthLabel} update</h2>
            <p className="mt-0.5 text-sm text-muted">
              {allSent
                ? `Sent this month to all ${n(status.alreadyThisMonth)} active users.`
                : status.alreadyThisMonth
                  ? `${n(status.alreadyThisMonth)} already got it this month. ${n(status.toSend)} active ${status.toSend === 1 ? "user hasn't" : "users haven't"} yet.`
                  : `Ready to send to ${n(status.toSend)} active ${status.toSend === 1 ? "user" : "users"}: paying customers and live trials.`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={sendTest} disabled={busy !== null}>
            {busy === "test" ? "Sending test…" : "Send test to me"}
          </Button>
          <Button type="button" variant="accent" onClick={() => setConfirming(true)} disabled={busy !== null || status.toSend === 0}>
            <Send className="h-4 w-4" aria-hidden />
            {status.toSend === 0 ? "Sent to everyone" : `Send to ${n(status.toSend)} active ${status.toSend === 1 ? "user" : "users"}`}
          </Button>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { label: "Active users", value: status.audience },
          { label: "Sent this month", value: status.sentThisMonth },
          { label: "Not sent yet", value: status.toSend },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-background px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">{s.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-heading">{n(s.value)}</dd>
          </div>
        ))}
      </dl>

      {message ? (
        <p role="status" className={`mt-4 text-sm ${message.tone === "good" ? "text-emerald-700" : "text-red-700"}`}>
          {message.text}
        </p>
      ) : null}

      <ConfirmAction
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={send}
        busy={busy === "send"}
        title={`Send the ${monthLabel} update?`}
        description={`It goes to ${n(status.toSend)} active ${status.toSend === 1 ? "user" : "users"} right now.`}
        consequences={[
          "Each person gets it once this month; clicking again later only reaches new active users.",
          "People who unsubscribed or turned off tips don't get it.",
          "Every send shows up in Sent emails with an exact copy.",
        ]}
        confirmLabel={`Send to ${n(status.toSend)}`}
      />
    </section>
  );
}
