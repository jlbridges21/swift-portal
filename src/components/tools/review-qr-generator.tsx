"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download, ExternalLink, RotateCcw } from "lucide-react";
import {
  GBP_REVIEW_LINK_HELP,
  PLACE_ID_FINDER,
  askMessage,
  checkPastedLink,
  checkPlaceId,
  mapsListingUrl,
  qrFileName,
  qrLayout,
  qrMatrix,
  qrSvg,
  writeReviewUrl,
} from "@/lib/tools/review-link";
import { useToolState } from "@/components/tools/use-tool-state";
import { Segmented, TextField } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { trackEngagement } from "@/lib/analytics/engagement";
import { cn } from "@/lib/utils";

type Source = "link" | "placeId";
type PlaceLink = "listing" | "writereview";
type ReviewQrState = {
  source: Source;
  pasted: string;
  placeId: string;
  placeLink: PlaceLink;
  businessName: string;
  label: string;
  size: 512 | 1024 | 2048;
};

const DEFAULTS: ReviewQrState = { source: "link", pasted: "", placeId: "", placeLink: "listing", businessName: "", label: "Scan to review us on Google", size: 1024 };

function sanitize(s: ReviewQrState): ReviewQrState {
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
  return {
    source: s.source === "placeId" ? "placeId" : "link",
    pasted: str(s.pasted, 500),
    placeId: str(s.placeId, 400),
    placeLink: s.placeLink === "writereview" ? "writereview" : "listing",
    businessName: str(s.businessName, 80),
    label: str(s.label, 40),
    size: s.size === 512 || s.size === 2048 ? s.size : 1024,
  };
}

const LINK_CLASS = "font-medium text-[#4F46E5] underline underline-offset-2";
const BTN =
  "inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:opacity-40";

