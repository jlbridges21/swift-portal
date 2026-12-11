"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { AssetReview } from "@/lib/types";
import {
  REVIEW_LOCKED_MESSAGE,
  reviewAssetKey,
  type AssetReviewComment,
  type ReviewAssetType,
  type ReviewStatusInput,
} from "@/lib/asset-review-shared";

export type ReviewStatus = "approved" | "rejected" | "pending";
export type ReviewRef = { type: ReviewAssetType; id: string };

/**
 * Approvals + comment threads for one project's deliverables, shared by the client portal
 * (mode "client": approve / un-approve / request changes / comment) and the admin project page
 * (mode "studio": read approvals, read and reply to threads).
 */
export type DeliverableReviewController = {
  projectId: string;
  mode: "client" | "studio";
  statusOf: (ref: ReviewRef) => ReviewStatus;
  commentsFor: (ref: ReviewRef) => AssetReviewComment[];
  commentCount: (ref: ReviewRef) => number;
  /** null while loading; false until migration v155 is applied (the Comment panel is hidden). */
  commentsAvailable: boolean | null;
  totalComments: number;
  approvedCount: number;
  rejectedCount: number;
  total: number;
  /** Paid or delivered: approvals can't change any more. */
  locked: boolean;
  /** Business preview of the client portal: controls explain instead of saving. */
  readOnlyReason: string | null;
  /** The item whose approval is being saved. */
  busyKey: string | null;
  setStatus: (ref: ReviewRef, status: ReviewStatusInput, feedback?: string) => Promise<boolean>;
  approveMany: (refs: ReviewRef[]) => Promise<boolean>;
  addComment: (ref: ReviewRef, body: string) => Promise<boolean>;
  refreshComments: () => void;
};

function statusMapFrom(reviews: AssetReview[]): Map<string, ReviewStatus> {
  const map = new Map<string, ReviewStatus>();
  for (const r of reviews) {
    if (r.status === "approved" || r.status === "rejected") map.set(reviewAssetKey(r.asset_type, r.asset_id), r.status);
  }
  return map;
}

async function errorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => ({}))) as { error?: string; locked?: boolean };
  return { message: data.error || fallback, locked: Boolean(data.locked) };
}

