"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Building2, ExternalLink, Link2, Loader2, LogOut, MapPin, MoreHorizontal, RefreshCw, Repeat, Search, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GbpView } from "@/lib/google-seo/types";
import type { GbpProfileView, GbpTarget, LocationChoice, MediaView, ReviewsView } from "@/lib/google-business-profile/types";
import { buildSyncRows, evaluateChecklist, gbpRecommendations } from "@/lib/google-business-profile/model";
import { GbpPanel, manualStateLabel } from "@/components/admin/sites/seo/gbp-panel";
import { GbpWizard } from "@/components/admin/sites/seo/gbp-wizard";
import { ReviewLinkTools } from "@/components/admin/sites/seo/review-tools";
import { Disclosure, Notice, Section, StatusPill, displayUrl, relTime } from "@/components/admin/sites/seo/ui";
import { GbpModal, SectionTabs, gbpFetch } from "@/components/admin/sites/seo/gbp/shared";
import { ChecklistPanel, GbpOverview } from "@/components/admin/sites/seo/gbp/gbp-overview";
import { GbpInfo } from "@/components/admin/sites/seo/gbp/gbp-info";
import { GbpReviews } from "@/components/admin/sites/seo/gbp/gbp-reviews";
import { GbpMedia } from "@/components/admin/sites/seo/gbp/gbp-media";
import { GbpPerformance } from "@/components/admin/sites/seo/gbp/gbp-performance";
import { cn } from "@/lib/utils";

export const GBP_CONNECT_HREF = "/api/integrations/google-business-profile/start";

type SectionKey = "overview" | "info" | "reviews" | "media" | "performance";

const OAUTH_ERRORS: Record<string, string> = {
  cancelled: "Google sign-in was cancelled. Nothing was changed.",
  insufficient_scopes: "Business Profile access wasn’t granted. Try again and leave the Business Profile permission ticked.",
  invalid_state: "That sign-in link expired. Please try connecting again.",
  exchange_failed: "Google didn’t complete the sign-in. Please try again.",
  no_refresh_token: "Google didn’t grant ongoing access. Remove ShootPortal from your Google Account’s third-party access, then connect again.",
};

export function BusinessProfileTab({
  gbp,
  oauthResult,
  initialSection,
  onSectionUsed,
}: {
  gbp: GbpView;
  oauthResult?: { result: "connected" | "error"; reason: string | null } | null;
  initialSection?: string | null;
  onSectionUsed?: () => void;
}) {
  const router = useRouter();
  const c = gbp.manage.connection;
  const [wizardAt, setWizardAt] = useState<number | null>(null);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    if (!oauthResult) return;
    if (oauthResult.result === "connected") toast.success("Google connected — choose your Business Profile");
    else toast.error(OAUTH_ERRORS[oauthResult.reason ?? ""] ?? "Google Business Profile couldn’t be connected.");
    const url = new URL(window.location.href);
    url.searchParams.delete("gbp");
    url.searchParams.delete("reason");
    window.history.replaceState(null, "", url.toString());
  }, [oauthResult]);

  if (c.status === "connected" || c.status === "api_unavailable") return <ConnectedProfile gbp={gbp} initialSection={initialSection} onSectionUsed={onSectionUsed} />;

  const openManual = () => {
    setManualOpen(true);
    setTimeout(() => document.getElementById("gbp-manual")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <div className="space-y-5">
      {c.status === "setup_required" ? (
        <Notice tone="warn" title="Connected Business Profile management needs a database update">
          Apply migration v148 (supabase/migration-v148-google-business-profile-api.sql). The setup guide below keeps working.
        </Notice>
      ) : null}
      {c.status === "needs_reconnect" ? (
        <Notice
          tone="warn"
          title="Reconnect Google to keep managing your Business Profile"
          action={
            <a href={GBP_CONNECT_HREF} className="inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-medium text-accent-foreground hover:opacity-90">
              Reconnect Google
            </a>
          }
        >
          Google access expired or was removed. Your profile on Google hasn’t changed.
        </Notice>
      ) : null}

      {c.status === "authorized" ? (
        <>
          <ConnectSteps step={2} />
          <LocationPicker gbp={gbp} />
        </>
      ) : (
        <ConnectHero configured={c.configured} onNew={() => setWizardAt(0)} onManual={openManual} />
      )}

      <SavedLinks gbp={gbp} onEdit={() => setWizardAt(7)} />

      <Section id="reviews" title="Collect more reviews" description="Make it easy for clients to share their honest feedback.">
        <ReviewLinkTools reviewUrl={gbp.reviewUrl} businessName={gbp.prepared.name} onSaved={() => router.refresh()} />
      </Section>

      <div id="gbp-manual" className="scroll-mt-4">
        <Disclosure
          key={manualOpen ? "open" : "closed"}
          defaultOpen={manualOpen}
          title="Manual setup guide"
          description={manualStateLabel(gbp)}
        >
          <GbpPanel gbp={gbp} openWizardAt={wizardAt} onWizardOpened={() => setWizardAt(null)} embedded />
        </Disclosure>
      </div>
      {wizardAt !== null && !manualOpen ? <GbpWizard gbp={gbp} open startStep={wizardAt} onClose={() => (setWizardAt(null), router.refresh())} onChanged={() => router.refresh()} /> : null}
    </div>
  );
}

