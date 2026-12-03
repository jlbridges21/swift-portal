"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Circle, MapPin } from "lucide-react";
import type { SeoDashboardData } from "@/lib/google-seo/types";
import { SearchConsolePanel } from "@/components/admin/sites/seo/gsc-panel";
import { DiscoverySection, RequestAllButton } from "@/components/admin/sites/seo/indexing";
import { ONBOARDING_DISMISS_ID, websiteHealth } from "@/components/admin/sites/seo/overview-tab";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";
import { Disclosure, Drawer, ExternalLinkText, StatusPill, displayUrl, relTime } from "@/components/admin/sites/seo/ui";
import { cn } from "@/lib/utils";

export type SettingsSection = "accounts" | "health" | "advanced" | "setup" | "privacy";

const GBP_LABEL: Record<string, { label: string; tone: "good" | "info" | "warn" | "issue" | "muted" }> = {
  unavailable: { label: "Coming soon", tone: "muted" },
  setup_required: { label: "Not available yet", tone: "muted" },
  disconnected: { label: "Not connected", tone: "muted" },
  authorized: { label: "Choose a profile", tone: "info" },
  connected: { label: "Connected", tone: "good" },
  needs_reconnect: { label: "Reconnect required", tone: "issue" },
  api_unavailable: { label: "Waiting on Google", tone: "warn" },
};

