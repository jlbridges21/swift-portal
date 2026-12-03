"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AlertCircle, ArrowRight, CheckCircle2, Circle, CircleDashed, Images, Lightbulb, MinusCircle, ShieldAlert } from "lucide-react";
import type { GbpView } from "@/lib/google-seo/types";
import type { AutoChecklistItem, ChecklistStatus, GbpProfileView, GbpRecommendation, GbpTarget, ReviewsView, SyncRow } from "@/lib/google-business-profile/types";
import { Section, StatusPill, type Tone } from "@/components/admin/sites/seo/ui";
import { patchProfile, ReviewLinkTools } from "@/components/admin/sites/seo/review-tools";
import { Stars } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

const STATUS: Record<ChecklistStatus, { label: string; tone: Tone; icon: typeof CheckCircle2 }> = {
  complete: { label: "Complete", tone: "good", icon: CheckCircle2 },
  improve: { label: "Recommended improvement", tone: "accent", icon: Lightbulb },
  differs: { label: "Information differs", tone: "warn", icon: AlertCircle },
  missing: { label: "Missing", tone: "issue", icon: Circle },
  verification_required: { label: "Verification required", tone: "warn", icon: ShieldAlert },
  unknown: { label: "Can’t check automatically", tone: "muted", icon: CircleDashed },
  not_applicable: { label: "Not applicable", tone: "muted", icon: MinusCircle },
};

