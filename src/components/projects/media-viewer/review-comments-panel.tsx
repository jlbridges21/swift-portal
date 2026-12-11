"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCheck, Loader2, MessageSquare, Send, X } from "lucide-react";
import { CHAT_SEND_HINT, handleChatComposerKeyDown, isTouchKeyboardDevice } from "@/lib/chat-composer-keys";
import { ASSET_REVIEW_COMMENT_MAX, type AssetReviewComment } from "@/lib/asset-review-shared";
import type { ReviewStatus } from "@/components/projects/media-viewer/use-deliverable-review";
import { cn } from "@/lib/utils";

function when(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
    hour: "numeric",
    minute: "2-digit",
  });
}

/**
 * One item's comment thread (client and studio, newest at the bottom) with a composer that uses
 * the shared Enter / Shift+Enter handling. Clients also get "Done with feedback".
 */
export function ReviewCommentsPanel({
  mode,
  itemLabel,
  comments,
  available,
  status,
  locked,
  onSend,
  onRequestChanges,
  onClose,
  className,
  style,
}: {
  mode: "client" | "studio";
  /** "Photo 3", "Video 1"… */
  itemLabel: string;
  comments: AssetReviewComment[];
  /** null while loading; false until comments are switched on (migration). */
  available: boolean | null;
  status: ReviewStatus;
  locked: boolean;
  onSend: (body: string) => Promise<boolean>;
  /** Client only: marks the item as needing changes (sends the typed comment first). */
  onRequestChanges?: (body: string) => Promise<void>;
  onClose: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [touch, setTouch] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTouch(isTouchKeyboardDevice());
    // Desktop: start typing right away. Phones: don't pop the keyboard over the sheet.
    if (!isTouchKeyboardDevice()) inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [comments.length, itemLabel]);

  async function send() {
    const text = draft.trim();
    if (!text || sending) return;
    setSending(true);
    const ok = await onSend(text);
    setSending(false);
    if (ok) setDraft("");
  }

  async function requestChanges() {
    if (!onRequestChanges || sending) return;
    setSending(true);
    await onRequestChanges(available ? draft.trim() : "");
    setSending(false);
    setDraft("");
  }

  const commentsOff = available === false;

  return (
    <section
      aria-label={`Comments on ${itemLabel}`}
      className={cn("flex min-h-0 flex-col bg-neutral-950 text-white", className)}
      style={style}
      // Swipes and taps in the panel never page or close the viewer behind it.
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <header className="flex shrink-0 items-center gap-2 border-b border-white/10 py-2 pl-4 pr-2 lg:pr-16">
        <MessageSquare className="h-4 w-4 text-white/70" aria-hidden />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">
          Comments <span className="font-normal text-white/60">· {itemLabel}</span>
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close comments"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </header>

      <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3">
        {available === null ? (
          <p className="flex items-center gap-2 text-sm text-white/60">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading comments…
          </p>
        ) : commentsOff ? (
          <p className="text-sm text-white/70">
            Comments aren&apos;t turned on yet.
            {mode === "client" ? " You can still approve this or ask for changes." : null}
          </p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-white/60">
            {mode === "client"
              ? "No comments yet. Tell your photographer what you think, or what you'd like changed."
              : "No comments on this item yet."}
          </p>
        ) : (
          comments.map((c) => {
            const fromStudio = c.author_role === "admin";
            return (
              <article key={c.id} className={cn("flex flex-col", c.mine ? "items-end" : "items-start")}>
                <p className="mb-1 text-[11px] text-white/55">
                  <span className="font-medium text-white/80">{c.mine ? "You" : c.author_name}</span>
                  {" · "}
                  {when(c.created_at)}
                </p>
                <p
                  className={cn(
                    "max-w-[92%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    c.mine ? "bg-accent text-accent-foreground" : fromStudio ? "bg-white/15" : "bg-white/10"
                  )}
                >
                  {c.body}
                </p>
              </article>
            );
          })
        )}
      </div>

      <div className="shrink-0 border-t border-white/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {!commentsOff ? (
          <>
            <div className="flex items-end gap-2">
              <label className="sr-only" htmlFor="review-comment-input">
                Write a comment
              </label>
              <textarea
                id="review-comment-input"
                ref={inputRef}
                rows={2}
                value={draft}
                maxLength={ASSET_REVIEW_COMMENT_MAX}
                disabled={available === null}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => handleChatComposerKeyDown(e, () => void send())}
                placeholder={mode === "client" ? "Add a comment…" : "Reply to your client…"}
                className="max-h-40 min-h-11 flex-1 resize-none rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
              />
              <button
                type="button"
                onClick={() => void send()}
                disabled={!draft.trim() || sending}
                aria-label="Send comment"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition hover:bg-accent-hover disabled:opacity-40"
              >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </button>
            </div>
            {!touch ? <p className="mt-1.5 text-[11px] text-white/45">{CHAT_SEND_HINT}</p> : null}
          </>
        ) : null}

        {mode === "client" && onRequestChanges ? (
          <DoneWithFeedback
            locked={locked}
            status={status}
            hasFeedback={comments.some((c) => c.mine) || Boolean(draft.trim() && !commentsOff)}
            hasDraft={Boolean(draft.trim() && !commentsOff)}
            busy={sending}
            onDone={() => void requestChanges()}
          />
        ) : null}
      </div>
    </section>
  );
}

/**
 * Client only, under the composer: "Done with feedback" flags the item as needing changes and
 * notifies the business. Hidden until there is something to send, so it never reads as a step
 * you need after every comment; the panel stays open afterwards.
 */
export function DoneWithFeedback({
  locked,
  status,
  hasFeedback,
  hasDraft,
  busy,
  onDone,
}: {
  locked: boolean;
  status: ReviewStatus;
  /** There are comments on the item or a typed draft. */
  hasFeedback: boolean;
  hasDraft: boolean;
  busy: boolean;
  onDone: () => void;
}) {
  if (locked) {
    return <p className="mt-2 text-xs text-white/55">Approvals are locked. Contact your photographer to reopen.</p>;
  }
  if (status === "rejected") {
    return (
      <p className="mt-2 flex items-start gap-1.5 text-xs text-emerald-300">
        <CheckCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>
          <span className="font-medium">Feedback sent.</span>{" "}
          Your photographer has been notified. You can keep adding
          comments, and approve it once you&apos;re happy.
        </span>
      </p>
    );
  }
  if (!hasFeedback) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-white/[0.06] px-3 py-2">
      <p className="min-w-0 flex-1 text-[11px] leading-snug text-white/55">
        Comments save as you send them. Finished with this one? Let your photographer know.
      </p>
      <button
        type="button"
        onClick={onDone}
        disabled={busy}
        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-3 text-xs font-semibold text-white transition hover:bg-white/25 disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCheck className="h-3.5 w-3.5" aria-hidden />}
        {hasDraft ? "Send and finish" : "Done with feedback"}
      </button>
    </div>
  );
}
