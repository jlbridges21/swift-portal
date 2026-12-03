"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, ExternalLink, Loader2, ScanSearch, Send } from "lucide-react";
import type { IndexNowView, PageView, SeoDashboardData } from "@/lib/google-seo/types";
import { searchConsoleUiUrl } from "@/lib/google-seo/property";
import { Modal } from "@/components/ui/modal";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";
import { ExternalLinkText, Section, StatusPill, copyText, displayUrl, fmtDate, type Tone } from "@/components/admin/sites/seo/ui";

export function InspectButton({ page, onDone, compact = false }: { page: PageView; onDone: (p: PageView) => void; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        try {
          const res = await fetch("/api/seo/inspect", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: page.url }) });
          const j = (await res.json().catch(() => ({}))) as { page?: PageView | null; reused?: boolean; error?: string };
          if (!res.ok) return toast.error(j.error ?? "Couldn’t check this page.");
          if (j.page) onDone(j.page);
          toast.success(j.reused ? "Showing a check from the last hour" : "Index status updated");
        } finally {
          setBusy(false);
        }
      }}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent-subtle disabled:opacity-50"
    >
      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <ScanSearch className="h-3.5 w-3.5" aria-hidden />}
      {compact ? "Check" : "Check index status"}
    </button>
  );
}

/**
 * Google only takes per-page indexing requests inside Search Console (there is no API for regular
 * pages), so this walks the owner through it and records the request when they confirm.
 */
