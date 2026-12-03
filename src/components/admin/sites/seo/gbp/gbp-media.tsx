"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { AlertCircle, Check, CheckCircle2, ExternalLink, ImagePlus, Loader2, Megaphone, RefreshCw, Search, Trash2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GbpView } from "@/lib/google-seo/types";
import type { GoogleMediaView, MediaView, PhotoCandidate, PostView, PostableProject } from "@/lib/google-business-profile/types";
import { CTA_TYPES, POST_KINDS, genericPostText, projectPostText } from "@/lib/google-business-profile/templates";
import { Notice, Section, StatusPill } from "@/components/admin/sites/seo/ui";
import { ApprovalBox, Fresh, GbpModal, SectionTabs, gbpFetch, newApprovalKey } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

const CATEGORY_LABEL: Record<string, string> = {
  ADDITIONAL: "Photo",
  COVER: "Cover",
  PROFILE: "Logo",
  LOGO: "Logo",
  AT_WORK: "At work",
  EXTERIOR: "Exterior",
  INTERIOR: "Interior",
  TEAMS: "Team",
  CUSTOMER: "Customer",
};

const UPLOAD_CATEGORIES = [
  { key: "ADDITIONAL", label: "Photos (recommended)" },
  { key: "AT_WORK", label: "At work" },
  { key: "EXTERIOR", label: "Exterior" },
  { key: "INTERIOR", label: "Interior" },
  { key: "COVER", label: "Cover photo (first photo only)" },
];

export function GbpMedia({ gbp, profileTitle, media, onMedia, focus }: { gbp: GbpView; profileTitle: string; media: MediaView | null; onMedia: (m: MediaView | null) => void; focus: string | null }) {
  const [tab, setTab] = useState<"business" | "customer">("business");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [picker, setPicker] = useState<null | { preselect: string[]; project: string | null }>(null);
  const [logo, setLogo] = useState(false);
  const [removing, setRemoving] = useState<GoogleMediaView | null>(null);

  const load = useCallback(
    async (refresh = false) => {
      setLoading(true);
      setError(null);
      const r = await gbpFetch<{ media: MediaView }>(`/api/seo/gbp/media${refresh ? "?refresh=1" : ""}`);
      setLoading(false);
      if (r.ok) onMedia(r.data.media);
      else setError(r.error);
    },
    [onMedia]
  );
  useEffect(() => {
    if (!media) void load();
  }, [media, load]);

  // Deep links: recommendation "Add portfolio photos", project shortcut (?gbpProject=…), logo.
  useEffect(() => {
    const projectParam = typeof window !== "undefined" ? new URL(window.location.href).searchParams.get("gbpProject") : null;
    if (projectParam && /^[0-9a-f-]{36}$/i.test(projectParam)) {
      setPicker({ preselect: [], project: projectParam });
      const u = new URL(window.location.href);
      u.searchParams.delete("gbpProject");
      window.history.replaceState(null, "", u.toString());
    } else if (focus === "photos:add") setPicker({ preselect: gbp.manage.photoSuggestion?.mediaIds ?? [], project: gbp.manage.photoSuggestion?.projectId ?? null });
    else if (focus === "photos:logo") setLogo(true);
  }, [focus, gbp.manage.photoSuggestion]);

  const list = media ? (tab === "business" ? media.business : media.customer) : [];

  return (
    <div className="space-y-5">
      <Section
        title="Photos on Google"
        description="Photos you add appear on your profile in Search and Maps. Google may take a little while to show new photos."
        actions={
          <>
            {media ? <Fresh at={media.fetchedAt} /> : null}
            <Button variant="outline" size="sm" onClick={() => void load(true)} disabled={loading}>
              <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} aria-hidden /> Refresh
            </Button>
          </>
        }
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionTabs
            label="Photo source"
            value={tab}
            onChange={setTab}
            tabs={[
              { key: "business", label: "From you", badge: media?.business.length ?? null },
              { key: "customer", label: "From customers", badge: media?.customer.length ?? null },
            ]}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => setLogo(true)}>
              Use ShootPortal logo
            </Button>
            <Button variant="accent" size="sm" onClick={() => setPicker({ preselect: [], project: null })}>
              <ImagePlus className="h-4 w-4" aria-hidden /> Add Photos From Portfolio
            </Button>
          </div>
        </div>
        {error ? (
          <Notice tone="issue" title="Couldn’t load photos">{error}</Notice>
        ) : !media ? (
          <div className="flex items-center gap-2 py-6 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading photos from Google…
          </div>
        ) : list.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {list.map((m) => (
              <li key={m.key} className="group relative overflow-hidden rounded-lg border border-border bg-subtle">
                {m.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.thumbnailUrl} alt="" className="aspect-square w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <div className="aspect-square w-full" />
                )}
                <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                  <span className="truncate text-[11px] text-muted">
                    {CATEGORY_LABEL[m.category] ?? "Photo"}
                    {m.customer && m.attribution ? ` · ${m.attribution}` : ""}
                  </span>
                  {!m.customer ? (
                    <button type="button" onClick={() => setRemoving(m)} className="rounded p-0.5 text-muted opacity-70 hover:text-red-600 group-hover:opacity-100" aria-label="Remove this photo from Google">
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  ) : (
                    <UserRound className="h-3.5 w-3.5 text-muted" aria-label="Uploaded by a customer" />
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-center text-sm text-muted">{tab === "business" ? "No photos from your business yet. Add some of your best portfolio work." : "No customer photos yet."}</p>
        )}
        {tab === "customer" && media?.customer.length ? <p className="mt-3 text-xs text-muted">Customer photos belong to the people who posted them. ShootPortal shows them with their attribution and can’t change or remove them.</p> : null}
      </Section>

      <PostsSection profileTitle={profileTitle} businessName={gbp.prepared.name} hasWebsite={Boolean(gbp.prepared.website)} />

      {picker ? <PhotoPicker profileTitle={profileTitle} preselect={picker.preselect} project={picker.project} onClose={() => setPicker(null)} onDone={() => (setPicker(null), onMedia(null))} /> : null}
      {logo ? <LogoDialog profileTitle={profileTitle} logoUrl={gbp.prepared.logoUrl} onClose={() => setLogo(false)} onDone={() => (setLogo(false), onMedia(null))} /> : null}
      {removing ? <RemovePhoto item={removing} profileTitle={profileTitle} onClose={() => setRemoving(null)} onDone={() => (setRemoving(null), onMedia(null))} /> : null}
    </div>
  );
}

