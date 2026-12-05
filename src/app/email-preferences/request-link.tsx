"use client";

import { useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { PRIMARY_BUTTON } from "@/app/email-preferences/shell";

/** No valid link: ask for the address and email it a secure link to its preferences. */
export function RequestLink({ expired }: { expired: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/lifecycle/preferences/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setState("error");
        setError(data.error ?? "That didn't go through. Please try again.");
        return;
      }
      setState("sent");
    } catch {
      setState("error");
      setError("That didn't go through. Check your connection and try again.");
    }
  };

  if (state === "sent") {
    return (
      <div className="text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]" aria-hidden>
          <MailCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-[1.35rem] font-bold tracking-tight">Check your inbox</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          If <span className="font-medium text-[#0F172A]">{email}</span> gets ShootPortal emails, a link to your preferences is on its way. It can take a minute.
        </p>
        <button type="button" onClick={() => setState("idle")} className="mt-5 text-sm font-medium text-[#4F46E5] hover:underline">
          Use a different address
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-[1.35rem] font-bold leading-tight tracking-tight">Manage your email preferences</h1>
      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
        {expired
          ? "That link has expired or isn't complete. Enter your email and we'll send you a fresh one."
          : "Enter the email address you get ShootPortal emails at, and we'll send you a secure link to your preferences."}
      </p>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <label htmlFor="pref-email" className="block text-sm font-medium text-[#334155]">
          Email address
        </label>
        <input
          id="pref-email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@yourbusiness.com"
          className="min-h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
        />
        {state === "error" ? (
          <p role="alert" className="text-sm font-medium text-[#B91C1C]">
            {error}
          </p>
        ) : null}
        <button type="submit" disabled={state === "sending"} className={PRIMARY_BUTTON}>
          {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          Email me a link
        </button>
      </form>
      <p className="mt-5 text-center text-xs leading-relaxed text-[#94A3B8]">
        The fastest way is the Email preferences link at the bottom of any ShootPortal email.
      </p>
    </div>
  );
}