export function GbpOverview({
  gbp,
  profile,
  recs,
  checklist,
  sync,
  reviews,
  onGo,
}: {
  gbp: GbpView;
  profile: GbpProfileView | null;
  recs: GbpRecommendation[];
  checklist: AutoChecklistItem[];
  sync: SyncRow[];
  reviews: ReviewsView | null;
  onGo: (t: GbpTarget) => void;
}) {
  const router = useRouter();
  const m = gbp.manage;
  const [manual, setManual] = useState(gbp.wizard.checklist);
  const differences = sync.filter((r) => !r.match);
  const complete = checklist.filter((i) => i.status === "complete" || i.status === "not_applicable").length;
  const summary = reviews ? { avg: reviews.averageRating, total: reviews.totalReviewCount, unanswered: reviews.reviews.filter((r) => !r.reply).length } : m.reviewsSummary ? { avg: m.reviewsSummary.averageRating, total: m.reviewsSummary.total, unanswered: m.reviewsSummary.unanswered } : null;

  const toggleManual = async (key: string) => {
    const next = { ...manual, [key]: !manual[key as keyof typeof manual] };
    setManual(next);
    const r = await patchProfile({ wizard: { ...gbp.wizard, checklist: next } });
    if (!r.ok) {
      setManual(manual);
      toast.error(r.error ?? "Couldn’t save.");
    } else router.refresh();
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Section title="Recommended next steps" description="From your real Google profile and ShootPortal data. Nothing is published without your approval." actions={<Lightbulb className="h-4 w-4 text-muted" aria-hidden />}>
          {!profile ? (
            <p className="text-sm text-muted">Recommendations appear once your profile loads from Google.</p>
          ) : recs.length ? (
            <ul className="space-y-2">
              {recs.slice(0, 6).map((r) => (
                <li key={r.id} className={cn("rounded-xl border px-4 py-3", r.kind === "issue" ? "border-amber-200 surface-dark:border-amber-500/30" : "border-border")}>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill tone={r.kind === "issue" ? "warn" : "accent"}>{r.kind === "issue" ? "Needs attention" : "Opportunity"}</StatusPill>
                    <p className="text-sm font-semibold text-heading">{r.title}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">{r.body}</p>
                  {r.action ? (
                    <button type="button" onClick={() => onGo(r.action!.target)} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
                      {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> Your profile looks complete. Keep adding fresh photos and replying to reviews.
            </p>
          )}
        </Section>

        <div className="space-y-5">
          <Section title="ShootPortal ↔ Google" description="Business information on both sides.">
            {profile ? (
              differences.length ? (
                <div>
                  <p className="text-sm text-foreground">
                    <span className="font-semibold text-heading">{differences.length}</span> difference{differences.length === 1 ? "" : "s"} to review: {differences.map((d) => d.label.toLowerCase()).join(", ")}.
                  </p>
                  <button type="button" onClick={() => onGo("info")} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-medium text-accent-foreground hover:opacity-90">
                    Review differences <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              ) : (
                <p className="flex items-center gap-2 text-sm text-muted">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden /> In sync
                </p>
              )
            ) : (
              <p className="text-sm text-muted">Loading…</p>
            )}
          </Section>

          {m.photoSuggestion ? (
            <Section title="Share your latest work" description="Fresh photos help customers see what you do.">
              <div className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                  <Images className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-sm text-foreground">
                  Your recent {m.photoSuggestion.place ? `${m.photoSuggestion.place} ` : ""}project <span className="font-medium text-heading">“{m.photoSuggestion.projectTitle}”</span> has {m.photoSuggestion.count} public portfolio photo{m.photoSuggestion.count === 1 ? "" : "s"} that could showcase your latest work on Google.
                </p>
              </div>
              <button type="button" onClick={() => onGo("photos:add")} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-accent-subtle">
                Review photos <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </Section>
          ) : null}

          <Section title="Google reviews" description={summary ? undefined : "Open Reviews to load them from Google."} actions={<button type="button" onClick={() => onGo("reviews")} className="text-sm font-medium text-accent hover:underline">Open</button>}>
            {summary ? (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <div>
                  <p className="text-2xl font-semibold tabular-nums text-heading">{summary.avg != null ? summary.avg.toFixed(1) : "—"}</p>
                  {summary.avg != null ? <Stars value={summary.avg} /> : null}
                </div>
                <div className="text-sm text-muted">
                  <p>
                    <span className="font-semibold tabular-nums text-heading">{summary.total ?? "—"}</span> reviews on Google
                  </p>
                  <p>
                    <span className="font-semibold tabular-nums text-heading">{summary.unanswered}</span> without a reply
                  </p>
                </div>
              </div>
            ) : null}
          </Section>
        </div>
      </div>

      <Section id="gbp-checklist" title="Profile optimization checklist" description={`${complete} of ${checklist.length} complete · checked against your live Google profile where possible`}>
        <ul className="divide-y divide-border">
          {checklist.map((i) => {
            const meta = STATUS[i.status];
            const Icon = meta.icon;
            return (
              <li key={i.key} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", i.status === "complete" ? "text-emerald-600" : i.status === "missing" ? "text-red-500" : i.status === "differs" || i.status === "verification_required" ? "text-amber-600" : "text-muted")} aria-hidden />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-heading">{i.label}</p>
                    <p className="break-words text-xs text-muted">
                      {i.detail}
                      {i.automatic ? " · from Google" : ""}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 pl-7 sm:pl-0">
                  <StatusPill tone={meta.tone}>{meta.label}</StatusPill>
                  {!i.automatic ? (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted">
                      <input type="checkbox" checked={Boolean(manual[i.key as keyof typeof manual])} onChange={() => void toggleManual(i.key)} className="h-3.5 w-3.5 rounded border-border" />
                      Done
                    </label>
                  ) : null}
                  {i.action ? (
                    <button type="button" onClick={() => onGo(i.action!.target)} className="text-xs font-medium text-accent hover:underline">
                      {i.action.label}
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted">A complete profile helps customers, but no checklist guarantees a position on Google Maps — Google decides rankings.</p>
      </Section>

      <Section id="reviews" title="Ask for reviews" description="Make it easy for happy clients to leave an honest review. Never offer incentives or only ask happy clients.">
        <ReviewLinkTools reviewUrl={gbp.reviewUrl} businessName={gbp.prepared.name} onSaved={() => router.refresh()} />
      </Section>
    </div>
  );
}
