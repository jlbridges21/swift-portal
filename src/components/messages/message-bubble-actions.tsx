"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Loader2, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MessageReaction, MessageUnsendInfo } from "@/lib/messaging-types";
import {
  REACTION_EMOJIS,
  formatUnsendCountdown,
  toggleMyReaction,
  unsendBlockedCopy,
  type ReactionEmoji,
} from "@/lib/message-unsend";

const LONG_PRESS_MS = 450;
const MOVE_CANCEL_PX = 10;
/** Open the bar under the bubble when there isn't this much room above it in the thread. */
const BAR_ROOM_PX = 104;

function canHover(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Wraps one chat bubble with iMessage-style actions: hover (desktop) or long-press (phone) opens
 * a tapback bar, plus "Unsend (2:41)" on your own message while the email is held. Reactions
 * show as a pill on the bubble's top corner. Shared by the client portal chat, the project page
 * chat, the Messages inbox and the Clients workspace panel.
 *
 * `reactions` undefined = reactions unavailable (migration not applied): no tapback bar.
 * `unsend` undefined/null = not your message, or unsend unavailable: no Unsend row.
 */
export function MessageBubbleActions({
  messageId,
  mine,
  reactions,
  unsend,
  onReactionsChange,
  onUnsendChange,
  onUnsent,
  className,
  children,
}: {
  messageId: string;
  /** Bubble sits on the right (the viewer's side). */
  mine: boolean;
  reactions?: MessageReaction[];
  unsend?: MessageUnsendInfo | null;
  onReactionsChange: (reactions: MessageReaction[]) => void;
  onUnsendChange?: (unsend: MessageUnsendInfo | null) => void;
  onUnsent: () => void;
  className?: string;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pressTimer = useRef<number | null>(null);
  const pressStart = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [below, setBelow] = useState(false);
  const [busy, setBusy] = useState<null | "react" | "unsend">(null);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  const reactionsOn = Array.isArray(reactions);
  const hasActions = reactionsOn || Boolean(unsend);

  // seconds_left is relative to when the server built the response; anchor it to this clock.
  useEffect(() => {
    setDeadline(unsend?.status === "available" ? Date.now() + unsend.seconds_left * 1000 : null);
    setNow(Date.now());
  }, [unsend]);

  // Tick the countdown only while the bar is open.
  useEffect(() => {
    if (!open || deadline == null) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [open, deadline]);

  const secondsLeft = deadline == null ? null : Math.ceil((deadline - now) / 1000);
  const canUnsendNow = unsend?.status === "available" && secondsLeft != null && secondsLeft > 0;
  const blocked: "emailed" | "read" | null =
    unsend?.status === "read" || unsend?.status === "emailed"
      ? unsend.status
      : unsend?.status === "available" && !canUnsendNow && open
        ? "emailed"
        : null;

  const openBar = useCallback(() => {
    const wrap = wrapRef.current;
    if (wrap) {
      const scroller = wrap.closest<HTMLElement>("[data-chat-thread]");
      const top = wrap.getBoundingClientRect().top;
      const limit = scroller ? scroller.getBoundingClientRect().top : 0;
      setBelow(top - limit < BAR_ROOM_PX);
    }
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Tap/click outside or Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function cancelPress() {
    if (pressTimer.current != null) window.clearTimeout(pressTimer.current);
    pressTimer.current = null;
    pressStart.current = null;
  }

  async function react(emoji: ReactionEmoji) {
    if (!reactions || busy) return;
    const before = reactions;
    onReactionsChange(toggleMyReaction(reactions, emoji));
    setOpen(false);
    setBusy("react");
    try {
      const res = await fetch(`/api/messages/${messageId}/reaction`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ emoji }),
      });
      const data = (await res.json().catch(() => ({}))) as { reactions?: MessageReaction[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't save your reaction.");
      if (Array.isArray(data.reactions)) onReactionsChange(data.reactions);
    } catch (err) {
      onReactionsChange(before);
      toast.error(err instanceof Error ? err.message : "Couldn't save your reaction.");
    } finally {
      setBusy(null);
    }
  }

  async function unsendMessage() {
    if (!canUnsendNow || busy) return;
    setBusy("unsend");
    try {
      const res = await fetch(`/api/messages/${messageId}`, { method: "DELETE", credentials: "include" });
      const data = (await res.json().catch(() => ({}))) as { error?: string; reason?: string };
      if (!res.ok) {
        if (data.reason === "read" || data.reason === "emailed") onUnsendChange?.({ status: data.reason });
        toast.error(data.error || "Couldn't unsend. Try again.");
        return;
      }
      setOpen(false);
      onUnsent();
      toast.success("Message unsent");
    } catch {
      toast.error("Couldn't unsend. Check your connection.");
    } finally {
      setBusy(null);
    }
  }

  const shown = (reactions ?? []).filter((r) => r.count > 0);
  const blockedCopy = blocked ? unsendBlockedCopy(blocked) : undefined;

  if (!hasActions) {
    return <div className={cn("relative min-w-0", className)}>{children}</div>;
  }

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative min-w-0 rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-accent/40 [-webkit-touch-callout:none] [@media(hover:none)]:select-none",
        shown.length > 0 && "mt-3",
        className
      )}
      title={!open ? blockedCopy : undefined}
      tabIndex={0}
      aria-expanded={open}
      onMouseEnter={() => {
        if (canHover()) openBar();
      }}
      onMouseLeave={() => {
        if (canHover() && busy !== "unsend") close();
      }}
      onFocus={(e) => {
        // Keyboard focus only: a tap focuses the bubble too, and a tap shouldn't open the bar.
        if (e.target === e.currentTarget && !open && e.currentTarget.matches(":focus-visible")) openBar();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") return;
        pressStart.current = { x: e.clientX, y: e.clientY };
        pressTimer.current = window.setTimeout(() => {
          pressTimer.current = null;
          navigator.vibrate?.(8);
          openBar();
        }, LONG_PRESS_MS);
      }}
      onPointerMove={(e) => {
        const start = pressStart.current;
        if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > MOVE_CANCEL_PX) cancelPress();
      }}
      onPointerUp={cancelPress}
      onPointerCancel={cancelPress}
      onContextMenu={(e) => {
        // Long-press on phones opens the bar instead of the system menu.
        if (!canHover()) e.preventDefault();
      }}
    >
      {children}

      {shown.length > 0 && (
        <button
          type="button"
          onClick={() => (open ? close() : openBar())}
          aria-label={`Reactions: ${shown.map((r) => `${r.emoji} ${r.count}`).join(", ")}`}
          className={cn(
            "absolute -top-3.5 z-[1] inline-flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[13px] leading-none shadow-sm ring-1 ring-black/10 surface-dark:bg-card",
            mine ? "-left-2" : "-right-2"
          )}
        >
          {shown.map((r) => (
            <span
              key={r.emoji}
              className={cn("inline-flex items-center rounded-full px-0.5", r.mine && "bg-sky-100 surface-dark:bg-sky-500/20")}
            >
              <span aria-hidden>{r.emoji}</span>
              {r.count > 1 && <span className="ml-0.5 text-[11px] font-semibold text-slate-600 surface-dark:text-muted">{r.count}</span>}
            </span>
          ))}
        </button>
      )}

      {open && (
        <div
          className={cn(
            "absolute z-20 flex gap-1",
            below ? "top-full pt-1.5" : "bottom-full pb-1.5",
            mine ? "right-0 items-end" : "left-0 items-start",
            below ? "flex-col-reverse" : "flex-col"
          )}
          role="toolbar"
          aria-label="Message actions"
        >
          {reactionsOn && (
            <div className="flex items-center gap-0.5 rounded-full bg-white p-1 shadow-lg ring-1 ring-black/10 surface-dark:bg-card">
              {REACTION_EMOJIS.map((emoji) => {
                const picked = shown.some((r) => r.mine && r.emoji === emoji);
                return (
                  <button
                    key={emoji}
                    type="button"
                    aria-label={picked ? `Remove ${emoji}` : `React ${emoji}`}
                    aria-pressed={picked}
                    onClick={() => void react(emoji)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full text-[20px] leading-none transition-transform hover:scale-110 active:scale-95",
                      picked ? "bg-sky-100 surface-dark:bg-sky-500/25" : "hover:bg-slate-100 surface-dark:hover:bg-subtle"
                    )}
                  >
                    {emoji}
                  </button>
                );
              })}
            </div>
          )}
          {canUnsendNow ? (
            <button
              type="button"
              onClick={() => void unsendMessage()}
              disabled={busy === "unsend"}
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 text-[13px] font-semibold text-red-600 shadow-lg ring-1 ring-black/10 hover:bg-red-50 disabled:opacity-60 surface-dark:bg-card surface-dark:hover:bg-red-500/10"
            >
              {busy === "unsend" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Undo2 className="h-3.5 w-3.5" aria-hidden />}
              Unsend ({formatUnsendCountdown(secondsLeft ?? 0)})
            </button>
          ) : blockedCopy ? (
            <span className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[12px] text-muted shadow-lg ring-1 ring-black/10 surface-dark:bg-card">
              {blockedCopy}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}

/** What the sender sees in place of a message they unsent. The recipient sees nothing. */
export function UnsentPlaceholder({ align = "end" }: { align?: "end" | "start" }) {
  return (
    <div className={cn("flex py-0.5", align === "end" ? "justify-end" : "justify-start")}>
      <p className="px-2 text-[12px] italic text-muted">You unsent a message</p>
    </div>
  );
}
