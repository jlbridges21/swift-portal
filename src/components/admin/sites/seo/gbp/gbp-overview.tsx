"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AlertCircle, ArrowRight, CheckCircle2, Circle, CircleDashed, ImagePlus, Lightbulb, MessageSquareReply, MinusCircle, Pencil, Share2, ShieldAlert } from "lucide-react";
import type { GbpView } from "@/lib/google-seo/types";
import type { AutoChecklistItem, ChecklistStatus, GbpProfileView, GbpRecommendation, GbpTarget, ReviewsView, SyncRow } from "@/lib/google-business-profile/types";
import { Disclosure, StatCard, StatusPill, copyText, type Tone } from "@/components/admin/sites/seo/ui";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";
import { Stars } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

const STATUS: Record<ChecklistStatus, { label: string; tone: Tone; icon: typeof CheckCircle2 }> = {
  complete: { label: "Complete", tone: "good", icon: CheckCircle2 },
  improve: { label: "Suggested improvement", tone: "accent", icon: Lightbulb },
  differs: { label: "Information differs", tone: "warn", icon: AlertCircle },
  missing: { label: "Missing information", tone: "issue", icon: Circle },
  verification_required: { label: "Verification required", tone: "warn", icon: ShieldAlert },
  unknown: { label: "Unable to check automatically", tone: "muted", icon: CircleDashed },
  not_applicable: { label: "Not applicable", tone: "muted", icon: MinusCircle },
};

export function GbpOverview({
  gbp,
  profile,
  recs,
  sync,
  reviews,
  onGo,
}: {
  gbp: GbpView;
  profile: GbpProfileView | null;
  recs: GbpRecommendation[];
  sync: SyncRow[];
  reviews: ReviewsView | null;
  onGo: (t: GbpTarget) => void;
}) {
  const m = gbp.manage;
  const differences = sync.filter((r) => !r.match).length;
  const summary = reviews ? { avg: reviews.averageRating, total: reviews.totalReviewCount, unanswered: reviews.reviews.filter((r) => !r.reply).length } : m.reviewsSummary ? { avg: m.reviewsSummary.averageRating, total: m.reviewsSummary.total, unanswered: m.reviewsSummary.unanswered } : null;
  const reviewLink = gbp.reviewUrl ?? profile?.newReviewUri ?? null;

  const actions = [
    { label: "Edit profile", icon: Pencil, onClick: () => onGo("info") },
    { label: "Respond to reviews", icon: MessageSquareReply, onClick: () => onGo(summary?.unanswered ? "reviews:unanswered" : "reviews") },
    { label: "Add photos", icon: ImagePlus, onClick: () => onGo("photos:add") },
    {
      label: "Share review link",
      icon: Share2,
      onClick: async () => {
        if (!reviewLink) return onGo("reviews");
        if (typeof navigator !== "undefined" && "share" in navigator) {
          try {
            await navigator.share({ title: "Leave us a review on Google", url: reviewLink });
            return;
          } catch {
            // fall through to copy
          }
        }
        void copyText(reviewLink, "Review link copied");
      },
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Google rating" value={summary?.avg != null ? summary.avg.toFixed(1) : "—"} sub={summary?.avg != null ? <Stars value={summary.avg} /> : "Open Reviews to load"} onClick={() => onGo("reviews")} />
        <StatCard label="Reviews on Google" value={summary?.total ?? "—"} sub={summary ? "Total reported by Google" : "Open Reviews to load"} onClick={() => onGo("reviews")} />
        <StatCard label="Awaiting a reply" value={summary ? summary.unanswered : "—"} sub={summary ? (summary.unanswered ? "A short thank-you goes a long way" : "All caught up") : "Open Reviews to load"} onClick={() => onGo("reviews:unanswered")} />
        <StatCard label="Profile differences" value={profile ? differences : "—"} sub={profile ? (differences ? "Between Google and ShootPortal" : "In sync with ShootPortal") : "Loading…"} onClick={() => onGo("info")} />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {actions.map((a) => (
          <button key={a.label} type="button" onClick={() => void a.onClick()} className="flex items-center gap-2.5 rounded-xl bg-card px-3.5 py-3 text-left text-sm font-medium text-heading ring-1 ring-inset ring-border transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
            <a.icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
            {a.label}
          </button>
        ))}
      </div>

      <section className="rounded-xl bg-card p-4 ring-1 ring-inset ring-border sm:p-5" aria-labelledby="gbp-recs">
        <h2 id="gbp-recs" className="text-[15px] font-semibold text-heading">Suggestions</h2>
        {!profile ? (
          <p className="mt-2 text-sm text-muted">Suggestions appear once your profile loads from Google.</p>
        ) : recs.length ? (
          <ul className="mt-1 divide-y divide-border">
            {recs.slice(0, 5).map((r) => (
              <li key={r.id} className="flex items-start gap-3 py-3">
                <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", r.kind === "issue" ? "bg-amber-50 text-amber-700 surface-dark:bg-amber-500/10 surface-dark:text-amber-300" : "bg-accent-subtle text-accent")}>
                  {r.kind === "issue" ? <AlertCircle className="h-4 w-4" aria-hidden /> : <Lightbulb className="h-4 w-4" aria-hidden />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-heading">{r.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{r.body}</p>
                </div>
                {r.action ? (
                  <button type="button" onClick={() => onGo(r.action!.target)} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap pt-1 text-sm font-medium text-accent hover:underline">
                    {r.action.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 flex items-center gap-2 text-sm text-muted">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> Your profile looks complete. Keep adding fresh photos and replying to reviews.
          </p>
        )}
      </section>
    </div>
  );
}

/** The optimization checklist — automatic where Google data allows, manual ticks only where it can't. */
export function ChecklistPanel({ gbp, checklist, onGo }: { gbp: GbpView; checklist: AutoChecklistItem[]; onGo: (t: GbpTarget) => void }) {
  const router = useRouter();
  const [manual, setManual] = useState(gbp.wizard.checklist);
  const complete = checklist.filter((i) => i.status === "complete" || i.status === "not_applicable").length;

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
    <Disclosure id="gbp-checklist" title="Profile optimization checklist" description={`${complete} of ${checklist.length} complete · checked against your live Google profile where possible`}>
      <ul className="-my-1 divide-y divide-border">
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
    </Disclosure>
  );
}
