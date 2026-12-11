"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Loader2, MapPin, MessageSquare, Pencil, RotateCcw, Send, X } from "lucide-react";
import { CHAT_SEND_HINT, handleChatComposerKeyDown, isTouchKeyboardDevice } from "@/lib/chat-composer-keys";
import type { AssetReviewComment } from "@/lib/asset-review-shared";
import { formatReviewTimestamp } from "@/lib/video-review-format";
import { markerPositionPercent } from "@/lib/video-review-timeline";
import type { VideoReviewCommentThread, VideoReviewCommentView } from "@/lib/video-review-comment-model";
import type { ReviewStatus } from "@/components/projects/media-viewer/use-deliverable-review";
import { DoneWithFeedback } from "@/components/projects/media-viewer/review-comments-panel";
import type { LightboxVideoReview } from "@/components/projects/media-viewer/use-lightbox-video-review";
import { VideoReviewTimelineMarker } from "@/components/video-review/video-review-timeline-marker";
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
 * Comments on a video in the review lightbox: every comment is pinned to the paused moment
 * (and optionally a spot on the frame), with replies and resolve/reopen. Older plain comments
 * from before timestamps are listed as "General".
 */
export function VideoCommentsPanel({
  vr,
  mode,
  itemLabel,
  generalComments,
  status,
  locked,
  canResolve,
  canReopen,
  fullReviewHref,
  onRequestChanges,
  onClose,
  className,
  style,
}: {
  vr: LightboxVideoReview;
  mode: "client" | "studio";
  itemLabel: string;
  /** Plain comments left on this video before timestamps (asset review comments). */
  generalComments: AssetReviewComment[];
  status: ReviewStatus;
  locked: boolean;
  canResolve: boolean;
  canReopen: boolean;
  /** Full review page (versions, editing marks), when the video has a review. */
  fullReviewHref: string | null;
  /** Client only ("Done with feedback"): posts the draft (if any), then flags the video and notifies the business. */
  onRequestChanges?: () => Promise<void>;
  onClose: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [touch, setTouch] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    setTouch(isTouchKeyboardDevice());
    if (!isTouchKeyboardDevice()) inputRef.current?.focus({ preventScroll: true });
  }, []);

  // While the video plays, keep the comment at the playhead in view.
  useEffect(() => {
    const id = vr.playbackCommentId;
    if (!id) return;
    listRef.current
      ?.querySelector(`[data-comment-id="${id}"]`)
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [vr.playbackCommentId]);

  const commentsBusy = vr.linksLoading || vr.loading;
  const hasTimed = vr.counts.all > 0;
  const empty = !commentsBusy && !vr.error && !hasTimed && generalComments.length === 0;

  async function send() {
    await vr.submit();
  }

  async function requestChanges() {
    if (!onRequestChanges || requesting) return;
    setRequesting(true);
    try {
      await onRequestChanges();
    } finally {
      setRequesting(false);
    }
  }

  return (
    <section
      aria-label={`Comments on ${itemLabel}`}
      className={cn("flex min-h-0 flex-col bg-neutral-950 text-white", className)}
      style={style}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <header className="flex shrink-0 items-center gap-2 border-b border-white/10 py-2 pl-4 pr-2 lg:pr-16">
        <MessageSquare className="h-4 w-4 text-white/70" aria-hidden />
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">
          Comments{" "}
          <span className="font-normal text-white/60">
            · {itemLabel}
            {vr.link && vr.link.versionCount > 1 ? ` · V${vr.link.versionNumber}` : ""}
          </span>
        </h2>
        {fullReviewHref ? (
          <Link
            href={fullReviewHref}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            title="Open the full video review (versions, editing marks)"
            aria-label="Open the full video review"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
          </Link>
        ) : null}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close comments"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </header>

      {hasTimed ? (
        <div
          className="flex shrink-0 gap-1.5 border-b border-white/10 px-4 py-2"
          role="tablist"
          aria-label="Comment filter"
        >
          {(
            [
              ["all", "All", vr.counts.all],
              ["unresolved", "Open", vr.counts.unresolved],
              ["resolved", "Resolved", vr.counts.resolved],
            ] as [VideoReviewCommentView, string, number][]
          ).map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={vr.view === key}
              onClick={() => vr.setView(key)}
              className={cn(
                "min-h-8 rounded-full px-3 text-xs font-medium transition",
                vr.view === key ? "bg-white text-neutral-900" : "bg-white/10 text-white/75 hover:bg-white/15",
              )}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      ) : null}

      <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3">
        {commentsBusy ? (
          <p className="flex items-center gap-2 text-sm text-white/60">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading comments…
          </p>
        ) : vr.error ? (
          <div className="space-y-2 text-sm text-red-300">
            <p>{vr.error}</p>
            <button
              type="button"
              onClick={vr.retry}
              className="min-h-9 rounded-lg bg-white/10 px-3 text-white hover:bg-white/20"
            >
              Try again
            </button>
          </div>
        ) : empty ? (
          <p className="text-sm text-white/60">
            {mode === "client"
              ? "No comments yet. Pause the video where you want a change and type your note. It's pinned to that exact moment."
              : "No comments on this video yet. Pause on a moment and type a note to pin it there."}
          </p>
        ) : (
          <>
            {hasTimed && vr.threads.length === 0 ? (
              <p className="text-sm text-white/55">
                {vr.view === "unresolved" ? "Nothing open. Every note here is resolved." : "No resolved notes yet."}
              </p>
            ) : null}
            {vr.threads.map((thread) => (
              <VideoThread
                key={thread.comment.id}
                thread={thread}
                vr={vr}
                canResolve={canResolve}
                canReopen={canReopen}
              />
            ))}
            {generalComments.length > 0 ? (
              <div className="space-y-2 pt-1">
                {hasTimed ? (
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-white/45">Earlier comments</p>
                ) : null}
                {generalComments.map((c) => (
                  <article key={c.id} className="rounded-xl bg-white/[0.06] px-3 py-2">
                    <p className="mb-1 flex items-center gap-2 text-[11px] text-white/55">
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/80">
                        General
                      </span>
                      <span className="font-medium text-white/80">{c.mine ? "You" : c.author_name}</span>
                      <span>{when(c.created_at)}</span>
                    </p>
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{c.body}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </>
        )}
      </div>

      <div className="shrink-0 border-t border-white/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-xs text-white/65">
          <span>
            At <strong className="font-mono text-white">{formatReviewTimestamp(vr.playhead)}</strong>
          </span>
          {vr.pendingPoint ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/25 px-2 py-0.5 text-white">
              <MapPin className="h-3 w-3" aria-hidden /> Marked
              <button
                type="button"
                onClick={vr.clearPoint}
                className="ml-0.5 text-white/70 hover:text-white"
                aria-label="Clear mark"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={vr.toggleMarking}
              aria-pressed={vr.markingMode}
              className={cn(
                "inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 font-medium transition",
                vr.markingMode ? "bg-accent text-accent-foreground" : "bg-white/10 text-white/80 hover:bg-white/20",
              )}
              title="Point at a spot on the frame"
            >
              <Pencil className="h-3 w-3" aria-hidden />
              {vr.markingMode ? "Tap the video…" : "Add mark"}
            </button>
          )}
          {!vr.paused ? <span className="text-white/45">· typing pauses the video</span> : null}
        </div>
        <div className="flex items-end gap-2">
          <label className="sr-only" htmlFor="video-comment-input">
            Write a comment at {formatReviewTimestamp(vr.playhead)}
          </label>
          <textarea
            id="video-comment-input"
            ref={inputRef}
            rows={2}
            value={vr.draft}
            maxLength={4000}
            disabled={vr.submitting}
            onChange={(e) => vr.setDraft(e.target.value)}
            onKeyDown={(e) => handleChatComposerKeyDown(e, () => void send())}
            placeholder={`Comment at ${formatReviewTimestamp(vr.playhead)}…`}
            className="max-h-40 min-h-11 flex-1 resize-none rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={!vr.draft.trim() || vr.submitting}
            aria-label="Send comment"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition hover:bg-accent-hover disabled:opacity-40"
          >
            {vr.submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
        {!touch ? <p className="mt-1.5 text-[11px] text-white/45">{CHAT_SEND_HINT}</p> : null}

        {mode === "client" && onRequestChanges ? (
          <DoneWithFeedback
            locked={locked}
            status={status}
            hasFeedback={hasTimed || generalComments.some((c) => c.mine) || Boolean(vr.draft.trim())}
            hasDraft={Boolean(vr.draft.trim())}
            busy={requesting || vr.submitting}
            onDone={() => void requestChanges()}
          />
        ) : null}
      </div>
    </section>
  );
}

function VideoThread({
  thread,
  vr,
  canResolve,
  canReopen,
}: {
  thread: VideoReviewCommentThread;
  vr: LightboxVideoReview;
  canResolve: boolean;
  canReopen: boolean;
}) {
  const { comment, replies } = thread;
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [busy, setBusy] = useState<"reply" | "status" | null>(null);
  const t = comment.timestamp_seconds ?? 0;
  const active = vr.activeCommentId === comment.id;
  const playing = vr.playbackCommentId === comment.id;
  const resolved = comment.status === "resolved";

  async function sendReply() {
    if (!replyText.trim() || busy) return;
    setBusy("reply");
    const ok = await vr.reply(comment.id, replyText);
    setBusy(null);
    if (ok) {
      setReplyText("");
      setReplyOpen(false);
    }
  }

  async function setStatus(action: "resolve" | "reopen") {
    if (busy) return;
    setBusy("status");
    await vr.setCommentStatus(comment.id, action);
    setBusy(null);
  }

  return (
    <article
      data-comment-id={comment.id}
      className={cn(
        "rounded-xl px-3 py-2 ring-1 transition",
        active
          ? "bg-white/[0.12] ring-accent"
          : playing
            ? "bg-white/[0.09] ring-accent/50"
            : "bg-white/[0.06] ring-transparent",
        resolved && !active && "opacity-70",
      )}
    >
      <button
        type="button"
        onClick={() => vr.seekTo(t, comment.id)}
        className="block w-full text-left"
        title="Jump to this moment"
      >
        <span className="mb-1 flex flex-wrap items-center gap-2 text-[11px] text-white/55">
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-foreground">
            {formatReviewTimestamp(t)}
          </span>
          {comment.point_x != null ? <MapPin className="h-3.5 w-3.5 text-white/60" aria-label="Has a mark" /> : null}
          <span className="font-medium text-white/80">{comment.author_name}</span>
          <span>{when(comment.created_at)}</span>
          {resolved ? (
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden /> Resolved
            </span>
          ) : null}
        </span>
        <span className="block whitespace-pre-wrap break-words text-sm leading-relaxed">{comment.body}</span>
      </button>

      {replies.length > 0 ? (
        <div className="mt-2 space-y-1.5 border-l border-white/15 pl-3">
          {replies.map((r) => (
            <div key={r.id}>
              <p className="text-[11px] text-white/55">
                <span className="font-medium text-white/80">{r.author_name}</span> · {when(r.created_at)}
              </p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-white/90">{r.body}</p>
            </div>
          ))}
        </div>
      ) : null}

      {replyOpen ? (
        <div className="mt-2 flex items-end gap-2">
          <textarea
            rows={1}
            autoFocus
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                setReplyOpen(false);
                return;
              }
              handleChatComposerKeyDown(e, () => void sendReply());
            }}
            placeholder="Write a reply…"
            aria-label="Write a reply"
            className="max-h-32 min-h-9 flex-1 resize-none rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
          />
          <button
            type="button"
            onClick={() => void sendReply()}
            disabled={!replyText.trim() || busy === "reply"}
            aria-label="Send reply"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground disabled:opacity-40"
          >
            {busy === "reply" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          </button>
        </div>
      ) : null}

      <div className="mt-1.5 flex flex-wrap gap-1">
        {!replyOpen ? (
          <button
            type="button"
            onClick={() => setReplyOpen(true)}
            className="min-h-8 rounded-full px-2.5 text-xs text-white/65 hover:bg-white/10 hover:text-white"
          >
            Reply
          </button>
        ) : null}
        {canResolve && !resolved ? (
          <button
            type="button"
            onClick={() => void setStatus("resolve")}
            disabled={busy === "status"}
            className="inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 text-xs text-white/65 hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Resolve
          </button>
        ) : null}
        {canReopen && resolved ? (
          <button
            type="button"
            onClick={() => void setStatus("reopen")}
            disabled={busy === "status"}
            className="inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 text-xs text-white/65 hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reopen
          </button>
        ) : null}
      </div>
    </article>
  );
}

/** Mark layer over the lightbox video: crosshair clicks while marking, plus the visible dot. */
export function VideoMarkOverlay({ vr }: { vr: LightboxVideoReview }) {
  return (
    <>
      {vr.markingMode ? (
        <div
          className="absolute inset-x-0 top-0 bottom-12 z-10 cursor-crosshair"
          onClick={(e) => vr.surfaceClick(e.clientX, e.clientY)}
          onMouseMove={(e) => vr.surfaceHover(e.clientX, e.clientY)}
          onMouseLeave={vr.clearHover}
          onTouchEnd={(e) => {
            // Taps place the mark; don't let the viewer treat them as swipes.
            e.stopPropagation();
            const t = e.changedTouches[0];
            if (t) {
              e.preventDefault();
              vr.surfaceClick(t.clientX, t.clientY);
            }
          }}
          role="presentation"
        />
      ) : null}
      {vr.markingMode ? (
        <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
          Tap the spot to mark
        </div>
      ) : null}
      {vr.dotPercent && vr.visibleDot ? (
        <span
          className={cn(
            "pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-lg ring-2 ring-white",
            vr.visibleDot.kind === "preview" && "h-3 w-3 bg-accent/60",
            vr.visibleDot.kind === "draft" && "h-4 w-4 bg-accent",
            vr.visibleDot.kind === "selected" && "h-4 w-4 bg-white ring-accent",
          )}
          style={{
            left: `${vr.dotPercent.leftPct}%`,
            top: `${vr.dotPercent.topPct}%`,
          }}
          aria-hidden
        />
      ) : null}
    </>
  );
}

/** Comment markers along the video's length; click one to jump there. */
export function VideoCommentTimeline({ vr, className }: { vr: LightboxVideoReview; className?: string }) {
  if (!vr.duration || vr.clusters.length === 0) return null;
  return (
    <div className={cn("shrink-0", className)} role="group" aria-label="Comments along the video">
      <div className="relative h-7">
        <div className="absolute inset-x-1 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/15" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/40"
          style={{
            left: "0.25rem",
            width: `calc(${markerPositionPercent(vr.playhead, vr.duration)}% - 0.25rem)`,
          }}
          aria-hidden
        />
        {vr.clusters.map((cluster) => (
          <VideoReviewTimelineMarker
            key={`${cluster.anchorSeconds}-${cluster.comments[0]?.id}`}
            cluster={cluster}
            leftPct={markerPositionPercent(cluster.anchorSeconds, vr.duration)}
            repliesByCommentId={vr.repliesByCommentId}
            showResolvedIndicator={vr.view === "all"}
            onActivate={(c) => {
              const id = c.comments[0]?.id;
              vr.seekTo(c.anchorSeconds, id);
            }}
          />
        ))}
      </div>
    </div>
  );
}
