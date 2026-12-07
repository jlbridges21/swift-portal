"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Film, Loader2, Paperclip, Trash2, X, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatAttachmentSize, isPreviewableImage, type SupportAttachment } from "@/lib/support-inbox.shared";

async function deleteAttachment(messageId: string, path: string): Promise<SupportAttachment[] | null> {
  const res = await fetch(`/api/platform/inbox/messages/${messageId}/attachments`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ path }),
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { attachments?: SupportAttachment[] };
  return json.attachments ?? null;
}

/**
 * Screenshots and files on a support message. Screenshots show as large previews; clicking one
 * opens a full-screen viewer that starts fitted to the window and toggles to actual pixels
 * (scrollable) so small UI text is readable. Other files are download rows.
 */
export function InboxAttachments({
  messageId,
  attachments,
  onChange,
}: {
  messageId: string;
  attachments: SupportAttachment[];
  onChange: (next: SupportAttachment[]) => void;
}) {
  const [viewing, setViewing] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const images = attachments.filter((a) => isPreviewableImage(a.type));
  const files = attachments.filter((a) => !isPreviewableImage(a.type));
  const total = attachments.reduce((s, a) => s + (a.size || 0), 0);

  async function remove(a: SupportAttachment) {
    if (!window.confirm(`Delete ${a.name} for good? The message stays; only this file is removed.`)) return;
    setDeleting(a.path);
    const next = await deleteAttachment(messageId, a.path);
    setDeleting(null);
    if (next) {
      // Keep the signed URLs we already have for the files that remain.
      const urls = new Map(attachments.map((x) => [x.path, x]));
      onChange(next.map((x) => ({ ...x, url: urls.get(x.path)?.url, downloadUrl: urls.get(x.path)?.downloadUrl })));
      setViewing(null);
    } else window.alert("That file couldn't be deleted. Try again.");
  }

  if (!attachments.length) return null;

  return (
    <section className="mt-6" aria-label="Attachments">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-muted">
        <Paperclip className="h-3.5 w-3.5" aria-hidden />
        {attachments.length} attachment{attachments.length === 1 ? "" : "s"}
        <span className="font-normal normal-case tracking-normal">· {formatAttachmentSize(total)}</span>
      </p>

      {images.length ? (
        <ul className={cn("grid gap-3", images.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
          {images.map((a, i) => (
            <li key={a.path} className="group overflow-hidden rounded-xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setViewing(i)}
                className="relative block w-full bg-subtle"
                aria-label={`View ${a.name} full size`}
              >
                {a.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={a.url}
                    alt={a.name}
                    loading="lazy"
                    className={cn("mx-auto w-full object-top", images.length === 1 ? "max-h-[420px] object-contain" : "h-44 object-cover")}
                  />
                ) : (
                  <span className="flex h-40 items-center justify-center text-xs text-muted">Reload the page to view</span>
                )}
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3" aria-hidden /> Full size
                </span>
              </button>
              <AttachmentRow a={a} deleting={deleting === a.path} onDelete={() => void remove(a)} compact />
            </li>
          ))}
        </ul>
      ) : null}

      {files.length ? (
        <ul className={cn("divide-y divide-border overflow-hidden rounded-xl border border-border", images.length && "mt-3")}>
          {files.map((a) => (
            <li key={a.path}>
              <AttachmentRow a={a} deleting={deleting === a.path} onDelete={() => void remove(a)} />
            </li>
          ))}
        </ul>
      ) : null}

      {viewing !== null && images[viewing] ? (
        <Lightbox
          images={images}
          index={viewing}
          onIndex={setViewing}
          onClose={() => setViewing(null)}
          onDelete={(a) => void remove(a)}
        />
      ) : null}
    </section>
  );
}

function AttachmentRow({ a, deleting, onDelete, compact }: { a: SupportAttachment; deleting: boolean; onDelete: () => void; compact?: boolean }) {
  const Icon = a.type.startsWith("video/") ? Film : FileText;
  const dims = a.width && a.height ? `${a.width}×${a.height}` : null;
  const btn = cn(
    "inline-flex shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-subtle hover:text-heading",
    compact ? "h-7 w-7" : "h-8 w-8"
  );
  return (
    <div className={cn("flex items-center gap-1.5 px-3", compact ? "border-t border-border py-1.5 pr-1.5" : "gap-2.5 py-2.5")}>
      {!compact ? (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-subtle text-muted">
          <Icon className="h-4 w-4" aria-hidden />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className={cn("truncate font-medium text-heading", compact ? "text-xs" : "text-sm")} title={a.name}>{a.name}</p>
        <p className="truncate text-[11px] text-muted">{[formatAttachmentSize(a.size), dims].filter(Boolean).join(" · ")}</p>
      </div>
      {a.url ? (
        <a href={a.url} target="_blank" rel="noreferrer" className={btn} title="Open in a new tab" aria-label={`Open ${a.name}`}>
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      ) : null}
      {a.downloadUrl ? (
        <a href={a.downloadUrl} className={btn} title="Download" aria-label={`Download ${a.name}`}>
          <Download className="h-4 w-4" aria-hidden />
        </a>
      ) : null}
      <button type="button" onClick={onDelete} disabled={deleting} className={cn(btn, "hover:bg-red-50 hover:text-red-600")} title="Delete file" aria-label={`Delete ${a.name}`}>
        {deleting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Trash2 className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  );
}

function Lightbox({
  images,
  index,
  onIndex,
  onClose,
  onDelete,
}: {
  images: SupportAttachment[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  onDelete: (a: SupportAttachment) => void;
}) {
  const [actual, setActual] = useState(false);
  const [natural, setNatural] = useState<number | null>(null);
  const a = images[index];
  const many = images.length > 1;
  const go = useCallback(
    (d: number) => {
      setActual(false);
      onIndex((index + d + images.length) % images.length);
    },
    [index, images.length, onIndex]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && many) go(1);
      else if (e.key === "ArrowLeft" && many) go(-1);
      else if (e.key === "z" || e.key === " ") {
        e.preventDefault();
        setActual((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, many, onClose]);

  const tool = "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white";

  return (
    <div role="dialog" aria-modal="true" aria-label={a.name} className="fixed inset-0 z-[100] flex flex-col bg-slate-950">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-white">
        <div className="min-w-0 flex-1 px-1">
          <p className="truncate text-sm font-semibold">{a.name}</p>
          <p className="text-[11px] text-white/60">
            {[many ? `${index + 1} of ${images.length}` : null, a.width && a.height ? `${a.width}×${a.height}` : null, formatAttachmentSize(a.size)]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <button type="button" onClick={() => setActual((v) => !v)} className={tool} title="Toggle actual size (Z)">
          {actual ? <ZoomOut className="h-4 w-4" aria-hidden /> : <ZoomIn className="h-4 w-4" aria-hidden />}
          <span className="hidden sm:inline">{actual ? "Fit to screen" : "Actual size"}</span>
        </button>
        {a.downloadUrl ? (
          <a href={a.downloadUrl} className={tool} title="Download">
            <Download className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Download</span>
          </a>
        ) : null}
        <button type="button" onClick={() => onDelete(a)} className={cn(tool, "hover:bg-red-500/20 hover:text-red-300")} title="Delete file">
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
        <button type="button" onClick={onClose} className={tool} aria-label="Close" title="Close (Esc)">
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div
        className={cn("relative min-h-0 flex-1", actual ? "overflow-auto" : "flex items-center justify-center overflow-hidden p-4 sm:p-8")}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {a.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={a.path}
            src={a.url}
            alt={a.name}
            onClick={() => setActual((v) => !v)}
            className={cn(
              "select-none shadow-2xl",
              actual ? "m-auto block max-w-none cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in object-contain"
            )}
            // One image pixel per screen pixel: every detail of a Retina screenshot, nothing blurred.
            style={actual && natural ? { width: natural / (window.devicePixelRatio || 1) } : undefined}
            onLoad={(e) => setNatural(e.currentTarget.naturalWidth || null)}
            draggable={false}
          />
        ) : (
          <p className="text-sm text-white/70">This link has expired. Reload the page to view the file.</p>
        )}
        {many ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous"
              className="fixed left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next"
              className="fixed right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