export function VisibilitySettings({
  open,
  onClose,
  data,
  section,
  dismissed,
  onDismissed,
  onGbp,
}: {
  open: boolean;
  onClose: () => void;
  data: SeoDashboardData;
  section: SettingsSection | null;
  dismissed: Set<string>;
  onDismissed: (id: string, on: boolean) => void;
  onGbp: () => void;
}) {
  const router = useRouter();
  useEffect(() => {
    if (!open || !section) return;
    const t = setTimeout(() => document.getElementById(`vs-${section}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => clearTimeout(t);
  }, [open, section]);

  const conn = data.gbp.manage.connection;
  const gbpMeta = GBP_LABEL[conn.status] ?? GBP_LABEL.disconnected!;
  const health = websiteHealth(data);
  const items = data.checklist;
  const doneCount = items.filter((i) => i.done).length;
  const onboardingHidden = dismissed.has(ONBOARDING_DISMISS_ID);

  const reopenGuide = async () => {
    onDismissed(ONBOARDING_DISMISS_ID, false);
    const r = await patchProfile({ undismiss: ONBOARDING_DISMISS_ID });
    if (!r.ok) toast.error("Couldn’t save that.");
    else {
      toast.success("Setup guide is back on Overview");
      onClose();
      router.refresh();
    }
  };

  return (
    <Drawer open={open} onClose={onClose} width="lg" title="Visibility settings" subtitle="Connections, website health and technical details">
      <div className="space-y-8">
        <section id="vs-accounts" aria-labelledby="vs-accounts-h" className="scroll-mt-4 space-y-3">
          <h3 id="vs-accounts-h" className="text-sm font-semibold uppercase tracking-wide text-muted">Connected accounts</h3>
          <SearchConsolePanel data={data} />
          <div className="flex flex-wrap items-center gap-3 rounded-xl px-4 py-3.5 ring-1 ring-inset ring-border">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <MapPin className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-heading">Google Business Profile</p>
              <p className="truncate text-xs text-muted">
                {conn.location?.title ?? (data.gbp.profileUrl ? "Profile link saved" : "Not linked")}
                {conn.email ? ` · ${conn.email}` : ""}
                {conn.lastRefreshAt ? ` · updated ${relTime(conn.lastRefreshAt)}` : ""}
              </p>
            </div>
            <StatusPill tone={gbpMeta.tone}>{gbpMeta.label}</StatusPill>
            <button type="button" onClick={onGbp} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Manage <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </section>

        <section id="vs-health" aria-labelledby="vs-health-h" className="scroll-mt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="vs-health-h" className="text-sm font-semibold uppercase tracking-wide text-muted">Website health</h3>
            <StatusPill tone={health.tone}>{health.label}</StatusPill>
          </div>
          <DiscoverySection data={data} title="Checks" description="ShootPortal keeps these working automatically." />
        </section>

        <section id="vs-advanced" className="scroll-mt-4">
          <Disclosure title="Advanced technical settings" description="Canonical address, sitemap, IndexNow and manual resubmission">
            <div className="space-y-4 text-sm">
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="text-xs text-muted">Canonical website address</dt>
                  <dd className="mt-0.5 break-all text-heading">{data.website.origin ? displayUrl(data.website.origin) : "Available once published"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-muted">Search Console property</dt>
                  <dd className="mt-0.5 break-all text-heading">{data.gsc.property ? data.gsc.property.siteUrl.replace("sc-domain:", "") : "Not connected"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-muted">XML sitemap</dt>
                  <dd className="mt-0.5 break-all">{data.website.sitemapUrl ? <ExternalLinkText href={data.website.sitemapUrl}>{displayUrl(data.website.sitemapUrl)}</ExternalLinkText> : "—"}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-muted">robots.txt</dt>
                  <dd className="mt-0.5 break-all">{data.website.robotsUrl ? <ExternalLinkText href={data.website.robotsUrl}>{displayUrl(data.website.robotsUrl)}</ExternalLinkText> : "—"}</dd>
                </div>
              </dl>
              <div className="rounded-lg bg-subtle/60 p-3">
                <p className="font-medium text-heading">Resubmit sitemap and notify search engines</p>
                <p className="mt-1 text-xs text-muted">
                  Usually unnecessary — ShootPortal does this automatically. It resubmits your sitemap in Google Search Console and sends your pages to Bing and other IndexNow engines. Neither guarantees indexing. Once every 24 hours.
                </p>
                <div className="mt-3">
                  <RequestAllButton data={data} pageCount={data.pages.filter((p) => p.inSitemap).length} />
                </div>
              </div>
              <p className="text-xs text-muted">Google Search Console is Google’s own data and where your sitemap goes. IndexNow notifies Bing, Yandex and others whenever your website changes — Google doesn’t use IndexNow.</p>
            </div>
          </Disclosure>
        </section>

        <section id="vs-setup" aria-labelledby="vs-setup-h" className="scroll-mt-4">
          <Disclosure title="Setup guide" description={`${doneCount} of ${items.length} readiness checks complete`} defaultOpen={section === "setup"}>
            <ul className="divide-y divide-border">
              {items.map((i) => (
                <li key={i.key} className="flex items-start gap-3 py-2.5">
                  {i.done ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-label="Not done" />}
                  <div className="min-w-0 flex-1">
                    <p className={cn("text-sm", i.done ? "text-foreground" : "font-medium text-heading")}>
                      {i.label}
                      {i.optional ? <span className="ml-1.5 text-xs font-normal text-muted">Optional</span> : null}
                    </p>
                    <p className="text-xs text-muted">{i.done ? (i.source === "user" ? "Confirmed by you" : i.source === "saved" ? "Saved by you" : "Checked by ShootPortal") : i.hint}</p>
                  </div>
                  {!i.done && i.action?.href ? (
                    <Link href={i.action.href} onClick={onClose} className="shrink-0 text-xs font-medium text-accent hover:underline">
                      {i.action.label}
                    </Link>
                  ) : !i.done && i.action?.target ? (
                    <button
                      type="button"
                      onClick={() => (i.action!.target === "gsc" ? document.getElementById("vs-accounts")?.scrollIntoView({ behavior: "smooth" }) : onGbp())}
                      className="shrink-0 text-xs font-medium text-accent hover:underline"
                    >
                      {i.action.label}
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
            {onboardingHidden ? (
              <button type="button" onClick={() => void reopenGuide()} className="mt-3 text-sm font-medium text-accent hover:underline">
                Show “Get your business discovered” on Overview again
              </button>
            ) : null}
            <p className="mt-3 text-xs text-muted">Readiness, not rankings — Google decides what to show in search results.</p>
          </Disclosure>
        </section>

        <section id="vs-privacy" className="scroll-mt-4">
          <Disclosure title="Privacy & Google data" description="What ShootPortal does with your Google connections">
            <ul className="space-y-2 text-sm text-muted">
              <li>• Search Console: reads search reports and URL Inspection results for your website only. Site Verification is used only to verify your own website; Search Console permission adds its property and submits its sitemap.</li>
              <li>• Business Profile: if you connect it, ShootPortal reads your profile, reviews, photos, posts and performance to show them here, and changes Google only when you approve a specific update.</li>
              <li>• Nothing is shared with other businesses, sold, used for advertising or used to train AI. Google access tokens are stored encrypted.</li>
              <li>• Cached Search Console reports are kept up to 35 days; Business Profile content up to 30 days. Disconnecting deletes ShootPortal’s copy and its access — each connection disconnects on its own.</li>
            </ul>
            <p className="mt-3 text-xs text-muted">
              You can also remove access anytime at <ExternalLinkText href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</ExternalLinkText>. Read our <ExternalLinkText href="/privacy">privacy policy</ExternalLinkText>.
            </p>
          </Disclosure>
        </section>
      </div>
    </Drawer>
  );
}
