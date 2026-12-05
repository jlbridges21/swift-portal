"use client";

import { useState } from "react";
import { BellOff, Check, Loader2, Lock, Mail, Megaphone, Sparkles, Tag } from "lucide-react";
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/app/email-preferences/shell";

type Prefs = { tips: boolean; offers: boolean; unsubscribed: boolean };
type SaveState = { kind: "idle" } | { kind: "saving" } | { kind: "saved" } | { kind: "error"; text: string };

/**
 * The interactive part of /email-preferences: topic switches that save on change, a one-click
 * unsubscribe (and resubscribe), and the account-email row that can't be turned off.
 */
export function PreferencesManager({
  token,
  maskedEmail,
  initial,
  confirmUnsubscribe,
  available,
}: {
  token: string;
  maskedEmail: string;
  initial: Prefs;
  /** Arrived from an email's Unsubscribe link: lead with the one-click confirmation. */
  confirmUnsubscribe: boolean;
  available: boolean;
}) {
  const [prefs, setPrefs] = useState<Prefs>(initial);
  const [save, setSave] = useState<SaveState>({ kind: "idle" });
  const [askUnsubscribe, setAskUnsubscribe] = useState(confirmUnsubscribe && !initial.unsubscribed);
  const [justUnsubscribed, setJustUnsubscribed] = useState(false);

  const persist = async (patch: Partial<Prefs>, optimistic: Prefs) => {
    const previous = prefs;
    setPrefs(optimistic);
    setSave({ kind: "saving" });
    try {
      const res = await fetch("/api/lifecycle/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ t: token, ...patch }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; prefs?: Prefs; error?: string };
      if (!res.ok || !data.ok || !data.prefs) {
        setPrefs(previous);
        setSave({
          kind: "error",
          text: data.error === "expired" ? "This link has expired. Request a new one below." : "That didn't save. Please try again in a moment.",
        });
        return false;
      }
      setPrefs(data.prefs);
      setSave({ kind: "saved" });
      return true;
    } catch {
      setPrefs(previous);
      setSave({ kind: "error", text: "That didn't save. Check your connection and try again." });
      return false;
    }
  };

  const toggle = (key: "tips" | "offers") => {
    const next = !prefs[key];
    void persist({ [key]: next }, { ...prefs, [key]: next, unsubscribed: next ? false : prefs.unsubscribed });
  };

  const unsubscribeAll = async () => {
    const ok = await persist({ unsubscribed: true }, { ...prefs, unsubscribed: true });
    if (ok) {
      setAskUnsubscribe(false);
      setJustUnsubscribed(true);
    }
  };

  const resubscribe = async () => {
    const ok = await persist({ unsubscribed: false, tips: true, offers: true }, { tips: true, offers: true, unsubscribed: false });
    if (ok) setJustUnsubscribed(false);
  };

  const busy = save.kind === "saving";
  const tipsOn = prefs.tips && !prefs.unsubscribed;
  const offersOn = prefs.offers && !prefs.unsubscribed;

  return (
    <div>
      <div className="flex items-start gap-4">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]" aria-hidden>
          <Mail className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h1 className="text-[1.35rem] font-bold leading-tight tracking-tight">Email preferences</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Choose what ShootPortal sends to <span className="font-medium text-[#334155]">{maskedEmail}</span>.
          </p>
        </div>
      </div>

      {askUnsubscribe ? (
        <section aria-labelledby="unsub-title" className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <h2 id="unsub-title" className="text-base font-semibold">
            Unsubscribe from marketing emails?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#475569]">
            You&apos;ll stop getting tips, product news and offers. Receipts and important account emails still come through.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={unsubscribeAll} disabled={busy || !available} className={PRIMARY_BUTTON}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <BellOff className="h-4 w-4" aria-hidden />}
              Unsubscribe
            </button>
            <button type="button" onClick={() => setAskUnsubscribe(false)} disabled={busy} className={SECONDARY_BUTTON}>
              Choose what I get instead
            </button>
          </div>
        </section>
      ) : null}

      {prefs.unsubscribed ? (
        <section role="status" className="mt-6 rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] p-5">
          <div className="flex items-start gap-3">
            <BellOff className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#312E81]">
                {justUnsubscribed ? "You're unsubscribed." : "You're unsubscribed from marketing emails."}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-[#3730A3]">
                No more tips, product news or offers. You&apos;ll still get receipts and important account emails.
              </p>
              <button
                type="button"
                onClick={resubscribe}
                disabled={busy || !available}
                className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-white px-3.5 text-sm font-semibold text-[#4F46E5] shadow-sm ring-1 ring-[#C7D2FE] hover:bg-[#F5F7FF] disabled:opacity-60"
              >
                {justUnsubscribed ? "Undo, keep me subscribed" : "Resubscribe"}
              </button>
            </div>
          </div>
        </section>
      ) : null}

      <ul className="mt-6 divide-y divide-[#EEF2F6] rounded-2xl border border-[#E2E8F0]">
        <TopicRow
          icon={<Sparkles className="h-5 w-5" aria-hidden />}
          title="Product updates and tips"
          description="The monthly what's-new email, new features, and how to get more out of ShootPortal."
          on={tipsOn}
          disabled={busy || !available}
          onToggle={() => toggle("tips")}
        />
        <TopicRow
          icon={<Tag className="h-5 w-5" aria-hidden />}
          title="Offers and pricing news"
          description="Discounts, plan deals, and advance notice of price changes."
          on={offersOn}
          disabled={busy || !available}
          onToggle={() => toggle("offers")}
        />
        <li className="flex items-start gap-4 p-4 sm:p-5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#64748B]" aria-hidden>
            <Lock className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Account and billing</p>
            <p className="mt-0.5 text-[13px] leading-relaxed text-[#64748B]">
              Receipts, payment problems, renewals, trial and data notices. These keep your account running, so they always send.
            </p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#475569]">
            Always on
          </span>
        </li>
      </ul>

      <div className="mt-3 flex min-h-6 items-center justify-between gap-3 text-[13px]" aria-live="polite">
        <p className="flex items-center gap-1.5 text-[#64748B]">
          <Megaphone className="h-3.5 w-3.5" aria-hidden /> At most one marketing email a day.
        </p>
        {save.kind === "saving" ? (
          <span className="inline-flex items-center gap-1 text-[#64748B]">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> Saving
          </span>
        ) : save.kind === "saved" ? (
          <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
            <Check className="h-3.5 w-3.5" aria-hidden /> Saved
          </span>
        ) : null}
      </div>
      {save.kind === "error" ? (
        <p role="alert" className="mt-2 rounded-xl bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]">
          {save.text}
        </p>
      ) : null}
      {!available ? (
        <p className="mt-2 rounded-xl bg-[#FFFBEB] px-4 py-3 text-sm text-[#92400E]">Preferences can&apos;t be changed right now. Please check back soon.</p>
      ) : null}

      {!prefs.unsubscribed && !askUnsubscribe ? (
        <div className="mt-7 border-t border-[#EEF2F6] pt-5 text-center">
          <button
            type="button"
            onClick={() => setAskUnsubscribe(true)}
            disabled={!available}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#B91C1C]"
          >
            <BellOff className="h-4 w-4" aria-hidden /> Unsubscribe from all marketing emails
          </button>
        </div>
      ) : null}

      <p className="mt-6 text-center text-xs leading-relaxed text-[#94A3B8]">
        These choices are for ShootPortal&apos;s own emails to you. Emails you send your clients through ShootPortal are set per project in your account.
      </p>
    </div>
  );
}

function TopicRow({
  icon,
  title,
  description,
  on,
  disabled,
  onToggle,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  on: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const id = `topic-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <li className="flex items-start gap-4 p-4 sm:p-5">
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-[#EEF2FF] text-[#4F46E5]" : "bg-[#F1F5F9] text-[#94A3B8]"}`}
        aria-hidden
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="cursor-pointer text-sm font-semibold">
          {title}
        </label>
        <p className="mt-0.5 text-[13px] leading-relaxed text-[#64748B]">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={on}
        onClick={onToggle}
        disabled={disabled}
        className={`relative mt-1 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-60 ${
          on ? "bg-[#4F46E5]" : "bg-[#CBD5E1]"
        }`}
      >
        <span className="sr-only">{on ? `Turn off ${title}` : `Turn on ${title}`}</span>
        <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-6" : "translate-x-1"}`} aria-hidden />
      </button>
    </li>
  );
}
