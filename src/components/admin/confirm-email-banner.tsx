"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Shown to the owner of a new self-serve account until they click the link in the verification
 * email. Automated account emails (tips, trial reminders) are held until then.
 */
export function ConfirmEmailBanner({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState<string | null>(null);

  async function resend() {
    setState("sending");
    setNote(null);
    try {
      const res = await fetch("/api/admin/email-verification/resend", { method: "POST" });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setState("sent");
        setNote(data.error ?? `Sent. Check ${email} (and your spam folder).`);
      } else {
        setState("error");
        setNote(data.error ?? "Couldn’t send just now. Please try again shortly.");
      }
    } catch {
      setState("error");
      setNote("Couldn’t send just now. Please try again shortly.");
    }
  }

  return (
    <div className="border-b border-sky-200 bg-sky-50 px-4 py-2.5 text-sm text-sky-950" role="status">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <p>
          Confirm your email: we sent a link to <strong className="font-semibold">{email}</strong>. Until you click it we
          won’t send you account emails like setup tips and trial reminders.
          {note ? <span className="ml-1 font-medium">{note}</span> : null}
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="border-sky-300 bg-white surface-dark:bg-card"
          onClick={resend}
          disabled={state === "sending" || state === "sent"}
        >
          {state === "sending" ? "Sending…" : state === "sent" ? "Sent" : "Resend email"}
        </Button>
      </div>
    </div>
  );
}