// ── Portfolio photo picker → approval → per-photo upload progress ───────────

type UploadState = "queued" | "uploading" | "published" | "already" | "failed";

function PhotoPicker({ profileTitle, preselect, project, onClose, onDone }: { profileTitle: string; preselect: string[]; project: string | null; onClose: () => void; onDone: () => void }) {
  const [cands, setCands] = useState<PhotoCandidate[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [projectFilter, setProjectFilter] = useState<string | null>(project);
  const [selected, setSelected] = useState<string[]>(preselect);
  const [category, setCategory] = useState("ADDITIONAL");
  const [step, setStep] = useState<"pick" | "approve" | "upload">("pick");
  const [progress, setProgress] = useState<Record<string, { state: UploadState; error?: string }>>({});
  const batch = useRef(newApprovalKey().slice(0, 20));

  useEffect(() => {
    void gbpFetch<{ candidates: PhotoCandidate[] }>("/api/seo/gbp/media?section=candidates").then((r) => (r.ok ? setCands(r.data.candidates) : setError(r.error)));
  }, []);

  const projects = useMemo(() => {
    const m = new Map<string, { id: string; title: string; place: string | null; date: string; count: number }>();
    for (const c of cands ?? []) {
      const p = m.get(c.projectId) ?? { id: c.projectId, title: c.projectTitle, place: c.place, date: c.publishedAt, count: 0 };
      p.count++;
      m.set(c.projectId, p);
    }
    return [...m.values()];
  }, [cands]);

  const visible = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (cands ?? []).filter((c) => (!projectFilter || c.projectId === projectFilter) && (!t || `${c.projectTitle} ${c.place ?? ""}`.toLowerCase().includes(t)));
  }, [cands, q, projectFilter]);

  const byId = useMemo(() => new Map((cands ?? []).map((c) => [c.mediaId, c])), [cands]);
  const chosen = selected.map((id) => byId.get(id)).filter((c): c is PhotoCandidate => Boolean(c));
  const max = category === "COVER" ? 1 : 10;

  const toggle = (c: PhotoCandidate) => {
    if (c.publishedToGoogle === "published" || c.problem) return;
    setSelected((s) => (s.includes(c.mediaId) ? s.filter((x) => x !== c.mediaId) : s.length >= max ? s : [...s, c.mediaId]));
  };

  const upload = async (consentText: string, only?: string[]) => {
    setStep("upload");
    const ids = only ?? chosen.map((c) => c.mediaId);
    setProgress((p) => ({ ...p, ...Object.fromEntries(ids.map((id) => [id, { state: "queued" as UploadState }])) }));
    if (only) batch.current = newApprovalKey().slice(0, 20);
    for (const id of ids) {
      const c = byId.get(id)!;
      setProgress((p) => ({ ...p, [id]: { state: "uploading" } }));
      const r = await gbpFetch<{ status: "published" | "already_published" }>("/api/seo/gbp/media", {
        method: "POST",
        body: { action: "publish", mediaId: id, projectId: c.projectId, category: category === "COVER" && id !== ids[0] ? "ADDITIONAL" : category, consentText, batchKey: batch.current },
      });
      setProgress((p) => ({ ...p, [id]: r.ok ? { state: r.data.status === "already_published" ? "already" : "published" } : { state: "failed", error: r.error } }));
      if (!r.ok && (r.code === "budget" || r.code === "needs_reconnect" || r.code === "api_not_approved" || r.code === "api_disabled")) {
        // Stop the batch: the rest would fail the same way.
        setProgress((p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v.state === "queued" ? { state: "failed" as UploadState, error: r.error } : v])));
        break;
      }
    }
  };
  const lastConsent = useRef("");

  const done = Object.values(progress).filter((p) => p.state === "published" || p.state === "already").length;
  const failed = Object.entries(progress).filter(([, p]) => p.state === "failed");
  const running = Object.values(progress).some((p) => p.state === "uploading" || p.state === "queued");

  return (
    <GbpModal title={step === "upload" ? "Publishing to Google" : "Add photos from your portfolio"} eyebrow="Google Business Profile" onClose={running ? () => undefined : step === "upload" ? onDone : onClose} wide>
      {step === "pick" ? (
        error ? (
          <Notice tone="issue">{error}</Notice>
        ) : !cands ? (
          <div className="flex items-center gap-2 py-6 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading your portfolio…
          </div>
        ) : !cands.length ? (
          <Notice tone="muted" title="No public portfolio photos yet">
            Only photos you’ve published in your website portfolio can be shared to Google. Add a delivered project to your portfolio in Sites → Portfolio first.
          </Notice>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects or cities" className="h-9 pl-9" aria-label="Search projects" />
              </div>
              <select value={category} onChange={(e) => (setCategory(e.target.value), e.target.value === "COVER" && setSelected((s) => s.slice(0, 1)))} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" aria-label="Photo type on Google">
                {UPLOAD_CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
              <button type="button" onClick={() => setProjectFilter(null)} className={cn("shrink-0 rounded-full border px-3 py-1 text-xs font-medium", !projectFilter ? "border-accent bg-accent-subtle text-accent" : "border-border hover:bg-subtle")}>
                All projects
              </button>
              {projects.map((p) => (
                <button key={p.id} type="button" onClick={() => setProjectFilter(p.id)} className={cn("shrink-0 rounded-full border px-3 py-1 text-xs font-medium", projectFilter === p.id ? "border-accent bg-accent-subtle text-accent" : "border-border hover:bg-subtle")}>
                  {p.title}
                  {p.place ? <span className="ml-1 font-normal text-muted">· {p.place}</span> : null}
                </button>
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {visible.map((c) => {
                const on = selected.includes(c.mediaId);
                const disabled = c.publishedToGoogle === "published" || Boolean(c.problem);
                return (
                  <li key={c.mediaId}>
                    <button
                      type="button"
                      onClick={() => toggle(c)}
                      disabled={disabled}
                      aria-pressed={on}
                      className={cn("relative block w-full overflow-hidden rounded-lg border-2 text-left transition", on ? "border-accent" : "border-transparent", disabled ? "cursor-not-allowed opacity-55" : "hover:border-accent/40")}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.thumbUrl} alt="" className="aspect-[4/3] w-full bg-subtle object-cover" loading="lazy" />
                      <span className={cn("absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow", on ? "bg-accent text-accent-foreground" : "bg-black/30")}>{on ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}</span>
                      {c.publishedToGoogle === "published" ? <span className="absolute left-1.5 top-1.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">On Google</span> : null}
                      <span className="block truncate px-1.5 py-1 text-[11px] text-muted">{c.problem ?? `${c.projectTitle}${c.place ? ` · ${c.place}` : ""}`}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-5 py-3">
              <p className="text-sm text-foreground">
                <span className="font-semibold tabular-nums">{selected.length}</span> selected{max === 1 ? " (cover: one photo)" : " · up to 10 at a time"}
              </p>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="accent" disabled={!chosen.length} onClick={() => setStep("approve")}>
                  Review {chosen.length || ""} photo{chosen.length === 1 ? "" : "s"}
                </Button>
              </div>
            </div>
          </div>
        )
      ) : step === "approve" ? (
        <div className="space-y-4">
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {chosen.map((c) => (
              <li key={c.mediaId}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.thumbUrl} alt="" className="aspect-square w-full rounded-lg object-cover" />
              </li>
            ))}
          </ul>
          <ApprovalBox
            profileTitle={profileTitle}
            lines={[`Upload ${chosen.length} portfolio photo${chosen.length === 1 ? "" : "s"} as “${UPLOAD_CATEGORIES.find((x) => x.key === category)?.label.replace(/ \(.*\)/, "")}”`, `From: ${[...new Set(chosen.map((c) => c.projectTitle))].join(", ")}`]}
            verb={`Publish ${chosen.length} to Google`}
            onCancel={() => setStep("pick")}
            onApprove={(t) => ((lastConsent.current = t), void upload(t))}
            note="Optimized copies (up to 1600 px) are uploaded — originals and private client files are never sent. Photos become public on Google."
          />
        </div>
      ) : (
        <div className="space-y-3">
          <ul className="divide-y divide-border rounded-lg border border-border">
            {Object.entries(progress).map(([id, p]) => {
              const c = byId.get(id);
              return (
                <li key={id} className="flex items-center gap-3 px-3 py-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {c ? <img src={c.thumbUrl} alt="" className="h-10 w-14 shrink-0 rounded object-cover" /> : null}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-heading">{c?.projectTitle}</p>
                    {p.error ? <p className="truncate text-xs text-red-600">{p.error}</p> : null}
                  </div>
                  {p.state === "uploading" ? <Loader2 className="h-4 w-4 animate-spin text-accent" aria-label="Uploading" /> : null}
                  {p.state === "queued" ? <span className="text-xs text-muted">Waiting</span> : null}
                  {p.state === "published" ? <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-label="Published" /> : null}
                  {p.state === "already" ? <span className="text-xs text-muted">Already on Google</span> : null}
                  {p.state === "failed" ? <AlertCircle className="h-4 w-4 text-red-600" aria-label="Failed" /> : null}
                </li>
              );
            })}
          </ul>
          {!running ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-foreground">
                {done} published{failed.length ? ` · ${failed.length} failed` : ""}. Google may take a little while to show new photos.
              </p>
              <div className="flex gap-2">
                {failed.length ? (
                  <Button variant="outline" size="sm" onClick={() => void upload(lastConsent.current, failed.map(([id]) => id))}>
                    Retry failed
                  </Button>
                ) : null}
                <Button variant="accent" size="sm" onClick={onDone}>
                  Done
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </GbpModal>
  );
}

function LogoDialog({ profileTitle, logoUrl, onClose, onDone }: { profileTitle: string; logoUrl: string | null; onClose: () => void; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const run = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch("/api/seo/gbp/media", { method: "POST", body: { action: "logo", consentText, idempotencyKey: key.current } });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success("Logo sent to Google");
    onDone();
  };
  return (
    <GbpModal title="Use your ShootPortal logo on Google" onClose={onClose}>
      {logoUrl ? (
        <div className="space-y-4">
          <div className="flex justify-center rounded-lg bg-subtle p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoUrl} alt="Your logo" className="max-h-28 max-w-full object-contain" />
          </div>
          <ApprovalBox profileTitle={profileTitle} lines={["Upload this logo as your profile photo (logo)"]} verb="Upload logo" busy={busy} onCancel={onClose} onApprove={(t) => void run(t)} note="Google shows square logos best (at least 250 × 250 px)." />
        </div>
      ) : (
        <Notice tone="muted">Add your logo in Settings → Business first, then come back here.</Notice>
      )}
    </GbpModal>
  );
}

function RemovePhoto({ item, profileTitle, onClose, onDone }: { item: GoogleMediaView; profileTitle: string; onClose: () => void; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const run = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch("/api/seo/gbp/media", { method: "POST", body: { action: "delete", key: item.key, consentText, idempotencyKey: key.current } });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success("Photo removed from Google");
    onDone();
  };
  return (
    <GbpModal title="Remove this photo from Google?" onClose={onClose}>
      <div className="space-y-4">
        {item.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.thumbnailUrl} alt="" className="mx-auto max-h-48 rounded-lg" referrerPolicy="no-referrer" />
        ) : null}
        <ApprovalBox profileTitle={profileTitle} lines={["Delete this business photo from your Google profile. Your ShootPortal portfolio is not affected."]} verb="Remove from Google" busy={busy} onCancel={onClose} onApprove={(t) => void run(t)} />
      </div>
    </GbpModal>
  );
}

// ── Posts ───────────────────────────────────────────────────────────────────

const STATE_LABEL: Record<string, { label: string; tone: "good" | "warn" | "info" | "muted" }> = {
  LIVE: { label: "Live", tone: "good" },
  PROCESSING: { label: "Processing", tone: "info" },
  REJECTED: { label: "Rejected by Google", tone: "warn" },
};

function PostsSection({ profileTitle, businessName, hasWebsite }: { profileTitle: string; businessName: string; hasWebsite: boolean }) {
  const [posts, setPosts] = useState<PostView[] | null>(null);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [composer, setComposer] = useState(false);
  const [removing, setRemoving] = useState<PostView | null>(null);

  const load = useCallback(async (refresh = false) => {
    setLoading(true);
    setError(null);
    const r = await gbpFetch<{ posts: PostView[]; fetchedAt: string }>(`/api/seo/gbp/posts${refresh ? "?refresh=1" : ""}`);
    setLoading(false);
    if (r.ok) {
      setPosts(r.data.posts);
      setFetchedAt(r.data.fetchedAt);
    } else setError(r.error);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Section
      title="Posts"
      description="Share recent work and updates on your profile. You approve every post — nothing is posted automatically."
      actions={
        <>
          <Fresh at={fetchedAt} />
          <Button variant="outline" size="sm" onClick={() => void load(true)} disabled={loading}>
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} aria-hidden />
          </Button>
          <Button variant="accent" size="sm" onClick={() => setComposer(true)}>
            <Megaphone className="h-4 w-4" aria-hidden /> Create post
          </Button>
        </>
      }
    >
      {error ? (
        <Notice tone="issue" title="Couldn’t load posts">{error}</Notice>
      ) : !posts ? (
        <div className="flex items-center gap-2 py-4 text-sm text-muted">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading posts…
        </div>
      ) : posts.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {posts.map((p) => {
            const st = STATE_LABEL[p.state] ?? { label: "Unknown", tone: "muted" as const };
            return (
              <li key={p.key} className="flex gap-3 rounded-xl border border-border p-3">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt="" className="h-20 w-20 shrink-0 rounded-lg object-cover" referrerPolicy="no-referrer" />
                ) : null}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill tone={st.tone}>{st.label}</StatusPill>
                    <span className="text-xs text-muted">{p.createTime ? new Date(p.createTime).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}</span>
                  </div>
                  <p className="mt-1 line-clamp-3 text-sm text-foreground">{p.summary}</p>
                  <div className="mt-1.5 flex gap-3 text-xs">
                    {p.searchUrl ? (
                      <a href={p.searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                        View on Google <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    ) : null}
                    <button type="button" onClick={() => setRemoving(p)} className="inline-flex items-center gap-1 text-muted hover:text-red-600">
                      <Trash2 className="h-3 w-3" aria-hidden /> Delete
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="py-4 text-center text-sm text-muted">No posts yet. A recent project is a great first post.</p>
      )}
      {composer ? <PostComposer profileTitle={profileTitle} businessName={businessName} hasWebsite={hasWebsite} onClose={() => setComposer(false)} onDone={() => (setComposer(false), void load(true))} /> : null}
      {removing ? <RemovePost post={removing} profileTitle={profileTitle} onClose={() => setRemoving(null)} onDone={() => (setRemoving(null), void load(true))} /> : null}
    </Section>
  );
}

function PostComposer({ profileTitle, businessName, hasWebsite, onClose, onDone }: { profileTitle: string; businessName: string; hasWebsite: boolean; onClose: () => void; onDone: () => void }) {
  const [projects, setProjects] = useState<PostableProject[] | null>(null);
  const [cands, setCands] = useState<PhotoCandidate[]>([]);
  const [kind, setKind] = useState<(typeof POST_KINDS)[number]["key"]>("project");
  const [projectId, setProjectId] = useState<string | null>(null);
  const [mediaId, setMediaId] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [cta, setCta] = useState<"LEARN_MORE" | "BOOK" | "CALL" | "NONE">(hasWebsite ? "LEARN_MORE" : "CALL");
  const [step, setStep] = useState<"write" | "approve">("write");
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());

  useEffect(() => {
    void gbpFetch<{ candidates: PhotoCandidate[]; projects: PostableProject[] }>("/api/seo/gbp/media?section=candidates").then((r) => {
      if (!r.ok) return toast.error(r.error);
      setProjects(r.data.projects);
      setCands(r.data.candidates);
      const first = r.data.projects[0];
      if (first) {
        setProjectId(first.projectId);
        setMediaId(first.photoIds[0] ?? null);
        setText(projectPostText({ businessName, projectTitle: first.title, projectDescription: first.description, category: first.category, place: first.place }));
      } else setKind("update");
    });
  }, [businessName]);

  const project = projects?.find((p) => p.projectId === projectId) ?? null;
  const photos = cands.filter((c) => c.projectId === projectId);
  const photo = cands.find((c) => c.mediaId === mediaId) ?? null;

  const pickKind = (k: typeof kind) => {
    setKind(k);
    if (k === "project" && project) setText(projectPostText({ businessName, projectTitle: project.title, projectDescription: project.description, category: project.category, place: project.place }));
    else if (k !== "project") {
      setText(genericPostText(k, { businessName }));
      setMediaId(null);
    }
  };

  const publish = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch("/api/seo/gbp/posts", {
      method: "POST",
      body: {
        action: "create",
        summary: text,
        cta,
        ctaTarget: cta === "LEARN_MORE" ? (kind === "project" && projectId ? "project" : "website") : cta === "BOOK" ? "booking" : null,
        projectId: kind === "project" ? projectId : null,
        mediaId: kind === "project" ? mediaId : null,
        consentText,
        idempotencyKey: key.current,
      },
    });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success("Post sent to Google — it may show as processing for a few minutes");
    onDone();
  };

  const placeholder = /\[[^\]]+\]/.test(text);
  return (
    <GbpModal title="Create a Google post" eyebrow="Google Business Profile" onClose={onClose} wide>
      {step === "write" ? (
        <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {POST_KINDS.map((k) => (
                <button key={k.key} type="button" disabled={k.key === "project" && !projects?.length} onClick={() => pickKind(k.key)} className={cn("rounded-full border px-3 py-1 text-xs font-medium disabled:opacity-40", kind === k.key ? "border-accent bg-accent-subtle text-accent" : "border-border hover:bg-subtle")}>
                  {k.label}
                </button>
              ))}
            </div>
            {kind === "project" && projects?.length ? (
              <select
                value={projectId ?? ""}
                onChange={(e) => {
                  const p = projects.find((x) => x.projectId === e.target.value) ?? null;
                  setProjectId(p?.projectId ?? null);
                  setMediaId(p?.photoIds[0] ?? null);
                  if (p) setText(projectPostText({ businessName, projectTitle: p.title, projectDescription: p.description, category: p.category, place: p.place }));
                }}
                className="h-9 w-full rounded-lg border border-border bg-card px-2 text-sm"
                aria-label="Portfolio project"
              >
                {projects.map((p) => (
                  <option key={p.projectId} value={p.projectId}>
                    {p.title}
                    {p.place ? ` · ${p.place}` : ""}
                  </option>
                ))}
              </select>
            ) : null}
            <div>
              <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} aria-label="Post text" />
              <div className="mt-1 flex justify-between text-xs text-muted">
                <span>{placeholder ? <span className="text-amber-700">Replace the [bracketed] parts before posting.</span> : "Use only real, public details."}</span>
                <span className={cn(text.length > 1500 && "text-red-600")}>{text.length} / 1500</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="gbp-cta" className="text-sm text-muted">
                Button
              </label>
              <select id="gbp-cta" value={cta} onChange={(e) => setCta(e.target.value as typeof cta)} className="h-9 rounded-lg border border-border bg-card px-2 text-sm">
                {CTA_TYPES.filter((c) => hasWebsite || c.key === "CALL" || c.key === "NONE").map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            {kind === "project" && photos.length ? (
              <div>
                <p className="text-xs font-medium text-muted">Photo</p>
                <div className="mt-1 flex gap-1.5 overflow-x-auto pb-1">
                  <button type="button" onClick={() => setMediaId(null)} className={cn("h-14 w-14 shrink-0 rounded-lg border-2 text-[10px] text-muted", mediaId === null ? "border-accent" : "border-border")}>
                    None
                  </button>
                  {photos.slice(0, 20).map((c) => (
                    <button key={c.mediaId} type="button" onClick={() => setMediaId(c.mediaId)} className={cn("h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2", mediaId === c.mediaId ? "border-accent" : "border-transparent")} aria-label="Use this photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.thumbUrl} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Preview</p>
            <div className="mt-1 overflow-hidden rounded-xl border border-border">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.thumbUrl} alt="" className="aspect-[4/3] w-full object-cover" />
              ) : null}
              <div className="p-3">
                <p className="text-xs font-semibold text-heading">{profileTitle}</p>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm text-foreground">{text}</p>
                {cta !== "NONE" ? <span className="mt-2 inline-block rounded-full border border-border px-3 py-1 text-xs font-medium text-accent">{CTA_TYPES.find((c) => c.key === cta)?.label}</span> : null}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="accent" disabled={!text.trim() || text.length > 1500 || placeholder} onClick={() => setStep("approve")}>
              Continue
            </Button>
          </div>
        </div>
      ) : (
        <ApprovalBox
          profileTitle={profileTitle}
          lines={[`Publish a post: “${text.length > 140 ? `${text.slice(0, 140)}…` : text}”`, ...(photo ? ["With 1 portfolio photo (already public on your website)"] : []), ...(cta !== "NONE" ? [`Button: ${CTA_TYPES.find((c) => c.key === cta)?.label}`] : [])]}
          verb="Publish post"
          busy={busy}
          onCancel={() => setStep("write")}
          onApprove={(t) => void publish(t)}
          note="Google reviews posts and may reject ones that break its content policies."
        />
      )}
    </GbpModal>
  );
}

function RemovePost({ post, profileTitle, onClose, onDone }: { post: PostView; profileTitle: string; onClose: () => void; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const run = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch("/api/seo/gbp/posts", { method: "POST", body: { action: "delete", key: post.key, consentText, idempotencyKey: key.current } });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success("Post deleted from Google");
    onDone();
  };
  return (
    <GbpModal title="Delete this post?" onClose={onClose}>
      <ApprovalBox profileTitle={profileTitle} lines={[`Delete: “${post.summary.slice(0, 120)}${post.summary.length > 120 ? "…" : ""}”`]} verb="Delete post" busy={busy} onCancel={onClose} onApprove={(t) => void run(t)} />
    </GbpModal>
  );
}
