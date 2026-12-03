"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Clock, ExternalLink, Loader2, Pencil, Plus, Search, ShieldCheck, Tags, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GbpView } from "@/lib/google-seo/types";
import { DAYS, type Day, type GbpProfileView, type Hours, type SyncField, type SyncRow } from "@/lib/google-business-profile/types";
import { dayLabel, describeChange, normArea, type ApprovedChange } from "@/lib/google-business-profile/model";
import { descriptionWarnings, GBP_DESCRIPTION_MAX, GBP_SERVICE_AREAS_MAX } from "@/lib/google-business-profile/recommendations";
import { CopyButton, Notice, Section, StatusPill } from "@/components/admin/sites/seo/ui";
import { ApprovalBox, FIELD_LABEL, GbpModal, gbpFetch, newApprovalKey } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

type Choice = "keep" | "to_google" | "to_shootportal" | "custom";
const SIMPLE: SyncField[] = ["title", "phone", "website", "description"];

type ApplyResponse = { results: { field: SyncField; status: "published" | "pending_review" | "failed"; error?: string }[]; profile: GbpProfileView | null };

export function GbpInfo({
  gbp,
  profile,
  sync,
  focus,
  onProfile,
  onFocusDone,
}: {
  gbp: GbpView;
  profile: GbpProfileView;
  sync: SyncRow[];
  focus: string | null;
  onProfile: (p: GbpProfileView | null) => void;
  onFocusDone: () => void;
}) {
  const router = useRouter();
  const sp = gbp.manage.sp;
  const [choices, setChoices] = useState<Partial<Record<SyncField, Choice>>>({});
  const [custom, setCustom] = useState<Partial<Record<SyncField, string>>>({});
  const [approving, setApproving] = useState<null | { changes: ApprovedChange[] }>(null);
  const [toSp, setToSp] = useState<SyncField[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [editor, setEditor] = useState<null | "categories" | "serviceAreas" | "hours" | "services">(null);
  const approvalKey = useRef(newApprovalKey());
  const verifyRef = useRef<HTMLDivElement>(null);

  // Deep links from recommendations / checklist.
  useEffect(() => {
    if (!focus) return;
    const f = focus.split(":")[1] as SyncField | undefined;
    if (focus === "verify") verifyRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    else if (f === "categories" || f === "serviceAreas" || f === "hours" || f === "services") setEditor(f);
    else if (f && SIMPLE.includes(f)) {
      const row = sync.find((r) => r.field === f);
      if (row && row.directions.includes("to_google")) setChoices((c) => ({ ...c, [f]: f === "description" && !profile.description ? "to_google" : c[f] ?? "to_google" }));
      document.getElementById(`gbp-row-${f}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    onFocusDone();
  }, [focus, sync, profile.description, onFocusDone]);

  const pendingToGoogle = useMemo(() => {
    const out: ApprovedChange[] = [];
    for (const f of SIMPLE) {
      const ch = choices[f];
      if (ch !== "to_google" && ch !== "custom") continue;
      const row = sync.find((r) => r.field === f);
      const value = ch === "custom" ? (custom[f] ?? "").trim() : (row?.shootportal ?? "").trim();
      if (!value) continue;
      out.push({ field: f as "title", value });
    }
    return out;
  }, [choices, custom, sync]);
  const pendingToSp = (Object.entries(choices) as [SyncField, Choice][]).filter(([, c]) => c === "to_shootportal").map(([f]) => f);

  const publish = async (changes: ApprovedChange[], consentText: string) => {
    setBusy(true);
    const expected = Object.fromEntries(changes.map((c) => [c.field, profile.digests[c.field]]));
    const r = await gbpFetch<ApplyResponse>("/api/seo/gbp/profile", { method: "POST", body: { action: "apply", changes, expected, consentText, idempotencyKey: approvalKey.current } });
    setBusy(false);
    approvalKey.current = newApprovalKey();
    if (!r.ok) {
      if (r.code === "stale") {
        if (r.data.profile) onProfile(r.data.profile as GbpProfileView);
        setApproving(null);
        setChoices({});
        toast.warning(r.error);
      } else toast.error(r.error);
      return false;
    }
    if (r.data.profile) onProfile(r.data.profile);
    const failed = r.data.results.filter((x) => x.status === "failed");
    const pending = r.data.results.filter((x) => x.status === "pending_review");
    if (failed.length) toast.error(`${failed.map((f) => FIELD_LABEL[f.field]).join(", ")}: ${failed[0]!.error ?? "not accepted by Google"}`);
    if (r.data.results.length > failed.length) toast.success(pending.length ? "Sent to Google — Google is reviewing the change before it appears publicly" : "Published to Google");
    setApproving(null);
    setChoices({});
    setCustom({});
    setEditor(null);
    return true;
  };

  const copyToShootPortal = async () => {
    if (!toSp) return;
    setBusy(true);
    const fields = Object.fromEntries(toSp.map((f) => [f, true]));
    const r = await gbpFetch<{ updated: string[] }>("/api/seo/gbp", { method: "POST", body: { action: "to_shootportal", fields } });
    setBusy(false);
    setToSp(null);
    if (!r.ok) toast.error(r.error);
    else {
      toast.success("ShootPortal updated from Google");
      setChoices({});
      router.refresh();
    }
  };

  const differs = sync.filter((r) => !r.match).length;

  return (
    <div className="space-y-5 pb-20">
      {profile.hasPendingEdits ? (
        <Notice tone="info" title="Google is reviewing recent changes">
          Google sometimes checks edits before showing them publicly. {profile.pendingFields.length ? `Waiting on: ${profile.pendingFields.map((f) => FIELD_LABEL[f]).join(", ")}.` : ""} ShootPortal won’t mark them live until Google does.
        </Notice>
      ) : null}

      <Section
        title="ShootPortal and Google"
        description={differs ? `${differs} difference${differs === 1 ? "" : "s"} found. Choose which version to keep — nothing changes until you approve.` : "Everything ShootPortal can compare matches."}
      >
        <ul className="space-y-3">
          {sync.map((row) => (
            <SyncCard
              key={row.field}
              row={row}
              choice={choices[row.field] ?? "keep"}
              customValue={custom[row.field] ?? ""}
              onChoice={(c) => {
                setChoices((x) => ({ ...x, [row.field]: c }));
                if (c === "custom" && custom[row.field] === undefined) setCustom((x) => ({ ...x, [row.field]: row.google ?? row.shootportal ?? "" }));
              }}
              onCustom={(v) => setCustom((x) => ({ ...x, [row.field]: v }))}
              onEditor={() => setEditor(row.editor)}
              generated={row.field === "description" ? !sp.descriptionIsDraft : false}
            />
          ))}
        </ul>
      </Section>

      <BookingLinks profile={profile} hasWebsite={Boolean(sp.website)} profileTitle={profile.title} onChanged={() => void gbpFetch<{ profile: GbpProfileView }>("/api/seo/gbp?section=profile&refresh=1").then((r) => r.ok && onProfile(r.data.profile))} />

      <div ref={verifyRef} id="gbp-verify">
        <Section title="Verification" description="Google decides how and when a business is verified.">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <StatusPill tone={profile.verification.state === "verified" ? "good" : profile.verification.state === "unknown" || profile.verification.state === "waiting" ? "muted" : "warn"}>{profile.verification.label}</StatusPill>
              <p className="mt-2 text-sm text-muted">{profile.verification.detail}</p>
              {profile.verification.state !== "verified" ? (
                <p className="mt-1 text-xs text-muted">Verification (for example a video, phone call or code) happens on Google. ShootPortal can’t verify for you.</p>
              ) : null}
            </div>
            {profile.verification.state !== "verified" ? (
              <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-accent-subtle">
                Open Google to verify <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : null}
          </div>
        </Section>
      </div>

      {profile.businessType !== "service_area" && profile.address ? (
        <p className="px-1 text-xs text-muted">Address on Google: {profile.address}. Change your address on Google directly — ShootPortal never copies it to your public website.</p>
      ) : null}

      {/* Bulk action bar */}
      {pendingToGoogle.length || pendingToSp.length ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur safe-area-bottom">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-foreground">
              {pendingToGoogle.length ? `${pendingToGoogle.length} change${pendingToGoogle.length === 1 ? "" : "s"} for Google` : ""}
              {pendingToGoogle.length && pendingToSp.length ? " · " : ""}
              {pendingToSp.length ? `${pendingToSp.length} for ShootPortal` : ""}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" onClick={() => (setChoices({}), setCustom({}))}>
                Clear
              </Button>
              {pendingToSp.length ? (
                <Button variant="outline" size="sm" onClick={() => setToSp(pendingToSp)}>
                  Update ShootPortal information
                </Button>
              ) : null}
              {pendingToGoogle.length ? (
                <Button variant="accent" size="sm" onClick={() => setApproving({ changes: pendingToGoogle })}>
                  Review changes for Google
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {approving ? (
        <GbpModal title="Publish selected changes to Google" eyebrow="Google Business Profile" onClose={() => setApproving(null)}>
          <div className="space-y-3">
            {approving.changes.map((c) => (
              <div key={c.field} className="rounded-lg border border-border p-3 text-sm">
                <p className="text-xs font-medium text-muted">{FIELD_LABEL[c.field]}</p>
                <p className="mt-1 text-xs text-muted line-through decoration-muted/50">{sync.find((r) => r.field === c.field)?.google || "(empty on Google)"}</p>
                <p className="whitespace-pre-wrap break-words text-heading">{"value" in c ? c.value : describeChange(c)}</p>
              </div>
            ))}
            <ApprovalBox profileTitle={profile.title} lines={approving.changes.map(describeChange)} busy={busy} onCancel={() => setApproving(null)} onApprove={(t) => void publish(approving.changes, t)} note="Only these fields are sent. Google may review edits before they appear publicly." />
          </div>
        </GbpModal>
      ) : null}

      {toSp ? (
        <GbpModal
          title="Update ShootPortal from Google?"
          onClose={() => setToSp(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setToSp(null)} disabled={busy}>
                Cancel
              </Button>
              <Button variant="accent" onClick={() => void copyToShootPortal()} disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} Update ShootPortal
              </Button>
            </>
          }
        >
          <ul className="space-y-2 text-sm">
            {toSp.map((f) => (
              <li key={f} className="rounded-lg border border-border p-3">
                <p className="text-xs font-medium text-muted">{FIELD_LABEL[f]}</p>
                <p className="break-words text-heading">{sync.find((r) => r.field === f)?.google}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            Business name and phone update your ShootPortal business settings. Description, categories and areas update the Business Profile drafts here only — your website’s pages and Service Areas aren’t changed.
          </p>
        </GbpModal>
      ) : null}

      {editor === "categories" ? <CategoriesEditor profile={profile} suggested={[sp.primaryCategory, ...sp.secondaryCategories].filter(Boolean)} busy={busy} onClose={() => setEditor(null)} onPublish={publish} /> : null}
      {editor === "serviceAreas" ? <AreasEditor gbp={gbp} profile={profile} busy={busy} onClose={() => setEditor(null)} onPublish={publish} /> : null}
      {editor === "hours" ? <HoursEditor profile={profile} busy={busy} onClose={() => setEditor(null)} onPublish={publish} /> : null}
      {editor === "services" ? <ServicesEditor gbp={gbp} profile={profile} busy={busy} onClose={() => setEditor(null)} onPublish={publish} /> : null}
    </div>
  );
}

function SyncCard({
  row,
  choice,
  customValue,
  onChoice,
  onCustom,
  onEditor,
  generated,
}: {
  row: SyncRow;
  choice: Choice;
  customValue: string;
  onChoice: (c: Choice) => void;
  onCustom: (v: string) => void;
  onEditor: () => void;
  generated: boolean;
}) {
  const simple = SIMPLE.includes(row.field);
  const status = row.pending ? { tone: "info" as const, label: "Google reviewing" } : row.match ? { tone: "good" as const, label: "In sync" } : { tone: "warn" as const, label: "Differs" };
  const warn = row.field === "description" && choice === "custom" ? descriptionWarnings(customValue) : [];
  return (
    <li id={`gbp-row-${row.field}`} className={cn("rounded-xl border p-4", !row.match ? "border-amber-200 surface-dark:border-amber-500/30" : "border-border")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-heading">{row.label}</p>
          <StatusPill tone={status.tone}>{status.label}</StatusPill>
          {row.googleUpdated ? <StatusPill tone="muted">Updated by Google</StatusPill> : null}
        </div>
        {row.editor ? (
          <Button variant="outline" size="sm" onClick={onEditor}>
            <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
          </Button>
        ) : null}
      </div>
      {row.field !== "hours" ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ValueBox label={row.field === "description" && generated ? "ShootPortal (suggested)" : "ShootPortal"} value={row.shootportal} copy={row.field === "description"} />
          <ValueBox label="Google" value={row.google} />
        </div>
      ) : (
        <div className="mt-3">
          <ValueBox label="Google" value={row.google} />
        </div>
      )}
      <p className="mt-2 text-xs text-muted">{row.recommendation.text}</p>
      {simple && !row.match && row.directions.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`${row.label} action`}>
          {row.directions.includes("to_google") ? <ChoiceChip active={choice === "to_google"} onClick={() => onChoice("to_google")} icon={ArrowRight} label="Update Google" /> : null}
          {row.directions.includes("to_shootportal") && row.field !== "website" ? <ChoiceChip active={choice === "to_shootportal"} onClick={() => onChoice("to_shootportal")} icon={ArrowLeft} label="Update ShootPortal" /> : null}
          <ChoiceChip active={choice === "custom"} onClick={() => onChoice("custom")} icon={Pencil} label="Edit a custom value" />
          <ChoiceChip active={choice === "keep"} onClick={() => onChoice("keep")} icon={X} label="Keep as is" />
        </div>
      ) : simple && row.match ? (
        <button type="button" onClick={() => onChoice(choice === "custom" ? "keep" : "custom")} className="mt-2 text-xs font-medium text-accent hover:underline">
          {choice === "custom" ? "Cancel edit" : "Edit"}
        </button>
      ) : null}
      {choice === "custom" && simple ? (
        <div className="mt-3">
          {row.field === "description" ? (
            <>
              <Textarea value={customValue} onChange={(e) => onCustom(e.target.value)} rows={6} maxLength={900} aria-label="Custom description" />
              <div className="mt-1 flex flex-wrap justify-between gap-2 text-xs">
                <span className={cn(customValue.length > GBP_DESCRIPTION_MAX ? "text-red-600" : "text-muted")}>
                  {customValue.length} / {GBP_DESCRIPTION_MAX}
                </span>
                {warn.length ? <span className="text-amber-700">{warn[0]}</span> : null}
              </div>
            </>
          ) : (
            <Input value={customValue} onChange={(e) => onCustom(e.target.value)} aria-label={`Custom ${row.label}`} inputMode={row.field === "phone" ? "tel" : row.field === "website" ? "url" : undefined} />
          )}
          <p className="mt-1 text-xs text-muted">This value will be sent to Google after you review and approve it.</p>
        </div>
      ) : null}
    </li>
  );
}

function ValueBox({ label, value, copy }: { label: string; value: string | null; copy?: boolean }) {
  return (
    <div className="min-w-0 rounded-lg bg-subtle px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted">{label}</p>
        {copy && value ? <CopyButton text={value} className="h-6 px-2 text-[11px]" /> : null}
      </div>
      <p className={cn("mt-0.5 whitespace-pre-wrap break-words text-sm", value ? "text-heading" : "italic text-muted")}>{value || "Not set"}</p>
    </div>
  );
}

function ChoiceChip({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: typeof Check; label: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors", active ? "border-accent bg-accent text-accent-foreground" : "border-border text-foreground hover:bg-subtle")}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden /> {label}
    </button>
  );
}

// ── Editors ────────────────────────────────────────────────────────────────

type Publish = (changes: ApprovedChange[], consentText: string) => Promise<boolean>;

function CategoriesEditor({ profile, suggested, busy, onClose, onPublish }: { profile: GbpProfileView; suggested: string[]; busy: boolean; onClose: () => void; onPublish: Publish }) {
  const [primary, setPrimary] = useState(profile.primaryCategory);
  const [additional, setAdditional] = useState(profile.additionalCategories);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState(false);
  const seq = useRef(0);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) {
      setResults([]);
      return;
    }
    const id = ++seq.current;
    const t = setTimeout(async () => {
      setLoading(true);
      const r = await gbpFetch<{ categories: { id: string; name: string }[] }>(`/api/seo/gbp/lookup?q=${encodeURIComponent(term)}&region=${encodeURIComponent(profile.regionCode)}`);
      if (id !== seq.current) return;
      setLoading(false);
      if (r.ok) setResults(r.data.categories);
      else toast.error(r.error);
    }, 350);
    return () => clearTimeout(t);
  }, [q, profile.regionCode]);

  const changed = primary?.id !== profile.primaryCategory?.id || additional.map((a) => a.id).join() !== profile.additionalCategories.map((a) => a.id).join();
  const change: ApprovedChange | null = primary ? { field: "categories", primary, additional: additional.filter((a) => a.id !== primary.id) } : null;

  return (
    <GbpModal title="Categories" eyebrow="Google Business Profile" onClose={onClose} wide>
      {review && change ? (
        <ApprovalBox profileTitle={profile.title} lines={[describeChange(change)]} busy={busy} onCancel={() => setReview(false)} onApprove={(t) => void onPublish([change], t)} note="Pick categories for services you genuinely offer — Google may remove unrelated ones." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Primary category</p>
              {primary ? (
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                  <Tags className="h-3.5 w-3.5" aria-hidden /> {primary.name}
                </p>
              ) : (
                <p className="mt-1 text-sm italic text-muted">None — search and choose one</p>
              )}
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Additional categories ({additional.length}/9)</p>
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {additional.map((a) => (
                  <li key={a.id} className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-sm">
                    {a.name}
                    <button type="button" onClick={() => setAdditional(additional.filter((x) => x.id !== a.id))} className="rounded-full p-0.5 text-muted hover:text-red-600" aria-label={`Remove ${a.name}`}>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  </li>
                ))}
                {!additional.length ? <li className="text-sm italic text-muted">None</li> : null}
              </ul>
            </div>
            {suggested.length ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted">Suggested from your services</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {suggested.map((s) => (
                    <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full bg-subtle px-2.5 py-1 text-xs text-foreground hover:bg-accent-subtle">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Google’s categories" className="pl-9" aria-label="Search Google categories" />
            </div>
            <ul className="mt-2 max-h-72 divide-y divide-border overflow-y-auto rounded-lg border border-border">
              {loading ? <li className="px-3 py-2 text-sm text-muted">Searching…</li> : null}
              {!loading && q.trim().length >= 2 && !results.length ? <li className="px-3 py-2 text-sm text-muted">No matching Google categories.</li> : null}
              {results.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 px-3 py-2">
                  <span className="min-w-0 truncate text-sm">{c.name}</span>
                  <span className="flex shrink-0 gap-1">
                    <button type="button" onClick={() => (setPrimary(c), setAdditional(additional.filter((a) => a.id !== c.id)))} className="rounded-md px-2 py-1 text-xs font-medium text-accent hover:bg-accent-subtle">
                      Primary
                    </button>
                    <button
                      type="button"
                      disabled={additional.length >= 9 || additional.some((a) => a.id === c.id) || primary?.id === c.id}
                      onClick={() => setAdditional([...additional, c])}
                      className="rounded-md px-2 py-1 text-xs font-medium text-foreground hover:bg-subtle disabled:opacity-40"
                    >
                      Add
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">Categories come from Google’s official list for your country.</p>
          </div>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="accent" disabled={!changed || !primary} onClick={() => setReview(true)}>
              Review changes
            </Button>
          </div>
        </div>
      )}
    </GbpModal>
  );
}

function AreasEditor({ gbp, profile, busy, onClose, onPublish }: { gbp: GbpView; profile: GbpProfileView; busy: boolean; onClose: () => void; onPublish: Publish }) {
  const [places, setPlaces] = useState(profile.serviceAreas);
  const [review, setReview] = useState(false);
  const [adding, setAdding] = useState<string | null>(null);
  const canAdd = gbp.manage.connection.canAddServiceAreas;
  const have = new Set(places.map((p) => normArea(p.name)));
  const priority = gbp.manage.sp.areaNames.filter((n) => !have.has(normArea(n)));
  const changed = places.map((p) => p.placeId).join() !== profile.serviceAreas.map((p) => p.placeId).join();
  const change: ApprovedChange = { field: "serviceAreas", places };

  const add = async (name: string) => {
    if (places.length >= GBP_SERVICE_AREAS_MAX) return;
    setAdding(name);
    const r = await gbpFetch<{ places: { name: string; placeId: string | null }[] }>("/api/seo/gbp/lookup", { method: "POST", body: { names: [name], region: profile.regionCode } });
    setAdding(null);
    if (!r.ok) return toast.error(r.error);
    const p = r.data.places[0];
    if (!p?.placeId) return toast.error(`Google couldn’t find “${name}” as a city. Add it on Google instead.`);
    setPlaces([...places, { placeId: p.placeId, name }]);
  };

  return (
    <GbpModal title="Service areas on Google" eyebrow="Google Business Profile" onClose={onClose} wide>
      {review ? (
        <ApprovalBox profileTitle={profile.title} lines={[describeChange(change), ...places.map((p) => `• ${p.name}`)]} busy={busy} onCancel={() => setReview(false)} onApprove={(t) => void onPublish([change], t)} />
      ) : (
        <div className="space-y-4">
          <Notice tone="muted">
            Google service areas tell Google where you travel (up to {GBP_SERVICE_AREAS_MAX}, ideally within about 2 hours of your base). Your website’s Service Area pages are separate — changing Google’s list doesn’t add or remove any city pages.
          </Notice>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">
                On Google ({places.length}/{GBP_SERVICE_AREAS_MAX})
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {places.map((p) => (
                  <li key={p.placeId} className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-sm">
                    {p.name}
                    <button type="button" onClick={() => setPlaces(places.filter((x) => x.placeId !== p.placeId))} className="rounded-full p-0.5 text-muted hover:text-red-600" aria-label={`Remove ${p.name}`}>
                      <X className="h-3 w-3" aria-hidden />
                    </button>
                  </li>
                ))}
                {!places.length ? <li className="text-sm italic text-muted">No areas yet</li> : null}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Your priority ShootPortal areas not on Google</p>
              {priority.length ? (
                <ul className="mt-2 space-y-1">
                  {priority.map((n) => (
                    <li key={n} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-subtle">
                      <span className="text-sm">{n}</span>
                      <Button variant="outline" size="sm" disabled={!canAdd || places.length >= GBP_SERVICE_AREAS_MAX || adding !== null} onClick={() => void add(n)}>
                        {adding === n ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Plus className="h-3.5 w-3.5" aria-hidden />} Add
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted">All your priority areas are on Google.</p>
              )}
              {!canAdd && priority.length ? (
                <p className="mt-2 text-xs text-muted">
                  Adding new areas from ShootPortal isn’t available yet — add them in{" "}
                  <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                    Business Profile on Google
                  </a>
                  . You can still remove areas here.
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="accent" disabled={!changed} onClick={() => setReview(true)}>
              Review changes
            </Button>
          </div>
        </div>
      )}
    </GbpModal>
  );
}

function HoursEditor({ profile, busy, onClose, onPublish }: { profile: GbpProfileView; busy: boolean; onClose: () => void; onPublish: Publish }) {
  const initial = useMemo(() => {
    const m = new Map<Day, { open: string; close: string } | null>();
    for (const d of DAYS) {
      const first = profile.hours.find((h) => h.day === d);
      m.set(d, first ? { open: first.open, close: first.close === "24:00" ? "23:59" : first.close } : null);
    }
    return m;
  }, [profile.hours]);
  const split = DAYS.some((d) => profile.hours.filter((h) => h.day === d).length > 1);
  const [rows, setRows] = useState(initial);
  const [review, setReview] = useState(false);
  const hours: Hours = DAYS.flatMap((d) => {
    const v = rows.get(d);
    return v ? [{ day: d, open: v.open, close: v.close === "23:59" ? "24:00" : v.close }] : [];
  });
  const change: ApprovedChange = { field: "hours", hours };
  const invalid = hours.some((h) => h.close <= h.open && h.close !== "24:00");
  const set = (d: Day, v: { open: string; close: string } | null) => setRows(new Map(rows).set(d, v));

  return (
    <GbpModal title="Business hours" eyebrow="Google Business Profile" onClose={onClose}>
      {review ? (
        <ApprovalBox profileTitle={profile.title} lines={[describeChange(change)]} busy={busy} onCancel={() => setReview(false)} onApprove={(t) => void onPublish([change], t)} />
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted">Add the hours you answer calls or take bookings. Service-area businesses can leave days closed.</p>
          {split ? <Notice tone="warn">Some days on Google have more than one opening period. Saving here keeps one period per day.</Notice> : null}
          <ul className="divide-y divide-border rounded-lg border border-border">
            {DAYS.map((d) => {
              const v = rows.get(d);
              return (
                <li key={d} className="flex flex-wrap items-center gap-3 px-3 py-2">
                  <span className="w-24 text-sm font-medium text-heading">{dayLabel(d)}</span>
                  <label className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <input type="checkbox" checked={Boolean(v)} onChange={(e) => set(d, e.target.checked ? { open: "09:00", close: "17:00" } : null)} className="h-3.5 w-3.5 rounded border-border" />
                    Open
                  </label>
                  {v ? (
                    <span className="flex items-center gap-1.5">
                      <Input type="time" value={v.open} onChange={(e) => set(d, { ...v, open: e.target.value })} className="h-8 w-28" aria-label={`${dayLabel(d)} opens`} />
                      <span className="text-muted">–</span>
                      <Input type="time" value={v.close} onChange={(e) => set(d, { ...v, close: e.target.value })} className="h-8 w-28" aria-label={`${dayLabel(d)} closes`} />
                    </span>
                  ) : (
                    <span className="text-sm text-muted">Closed</span>
                  )}
                </li>
              );
            })}
          </ul>
          {profile.specialHoursCount ? (
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {profile.specialHoursCount} special-hours date{profile.specialHoursCount === 1 ? "" : "s"} on Google stay as they are. Edit holiday hours on Google.
            </p>
          ) : null}
          {invalid ? <p className="text-sm text-red-600">Each day must close after it opens.</p> : null}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="accent" disabled={invalid} onClick={() => setReview(true)}>
              Review changes
            </Button>
          </div>
        </div>
      )}
    </GbpModal>
  );
}

function ServicesEditor({ gbp, profile, busy, onClose, onPublish }: { gbp: GbpView; profile: GbpProfileView; busy: boolean; onClose: () => void; onPublish: Publish }) {
  const have = new Set(profile.services.map((s) => s.label.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()));
  const candidates = gbp.manage.sp.services.filter((s) => !have.has(s.name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()));
  const [picked, setPicked] = useState<Set<string>>(new Set(candidates.map((c) => c.name)));
  const [review, setReview] = useState(false);
  const add = candidates.filter((c) => picked.has(c.name)).map((c) => ({ name: c.name.slice(0, 140), description: c.description.replace(/\s+/g, " ").trim().slice(0, 300) }));
  const change: ApprovedChange = { field: "services", add };

  return (
    <GbpModal title="Services" eyebrow="Google Business Profile" onClose={onClose}>
      {!profile.canModifyServiceList ? (
        <Notice tone="muted">Google doesn’t allow editing the service list for this profile’s category. You can still describe your services in the description.</Notice>
      ) : review ? (
        <ApprovalBox profileTitle={profile.title} lines={[describeChange(change)]} busy={busy} onCancel={() => setReview(false)} onApprove={(t) => void onPublish([change], t)} note="Existing services on Google are kept. Prices aren’t sent — add them on Google if you publish prices." />
      ) : (
        <div className="space-y-3">
          {profile.services.length ? (
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">Already on Google</p>
              <p className="mt-1 text-sm text-foreground">{profile.services.map((s) => s.label).join(", ")}</p>
            </div>
          ) : null}
          {candidates.length ? (
            <ul className="divide-y divide-border rounded-lg border border-border">
              {candidates.map((c) => (
                <li key={c.name} className="flex items-start gap-3 px-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={picked.has(c.name)}
                    onChange={() => {
                      const n = new Set(picked);
                      if (n.has(c.name)) n.delete(c.name);
                      else n.add(c.name);
                      setPicked(n);
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-border"
                    aria-label={`Add ${c.name}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-heading">{c.name}</p>
                    {c.description ? <p className="line-clamp-2 text-xs text-muted">{c.description}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Check className="h-4 w-4 text-emerald-600" aria-hidden /> All your ShootPortal services are on Google.
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="accent" disabled={!add.length} onClick={() => setReview(true)}>
              Review changes
            </Button>
          </div>
        </div>
      )}
    </GbpModal>
  );
}

function BookingLinks({ profile, hasWebsite, profileTitle, onChanged }: { profile: GbpProfileView; hasWebsite: boolean; profileTitle: string; onChanged: () => void }) {
  const [mode, setMode] = useState<null | "add" | { remove: string; uri: string }>(null);
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const run = async (consentText: string) => {
    setBusy(true);
    const body = mode === "add" ? { action: "add_booking_link", consentText, idempotencyKey: key.current } : { action: "remove_booking_link", key: (mode as { remove: string }).remove, consentText, idempotencyKey: key.current };
    const r = await gbpFetch("/api/seo/gbp/profile", { method: "POST", body });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success(mode === "add" ? "Booking link added on Google" : "Booking link removed");
    setMode(null);
    onChanged();
  };
  return (
    <Section title="Booking link" description="The “Book” button on your Google profile.">
      {profile.bookingLinks.length ? (
        <ul className="space-y-2">
          {profile.bookingLinks.map((l) => (
            <li key={l.key} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-heading">{l.uri}</p>
                <p className="text-xs text-muted">
                  {l.type === "ONLINE_APPOINTMENT" ? "Online appointment" : "Appointment"}
                  {l.preferred ? " · preferred" : ""}
                  {l.provider === "AGGREGATOR_3P" ? " · added by a booking partner" : ""}
                </p>
              </div>
              {l.editable ? (
                <button type="button" onClick={() => setMode({ remove: l.key, uri: l.uri })} className="inline-flex items-center gap-1 text-xs text-muted hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">No booking link on Google yet.</p>
      )}
      {hasWebsite ? (
        <Button variant="outline" size="sm" className="mt-3" onClick={() => setMode("add")}>
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden /> Add your ShootPortal booking page
        </Button>
      ) : null}
      {mode ? (
        <GbpModal title={mode === "add" ? "Add booking link" : "Remove booking link"} onClose={() => setMode(null)}>
          <ApprovalBox
            profileTitle={profileTitle}
            lines={[mode === "add" ? "Add an Appointment link to your website’s booking request page" : `Remove ${(mode as { uri: string }).uri}`]}
            verb={mode === "add" ? "Add to Google" : "Remove from Google"}
            busy={busy}
            onCancel={() => setMode(null)}
            onApprove={(t) => void run(t)}
            note={<span className="inline-flex items-center gap-1"><ShieldCheck className="h-3 w-3" aria-hidden /> Google may take a little while to show the button.</span>}
          />
        </GbpModal>
      ) : null}
    </Section>
  );
}
