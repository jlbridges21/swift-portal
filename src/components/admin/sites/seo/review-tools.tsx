"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, ExternalLink, Pencil, QrCode, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CopyButton, displayUrl, Notice } from "@/components/admin/sites/seo/ui";
import { GBP_LINKS } from "@/lib/google-business-profile/wizard";

export const REVIEW_REQUEST_COPY =
  "Thank you for working with us! If you have a moment, we’d appreciate your honest feedback about your experience. You can leave a review here:";

export async function patchProfile(body: Record<string, unknown>): Promise<{ ok: boolean; error?: string; field?: string }> {
  const res = await fetch("/api/seo/business-profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = (await res.json().catch(() => ({}))) as { error?: string; field?: string };
  return { ok: res.ok, error: j.error, field: j.field };
}

function download(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * QR code for the saved review link, drawn locally (open-source `qrcode` library — no third-party
 * QR service, no tracking redirect). The code encodes exactly the saved Google URL.
 */
function ReviewQr({ url, businessName }: { url: string; businessName: string }) {
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 2, width: 320, color: { dark: "#111111", light: "#ffffff" } })
      .then((d) => alive && setPreview(d))
      .catch(() => alive && setPreview(null));
    return () => {
      alive = false;
    };
  }, [url]);
  const slug = (businessName || "business").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "business";
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
      <div className="rounded-xl border border-border bg-white p-2 shadow-sm">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="QR code for your Google review link" width={160} height={160} className="h-40 w-40" />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center text-muted">
            <QrCode className="h-8 w-8" aria-hidden />
          </div>
        )}
      </div>
      <div className="min-w-0 space-y-2 text-sm">
        <p className="text-muted">Print it on business cards, leave-behinds, delivery emails or invoices. Scanning opens your Google review page directly.</p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={async () => {
              try {
                const png = await QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 4, width: 2048, color: { dark: "#000000", light: "#ffffff" } });
                download(png, `${slug}-google-review-qr.png`);
              } catch {
                toast.error("Couldn’t create the PNG.");
              }
            }}
          >
            <Download className="h-4 w-4" aria-hidden /> PNG (print quality)
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={async () => {
              try {
                const svg = await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 4, color: { dark: "#000000", light: "#ffffff" } });
                const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
                download(blobUrl, `${slug}-google-review-qr.svg`);
                setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
              } catch {
                toast.error("Couldn’t create the SVG.");
              }
            }}
          >
            <Download className="h-4 w-4" aria-hidden /> SVG
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ReviewLinkTools({ reviewUrl, businessName, onSaved }: { reviewUrl: string | null; businessName: string; onSaved: () => void }) {
  const [editing, setEditing] = useState(!reviewUrl);
  const [value, setValue] = useState(reviewUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValue(reviewUrl ?? "");
    setEditing(!reviewUrl);
  }, [reviewUrl]);

  const save = async (next: string | null) => {
    setSaving(true);
    setError(null);
    const r = await patchProfile({ reviewUrl: next });
    setSaving(false);
    if (!r.ok) {
      setError(r.error ?? "Couldn’t save.");
      return;
    }
    toast.success(next ? "Review link saved" : "Review link removed");
    onSaved();
  };

  if (editing || !reviewUrl) {
    return (
      <div className="space-y-3">
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            void save(value.trim() || null);
          }}
        >
          <label className="sr-only" htmlFor="gbp-review-url">Google review link</label>
          <Input id="gbp-review-url" value={value} onChange={(e) => setValue(e.target.value)} placeholder="https://g.page/r/…/review" inputMode="url" autoComplete="off" aria-invalid={Boolean(error)} />
          <div className="flex gap-2">
            <Button type="submit" variant="accent" disabled={saving || !value.trim()}>Save</Button>
            {reviewUrl ? <Button type="button" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button> : null}
          </div>
        </form>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <p className="text-xs text-muted">
          Find it in your Business Profile on a computer: open your profile on Google, choose <strong>Read reviews</strong> → <strong>Get more reviews</strong>, then copy the link.{" "}
          <a href={GBP_LINKS.reviews} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google’s help</a>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-subtle/50 px-3 py-2">
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-heading" title={reviewUrl}>{displayUrl(reviewUrl)}</span>
        <CopyButton text={reviewUrl} label="Copy link" copiedLabel="Link copied" />
        <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent-subtle">
          <ExternalLink className="h-3.5 w-3.5" aria-hidden /> Open
        </a>
        <button type="button" onClick={() => setEditing(true)} className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs text-muted hover:text-heading" aria-label="Edit review link">
          <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
        </button>
        <button type="button" onClick={() => void save(null)} disabled={saving} className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs text-muted hover:text-red-600" aria-label="Remove review link">
          <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove
        </button>
      </div>
      <ReviewQr url={reviewUrl} businessName={businessName} />
      <div className="rounded-lg border border-border p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Message you can send</p>
          <CopyButton text={`${REVIEW_REQUEST_COPY} ${reviewUrl}`} label="Copy message" />
        </div>
        <p className="mt-2 text-sm text-foreground">
          {REVIEW_REQUEST_COPY} <span className="break-all text-accent">{reviewUrl}</span>
        </p>
      </div>
      <Notice tone="muted">Ask every client the same way — Google doesn’t allow offering rewards for reviews or only asking happy customers.</Notice>
    </div>
  );
}
