"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, MessageSquareReply, Pencil, RefreshCw, Search, Trash2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GbpView } from "@/lib/google-seo/types";
import type { ReviewView, ReviewsView } from "@/lib/google-business-profile/types";
import { REPLY_SCENARIOS, replyTemplate, replyWarnings, reviewerFirstName, suggestScenario, type ReplyScenario } from "@/lib/google-business-profile/templates";
import { Notice, Section, StatusPill } from "@/components/admin/sites/seo/ui";
import { ReviewLinkTools } from "@/components/admin/sites/seo/review-tools";
import { useRouter } from "next/navigation";
import { ApprovalBox, Fresh, GbpModal, Stars, gbpFetch, newApprovalKey } from "@/components/admin/sites/seo/gbp/shared";
import { cn } from "@/lib/utils";

const PAGE = 15;
type Sort = "newest" | "oldest" | "highest" | "lowest";

function fmt(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function GbpReviews({
  gbp,
  reviews,
  onReviews,
  profileTitle,
  initialFilter,
  reviewUrl,
}: {
  gbp: GbpView;
  reviews: ReviewsView | null;
  onReviews: (r: ReviewsView) => void;
  profileTitle: string;
  initialFilter: "unanswered" | null;
  reviewUrl: string | null;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stars, setStars] = useState<number | null>(null);
  const [reply, setReply] = useState<"all" | "needs" | "responded">(initialFilter === "unanswered" ? "needs" : "all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<ReviewView | null>(null);
  const [removing, setRemoving] = useState<ReviewView | null>(null);

  const load = useCallback(
    async (refresh = false) => {
      setLoading(true);
      setError(null);
      const r = await gbpFetch<{ reviews: ReviewsView }>(`/api/seo/gbp/reviews${refresh ? "?refresh=1" : ""}`);
      setLoading(false);
      if (r.ok) onReviews(r.data.reviews);
      else setError(r.error);
    },
    [onReviews]
  );
  useEffect(() => {
    if (!reviews) void load();
  }, [reviews, load]);

  const list = useMemo(() => {
    let xs = reviews?.reviews ?? [];
    if (stars) xs = xs.filter((r) => r.stars === stars);
    if (reply === "needs") xs = xs.filter((r) => !r.reply);
    else if (reply === "responded") xs = xs.filter((r) => r.reply);
    const t = q.trim().toLowerCase();
    if (t) xs = xs.filter((r) => `${r.comment} ${r.reviewer} ${r.reply?.comment ?? ""}`.toLowerCase().includes(t));
    const time = (r: ReviewView) => r.createTime ?? r.updateTime ?? "";
    return [...xs].sort((a, b) => (sort === "newest" ? time(b).localeCompare(time(a)) : sort === "oldest" ? time(a).localeCompare(time(b)) : sort === "highest" ? b.stars - a.stars : a.stars - b.stars));
  }, [reviews, stars, reply, q, sort]);
  useEffect(() => setPage(1), [stars, reply, q, sort]);

  const replace = (r: ReviewView | null, id: string) => {
    if (!reviews) return;
    onReviews({ ...reviews, reviews: r ? reviews.reviews.map((x) => (x.id === id ? r : x)) : reviews.reviews });
  };

  const unansweredCount = reviews?.reviews.filter((r) => !r.reply).length ?? 0;
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews?.reviews.filter((r) => r.stars === s).length ?? 0 }));
  const loaded = reviews?.reviews.length ?? 0;

  return (
    <div className="space-y-5">
      <Section
        title="Google reviews"
        description="Real reviews from your Google profile. Replies are public and appear under your business name."
        actions={
          <>
            {reviews ? <Fresh at={reviews.fetchedAt} /> : null}
            <Button variant="outline" size="sm" onClick={() => void load(true)} disabled={loading}>
              <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} aria-hidden /> Refresh
            </Button>
          </>
        }
      >
        {error ? (
          <Notice tone="issue" title="Couldn’t load reviews">{error}</Notice>
        ) : !reviews ? (
          <div className="flex items-center gap-2 py-6 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading reviews from Google…
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-[220px_1fr]">
            <div>
              <p className="text-4xl font-semibold tabular-nums text-heading">{reviews.averageRating != null ? reviews.averageRating.toFixed(1) : "—"}</p>
              {reviews.averageRating != null ? <Stars value={reviews.averageRating} size="md" /> : null}
              <p className="mt-1 text-sm text-muted">{reviews.totalReviewCount ?? loaded} review{(reviews.totalReviewCount ?? loaded) === 1 ? "" : "s"} on Google</p>
              <ul className="mt-3 space-y-1">
                {dist.map(({ s, n }) => (
                  <li key={s}>
                    <button type="button" onClick={() => setStars(stars === s ? null : s)} className={cn("flex w-full items-center gap-2 rounded-md px-1 py-0.5 text-xs", stars === s ? "bg-accent-subtle" : "hover:bg-subtle")} aria-pressed={stars === s}>
                      <span className="w-3 tabular-nums text-muted">{s}</span>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-subtle">
                        <span className="block h-full rounded-full bg-amber-400" style={{ width: `${loaded ? (n / loaded) * 100 : 0}%` }} />
                      </span>
                      <span className="w-6 text-right tabular-nums text-muted">{n}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {reviews.truncated ? <p className="mt-2 text-xs text-muted">Showing the newest {loaded}. Filters apply to these.</p> : null}
              <div className="mt-4 space-y-1.5 text-xs">
                {gbp.manage.profile?.mapsUri ? (
                  <a href={gbp.manage.profile.mapsUri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                    Open your profile on Google <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                ) : null}
                {reviewUrl ? (
                  <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent hover:underline">
                    Your review link <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[180px] flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                  <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reviews" className="h-9 pl-9" aria-label="Search reviews" />
                </div>
                <div className="flex rounded-lg bg-subtle p-0.5" role="tablist" aria-label="Reply status">
                  {([
                    ["all", "All reviews"],
                    ["needs", `Needs response${unansweredCount ? ` (${unansweredCount})` : ""}`],
                    ["responded", "Responded"],
                  ] as const).map(([k, l]) => (
                    <button key={k} type="button" role="tab" aria-selected={reply === k} onClick={() => setReply(k)} className={cn("whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium", reply === k ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading")}>
                      {l}
                    </button>
                  ))}
                </div>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-9 rounded-lg border border-border bg-card px-2 text-sm" aria-label="Sort reviews">
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="highest">Highest rated</option>
                  <option value="lowest">Lowest rated</option>
                </select>
                {stars ? (
                  <button type="button" onClick={() => setStars(null)} className="text-xs text-accent hover:underline">
                    Clear {stars}★ filter
                  </button>
                ) : null}
              </div>

              {list.length ? (
                <ul className="mt-3 divide-y divide-border">
                  {list.slice(0, page * PAGE).map((r) => (
                    <ReviewItem key={r.id} r={r} onReply={() => setEditing(r)} onRemove={() => setRemoving(r)} />
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-center text-sm text-muted">{loaded ? reply === "needs" && !stars && !q ? "All available reviews have received responses." : "No reviews match these filters." : "No Google reviews yet. Share your review link with your clients."}</p>
              )}
              {list.length > page * PAGE ? (
                <div className="mt-3 text-center">
                  <Button variant="outline" size="sm" onClick={() => setPage(page + 1)}>
                    Show more ({list.length - page * PAGE})
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </Section>

      <Section id="collect-reviews" title="Collect more reviews" description="Make it easy for clients to share their honest feedback.">
        <ReviewLinkTools reviewUrl={gbp.reviewUrl ?? reviewUrl} businessName={gbp.prepared.name} onSaved={() => router.refresh()} />
      </Section>

      {editing ? <ReplyEditor review={editing} businessName={gbp.prepared.name} profileTitle={profileTitle} onClose={() => setEditing(null)} onDone={(r) => (replace(r, editing.id), setEditing(null))} /> : null}
      {removing ? <RemoveReply review={removing} profileTitle={profileTitle} onClose={() => setRemoving(null)} onDone={(r) => (replace(r ?? { ...removing, reply: null }, removing.id), setRemoving(null))} /> : null}
    </div>
  );
}

function ReviewItem({ r, onReply, onRemove }: { r: ReviewView; onReply: () => void; onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  const long = r.comment.length > 360;
  return (
    <li className="py-4">
      <div className="flex items-start gap-3">
        {r.reviewerPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.reviewerPhoto} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
        ) : (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-subtle text-muted">
            <UserRound className="h-4 w-4" aria-hidden />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-sm font-semibold text-heading">{r.reviewer}</p>
            <Stars value={r.stars} />
            <span className="text-xs text-muted">
              {fmt(r.createTime)}
              {r.updateTime && r.createTime && r.updateTime.slice(0, 10) !== r.createTime.slice(0, 10) ? ` · edited ${fmt(r.updateTime)}` : ""}
            </span>
            {!r.reply ? <StatusPill tone="warn">No reply</StatusPill> : null}
          </div>
          {r.comment ? (
            <p className="mt-1 whitespace-pre-wrap break-words text-sm text-foreground">
              {long && !open ? `${r.comment.slice(0, 360)}…` : r.comment}
              {long ? (
                <button type="button" onClick={() => setOpen(!open)} className="ml-1 text-xs font-medium text-accent hover:underline">
                  {open ? "Less" : "More"}
                </button>
              ) : null}
            </p>
          ) : (
            <p className="mt-1 text-sm italic text-muted">Rating only — no written review.</p>
          )}
          {r.reply ? (
            <div className="mt-2 rounded-lg border-l-2 border-accent bg-subtle px-3 py-2">
              <p className="text-xs font-medium text-muted">Your reply{r.reply.updateTime ? ` · ${fmt(r.reply.updateTime)}` : ""}</p>
              <p className="mt-0.5 whitespace-pre-wrap break-words text-sm text-foreground">{r.reply.comment}</p>
            </div>
          ) : null}
          <div className="mt-2 flex gap-3">
            <button type="button" onClick={onReply} className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
              {r.reply ? <Pencil className="h-3.5 w-3.5" aria-hidden /> : <MessageSquareReply className="h-3.5 w-3.5" aria-hidden />}
              {r.reply ? "Edit reply" : "Reply"}
            </button>
            {r.reply ? (
              <button type="button" onClick={onRemove} className="inline-flex items-center gap-1 text-xs text-muted hover:text-red-600">
                <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove reply
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </li>
  );
}

function ReplyEditor({ review, businessName, profileTitle, onClose, onDone }: { review: ReviewView; businessName: string; profileTitle: string; onClose: () => void; onDone: (r: ReviewView | null) => void }) {
  const first = reviewerFirstName(review.reviewer, review.anonymous);
  const [scenario, setScenario] = useState<ReplyScenario>(suggestScenario(review.stars, review.comment));
  const [text, setText] = useState(review.reply?.comment ?? replyTemplate(suggestScenario(review.stars, review.comment), { firstName: first, businessName }));
  const [step, setStep] = useState<"write" | "approve">("write");
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const warnings = replyWarnings(text);
  const bytes = new TextEncoder().encode(text).length;

  const publish = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch<{ review: ReviewView | null }>("/api/seo/gbp/reviews", { method: "POST", body: { action: "reply", reviewId: review.id, comment: text, consentText, idempotencyKey: key.current } });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success(review.reply ? "Reply updated on Google" : "Reply published on Google");
    onDone(r.data.review ?? { ...review, reply: { comment: text, updateTime: new Date().toISOString() } });
  };

  return (
    <GbpModal title={review.reply ? "Edit your reply" : "Reply to review"} eyebrow={`${review.reviewer} · ${review.stars}★`} onClose={onClose}>
      <div className="space-y-4">
        <blockquote className="rounded-lg bg-subtle px-3 py-2 text-sm text-foreground">{review.comment || <span className="italic text-muted">Rating only</span>}</blockquote>
        {step === "write" ? (
          <>
            <div>
              <p className="text-xs font-medium text-muted">Start from a template (optional)</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {REPLY_SCENARIOS.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => (setScenario(s.key), setText(replyTemplate(s.key, { firstName: first, businessName })))}
                    className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", scenario === s.key ? "border-accent bg-accent-subtle text-accent" : "border-border hover:bg-subtle")}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} aria-label="Reply" />
              <div className="mt-1 flex justify-between text-xs text-muted">
                <span>Make it personal — mention something specific only if it’s already public.</span>
                <span className={cn(bytes > 4096 && "text-red-600")}>{text.length} characters</span>
              </div>
              {warnings.map((w) => (
                <p key={w} className="mt-1 text-xs text-amber-700">
                  {w}
                </p>
              ))}
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-xs font-medium text-muted">Preview on Google</p>
              <p className="mt-1 text-xs font-semibold text-heading">Response from the owner</p>
              <p className="mt-0.5 whitespace-pre-wrap break-words text-sm text-foreground">{text || "…"}</p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="accent" disabled={!text.trim() || bytes > 4096} onClick={() => setStep("approve")}>
                Continue
              </Button>
            </div>
          </>
        ) : (
          <ApprovalBox
            profileTitle={profileTitle}
            lines={[`${review.reply ? "Replace your reply" : "Publish a public reply"} to ${review.reviewer}’s ${review.stars}-star review`, `“${text.length > 160 ? `${text.slice(0, 160)}…` : text}”`]}
            verb={review.reply ? "Update reply on Google" : "Publish reply"}
            busy={busy}
            onCancel={() => setStep("write")}
            onApprove={(t) => void publish(t)}
          />
        )}
      </div>
    </GbpModal>
  );
}

function RemoveReply({ review, profileTitle, onClose, onDone }: { review: ReviewView; profileTitle: string; onClose: () => void; onDone: (r: ReviewView | null) => void }) {
  const [busy, setBusy] = useState(false);
  const key = useRef(newApprovalKey());
  const run = async (consentText: string) => {
    setBusy(true);
    const r = await gbpFetch<{ review: ReviewView | null }>("/api/seo/gbp/reviews", { method: "POST", body: { action: "delete_reply", reviewId: review.id, consentText, idempotencyKey: key.current } });
    setBusy(false);
    key.current = newApprovalKey();
    if (!r.ok) return toast.error(r.error);
    toast.success("Reply removed from Google");
    onDone(r.data.review);
  };
  return (
    <GbpModal title="Remove your reply?" onClose={onClose}>
      <ApprovalBox profileTitle={profileTitle} lines={[`Delete your public reply to ${review.reviewer}’s review. The review itself stays on Google.`]} verb="Remove reply" busy={busy} onCancel={onClose} onApprove={(t) => void run(t)} />
    </GbpModal>
  );
}