export function useDeliverableReview(options: {
  projectId: string;
  initialReviews: AssetReview[];
  /** Every item in the review, in viewer order (drives counts and "all approved"). */
  items: ReviewRef[];
  mode: "client" | "studio";
  enabled: boolean;
  locked: boolean;
  /** Project status is awaiting payment: un-approving moves it back, so the page refreshes. */
  awaitingPayment?: boolean;
  readOnlyReason?: string | null;
}): DeliverableReviewController {
  const { projectId, initialReviews, items, mode, enabled, awaitingPayment = false } = options;
  const router = useRouter();
  const [statuses, setStatuses] = useState(() => statusMapFrom(initialReviews));
  const statusesRef = useRef(statuses);
  useEffect(() => {
    statusesRef.current = statuses;
  }, [statuses]);
  // Fresh server data (router.refresh after a project status change) replaces local state.
  useEffect(() => {
    setStatuses(statusMapFrom(initialReviews));
  }, [initialReviews]);

  const [lockedByServer, setLockedByServer] = useState(false);
  const locked = options.locked || lockedByServer;
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [comments, setComments] = useState<AssetReviewComment[]>([]);
  const [commentsAvailable, setCommentsAvailable] = useState<boolean | null>(null);

  const refreshComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/asset-reviews/comments?project_id=${encodeURIComponent(projectId)}`, {
        credentials: "include",
      });
      if (!res.ok) {
        setCommentsAvailable((prev) => prev ?? false);
        return;
      }
      const data = (await res.json()) as { available?: boolean; comments?: AssetReviewComment[] };
      setCommentsAvailable(data.available !== false);
      setComments(data.comments ?? []);
    } catch {
      setCommentsAvailable((prev) => prev ?? false);
    }
  }, [projectId]);

  useEffect(() => {
    if (!enabled) return;
    void refreshComments();
    // Replies from the other side show up when the person comes back to the tab.
    const onVisible = () => {
      if (document.visibilityState === "visible") void refreshComments();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [enabled, refreshComments]);

  const byKey = useMemo(() => {
    const map = new Map<string, AssetReviewComment[]>();
    for (const c of comments) {
      const key = reviewAssetKey(c.asset_type, c.asset_id);
      const list = map.get(key);
      if (list) list.push(c);
      else map.set(key, [c]);
    }
    return map;
  }, [comments]);

  const counts = useMemo(() => {
    let approved = 0;
    let rejected = 0;
    for (const it of items) {
      const s = statuses.get(reviewAssetKey(it.type, it.id));
      if (s === "approved") approved++;
      else if (s === "rejected") rejected++;
    }
    return { approved, rejected };
  }, [items, statuses]);

  const readOnlyReason = options.readOnlyReason ?? null;

  const setStatus = useCallback(
    async (ref: ReviewRef, status: ReviewStatusInput, feedback?: string) => {
      if (mode !== "client") return false;
      if (readOnlyReason) {
        toast.message(readOnlyReason);
        return false;
      }
      const key = reviewAssetKey(ref.type, ref.id);
      const previous = statusesRef.current.get(key) ?? "pending";
      if (locked && status !== "approved") {
        toast.message(REVIEW_LOCKED_MESSAGE);
        return false;
      }
      const apply = (next: ReviewStatus) =>
        setStatuses((prev) => {
          const map = new Map(prev);
          if (next === "pending") map.delete(key);
          else map.set(key, next);
          return map;
        });
      apply(status);
      setBusyKey(key);
      try {
        const res = await fetch("/api/asset-reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ project_id: projectId, asset_type: ref.type, asset_id: ref.id, status, feedback: feedback || null }),
        });
        if (!res.ok) {
          const err = await errorMessage(res, "Couldn't save that. Please try again.");
          if (err.locked) setLockedByServer(true);
          apply(previous);
          toast.error(err.message);
          return false;
        }
        // Project status may have moved (all approved → final payment, or back to review).
        const nowAll =
          status === "approved" &&
          items.every((it) => {
            const k = reviewAssetKey(it.type, it.id);
            return k === key || statusesRef.current.get(k) === "approved";
          });
        if (nowAll || (awaitingPayment && previous === "approved" && status !== "approved")) router.refresh();
        return true;
      } catch {
        apply(previous);
        toast.error("Couldn't save that. Check your connection and try again.");
        return false;
      } finally {
        setBusyKey((k) => (k === key ? null : k));
      }
    },
    [mode, readOnlyReason, locked, projectId, items, awaitingPayment, router]
  );

  const approveMany = useCallback(
    async (refs: ReviewRef[]) => {
      if (mode !== "client" || refs.length === 0) return false;
      if (readOnlyReason) {
        toast.message(readOnlyReason);
        return false;
      }
      const before = statusesRef.current;
      setStatuses((prev) => {
        const map = new Map(prev);
        for (const r of refs) map.set(reviewAssetKey(r.type, r.id), "approved");
        return map;
      });
      setBusyKey("bulk");
      try {
        const res = await fetch("/api/asset-reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            project_id: projectId,
            status: "approved",
            items: refs.map((r) => ({ asset_type: r.type, asset_id: r.id })),
          }),
        });
        if (!res.ok) {
          setStatuses(before);
          toast.error((await errorMessage(res, "Couldn't approve those. Please try again.")).message);
          return false;
        }
        toast.success(refs.length === 1 ? "Approved" : `Approved ${refs.length} items`);
        router.refresh();
        return true;
      } catch {
        setStatuses(before);
        toast.error("Couldn't approve those. Check your connection and try again.");
        return false;
      } finally {
        setBusyKey(null);
      }
    },
    [mode, readOnlyReason, projectId, router]
  );

  const addComment = useCallback(
    async (ref: ReviewRef, body: string) => {
      const text = body.trim();
      if (!text) return false;
      if (readOnlyReason) {
        toast.message(readOnlyReason);
        return false;
      }
      try {
        const res = await fetch("/api/asset-reviews/comments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ project_id: projectId, asset_type: ref.type, asset_id: ref.id, body: text }),
        });
        if (!res.ok) {
          toast.error((await errorMessage(res, "Couldn't send your comment. Please try again.")).message);
          return false;
        }
        const data = (await res.json()) as { comment?: AssetReviewComment };
        if (data.comment) setComments((prev) => [...prev, data.comment!]);
        return true;
      } catch {
        toast.error("Couldn't send your comment. Check your connection and try again.");
        return false;
      }
    },
    [projectId, readOnlyReason]
  );

  return useMemo<DeliverableReviewController>(
    () => ({
      projectId,
      mode,
      statusOf: (ref) => statuses.get(reviewAssetKey(ref.type, ref.id)) ?? "pending",
      commentsFor: (ref) => byKey.get(reviewAssetKey(ref.type, ref.id)) ?? [],
      commentCount: (ref) => byKey.get(reviewAssetKey(ref.type, ref.id))?.length ?? 0,
      commentsAvailable,
      totalComments: comments.length,
      approvedCount: counts.approved,
      rejectedCount: counts.rejected,
      total: items.length,
      locked,
      readOnlyReason,
      busyKey,
      setStatus,
      approveMany,
      addComment,
      refreshComments: () => void refreshComments(),
    }),
    [projectId, mode, statuses, byKey, commentsAvailable, comments.length, counts, items.length, locked, readOnlyReason, busyKey, setStatus, approveMany, addComment, refreshComments]
  );
}
