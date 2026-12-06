"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CheckCircle2, ExternalLink, Loader2, LogOut, MoreHorizontal, RefreshCw, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Modal } from "@/components/ui/modal";
import { reasonText } from "@/lib/google-seo/advice";
import type { SeoDashboardData } from "@/lib/google-seo/types";
import { CopyButton, displayUrl, ExternalLinkText, fmtDate, Notice, relTime, Section, StatusPill, type Tone } from "@/components/admin/sites/seo/ui";

export const CONNECT_HREF = "/api/integrations/google-search-console/start";

const STATUS_META: Record<string, { label: string; tone: Tone }> = {
  unavailable: { label: "Not available yet", tone: "muted" },
  disconnected: { label: "Not connected", tone: "muted" },
  authorized: { label: "Setting up", tone: "info" },
  property_required: { label: "Setup needed", tone: "warn" },
  verification_pending: { label: "Verifying", tone: "info" },
  verification_failed: { label: "Verification failed", tone: "issue" },
  connected: { label: "Connected", tone: "good" },
  limited: { label: "Connected · limited permission", tone: "warn" },
  review_required: { label: "Review needed", tone: "warn" },
  needs_reconnect: { label: "Reconnect required", tone: "issue" },
};

export function gscStatusMeta(status: string) {
  return STATUS_META[status] ?? STATUS_META.disconnected!;
}

export async function postGsc(body: Record<string, unknown>): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  const res = await fetch("/api/seo/search-console", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, data };
}

type Candidate = { siteUrl: string; type: "url_prefix" | "domain"; permissionLevel: string; readable: boolean; writable: boolean; label: string };

const PERMISSION_LABEL: Record<string, string> = { siteOwner: "Owner", siteFullUser: "Full user", siteRestrictedUser: "Restricted user", siteUnverifiedUser: "Not verified" };

