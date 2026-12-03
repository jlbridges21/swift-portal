"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ChevronDown, Clock, ExternalLink, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = {
  available: boolean;
  canonicalOrigin: string | null;
  keyConfigured: boolean;
  lastSweptAt: string | null;
  lastSubmittedAt: string | null;
  lastStatus: string | null;
  nextAttemptAt: string | null;
  pendingCount: number;
  dirty: boolean;
  urlCount: number;
};

type Tone = "ok" | "wait" | "warn" | "info";

/**
 * Settings → Business Website → Advanced → Search Engine Discovery. Read-only, collapsed, plain
 * language. Only states what the system actually knows: published, sitemap, preferred address,
 * whether participating search engines were notified. Never claims a page is indexed or ranked.
 */
export function SearchDiscoveryPanel({ published, origin }: { published: boolean; origin: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || status || failed) return;
    let cancelled = false;
    fetch("/api/admin/website/discovery", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: Status) => !cancelled && setStatus(j))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [open, status, failed]);

  const preferred = (status?.canonicalOrigin ?? origin).replace(/\/$/, "");
  const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : null);

  let tone: Tone = "info";
  let label = "Not published yet";
  let detail = "Publish your website and ShootPortal prepares it for search engines automatically.";
  if (published && status) {
    if (!status.available) {
      tone = "ok";
      label = "Ready for discovery";
      detail = "Your sitemap and search settings are in place. Automatic search engine notifications will start once they’re enabled for your account.";
    } else if (status.lastStatus === "key_error" || status.lastStatus === "config_error") {
      tone = "warn";
      label = "Configuration issue";
      detail = "Search engines couldn’t confirm your website address. If you recently changed your domain, check its status under Website Address. ShootPortal retries automatically.";
    } else if (status.lastStatus === "retrying" || status.lastStatus === "rate_limited") {
      tone = "wait";
      label = "Temporarily delayed";
      detail = `Notifications will be retried automatically${status.nextAttemptAt ? ` after ${fmt(status.nextAttemptAt)}` : ""}. No action needed.`;
    } else if (status.pendingCount > 0 || status.dirty) {
      tone = "wait";
      label = "Changes pending submission";
      detail = "Recent changes to your public pages will be sent to participating search engines shortly.";
    } else if (status.lastSubmittedAt) {
      tone = "ok";
      label = "Discovery notification sent";
      detail = `Participating search engines were last notified about your updated pages on ${fmt(status.lastSubmittedAt)}.`;
    } else {
      tone = "ok";
      label = "Ready for discovery";
      detail = "Your website is prepared for search engines. Participating search engines are notified automatically when your public pages change.";
    }
  } else if (published && failed) {
    tone = "ok";
    label = "Ready for discovery";
    detail = "Your sitemap and search settings are in place.";
  }

  const Icon = tone === "ok" ? CheckCircle2 : tone === "warn" ? TriangleAlert : tone === "wait" ? Clock : Info;

  return (
    <div className="rounded-lg border border-border">
      <button type="button" onClick={() => setOpen((x) => !x)} className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm font-medium text-heading" aria-expanded={open}>
        <span>
          Search Engine Discovery
          <span className="block text-xs font-normal text-muted">
            ShootPortal automatically prepares your website for search engines and notifies participating search engines when your public pages change.
          </span>
        </span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition", open && "rotate-180")} />
      </button>
      {open ? (
        <div className="space-y-4 border-t border-border px-3 py-3">
          {published && !status && !failed ? (
            <p className="text-xs text-muted">Checking…</p>
          ) : (
            <div className={cn("flex gap-2.5 rounded-lg px-3 py-2.5 text-sm", tone === "warn" ? "bg-amber-50 text-amber-950" : "bg-subtle text-heading")} role="status">
              <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "ok" ? "text-emerald-600" : tone === "warn" ? "text-amber-600" : "text-muted")} aria-hidden />
              <div>
                <p className="font-medium">{label}</p>
                <p className="mt-0.5 text-xs text-muted">{detail}</p>
              </div>
            </div>
          )}
          <dl className="grid gap-x-4 gap-y-2 text-xs sm:grid-cols-[auto_minmax(0,1fr)]">
            <dt className="text-muted">Website</dt>
            <dd className="text-heading">{published ? "Published" : "Not published"}</dd>
            <dt className="text-muted">Preferred address</dt>
            <dd className="break-all text-heading">{preferred.replace(/^https:\/\//, "")}</dd>
            <dt className="text-muted">Sitemap</dt>
            <dd>
              {published ? (
                <a href={`${preferred}/sitemap.xml`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 break-all font-medium text-accent hover:underline">
                  {preferred.replace(/^https:\/\//, "")}/sitemap.xml <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span className="text-muted">Available once published</span>
              )}
            </dd>
            {status?.available ? (
              <>
                <dt className="text-muted">Search engine notifications</dt>
                <dd className="text-heading">{status.keyConfigured ? "Set up automatically" : published ? "Setting up automatically" : "Starts when published"}</dd>
                <dt className="text-muted">Last notification sent</dt>
                <dd className="text-heading">{fmt(status.lastSubmittedAt) ?? "Not yet"}</dd>
                {status.pendingCount ? (
                  <>
                    <dt className="text-muted">Pages waiting to be sent</dt>
                    <dd className="text-heading">{status.pendingCount}</dd>
                  </>
                ) : null}
              </>
            ) : null}
          </dl>
          <p className="text-[11px] leading-relaxed text-muted">
            Your website is automatically prepared for search engine discovery. Search engines independently determine when pages are crawled, indexed, and ranked. Notifications go to
            search engines that take part in IndexNow (such as Bing); Google finds your pages through your sitemap and links. A sent notification doesn’t mean a page has been indexed.
          </p>
        </div>
      ) : null}
    </div>
  );
}