function ConnectSteps({ step }: { step: 1 | 2 | 3 }) {
  const steps = ["Connect Google", "Select your profile", "Review your information"];
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm" aria-label="Connection steps">
      {steps.map((label, i) => {
        const n = i + 1;
        const state = n < step ? "done" : n === step ? "current" : "todo";
        return (
          <li key={label} className="flex items-center gap-2" aria-current={state === "current" ? "step" : undefined}>
            <span className={cn("flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold", state === "done" ? "bg-emerald-600 text-white" : state === "current" ? "bg-accent text-accent-foreground" : "bg-subtle text-muted")}>
              {state === "done" ? "✓" : n}
            </span>
            <span className={state === "todo" ? "text-muted" : "font-medium text-heading"}>{label}</span>
            {n < steps.length ? <span className="hidden h-px w-6 bg-border sm:block" aria-hidden /> : null}
          </li>
        );
      })}
    </ol>
  );
}

function ConnectHero({ configured, onNew, onManual }: { configured: boolean; onNew: () => void; onManual: () => void }) {
  return (
    <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-accent-subtle via-card to-card p-5 ring-1 ring-inset ring-border sm:p-7" aria-labelledby="gbp-hero">
      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-accent shadow-sm ring-1 ring-border">
            <MapPin className="h-5 w-5" aria-hidden />
          </span>
          <h2 id="gbp-hero" className="mt-4 text-xl font-semibold tracking-tight text-heading">Manage your Google Business Profile</h2>
          <p className="mt-1.5 max-w-xl text-sm text-muted">
            {configured
              ? "Connect your Google Business Profile to manage your business information, respond to reviews, showcase your latest work, and monitor your visibility on Google."
              : "Connected Google Business Profile management is not available yet. You can continue managing your profile on Google or use ShootPortal’s setup guide."}
          </p>
          {configured ? (
            <div className="mt-4">
              <ConnectSteps step={1} />
            </div>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          {configured ? (
            <a href={GBP_CONNECT_HREF} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm hover:opacity-90">
              <Link2 className="h-4 w-4" aria-hidden /> Connect with Google
            </a>
          ) : (
            <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm hover:opacity-90">
              Open Business Profile on Google <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={onNew} className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-subtle">
              Set up a new profile
            </button>
            <button type="button" onClick={onManual} className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-subtle">
              Manual setup guide
            </button>
          </div>
          {configured ? <p className="text-center text-xs text-muted">Separate from Calendar and Search Console. Nothing changes on Google without your approval.</p> : null}
        </div>
      </div>
    </section>
  );
}

function SavedLinks({ gbp, onEdit }: { gbp: GbpView; onEdit: () => void }) {
  if (!gbp.profileUrl) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl px-4 py-3 ring-1 ring-inset ring-border">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted">Your profile (linked by you)</p>
        <p className="truncate text-sm font-medium text-heading" title={gbp.profileUrl}>{displayUrl(gbp.profileUrl)}</p>
      </div>
      <a href={gbp.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
        View profile <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </a>
      <button type="button" onClick={onEdit} className="text-xs font-medium text-muted hover:text-heading">
        Edit links
      </button>
    </div>
  );
}

function LocationPicker({ gbp }: { gbp: GbpView }) {
  const router = useRouter();
  const [choices, setChoices] = useState<LocationChoice[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<LocationChoice | null>(null);
  const [busy, setBusy] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);

  const load = useCallback(async (refresh = false) => {
    setError(null);
    setErrorCode(null);
    const r = await gbpFetch<{ choices: LocationChoice[]; email: string | null }>(`/api/seo/gbp?section=locations${refresh ? "&refresh=1" : ""}`);
    if (r.ok) setChoices(r.data.choices);
    else {
      setError(r.error);
      setErrorCode(r.code ?? null);
    }
  }, []);

  const disconnect = async () => {
    setBusy(true);
    const r = await gbpFetch<{ revoked: boolean }>("/api/seo/gbp", { method: "POST", body: { action: "disconnect" } });
    setBusy(false);
    setConfirmDisconnect(false);
    if (!r.ok) return toast.error(r.error);
    toast.success(r.data.revoked ? "Google account disconnected" : "Disconnected — also remove ShootPortal at myaccount.google.com/permissions if it’s still listed");
    router.refresh();
  };
  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    const list = choices ?? [];
    const sorted = [...list].sort((a, b) => b.matchHints.length - a.matchHints.length || a.title.localeCompare(b.title));
    return t ? sorted.filter((c) => `${c.title} ${c.place ?? ""} ${c.website ?? ""} ${c.accountLabel}`.toLowerCase().includes(t)) : sorted;
  }, [choices, q]);

  const confirm = async () => {
    if (!picked) return;
    setBusy(true);
    const r = await gbpFetch("/api/seo/gbp", { method: "POST", body: { action: "select", accountName: picked.accountName, locationName: picked.name } });
    setBusy(false);
    if (!r.ok) {
      toast.error(r.error);
      return;
    }
    toast.success(`Connected to “${picked.title}”`);
    setPicked(null);
    router.refresh();
  };

  return (
    <Section
      id="gbp-pick"
      title="Choose your Business Profile"
      description={`Google account connected${gbp.manage.connection.email ? ` (${gbp.manage.connection.email})` : ""}. Pick the profile for ${gbp.prepared.name || "this business"}.`}
      actions={
        <>
          <Button variant="outline" size="sm" onClick={() => void load(true)}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Reload
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirmDisconnect(true)}>
            <LogOut className="h-3.5 w-3.5" aria-hidden /> Disconnect
          </Button>
        </>
      }
    >
      {error ? (
        errorCode === "api_not_approved" || errorCode === "api_disabled" ? (
          <Notice tone="warn" title="Google hasn’t enabled Business Profile access for ShootPortal yet">
            Your Google account is connected. Your profiles will appear here as soon as Google finishes approving ShootPortal — use Reload then. Nothing on Google has changed.
          </Notice>
        ) : (
          <Notice tone="issue" title="Couldn’t load your profiles">{error}</Notice>
        )
      ) : choices === null ? (
        <div className="flex items-center gap-2 py-6 text-sm text-muted">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading the profiles this Google account manages…
        </div>
      ) : choices.length === 0 ? (
        <Notice tone="warn" title="No Business Profiles found for this Google account">
          Sign in with the Google account that owns or manages your profile, or create one with the guided setup below.{" "}
          <a href={GBP_CONNECT_HREF} className="font-medium text-accent hover:underline">
            Use a different Google account
          </a>
        </Notice>
      ) : (
        <div className="space-y-3">
          {choices.length > 4 ? (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search profiles by name, city or website" className="pl-9" aria-label="Search profiles" />
            </div>
          ) : null}
          <ul className="grid gap-2 md:grid-cols-2">
            {filtered.map((c) => (
              <li key={c.name}>
                <button type="button" onClick={() => setPicked(c)} className="flex w-full items-start gap-3 rounded-xl border border-border p-3 text-left transition-colors hover:border-accent/50 hover:bg-accent-subtle/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-subtle text-muted">
                    <Building2 className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-heading">{c.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted">
                      {c.serviceAreaBusiness ? "Service-area business" : c.place ?? "Location"} · {c.primaryCategory ?? "No category"}
                    </span>
                    {c.website ? <span className="block truncate text-xs text-muted">{displayUrl(c.website)}</span> : null}
                    <span className="mt-1.5 flex flex-wrap gap-1">
                      {c.verified === true ? <StatusPill tone="good">Verified</StatusPill> : c.verified === false ? <StatusPill tone="warn">Not verified</StatusPill> : null}
                      {c.matchHints.map((h) => (
                        <StatusPill key={h} tone="accent" dot={false}>
                          {h}
                        </StatusPill>
                      ))}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted">ShootPortal never picks a profile for you — similar names aren’t always the same business.</p>
        </div>
      )}
      {picked ? (
        <GbpModal
          title="Connect this profile?"
          eyebrow="Google Business Profile"
          onClose={() => setPicked(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setPicked(null)} disabled={busy}>
                Cancel
              </Button>
              <Button variant="accent" onClick={() => void confirm()} disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Connect profile
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-sm">
            <div className="rounded-xl border border-border p-4">
              <p className="text-base font-semibold text-heading">{picked.title}</p>
              <p className="text-muted">{picked.serviceAreaBusiness ? "Service-area business (address hidden on Google)" : picked.place ?? ""}</p>
              {picked.website ? <p className="text-muted">{displayUrl(picked.website)}</p> : null}
              <p className="mt-1 text-xs text-muted">
                {picked.accountLabel} · {picked.name}
              </p>
            </div>
            <p className="text-muted">
              ShootPortal will read this profile’s information, reviews, photos, posts and performance. Nothing on Google changes until you approve a specific update.
            </p>
          </div>
        </GbpModal>
      ) : null}
      {confirmDisconnect ? (
        <GbpModal
          title="Disconnect Google?"
          onClose={() => setConfirmDisconnect(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setConfirmDisconnect(false)} disabled={busy}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => void disconnect()} disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Disconnect
              </Button>
            </>
          }
        >
          <p className="text-sm text-foreground">
            ShootPortal will remove its access to {gbp.manage.connection.email ?? "this Google account"} and forget it. Nothing on Google changes, and Google Calendar and Search Console stay connected. You can connect again anytime, with the same or a different Google account.
          </p>
        </GbpModal>
      ) : null}
    </Section>
  );
}

function ConnectedProfile({ gbp, initialSection, onSectionUsed }: { gbp: GbpView; initialSection?: string | null; onSectionUsed?: () => void }) {
  const router = useRouter();
  const m = gbp.manage;
  const c = m.connection;
  const [section, setSection] = useState<SectionKey>(() => {
    const s0 = initialSection === "profile" ? "info" : initialSection;
    return (["overview", "info", "reviews", "media", "performance"].includes(s0 ?? "") ? s0 : "overview") as SectionKey;
  });
  useEffect(() => {
    if (initialSection) onSectionUsed?.();
  }, [initialSection, onSectionUsed]);
  const [profile, setProfile] = useState<GbpProfileView | null>(m.profile);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [media, setMedia] = useState<MediaView | null>(null);
  const [reviews, setReviews] = useState<ReviewsView | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => setProfile(m.profile), [m.profile]);

  const loadProfile = useCallback(async (mode: "auto" | "manual") => {
    setLoadingProfile(true);
    setProfileError(null);
    const r = mode === "manual" ? await gbpFetch<{ profile: GbpProfileView | null }>("/api/seo/gbp", { method: "POST", body: { action: "refresh" } }) : await gbpFetch<{ profile: GbpProfileView | null }>("/api/seo/gbp?section=profile");
    setLoadingProfile(false);
    if (r.ok) {
      setProfile(r.data.profile);
      if (mode === "manual") {
        setMedia(null);
        setReviews(null);
        toast.success("Refreshed from Google");
      }
    } else setProfileError(r.error);
  }, []);

  // First open: use the cached copy, refresh it when missing or stale.
  useEffect(() => {
    if (!m.profile || m.profileStale) void loadProfile("auto");
  }, [m.profile, m.profileStale, loadProfile]);

  const sync = useMemo(() => (profile ? buildSyncRows(m.sp, profile) : []), [profile, m.sp]);
  const checklist = useMemo(() => evaluateChecklist({ profile, sp: m.sp, media: media ? { business: media.business } : null, manual: gbp.wizard.checklist }), [profile, m.sp, media, gbp.wizard.checklist]);
  const unanswered = reviews ? reviews.reviews.filter((r) => !r.reply).length : m.reviewsSummary?.unanswered ?? null;
  const recs = useMemo(
    () =>
      profile
        ? gbpRecommendations({
            profile,
            sync,
            unansweredReviews: unanswered,
            photoSuggestion: m.photoSuggestion,
            businessPhotoCount: media ? media.business.filter((x) => x.category !== "PROFILE" && x.category !== "LOGO").length : null,
          })
        : [],
    [profile, sync, unanswered, m.photoSuggestion, media]
  );

  const go = (t: GbpTarget) => {
    const [sec, detail] = t.split(":") as [string, string | undefined];
    if (sec === "info" || sec === "verify") setSection("info");
    else if (sec === "photos") setSection("media");
    else if (sec === "reviews") setSection("reviews");
    else if (sec === "posts") setSection("media");
    setFocus(t === "verify" ? "verify" : detail ? `${sec}:${detail}` : null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const disconnect = async () => {
    setBusy(true);
    const r = await gbpFetch<{ revoked: boolean }>("/api/seo/gbp", { method: "POST", body: { action: "disconnect" } });
    setBusy(false);
    setConfirmDisconnect(false);
    if (!r.ok) toast.error(r.error);
    else {
      toast.success(r.data.revoked ? "Business Profile disconnected" : "Disconnected — also remove ShootPortal at myaccount.google.com/permissions if it’s still listed");
      router.refresh();
    }
  };

  const title = profile?.title || c.location?.title || "Your Business Profile";
  const v = profile?.verification;

  return (
    <div className="space-y-5">
      {c.status === "api_unavailable" ? (
        <Notice tone="warn" title="Google isn’t accepting Business Profile requests from ShootPortal right now">
          {c.statusReason === "api_not_approved" ? "Google hasn’t finished approving ShootPortal’s Business Profile access." : "The Business Profile API is turned off for ShootPortal."} Your profile on Google hasn’t changed. Try Refresh later.
        </Notice>
      ) : null}

      {/* Connected profile header */}
      <section className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
          <div className="flex min-w-0 gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent">
              <MapPin className="h-6 w-6" aria-hidden />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-heading">{title}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <StatusPill tone="good">Connected</StatusPill>
                {v ? <StatusPill tone={v.state === "verified" ? "good" : v.state === "unknown" || v.state === "waiting" ? "muted" : "warn"}>{v.label}</StatusPill> : null}
                {profile?.openStatus && profile.openStatus !== "OPEN" ? <StatusPill tone="warn">{profile.openStatus === "CLOSED_TEMPORARILY" ? "Temporarily closed" : "Permanently closed"}</StatusPill> : null}
                {profile?.hasPendingEdits ? <StatusPill tone="info">Edits awaiting Google review</StatusPill> : null}
              </div>
              <p className="mt-1.5 text-xs text-muted" suppressHydrationWarning>
                {c.email ? `${c.email} · ` : ""}
                {loadingProfile ? "Refreshing from Google…" : profile ? `Updated from Google ${relTime(profile.fetchedAt)}` : "Not loaded yet"}
              </p>
            </div>
          </div>
          <div className="relative self-start">
            <Button variant="outline" size="sm" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-haspopup="menu" aria-label="Profile actions">
              <MoreHorizontal className="h-4 w-4" aria-hidden /> <span className="sm:hidden">Actions</span>
            </Button>
            {menu ? (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setMenu(false)} aria-hidden />
                <div role="menu" className="absolute left-0 z-30 mt-1 w-60 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg sm:left-auto sm:right-0" onKeyDown={(e) => e.key === "Escape" && setMenu(false)}>
                  <button role="menuitem" type="button" disabled={loadingProfile || Boolean(c.refreshAvailableAt)} onClick={() => (setMenu(false), void loadProfile("manual"))} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-subtle disabled:opacity-50">
                    <RefreshCw className="h-4 w-4 text-muted" aria-hidden /> {c.refreshAvailableAt ? "Refreshed recently" : "Refresh profile"}
                  </button>
                  {profile?.mapsUri ? (
                    <a role="menuitem" href={profile.mapsUri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-subtle">
                      <ExternalLink className="h-4 w-4 text-muted" aria-hidden /> View on Google
                    </a>
                  ) : null}
                  <a role="menuitem" href={GBP_CONNECT_HREF} className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-subtle">
                    <Repeat className="h-4 w-4 text-muted" aria-hidden /> Change profile
                  </a>
                  <a role="menuitem" href={GBP_CONNECT_HREF} className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-subtle">
                    <Link2 className="h-4 w-4 text-muted" aria-hidden /> Reconnect Google account
                  </a>
                  <button role="menuitem" type="button" onClick={() => (setMenu(false), setConfirmDisconnect(true))} className="flex w-full items-center gap-2 border-t border-border px-3 py-2 text-left text-sm text-red-600 hover:bg-subtle">
                    <LogOut className="h-4 w-4" aria-hidden /> Disconnect
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
        <div className="border-t border-border px-3 py-2 sm:px-4">
          <SectionTabs
            label="Business Profile sections"
            value={section}
            onChange={(k) => (setSection(k), setFocus(null))}
            tabs={[
              { key: "overview", label: "Overview", badge: recs.filter((r) => r.kind === "issue").length || null },
              { key: "info", label: "Profile", badge: sync.filter((r) => !r.match).length || null },
              { key: "reviews", label: "Reviews", badge: unanswered || null },
              { key: "media", label: "Photos & Posts" },
              { key: "performance", label: "Performance" },
            ]}
          />
        </div>
      </section>

      {profileError ? (
        <Notice tone="issue" title="Couldn’t refresh from Google" action={<Button size="sm" variant="outline" onClick={() => void loadProfile("auto")}>Try again</Button>}>
          {profileError}
        </Notice>
      ) : null}
      {!profile && loadingProfile ? (
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-8 text-sm text-muted">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading your profile from Google…
        </div>
      ) : null}

      {section === "overview" ? <GbpOverview gbp={gbp} profile={profile} recs={recs} sync={sync} reviews={reviews} onGo={go} /> : null}
      {section === "info" && profile ? <GbpInfo gbp={gbp} profile={profile} sync={sync} focus={focus} onProfile={setProfile} onFocusDone={() => setFocus(null)} /> : null}
      {section === "info" ? <ChecklistPanel gbp={gbp} checklist={checklist} onGo={go} /> : null}
      {section === "reviews" ? <GbpReviews gbp={gbp} reviews={reviews} onReviews={setReviews} profileTitle={title} initialFilter={focus === "reviews:unanswered" ? "unanswered" : null} reviewUrl={gbp.reviewUrl ?? profile?.newReviewUri ?? null} /> : null}
      {section === "media" ? <GbpMedia gbp={gbp} profileTitle={title} media={media} onMedia={setMedia} focus={focus} /> : null}
      {section === "performance" ? <GbpPerformance /> : null}

      {confirmDisconnect ? (
        <GbpModal
          title="Disconnect Google Business Profile?"
          onClose={() => setConfirmDisconnect(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setConfirmDisconnect(false)} disabled={busy}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => void disconnect()} disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Disconnect
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-sm text-foreground">
            <p>ShootPortal will stop managing “{title}”, remove its Google access and delete the Google information it stored temporarily.</p>
            <div className="rounded-lg bg-subtle p-3 text-xs text-muted">
              <p className="flex items-center gap-1.5 font-semibold text-heading">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden /> What stays the same
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>Your profile, reviews and photos on Google — nothing is deleted there.</li>
                <li>Your website, portfolio, Service Areas, testimonials and saved review link.</li>
                <li>Google Calendar and Search Console connections.</li>
              </ul>
            </div>
          </div>
        </GbpModal>
      ) : null}
    </div>
  );
}