export function SearchConsolePanel({ data, compact = false }: { data: SeoDashboardData; compact?: boolean }) {
  const router = useRouter();
  const g = data.gsc;
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const [picker, setPicker] = useState<Candidate[] | null>(null);
  const [manual, setManual] = useState<{ token: string | null } | null>(null);
  const meta = gscStatusMeta(g.status);
  const working = g.status === "authorized" || g.status === "verification_pending";

  // While Google setup runs in the background, poll status and refresh when it settles.
  useEffect(() => {
    if (!working) return;
    let n = 0;
    const t = setInterval(async () => {
      n++;
      const res = await fetch("/api/seo/search-console", { cache: "no-store" }).catch(() => null);
      const j = (await res?.json().catch(() => null)) as { status?: string } | null;
      if ((j?.status && j.status !== g.status) || n > 30) {
        clearInterval(t);
        router.refresh();
      }
    }, 3000);
    return () => clearInterval(t);
  }, [working, g.status, router]);

  const act = useCallback(
    async (action: string, extra: Record<string, unknown> = {}, success?: string) => {
      setBusy(action);
      try {
        const { ok, data: d } = await postGsc({ action, ...extra });
        if (!ok) {
          toast.error(typeof d.error === "string" ? d.error : "Something went wrong.");
          return null;
        }
        if (typeof d.message === "string" && d.message && d.status !== "connected") toast.message(d.message);
        else if (success) toast.success(success);
        router.refresh();
        return d;
      } finally {
        setBusy(null);
      }
    },
    [router]
  );

  const openPicker = async () => {
    setBusy("list_properties");
    const { ok, data: d } = await postGsc({ action: "list_properties" });
    setBusy(null);
    if (!ok) return toast.error(typeof d.error === "string" ? d.error : "Couldn’t load your properties.");
    setPicker((d.properties as Candidate[]) ?? []);
  };

  const openManual = async () => {
    const res = await fetch("/api/seo/search-console", { cache: "no-store" });
    const j = (await res.json().catch(() => ({}))) as { verification?: { token?: string | null } };
    setManual({ token: j.verification?.token ?? null });
  };

  const body = (() => {
    if (g.status === "unavailable") {
      return (
        <Notice tone="muted" title="Google Search Console isn’t available on ShootPortal yet">
          Everything else on this page works without it. When it’s ready, you’ll be able to connect in one click.
        </Notice>
      );
    }
    if (g.status === "disconnected") {
      return (
        <div className="grid gap-5 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="text-sm text-foreground">Connect your Google account to see how customers discover your website, monitor Google indexing, and track which pages bring search traffic.</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {["Your website is verified with Google automatically where possible", "Your sitemap is submitted for you, and resubmitted whenever your pages change", "Search data updates daily — no setup to maintain"].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-subtle/60 p-4">
            {data.website.published ? (
              <>
                <a href={CONNECT_HREF} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">
                  <Search className="h-4 w-4" aria-hidden /> Connect Google Search Console
                </a>
                <p className="mt-2 text-xs text-muted">You’ll sign in with Google and approve read access to Search Console plus permission to verify your website. You can disconnect anytime.</p>
              </>
            ) : (
              <p className="text-sm text-muted">Publish your Business Website first — Google needs a live site to connect.</p>
            )}
          </div>
        </div>
      );
    }
    if (working) {
      return (
        <div className="flex items-start gap-3 text-sm">
          <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-accent" aria-hidden />
          <div>
            <p className="font-medium text-heading">{g.status === "verification_pending" ? "Verifying your website with Google…" : "Connected to Google — setting up your website…"}</p>
            <p className="mt-0.5 text-muted">We’re finding or creating your Search Console property, verifying ownership and submitting your sitemap. This usually takes under a minute.</p>
          </div>
        </div>
      );
    }
    if (g.status === "needs_reconnect") {
      return (
        <Notice tone="issue" title="Google access expired or was removed" action={<a href={CONNECT_HREF} className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">Reconnect Google</a>}>
          Search data stopped updating. Reconnecting keeps your setup; nothing on your website changes.
        </Notice>
      );
    }
    if (g.status === "verification_failed" || g.status === "property_required") {
      const reason = g.status === "verification_failed" ? g.verification.error : g.statusReason;
      return (
        <div className="space-y-3">
          <Notice tone={g.status === "verification_failed" ? "issue" : "warn"} title={g.status === "verification_failed" ? "Google couldn’t verify your website yet" : "One more step to finish setup"}>
            {reasonText(reason) || "Choose the Search Console property for your website, or verify it automatically."}
          </Notice>
          <div className="flex flex-wrap gap-2">
            {data.website.verificationSupported && reason !== "missing_verify_permission" ? (
              <Button size="sm" variant="accent" disabled={busy !== null} onClick={() => act("verify", {}, "Website verified")}>
                {busy === "verify" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ShieldCheck className="h-4 w-4" aria-hidden />} Retry verification
              </Button>
            ) : null}
            {reason === "missing_verify_permission" ? (
              <a href={CONNECT_HREF} className="inline-flex h-8 items-center rounded-md bg-accent px-3 text-xs font-semibold text-accent-foreground hover:bg-accent-hover">Reconnect and allow verification</a>
            ) : null}
            <Button size="sm" variant="outline" disabled={busy !== null} onClick={openPicker}>
              {busy === "list_properties" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Use an existing property
            </Button>
            {g.status === "verification_failed" ? (
              <Button size="sm" variant="outline" onClick={openManual}>Verify manually</Button>
            ) : null}
            <a href={g.searchConsoleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium hover:bg-accent-subtle">
              Open Search Console <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
          {!data.website.verificationSupported && data.website.verificationBlockedReason ? (
            <p className="text-xs text-muted">{reasonText(data.website.verificationBlockedReason)} Connecting your own domain lets ShootPortal verify it for you.</p>
          ) : null}
        </div>
      );
    }
    if (g.status === "review_required") {
      return (
        <div className="space-y-3">
          <Notice tone="warn" title={g.statusReason === "property_access_lost" ? "Your Google account lost access to the connected property" : "Your website address changed"}>
            {g.statusReason === "property_access_lost"
              ? "Search data is paused. Choose a property you can access, or reconnect with the account that owns it."
              : `Search data from ${displayUrl(g.siteOrigin)} is paused so it isn’t mixed with your new address, ${displayUrl(data.website.origin)}. Set up Search Console for the new address — your old property stays in your Google account.`}
          </Notice>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="accent" disabled={busy !== null} onClick={() => act("setup", {}, "Search Console updated")}>
              {busy === "setup" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Set up {displayUrl(data.website.origin)}
            </Button>
            <Button size="sm" variant="outline" disabled={busy !== null} onClick={openPicker}>Choose property</Button>
          </div>
        </div>
      );
    }
    // connected / limited
    const info = g.sitemap.info as { lastDownloaded?: string | null; isPending?: boolean | null; errors?: number; warnings?: number; submittedUrls?: number | null } | null;
    return (
      <div className="space-y-4">
        {g.status === "limited" ? (
          <Notice tone="warn" title="Limited permission">
            Your Google account can view this property but can’t submit sitemaps. Ask the property owner for Full access, or reconnect with an owner account.
          </Notice>
        ) : null}
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted">Google account</dt>
            <dd className="mt-0.5 font-medium text-heading">{g.email ?? "Connected"}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Search Console property</dt>
            <dd className="mt-0.5 break-all font-medium text-heading">
              {g.property?.type === "domain" ? `${g.property.siteUrl.replace("sc-domain:", "")} (Domain)` : displayUrl(g.property?.siteUrl)}
              {g.property?.permission ? <span className="ml-1.5 text-xs font-normal text-muted">· {PERMISSION_LABEL[g.property.permission] ?? g.property.permission}</span> : null}
            </dd>
            {g.property?.type === "domain" ? <p className="mt-0.5 text-xs text-muted">Reports are limited to pages on {displayUrl(g.siteOrigin)}.</p> : null}
          </div>
          <div>
            <dt className="text-xs text-muted">Ownership</dt>
            <dd className="mt-0.5 font-medium text-heading">{g.verification.status === "verified" ? `Verified by ShootPortal ${fmtDate(g.verification.verifiedAt)}` : "Verified in your Google account"}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Sitemap</dt>
            <dd className="mt-0.5 font-medium text-heading">
              {g.sitemap.status === "submitted" ? `Submitted ${fmtDate(g.sitemap.submittedAt)}` : g.sitemap.status === "none" ? "Not submitted yet" : "Needs attention"}
            </dd>
            {g.sitemap.status === "submitted" && info ? (
              <p className="mt-0.5 text-xs text-muted">
                {info.isPending ? "Google hasn’t read it yet." : info.lastDownloaded ? `Google last read it ${fmtDate(info.lastDownloaded)}.` : null}
                {info.submittedUrls ? ` ${info.submittedUrls} pages listed.` : null}
                {info.errors ? ` ${info.errors} error(s) reported.` : null}
              </p>
            ) : g.sitemap.error ? (
              <p className="mt-0.5 text-xs text-red-600">{g.sitemap.error.length > 30 ? g.sitemap.error : reasonText(g.sitemap.error)}</p>
            ) : null}
          </div>
          <div>
            <dt className="text-xs text-muted">Search data</dt>
            <dd className="mt-0.5 font-medium text-heading">
              {g.sync.syncing ? "Updating now…" : g.sync.lastSyncAt ? `Updated ${relTime(g.sync.lastSyncAt)}` : "First update pending"}
            </dd>
            <p className="mt-0.5 text-xs text-muted">{g.sync.latestDataDate ? `Google’s latest complete day: ${fmtDate(g.sync.latestDataDate)}` : "Google’s data usually lags 2–3 days."}</p>
          </div>
        </dl>
        {!compact ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
            <Button size="sm" variant="outline" disabled={busy !== null || Boolean(g.sync.refreshAvailableAt) || g.sync.syncing} onClick={() => act("refresh", {}, "Search data refreshed")}>
              {busy === "refresh" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <RefreshCw className="h-4 w-4" aria-hidden />} Refresh data
            </Button>
            <details className="relative">
              <summary className="inline-flex h-8 cursor-pointer list-none items-center gap-1 rounded-md border border-border px-3 text-xs font-medium hover:bg-subtle [&::-webkit-details-marker]:hidden">
                <MoreHorizontal className="h-4 w-4" aria-hidden /> More
              </summary>
              <div role="menu" className="absolute left-0 z-20 mt-1 w-56 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg">
                {g.status === "connected" ? (
                  <button role="menuitem" type="button" disabled={busy !== null} onClick={() => act("sitemap", {}, "Sitemap submitted")} className="block w-full px-3 py-2 text-left text-sm hover:bg-subtle disabled:opacity-50">
                    {g.sitemap.status === "submitted" ? "Resubmit sitemap" : "Submit sitemap"}
                  </button>
                ) : null}
                <button role="menuitem" type="button" disabled={busy !== null} onClick={openPicker} className="block w-full px-3 py-2 text-left text-sm hover:bg-subtle disabled:opacity-50">
                  Change property
                </button>
                <a role="menuitem" href={CONNECT_HREF} className="block px-3 py-2 text-sm hover:bg-subtle">Change Google account</a>
                <a role="menuitem" href={g.searchConsoleUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 text-sm hover:bg-subtle">
                  Open Search Console <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <button role="menuitem" type="button" onClick={() => setConfirmDisconnect(true)} className="flex w-full items-center gap-1.5 border-t border-border px-3 py-2 text-left text-sm text-red-600 hover:bg-subtle">
                  <LogOut className="h-4 w-4" aria-hidden /> Disconnect
                </button>
              </div>
            </details>
          </div>
        ) : null}
        {g.sync.refreshAvailableAt ? <p className="text-xs text-muted">You can refresh again {fmtDate(g.sync.refreshAvailableAt, true)}.</p> : null}
      </div>
    );
  })();

  return (
    <Section
      id="search-console"
      title="Google Search Console"
      description={compact ? undefined : "Real Google search data for your website."}
      actions={<StatusPill tone={meta.tone}>{meta.label}</StatusPill>}
    >
      {body}
      {g.status !== "disconnected" && g.status !== "unavailable" && g.status !== "connected" && g.status !== "limited" && !compact ? (
        <div className="mt-4 border-t border-border pt-3">
          <button type="button" onClick={() => setConfirmDisconnect(true)} className="text-xs font-medium text-muted hover:text-red-600">
            Disconnect Google Search Console
          </button>
        </div>
      ) : null}

      <ConfirmDialog
        open={confirmDisconnect}
        onClose={() => setConfirmDisconnect(false)}
        busy={busy === "disconnect"}
        destructive
        confirmLabel="Disconnect"
        title="Disconnect Google Search Console?"
        onConfirm={async () => {
          await act("disconnect", {}, "Search Console disconnected");
          setConfirmDisconnect(false);
        }}
      >
        <p className="text-sm text-muted">
          ShootPortal stops syncing, deletes its copy of your Google search data and removes its access{g.sharedClient ? "" : " (revoked with Google)"}. Your Search Console property, your website’s verification tag, Business Profile details, website and Service Areas stay as they are.
        </p>
        {g.sharedClient ? <p className="mt-2 text-xs text-muted">To fully remove ShootPortal’s Google access, also visit your Google Account → Security → Third-party connections.</p> : null}
      </ConfirmDialog>

      <Modal open={picker !== null} onClose={() => setPicker(null)} title="Choose a Search Console property">
        <div className="space-y-3">
          <p className="text-sm text-muted">Only properties that cover {displayUrl(data.website.origin)} are shown.</p>
          {picker && picker.length === 0 ? (
            <Notice tone="muted">
              This Google account has no property for your website yet.{" "}
              {data.website.verificationSupported ? "Use “Retry verification” to let ShootPortal create and verify one." : "Add one in Search Console, then come back."}
            </Notice>
          ) : null}
          <ul className="space-y-2">
            {(picker ?? []).map((c) => (
              <li key={c.siteUrl} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-heading">{c.label}</p>
                  <p className="text-xs text-muted">
                    {c.type === "domain" ? "Domain property · filtered to your website" : "URL-prefix property"} · {PERMISSION_LABEL[c.permissionLevel] ?? c.permissionLevel}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={g.property?.siteUrl === c.siteUrl ? "outline" : "accent"}
                  disabled={!c.readable || busy !== null || g.property?.siteUrl === c.siteUrl}
                  onClick={async () => {
                    await act("select_property", { siteUrl: c.siteUrl }, "Property connected");
                    setPicker(null);
                  }}
                >
                  {g.property?.siteUrl === c.siteUrl ? "Current" : c.readable ? "Use this" : "No access"}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </Modal>

      <Modal open={manual !== null} onClose={() => setManual(null)} title="Verify your website manually">
        <div className="space-y-4 text-sm">
          <p className="text-muted">
            ShootPortal already publishes Google’s verification tag on your homepage. If automatic verification keeps failing, open Search Console, add <strong className="text-heading">{displayUrl(data.website.origin)}</strong> as a <strong className="text-heading">URL prefix</strong> property and choose the <strong className="text-heading">HTML tag</strong> method.
          </p>
          {manual?.token ? (
            <div className="rounded-lg border border-border bg-subtle p-3">
              <p className="text-xs text-muted">Google’s verification code for your site</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <code className="min-w-0 break-all text-xs text-heading">{manual.token}</code>
                <CopyButton text={manual.token} />
              </div>
            </div>
          ) : null}
          <ol className="list-decimal space-y-1 pl-5 text-muted">
            <li>Open Search Console and add the property.</li>
            <li>If Google shows the same code as above, click Verify — the tag is already live.</li>
            <li>Come back here and choose “Use an existing property”.</li>
          </ol>
          <p className="text-xs text-muted">
            Prefer DNS? Choose a <em>Domain</em> property in Search Console and add the TXT record Google gives you at your domain registrar. ShootPortal never changes your DNS.
          </p>
          <div className="flex flex-wrap gap-2">
            <ExternalLinkText href="https://search.google.com/search-console/welcome">Open Search Console</ExternalLinkText>
            <span className="text-muted">·</span>
            <ExternalLinkText href="https://support.google.com/webmasters/answer/9008080">Google’s verification help</ExternalLinkText>
          </div>
        </div>
      </Modal>
    </Section>
  );
}
