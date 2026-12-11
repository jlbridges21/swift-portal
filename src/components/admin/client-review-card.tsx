"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCheck, MessageSquare, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReviewMediaViewer } from "@/components/projects/media-viewer/review-media-viewer";
import {
  buildReviewItems,
  viewerItemId,
  viewerItemRef,
  type MediaViewerItem,
} from "@/components/projects/media-viewer/media-viewer-items";
import {
  useDeliverableReview,
  type DeliverableReviewController,
} from "@/components/projects/media-viewer/use-deliverable-review";
import type { PhotoReviewBadge } from "@/components/admin/admin-photo-grid";
import { isClientVisibleMedia, isClientVisibleTour } from "@/lib/client-media";
import { isReviewStage } from "@/lib/asset-review-shared";
import type { AssetReview, MediaAsset, Tour } from "@/lib/types";
import { fetchVideoPlayback } from "@/lib/video-stream/client";

export type AdminClientReview = {
  controller: DeliverableReviewController;
  items: MediaViewerItem[];
  /** Show the card and grid badges (in review, or there is review history to read). */
  visible: boolean;
  reviewFor: (photoId: string) => PhotoReviewBadge | null;
};

/** The studio's read-and-reply side of the client review: same items, approvals and threads the client sees. */
export function useAdminClientReview(input: {
  projectId: string;
  status: string;
  assetReviews: AssetReview[];
  /** Every media asset on the project (any type, any visibility). */
  media: MediaAsset[];
  tours: Tour[];
  sections: { photos: boolean; videos: boolean; tours: boolean; documents: boolean };
}): AdminClientReview {
  const { media, tours, sections } = input;
  const items = useMemo(() => {
    const visible = media.filter(isClientVisibleMedia);
    return buildReviewItems({
      photos: visible.filter((m) => m.media_type === "photo"),
      videos: visible.filter((m) => m.media_type === "video"),
      tours: tours.filter(isClientVisibleTour),
      documents: visible.filter((m) => m.media_type === "document"),
      show: { photos: sections.photos, videos: sections.videos, tours: sections.tours, documents: sections.documents },
    });
  }, [media, tours, sections.photos, sections.videos, sections.tours, sections.documents]);
  const refs = useMemo(() => items.map(viewerItemRef), [items]);
  const inReview = isReviewStage(input.status);
  const enabled = inReview || input.assetReviews.length > 0;
  const controller = useDeliverableReview({
    projectId: input.projectId,
    initialReviews: input.assetReviews,
    items: refs,
    mode: "studio",
    enabled,
    locked: false,
  });
  const visible = items.length > 0 && (inReview || controller.totalComments > 0 || input.assetReviews.length > 0);
  const reviewFor = useCallback(
    (photoId: string): PhotoReviewBadge | null => {
      if (!visible) return null;
      const ref = { type: "photo" as const, id: photoId };
      return { status: controller.statusOf(ref), comments: controller.commentCount(ref) };
    },
    [visible, controller]
  );
  return { controller, items, visible, reviewFor };
}

function adminVideoPlayback(asset: MediaAsset) {
  return fetchVideoPlayback(`/api/media/download/${asset.id}`);
}

async function adminDownloadUrl(asset: MediaAsset, thumb?: boolean): Promise<string | null> {
  try {
    const res = await fetch(`/api/media/download/${asset.id}${thumb ? "?thumb=1" : ""}`, { credentials: "include" });
    const data = (await res.json()) as { url?: string | null };
    return data.url ?? null;
  } catch {
    return null;
  }
}

/**
 * Summary of the client's review on the admin project page, plus the same full-screen viewer the
 * client uses, read-only for approvals, where the studio reads and replies to each item's thread.
 */
export function ClientReviewCard({
  review,
  likedBy,
}: {
  review: AdminClientReview;
  /** Client names who hearted an item (photos and videos). */
  likedBy?: (item: MediaViewerItem) => string[];
}) {
  const { controller: ctrl, items } = review;
  const [openAt, setOpenAt] = useState<{ index: number; comments: boolean } | null>(null);
  const [linkPending, setLinkPending] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("review") === "comments") setLinkPending(true);
  }, []);

  const firstWithComments = useCallback(() => {
    for (let i = items.length - 1; i >= 0; i--) {
      if (ctrl.commentCount(viewerItemRef(items[i])) > 0) return i;
    }
    return -1;
  }, [items, ctrl]);

  // Links from comment notifications (?review=comments) open the latest thread.
  useEffect(() => {
    if (!linkPending || !review.visible || ctrl.commentsAvailable === null) return;
    setLinkPending(false);
    const url = new URL(window.location.href);
    url.searchParams.delete("review");
    window.history.replaceState(window.history.state, "", url.toString());
    const i = firstWithComments();
    setOpenAt({ index: Math.max(0, i), comments: i >= 0 });
  }, [linkPending, review.visible, ctrl.commentsAvailable, firstWithComments]);

  if (!review.visible) return null;

  const commentsLabel =
    ctrl.commentsAvailable === false
      ? null
      : `${ctrl.totalComments} comment${ctrl.totalComments === 1 ? "" : "s"}`;

  return (
    <section
      aria-label="Client review"
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center sm:p-4"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-heading">Client review</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <CheckCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
            {ctrl.approvedCount} of {ctrl.total} approved
          </span>
          {ctrl.rejectedCount > 0 ? (
            <span className="inline-flex items-center gap-1 text-amber-700">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> {ctrl.rejectedCount} need changes
            </span>
          ) : null}
          {commentsLabel ? (
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden /> {commentsLabel}
            </span>
          ) : null}
        </p>
      </div>
      <Button
        variant="outline"
        className="min-h-10 shrink-0"
        onClick={() => {
          const i = firstWithComments();
          setOpenAt({ index: Math.max(0, i), comments: i >= 0 });
        }}
      >
        <MessageSquare className="h-4 w-4" /> Open review
      </Button>

      {openAt ? (
        <ReviewMediaViewer
          key={`${openAt.index}-${viewerItemId(items[Math.min(openAt.index, items.length - 1)])}`}
          items={items}
          startIndex={openAt.index}
          onClose={() => setOpenAt(null)}
          getDownloadUrl={adminDownloadUrl}
          getVideoPlayback={adminVideoPlayback}
          downloadsAllowed={false}
          review={{ controller: ctrl, likedBy, startWithComments: openAt.comments }}
        />
      ) : null}
    </section>
  );
}