function download(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** Draws the same layout as the SVG onto a canvas, at the chosen pixel width. */
function pngDataUrl(text: string, label: string, width: number): string {
  const m = qrMatrix(text);
  const L = qrLayout(m, label);
  const scale = width / L.width;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(L.width * scale);
  canvas.height = Math.round(L.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#000";
  for (let r = 0; r < m.size; r++) {
    for (let c = 0; c < m.size; c++) {
      if (!m.dark(r, c)) continue;
      const x0 = Math.round((c + L.quiet) * scale);
      const y0 = Math.round((r + L.quiet) * scale);
      ctx.fillRect(x0, y0, Math.round((c + L.quiet + 1) * scale) - x0, Math.round((r + L.quiet + 1) * scale) - y0);
    }
  }
  if (L.labelH) {
    ctx.font = `600 ${L.fontSize * scale}px Helvetica, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label.trim(), canvas.width / 2, (L.width + L.labelH * 0.35) * scale, canvas.width * 0.92);
  }
  return canvas.toDataURL("image/png");
}

export function ReviewQrGenerator() {
  const { state: st, setState, reset } = useToolState<ReviewQrState>({ storageKey: "sp:tool:review-qr:v1", defaults: DEFAULTS, sanitize, urlState: false });
  const set = (patch: Partial<ReviewQrState>) => setState((s) => ({ ...s, ...patch }));
  const [copied, setCopied] = useState<"link" | "message" | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const result = useMemo(() => {
    if (st.source === "link") {
      if (!st.pasted.trim()) return { url: null, problem: null, note: null };
      const c = checkPastedLink(st.pasted);
      return c.ok ? { url: c.url, problem: null, note: c.note } : { url: null, problem: c.error, note: null };
    }
    if (!st.placeId.trim()) return { url: null, problem: null, note: null };
    const c = checkPlaceId(st.placeId);
    if (!c.ok) return { url: null, problem: c.error, note: null };
    return { url: st.placeLink === "writereview" ? writeReviewUrl(c.id) : mapsListingUrl(c.id, st.businessName), problem: null, note: c.note };
  }, [st.source, st.pasted, st.placeId, st.placeLink, st.businessName]);

  const url = result.url;
  const svg = useMemo(() => {
    if (!url) return null;
    try {
      return qrSvg(url, st.label);
    } catch {
      return null;
    }
  }, [url, st.label]);

  useEffect(() => {
    if (url) trackEngagement("tool:review-qr:generated");
  }, [url]);

  async function copy(kind: "link" | "message") {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(kind === "link" ? url : askMessage(st.businessName, url));
      setCopied(kind);
      trackEngagement(`tool:review-qr:copy-${kind}`);
    } catch {
      setCopied(null);
    }
  }

  function downloadPng() {
    if (!url) return;
    try {
      download(pngDataUrl(url, st.label, st.size), `${qrFileName(st.businessName)}.png`);
      setError(null);
      trackEngagement("tool:review-qr:download-png");
    } catch {
      setError("Couldn't create the PNG in this browser. Try the SVG instead.");
    }
  }

  function downloadSvg() {
    if (!svg) return;
    const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    download(blobUrl, `${qrFileName(st.businessName)}.svg`);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    trackEngagement("tool:review-qr:download-svg");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="Your review link" hint="Copy it from your Business Profile, or build it from your Place ID.">
          <Segmented<Source>
            label="Start from"
            value={st.source}
            options={[
              { value: "link", label: "Business Profile link" },
              { value: "placeId", label: "Place ID" },
            ]}
            onChange={(source) => set({ source })}
          />
          <div className="mt-4 space-y-4">
            {st.source === "link" ? (
              <>
                <TextField label="Review link from your Business Profile" type="url" value={st.pasted} onChange={(pasted) => set({ pasted })} placeholder="https://g.page/r/…/review" maxLength={500} wide />
                <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-[#475569]">
                  <li>On a computer, open your Business Profile (search your business name on Google while signed in).</li>
                  <li>
                    Select <strong className="text-[#0F172A]">Read Reviews</strong>, then <strong className="text-[#0F172A]">Get more reviews</strong>.
                  </li>
                  <li>
                    Select <strong className="text-[#0F172A]">Copy</strong> and paste the link above.
                  </li>
                </ol>
                <p className="text-xs leading-relaxed text-[#64748B]">
                  Steps from Google&apos;s help page,{" "}
                  <a href={GBP_REVIEW_LINK_HELP} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                    Create a Google link or QR code to request reviews
                  </a>{" "}
                  (checked December 16, 2026). This is the link Google itself gives you, so it&apos;s the safest one to print.
                </p>
              </>
            ) : (
              <>
                <TextField label="Place ID" value={st.placeId} onChange={(placeId) => set({ placeId })} placeholder="ChIJ…" maxLength={400} wide />
                <p className="text-xs leading-relaxed text-[#64748B]">
                  Search your business in Google&apos;s{" "}
                  <a href={PLACE_ID_FINDER} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                    Place ID Finder
                  </a>{" "}
                  and copy the ID it shows.
                </p>
                <TextField label="Business name (as on Google)" value={st.businessName} onChange={(businessName) => set({ businessName })} placeholder="Coastal Light Media" maxLength={80} wide />
                <Segmented<PlaceLink>
                  label="Link type"
                  value={st.placeLink}
                  wide
                  options={[
                    { value: "listing", label: "Open the listing" },
                    { value: "writereview", label: "Open the review box" },
                  ]}
                  onChange={(placeLink) => set({ placeLink })}
                />
                <p className="text-xs leading-relaxed text-[#64748B]">
                  {st.placeLink === "listing"
                    ? "Uses Google's documented Maps URL format. It opens your listing, where people tap Write a review. One extra tap, but the format is documented."
                    : "Uses the widely shared search.google.com/local/writereview format. Google doesn't document it, so open the link on your phone and test it before you print anything."}
                </p>
              </>
            )}
            {result.problem ? (
              <p className="text-sm text-rose-600" role="alert">
                {result.problem}
              </p>
            ) : null}
            {result.note ? <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">{result.note}</p> : null}
          </div>
        </Step>

        <Step n={2} title="Your QR code" hint="Black on white scans best. Add a short line so people know what it's for.">
          <div className="grid gap-4 sm:grid-cols-2">
            {st.source === "link" ? (
              <TextField label="Business name (for the file name and message)" value={st.businessName} onChange={(businessName) => set({ businessName })} maxLength={80} wide />
            ) : null}
            <TextField label="Label under the code" value={st.label} onChange={(label) => set({ label })} maxLength={40} wide />
            <Segmented
              label="PNG size"
              value={String(st.size) as "512" | "1024" | "2048"}
              wide
              options={[
                { value: "512", label: "512 px (screen)" },
                { value: "1024", label: "1024 px" },
                { value: "2048", label: "2048 px (print)" },
              ]}
              onChange={(v) => set({ size: v === "512" ? 512 : v === "2048" ? 2048 : 1024 })}
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#64748B]">Leave the label empty for a code with no text. For signs and banners, the SVG scales to any size.</p>
        </Step>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-4 rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <section aria-labelledby="review-qr-results" className="rounded-2xl bg-[#0B1124] p-5 text-white sm:p-6">
            <h2 id="review-qr-results" className="text-sm font-medium text-slate-300">
              Your review link
            </h2>
            <div aria-live="polite">
              {url ? (
                <p className="mt-2 break-all rounded-xl bg-white/5 px-3 py-2 font-mono text-sm text-slate-100">{url}</p>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {st.source === "link" ? "Paste the link from your Business Profile to make the QR code." : "Paste your Place ID to make the link and QR code."}
                </p>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => copy("link")} disabled={!url} className={BTN}>
                {copied === "link" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied === "link" ? "Copied" : "Copy link"}
              </button>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className={BTN}>
                  <ExternalLink className="h-4 w-4" aria-hidden /> Test it
                </a>
              ) : null}
            </div>

            <div className="mt-5 flex justify-center rounded-2xl bg-white p-4">
              {svg ? (
                <div
                  role="img"
                  aria-label={`QR code that opens ${url}${st.label.trim() ? `, labeled ${st.label.trim()}` : ""}`}
                  className="w-full max-w-[18rem] [&_svg]:h-auto [&_svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: svg }}
                />
              ) : (
                <div className="flex aspect-square w-full max-w-[18rem] items-center justify-center rounded-xl border-2 border-dashed border-[#CBD5E1] text-center text-sm text-[#64748B]">
                  Your QR code appears here
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadPng}
                disabled={!url}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-4 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden /> PNG ({st.size} px)
              </button>
              <button
                type="button"
                onClick={downloadSvg}
                disabled={!svg}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden /> SVG
              </button>
            </div>
            {error ? (
              <p className="mt-3 text-sm text-rose-300" role="alert">
                {error}
              </p>
            ) : null}
            <p className="mt-4 text-xs leading-relaxed text-slate-400">Scan the downloaded code with your own phone before you print a batch.</p>
          </section>

          <div className="rounded-2xl bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#0F172A]">Message to send with it</h2>
              <button type="button" onClick={() => copy("message")} disabled={!url} className={BTN}>
                {copied === "message" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied === "message" ? "Copied" : "Copy"}
              </button>
            </div>
            <p className={cn("mt-3 text-sm leading-relaxed", url ? "text-[#334155]" : "text-[#94A3B8]")}>{askMessage(st.businessName, url ?? "[your review link]")}</p>
            <p className="mt-2 text-xs text-[#64748B]">Asks for an honest review, with nothing offered in return, in line with Google&apos;s review policy.</p>
            <p className="sr-only" aria-live="polite">
              {copied === "link" ? "Link copied to the clipboard." : copied === "message" ? "Message copied to the clipboard." : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#475569]">
            <span>Made in your browser. Nothing is sent to us.</span>
            <button
              type="button"
              onClick={() => {
                reset();
                setError(null);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
