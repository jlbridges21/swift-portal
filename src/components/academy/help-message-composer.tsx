"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Bug, Check, CircleHelp, FileText, Film, ImagePlus, Lightbulb, Loader2, Mail, Paperclip, Plus, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  SUPPORT_ATTACHMENT_MAX_FILES,
  SUPPORT_KIND_COPY,
  SUPPORT_MESSAGE_MAX,
  formatAttachmentSize,
  type SupportMessageKind,
} from "@/lib/support-inbox.shared";
import {
  AttachmentRejected,
  prepareAttachment,
  uploadAttachments,
  type PreparedAttachment,
} from "@/lib/support-attachments-client";

const KIND_ICONS: Record<SupportMessageKind, typeof Lightbulb> = {
  feature: Lightbulb,
  problem: Bug,
  question: CircleHelp,
};
const KINDS: SupportMessageKind[] = ["feature", "problem", "question"];

export type ComposerDraft = { kind: SupportMessageKind; body: string; attachments: PreparedAttachment[] };

const NOT_READY_COPY =
  "Attachments aren't switched on yet. Remove them to send your message, or email support@shootportal.app with the files.";

function hasFiles(e: DragEvent): boolean {
  return Array.from(e.dataTransfer?.types ?? []).includes("Files");
}

/**
 * The ? menu's "Send us a message" view. Lives inside the help popover: back arrow returns to the
 * menu, the draft survives closing the menu, and a sent message turns into an in-place confirmation.
 *
 * Screenshots and files: the paperclip, drag and drop (anywhere on the page while this is open,
 * so a missed drop never navigates away from the draft) or paste (⌘V after a clipboard
 * screenshot). Images are shrunk in the browser as they're added; uploads happen on Send.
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
  const [preparing, setPreparing] = useState(0);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const draftRef = useRef(draft);
  draftRef.current = draft;

  const addFiles = useCallback(
    async (list: File[]) => {
      if (!list.length) return;
      setError(null);
      const room = SUPPORT_ATTACHMENT_MAX_FILES - draftRef.current.attachments.length;
      if (room <= 0) {
        setError(`You can attach up to ${SUPPORT_ATTACHMENT_MAX_FILES} files.`);
        return;
      }
      const take = list.slice(0, room);
      if (list.length > room) setError(`Only ${SUPPORT_ATTACHMENT_MAX_FILES} files fit on one message. The rest were left off.`);
      setPreparing((n) => n + take.length);
      for (const file of take) {
        try {
          const prepared = await prepareAttachment(file);
          const cur = draftRef.current;
          if (cur.attachments.length >= SUPPORT_ATTACHMENT_MAX_FILES) {
            if (prepared.previewUrl) URL.revokeObjectURL(prepared.previewUrl);
          } else {
            const next = { ...cur, attachments: [...cur.attachments, prepared] };
            draftRef.current = next;
            onDraftChange(next);
          }
        } catch (err) {
          setError(err instanceof AttachmentRejected ? err.message : `${file.name} couldn't be attached.`);
        } finally {
          setPreparing((n) => n - 1);
        }
      }
    },
    [onDraftChange]
  );

  function removeAttachment(id: string) {
    const cur = draftRef.current;
    const gone = cur.attachments.find((a) => a.id === id);
    if (gone?.previewUrl) URL.revokeObjectURL(gone.previewUrl);
    const next = { ...cur, attachments: cur.attachments.filter((a) => a.id !== id) };
    draftRef.current = next;
    onDraftChange(next);
    if (unavailable || error === NOT_READY_COPY) setError(null);
  }

  // While the composer is open, a file dropped anywhere on the page attaches instead of the
  // browser opening it (and throwing the draft away).
  useEffect(() => {
    if (sent || unavailable) return;
    let depth = 0;
    const onEnter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth += 1;
      setDragging(true);
    };
    const onLeave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth = Math.max(0, depth - 1);
      if (!depth) setDragging(false);
    };
    const onOver = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    };
    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth = 0;
      setDragging(false);
      void addFiles(Array.from(e.dataTransfer?.files ?? []));
    };
    window.addEventListener("dragenter", onEnter);
    window.addEventListener("dragleave", onLeave);
    window.addEventListener("dragover", onOver);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragenter", onEnter);
      window.removeEventListener("dragleave", onLeave);
      window.removeEventListener("dragover", onOver);
      window.removeEventListener("drop", onDrop);
    };
  }, [addFiles, sent, unavailable]);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
    else textRef.current?.focus();
  }, [sent]);

  const copy = SUPPORT_KIND_COPY[draft.kind];
  const trimmed = draft.body.trim();
  const files = draft.attachments;
  const canSend = (trimmed.length > 0 || files.length > 0) && !sending && preparing === 0;

  async function send() {
    if (!canSend) return;
    setSending(true);
    setError(null);
    try {
      let attachments: Awaited<ReturnType<typeof uploadAttachments>> = [];
      if (files.length) {
        try {
          attachments = await uploadAttachments(files, (done, total) => setProgress({ done, total }));
        } catch (err) {
          const msg = err instanceof AttachmentRejected ? err.message : "Your files couldn't be uploaded. Try again in a moment.";
          setError(msg === "attachments_not_ready" ? NOT_READY_COPY : msg);
          return;
        } finally {
          setProgress(null);
        }
      }
      const res = await fetch("/api/support/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ kind: draft.kind, body: trimmed, pagePath, attachments }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503 && json.error === "attachments_not_ready") {
        setError(NOT_READY_COPY);
        return;
      }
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
          className="relative"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
          onPaste={(e) => {
            const pasted = Array.from(e.clipboardData?.files ?? []);
            if (!pasted.length) return;
            e.preventDefault();
            // Clipboard screenshots arrive as "image.png"; give them a name worth reading in the inbox.
            const stamp = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" }).replace(/:/g, ".");
            void addFiles(
              pasted.map((f, i) =>
                /^image\.\w+$/i.test(f.name)
                  ? new File([f], `Pasted screenshot ${stamp}${pasted.length > 1 ? ` (${i + 1})` : ""}.${f.name.split(".").pop()}`, { type: f.type })
                  : f
              )
            );
          }}
        >
          {dragging ? (
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-1 z-10 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-accent bg-card/95 text-accent backdrop-blur-[1px]"
            >
              <ImagePlus className="h-7 w-7" />
              <p className="text-sm font-semibold">Drop to attach</p>
              <p className="text-xs text-muted">Screenshots, PDFs or screen recordings</p>
            </div>
          ) : null}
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

          <input
            ref={fileRef}
            type="file"
            multiple
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []);
              e.target.value = "";
              void addFiles(picked);
            }}
          />

          {files.length || preparing ? (
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Attachments">
              {files.map((f) => (
                <AttachmentTile key={f.id} file={f} disabled={sending} onRemove={() => removeAttachment(f.id)} />
              ))}
              {Array.from({ length: preparing }).map((_, i) => (
                <li key={`p${i}`} className="flex h-14 w-14 items-center justify-center rounded-lg border border-border bg-subtle" aria-label="Preparing file">
                  <Loader2 className="h-4 w-4 animate-spin text-muted" aria-hidden />
                </li>
              ))}
              {files.length + preparing < SUPPORT_ATTACHMENT_MAX_FILES && !sending ? (
                <li>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    aria-label="Add another file"
                    title="Add another file"
                    className="flex h-14 w-14 items-center justify-center rounded-lg border border-dashed border-border text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ) : null}
            </ul>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-border px-3 py-2 text-xs text-muted transition-colors hover:border-accent hover:bg-accent-subtle/40 hover:text-heading"
            >
              <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>
                <span className="font-semibold text-heading">Attach a screenshot</span> or file · drop or paste
              </span>
            </button>
          )}

          {error ? (
            <p role="alert" className="mt-2 text-xs font-medium text-red-600">
              {error}
            </p>
          ) : null}

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <p className="text-xs text-muted">We reply by email.</p>
            <Button type="submit" variant="accent" size="sm" disabled={!canSend} className="h-9 gap-1.5 px-3.5">
              {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
              {progress ? `Uploading ${Math.min(progress.done + 1, progress.total)} of ${progress.total}` : sending ? "Sending" : "Send"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

function AttachmentTile({ file: f, disabled, onRemove }: { file: PreparedAttachment; disabled: boolean; onRemove: () => void }) {
  const Icon = f.type.startsWith("video/") ? Film : FileText;
  const saved = f.originalSize > f.size ? ` (shrunk from ${formatAttachmentSize(f.originalSize)})` : "";
  return (
    <li className="group relative" title={`${f.name} · ${formatAttachmentSize(f.size)}${saved}`}>
      {f.previewUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={f.previewUrl} alt={f.name} className="h-14 w-14 rounded-lg border border-border bg-subtle object-cover" />
      ) : (
        <span className="flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-lg border border-border bg-subtle px-1 text-muted">
          <Icon className="h-4 w-4" aria-hidden />
          <span className="w-full truncate text-center text-[9px] font-medium leading-tight">{f.name}</span>
        </span>
      )}
      {!disabled ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${f.name}`}
          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-heading text-card shadow ring-2 ring-card transition-transform hover:scale-110"
        >
          <X className="h-3 w-3" strokeWidth={3} aria-hidden />
        </button>
      ) : null}
    </li>
  );
}
