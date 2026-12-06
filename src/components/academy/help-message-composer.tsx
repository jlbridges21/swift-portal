"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Bug, Check, CircleHelp, Lightbulb, Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SUPPORT_KIND_COPY, SUPPORT_MESSAGE_MAX, type SupportMessageKind } from "@/lib/support-inbox.shared";

const KIND_ICONS: Record<SupportMessageKind, typeof Lightbulb> = {
  feature: Lightbulb,
  problem: Bug,
  question: CircleHelp,
};
const KINDS: SupportMessageKind[] = ["feature", "problem", "question"];

export type ComposerDraft = { kind: SupportMessageKind; body: string };

/**
 * The ? menu's "Send us a message" view. Lives inside the help popover: back arrow returns to the
 * menu, the draft survives closing the menu, and a sent message turns into an in-place confirmation.
 */
export function HelpMessageComposer({
  draft,
  onDraftChange,
  sent,
  onSent,
  onBack,
  onClose,
  pagePath,
}: {
  draft: ComposerDraft;
  onDraftChange: (d: ComposerDraft) => void;
  sent: SupportMessageKind | null;
  onSent: (kind: SupportMessageKind) => void;
  onBack: () => void;
  onClose: () => void;
  pagePath: string | null;
}) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
    else textRef.current?.focus();
  }, [sent]);

  const copy = SUPPORT_KIND_COPY[draft.kind];
  const trimmed = draft.body.trim();
  const canSend = trimmed.length > 0 && !sending;

  async function send() {
    if (!canSend) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/support/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ kind: draft.kind, body: trimmed, pagePath }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503 && json.error === "not_ready") {
        setUnavailable(true);
        return;
      }
      if (!res.ok) {
        setError(json.error ?? "Your message didn't send. Try again in a moment.");
        return;
      }
      onSent(draft.kind);
    } catch {
      setError("Your message didn't send. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    const done = SUPPORT_KIND_COPY[sent];
    return (
      <div className="px-4 pb-4 pt-6 text-center" role="status" aria-live="polite">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50 motion-safe:animate-[help-pop_320ms_cubic-bezier(.2,.9,.3,1.3)]">
          <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden />
        </span>
        <p className="mt-4 text-base font-semibold text-heading">{done.doneTitle}</p>
        <p className="mx-auto mt-1.5 max-w-[280px] text-sm leading-relaxed text-muted">{done.doneBody}</p>
        <div className="mt-5 flex flex-col gap-2">
          <Button ref={doneRef} type="button" variant="accent" onClick={onClose} className="w-full">
            Done
          </Button>
          <button type="button" onClick={onBack} className="text-sm font-medium text-muted hover:text-heading">
            Back to help
          </button>
        </div>
        <style>{`@keyframes help-pop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}`}</style>
      </div>
    );
  }

  return (
    <div className="p-1.5">
      <div className="flex items-center gap-1 pb-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to help"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </button>
        <p className="text-sm font-semibold text-heading">Send us a message</p>
      </div>

      {unavailable ? (
        <div className="rounded-xl bg-subtle p-4 text-sm text-foreground">
          <p>Messages aren&apos;t available right now. Email us instead and we&apos;ll get back to you. Your message is copied in.</p>
          <a
            href={`mailto:support@shootportal.app?subject=${encodeURIComponent(copy.label)}&body=${encodeURIComponent(draft.body)}`}
            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
            <Mail className="h-4 w-4" aria-hidden /> support@shootportal.app
          </a>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <div role="radiogroup" aria-label="What's this about?" className="grid grid-cols-3 gap-1 rounded-xl bg-subtle p-1">
            {KINDS.map((k) => {
              const Icon = KIND_ICONS[k];
              const active = draft.kind === k;
              return (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    onDraftChange({ ...draft, kind: k });
                    textRef.current?.focus();
                  }}
                  className={cn(
                    "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-lg px-1 text-[11px] font-semibold leading-tight transition-all",
                    active ? "bg-card text-heading shadow-sm ring-1 ring-border" : "text-muted hover:text-heading"
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-accent" : "")} aria-hidden />
                  {SUPPORT_KIND_COPY[k].chip}
                </button>
              );
            })}
          </div>

          <label htmlFor="help-message-body" className="sr-only">
            Your message
          </label>
          <textarea
            id="help-message-body"
            ref={textRef}
            value={draft.body}
            maxLength={SUPPORT_MESSAGE_MAX}
            onChange={(e) => onDraftChange({ ...draft, body: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder={copy.placeholder}
            rows={5}
            className="mt-2 block max-h-64 min-h-[120px] w-full resize-y rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />

          {error ? (
            <p role="alert" className="mt-2 text-xs font-medium text-red-600">
              {error}
            </p>
          ) : null}

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="text-xs text-muted">We reply by email.</p>
            <Button type="submit" variant="accent" size="sm" disabled={!canSend} className="h-9 gap-1.5 px-3.5">
              {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
              {sending ? "Sending" : "Send"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