export function RequestIndexingDialog({ page, propertyUrl, onClose, onMarked }: { page: PageView | null; propertyUrl: string | null; onClose: () => void; onMarked: (p: PageView) => void }) {
  const [opened, setOpened] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!page) return null;
  const close = () => {
    setOpened(false);
    onClose();
  };
  const confirm = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/seo/indexing-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "mark", url: page.url }) });
      const j = (await res.json().catch(() => ({}))) as { page?: PageView | null; error?: string };
      if (!res.ok) {
        toast.error(j.error ?? "Couldn’t save the request.");
        return;
      }
      if (j.page) onMarked(j.page);
      toast.success(`Indexing requested for ${page.name}`, { description: "Google usually takes a few days to a few weeks. ShootPortal will re-check this page with Google in about 3 days." });
      close();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      open
      onClose={busy ? () => {} : close}
      title="Request indexing on Google"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={close} disabled={busy} className="min-h-11 sm:min-h-10">
            Cancel
          </Button>
          <Button variant="accent" onClick={confirm} disabled={busy} className="min-h-11 sm:min-h-10">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}
            I requested indexing
          </Button>
        </div>
      }
    >
      <div className="space-y-4 text-sm">
        <div className="rounded-lg border border-border px-3 py-2">
          <p className="font-medium text-heading">{page.name}</p>
          <p className="truncate text-xs text-muted">{displayUrl(page.url)}</p>
        </div>
        <ol className="space-y-3">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-semibold text-accent">1</span>
            <div className="min-w-0 space-y-2">
              <p>
                {page.inspection.resultLink
                  ? "Open this page’s report in Google Search Console. We also copy its address in case you need it."
                  : "Open Google Search Console. We copy this page’s address for you — paste it into the “Inspect any URL” bar at the top and press Enter."}
              </p>
              <a
                href={searchConsoleUiUrl(propertyUrl, page.url, page.inspection.resultLink)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setOpened(true);
                  void copyText(page.url, "Page address copied");
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover"
              >
                Open in Search Console <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-semibold text-accent">2</span>
            <p>When Google finishes checking the page (about a minute), click <strong>Request indexing</strong>.</p>
          </li>
          <li className="flex gap-3">
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${opened ? "bg-accent text-accent-foreground" : "bg-accent-subtle text-accent"}`}>3</span>
            <p>Come back and click <strong>I requested indexing</strong> so ShootPortal marks the page and re-checks it with Google in about 3 days.</p>
          </li>
        </ol>
        <p className="text-xs text-muted">
          Google only accepts indexing requests in Search Console, limits how many you can send each day (roughly 10 per website), and decides whether and when to index a page. For the whole website, ShootPortal keeps your sitemap and IndexNow up to date automatically.
        </p>
      </div>
    </Modal>
  );
}

export function RequestAllButton({ data, pageCount }: { data: SeoDashboardData; pageCount: number }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState(data.requestAll);
  const connected = data.gsc.status === "connected" || data.gsc.status === "limited";
  // The server only sends nextAt while the 24-hour wait is still running.
  const waiting = Boolean(state.nextAt);
  if (!data.website.published) return null;
  const send = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/seo/indexing-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "all" }) });
      const j = (await res.json().catch(() => ({}))) as {
        error?: string;
        nextAt?: string;
        pageCount?: number;
        sitemap?: { status: string; message: string | null };
        indexNow?: "queued" | "unavailable";
        requestAll?: SeoDashboardData["requestAll"];
      };
      if (!res.ok) {
        if (j.nextAt) setState({ lastAt: state.lastAt, nextAt: j.nextAt });
        toast.error(j.error ?? "Couldn’t send your pages. Try again.");
        return;
      }
      if (j.requestAll) setState(j.requestAll);
      const parts = [
        j.sitemap?.status === "submitted" ? "Sitemap resubmitted to Google Search Console." : j.sitemap?.status === "not_connected" ? null : `Google sitemap: ${j.sitemap?.message ?? "not resubmitted"}`,
        j.indexNow === "queued" ? "Bing and other IndexNow engines are notified within about 10 minutes." : null,
      ].filter(Boolean);
      toast.success(j.sitemap?.status === "submitted" ? "Sitemap resubmitted to Google" : "Search engines notified", { description: parts.join(" ") });
      setOpen(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={waiting}
        title={waiting ? `Available again ${fmtDate(state.nextAt, true)}` : undefined}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-subtle disabled:text-muted"
      >
        {waiting ? <Check className="h-4 w-4" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        {waiting ? `Resubmitted ${fmtDate(state.lastAt)} — available again in 24 h` : "Resubmit sitemap & notify search engines"}
      </button>
      <ConfirmDialog open={open} onClose={() => setOpen(false)} onConfirm={send} busy={busy} title="Resubmit your sitemap and notify search engines" confirmLabel="Resubmit and notify">
        <p>ShootPortal already does this automatically when your website changes. Use this only if you’ve made a big change and want to nudge search engines now:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          {connected ? (
            <li>
              <strong>Google:</strong> resubmits your sitemap ({pageCount} pages) in Search Console — Google’s supported way to ask it to crawl many pages at once.
            </li>
          ) : (
            <li>
              <strong>Google:</strong> connect Search Console to resubmit your sitemap to Google as well.
            </li>
          )}
          <li>
            <strong>Bing, Yandex and others:</strong> sends all pages through IndexNow within about 10 minutes.
          </li>
        </ul>
        <p className="text-xs text-muted">Search engines decide whether and when to index each page — usually within days to a few weeks. You can do this once every 24 hours. For one important page, open it under Pages and use Technical details.</p>
      </ConfirmDialog>
    </>
  );
}

function indexNowRow(v: IndexNowView): { value: string; tone: Tone; status: string } {
  const pages = (n: number) => `${n} page${n === 1 ? "" : "s"}`;
  switch (v.state) {
    case "unavailable":
      return { value: "Waiting for a ShootPortal update", tone: "muted", status: "Not available" };
    case "not_live":
      return { value: "Starts when your website is published", tone: "muted", status: "Waiting" };
    case "starting":
      return { value: "Your pages are sent automatically within about an hour", tone: "info", status: "Starting" };
    case "queued":
      return { value: v.pendingCount ? `${pages(v.pendingCount)} waiting to be sent · last sent ${fmtDate(v.lastSubmittedAt)}` : `Checking for changes · last sent ${fmtDate(v.lastSubmittedAt)}`, tone: "info", status: "Sending" };
    case "retrying":
      return { value: "Busy right now — ShootPortal retries automatically", tone: "warn", status: "Retrying" };
    case "problem":
      return { value: "Search engines couldn’t confirm your website key — ShootPortal retries automatically", tone: "issue", status: "Needs attention" };
    default:
      return { value: `Last sent ${fmtDate(v.lastSubmittedAt)} · ${pages(v.urlCount)} tracked`, tone: "good", status: "Active" };
  }
}

export function DiscoverySection({ data, title = "Search engine discovery", description = "How search engines find your pages." }: { data: SeoDashboardData; title?: string; description?: string }) {
  const w = data.website;
  const g = data.gsc;
  const rows: { label: string; value: React.ReactNode; tone: Tone; status: string }[] = [
    { label: "Website address", value: w.origin ? <ExternalLinkText href={`${w.origin}/`}>{displayUrl(w.origin)}</ExternalLinkText> : "Not available", tone: w.published ? "good" : "warn", status: w.published ? "Live" : "Not published" },
    { label: "Sitemap", value: w.sitemapUrl ? <ExternalLinkText href={w.sitemapUrl}>{displayUrl(w.sitemapUrl)}</ExternalLinkText> : "Available once published", tone: w.sitemapUrl ? "good" : "muted", status: w.sitemapUrl ? "Automatic" : "—" },
    { label: "Search crawlers (robots.txt)", value: w.robotsUrl ? <ExternalLinkText href={w.robotsUrl}>{displayUrl(w.robotsUrl)}</ExternalLinkText> : "Available once published", tone: w.robotsUrl ? "good" : "muted", status: w.robotsUrl ? "Allowed" : "—" },
    {
      label: "Sitemap submitted to Google",
      value: g.sitemap.status === "submitted" ? `Submitted ${fmtDate(g.sitemap.submittedAt)}` : g.status === "connected" || g.status === "limited" ? "Not yet" : "Connect Search Console",
      tone: g.sitemap.status === "submitted" ? "good" : g.sitemap.status === "failed" || g.sitemap.status === "invalid" || g.sitemap.status === "unavailable" ? "issue" : "muted",
      status: g.sitemap.status === "submitted" ? "Submitted" : g.sitemap.status === "none" ? "—" : "Needs attention",
    },
    {
      label: "Google ownership",
      value: g.status === "connected" || g.status === "limited" ? (g.verification.status === "verified" ? `Verified by ShootPortal ${fmtDate(g.verification.verifiedAt)}` : "Verified in your Google account") : "Connect Search Console",
      tone: g.status === "connected" || g.status === "limited" ? "good" : g.verification.status === "failed" ? "issue" : "muted",
      status: g.status === "connected" || g.status === "limited" ? "Verified" : g.verification.status === "failed" ? "Needs attention" : "—",
    },
    { label: "IndexNow (Bing, Yandex and others)", ...indexNowRow(data.indexNow) },
  ];
  return (
    <Section id="discovery" title={title} description={description}>
      <dl className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
            <dt className="text-sm text-muted">{r.label}</dt>
            <dd className="flex min-w-0 items-center gap-2 text-sm">
              <span className="min-w-0 truncate">{r.value}</span>
              <StatusPill tone={r.tone}>{r.status}</StatusPill>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted">
        Google Search Console shows real Google data and is where your sitemap is submitted. IndexNow is automatic: whenever your website changes, ShootPortal notifies Bing and other participating engines (Google doesn’t use IndexNow). Neither guarantees indexing.
      </p>
    </Section>
  );
}
