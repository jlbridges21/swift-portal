"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { MediaAsset } from "@/lib/types";
import type { VideoReviewListItem } from "@/lib/video-reviews";
import type {
  VideoReviewCommentCounts,
  VideoReviewCommentEnriched,
  VideoReviewCommentThread,
  VideoReviewCommentView,
} from "@/lib/video-review-comment-model";
import { commentTimestampForSubmit, shouldClearDraftMark } from "@/lib/video-review-composer";
import { computeVideoContentRect, normalizedPointToPercent } from "@/lib/video-review-coords";
import { resolveVideoSurfaceClick, resolveVisibleDot, type VisibleDot } from "@/lib/video-review-player-interaction";
import { findPlaybackActiveCommentId } from "@/lib/video-review-playback-follow";
import {
  mergeCommentStore,
  populateCommentStore,
  snapshotFromCommentStore,
  type VideoReviewPollResult,
} from "@/lib/video-review-poll-merge";
import { clusterEnrichedReviewComments, type TimelineMarkerCluster } from "@/lib/video-review-timeline-markers";
import { useVideoReviewPoll } from "@/lib/use-video-review-poll";

type Point = { x: number; y: number };

/** Where a lightbox video's timestamped comments live: the review version made from this asset. */
export type LightboxVideoLink = {
  reviewId: string;
  versionId: string;
  versionNumber: number;
  versionCount: number;
};

const EMPTY_COUNTS: VideoReviewCommentCounts = {
  all: 0,
  unresolved: 0,
  resolved: 0,
};

/**
 * Timestamped video comments inside the review lightbox: the same review, versions, marks,
 * replies and resolve/reopen as the full video review page, driven from the lightbox's own
 * <video>. A first comment on a video with no review yet creates one (lazy-comment API).
 */
export function useLightboxVideoReview(options: {
  projectId: string;
  /** The uploaded video on screen (null for photos, tours, documents and YouTube embeds). */
  asset: MediaAsset | null;
  /** Load the project's reviews (review mode is on). */
  enabled: boolean;
  /** Business preview of the client portal: explain instead of saving. */
  readOnlyReason: string | null;
}) {
  const { projectId, asset, enabled, readOnlyReason } = options;
  const assetId = asset?.id ?? null;

  // ---------------------------------------------------------------------------
  // asset → review version (one list request per project)
  // ---------------------------------------------------------------------------
  const [links, setLinks] = useState<Map<string, LightboxVideoLink> | null>(null);
  const [linksFailed, setLinksFailed] = useState(false);

  const loadLinks = useCallback(async () => {
    try {
      const res = await fetch(`/api/video-reviews?project_id=${encodeURIComponent(projectId)}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error(String(res.status));
      const list = (await res.json()) as VideoReviewListItem[];
      const map = new Map<string, LightboxVideoLink>();
      for (const item of list) {
        for (const v of item.versions) {
          map.set(v.media_asset_id, {
            reviewId: item.review.id,
            versionId: v.id,
            versionNumber: v.version_number,
            versionCount: item.versions.length,
          });
        }
      }
      setLinks(map);
      setLinksFailed(false);
    } catch {
      setLinksFailed(true);
      setLinks((prev) => prev ?? new Map());
    }
  }, [projectId]);

  useEffect(() => {
    if (enabled && links === null) void loadLinks();
  }, [enabled, links, loadLinks]);

  const link = assetId && links ? (links.get(assetId) ?? null) : null;
  const reviewId = link?.reviewId ?? null;
  const versionId = link?.versionId ?? null;

  // ---------------------------------------------------------------------------
  // Comments for the version on screen
  // ---------------------------------------------------------------------------
  const [store, setStore] = useState<Map<string, VideoReviewCommentEnriched>>(() => new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<VideoReviewCommentView>("all");
  const [pollSince, setPollSince] = useState<string | null>(null);

  const loadComments = useCallback(
    async (quiet = false) => {
      if (!reviewId || !versionId) return;
      if (!quiet) setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/video-reviews/${reviewId}/comments?version_id=${versionId}&view=all`, {
          credentials: "include",
        });
        const data = (await res.json()) as {
          error?: string;
          threads?: VideoReviewCommentThread[];
          markerComments?: VideoReviewCommentEnriched[];
        };
        if (!res.ok) {
          setError(data.error || "Couldn't load comments.");
          return;
        }
        setStore(populateCommentStore(data.threads ?? [], data.markerComments ?? []));
        setPollSince(new Date().toISOString());
      } catch {
        setError("Couldn't load comments.");
      } finally {
        if (!quiet) setLoading(false);
      }
    },
    [reviewId, versionId],
  );

  // New video on screen: start clean, then load its thread.
  useEffect(() => {
    setStore(new Map());
    setPollSince(null);
    setError(null);
    setView("all");
    if (reviewId && versionId) void loadComments();
    else setLoading(false);
  }, [assetId, reviewId, versionId, loadComments]);

  const onPoll = useCallback((result: VideoReviewPollResult) => {
    if (result.changes.length) setStore((prev) => mergeCommentStore(prev, result.changes));
    setPollSince(result.serverTime);
  }, []);

  useVideoReviewPoll({
    reviewId: reviewId ?? "",
    versionId: versionId ?? "",
    since: pollSince,
    enabled: Boolean(enabled && reviewId && versionId && pollSince && !loading),
    onResult: onPoll,
  });

  const snapshot = useMemo(() => snapshotFromCommentStore(store, view), [store, view]);
  const allThreads = useMemo(() => snapshotFromCommentStore(store, "all").threads, [store]);
  const counts = store.size ? snapshot.counts : EMPTY_COUNTS;
  const clusters: TimelineMarkerCluster[] = useMemo(
    () => clusterEnrichedReviewComments(snapshot.markerComments),
    [snapshot.markerComments],
  );
  const repliesByCommentId = useMemo(() => {
    const map = new Map<string, VideoReviewCommentEnriched[]>();
    for (const t of allThreads) map.set(t.comment.id, t.replies);
    return map;
  }, [allThreads]);

  // ---------------------------------------------------------------------------
  // Player state (the lightbox owns the <video>; we listen to it)
  // ---------------------------------------------------------------------------
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [videoDims, setVideoDims] = useState({ width: 0, height: 0 });
  const [paused, setPaused] = useState(true);
  const [playhead, setPlayhead] = useState(0);
  const [duration, setDuration] = useState(0);

  const [draft, setDraftState] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [markingMode, setMarkingMode] = useState(false);
  const [pendingPoint, setPendingPoint] = useState<Point | null>(null);
  const pendingMarkTimeRef = useRef<number | null>(null);
  const [hoverPoint, setHoverPoint] = useState<Point | null>(null);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const draftRef = useRef(draft);
  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  // Reset the composer and player state per video.
  useEffect(() => {
    setDraftState("");
    setMarkingMode(false);
    setPendingPoint(null);
    pendingMarkTimeRef.current = null;
    setHoverPoint(null);
    setActiveCommentId(null);
    setPlayhead(0);
    setDuration(0);
    setPaused(true);
    setVideoDims({ width: 0, height: 0 });
  }, [assetId]);

  const resizeObserver = useRef<ResizeObserver | null>(null);
  const attachFrame = useCallback((el: HTMLDivElement | null) => {
    resizeObserver.current?.disconnect();
    frameRef.current = el;
    if (!el) return;
    const sync = () => setFrameSize({ width: el.clientWidth, height: el.clientHeight });
    sync();
    resizeObserver.current = new ResizeObserver(sync);
    resizeObserver.current.observe(el);
  }, []);
  useEffect(() => () => resizeObserver.current?.disconnect(), []);

  const attachVideo = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
  }, []);

  const syncPlayhead = useCallback((time: number) => {
    setPlayhead(time);
    if (shouldClearDraftMark(time, pendingMarkTimeRef.current)) {
      pendingMarkTimeRef.current = null;
      setPendingPoint(null);
      toast.message("Mark cleared. It belongs to a different moment in the video.");
    }
  }, []);

  const pause = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    syncPlayhead(v.currentTime);
  }, [syncPlayhead]);

  const blockPlayback = pendingPoint !== null || markingMode;
  const blockPlaybackRef = useRef(blockPlayback);
  useEffect(() => {
    blockPlaybackRef.current = blockPlayback;
  }, [blockPlayback]);

  const videoHandlers = useMemo(
    () => ({
      onPlay: () => {
        if (blockPlaybackRef.current) {
          videoRef.current?.pause();
          toast.message("Clear your mark or send your comment before playing.");
          return;
        }
        setPaused(false);
        setHoverPoint(null);
        setMarkingMode(false);
      },
      onPause: () => {
        setPaused(true);
        if (videoRef.current) syncPlayhead(videoRef.current.currentTime);
      },
      onTimeUpdate: () => {
        if (videoRef.current) syncPlayhead(videoRef.current.currentTime);
      },
      onSeeked: () => {
        if (videoRef.current) syncPlayhead(videoRef.current.currentTime);
      },
      onLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        const v = e.currentTarget;
        setDuration(Number.isFinite(v.duration) ? v.duration : 0);
        setVideoDims({ width: v.videoWidth, height: v.videoHeight });
        setPaused(v.paused);
      },
    }),
    [syncPlayhead],
  );

  const seekTo = useCallback(
    (seconds: number, commentId?: string) => {
      const v = videoRef.current;
      setActiveCommentId(commentId ?? null);
      setMarkingMode(false);
      setHoverPoint(null);
      if (!v) return;
      v.pause();
      v.currentTime = seconds;
      syncPlayhead(seconds);
    },
    [syncPlayhead],
  );

  const setDraft = useCallback(
    (value: string) => {
      // Typing pins the comment to this moment: stop the video on the first character.
      const v = videoRef.current;
      if (value.length > 0 && draftRef.current.length === 0 && v && !v.paused) {
        v.pause();
        syncPlayhead(v.currentTime);
      }
      setDraftState(value);
    },
    [syncPlayhead],
  );

  const toggleMarking = useCallback(() => {
    if (markingMode) {
      setMarkingMode(false);
      setHoverPoint(null);
      return;
    }
    pause();
    setMarkingMode(true);
  }, [markingMode, pause]);

  const clearPoint = useCallback(() => {
    setPendingPoint(null);
    pendingMarkTimeRef.current = null;
  }, []);

  /** Escape while marking: leave marking mode (returns true when it handled the key). */
  const cancelMarking = useCallback(() => {
    if (!markingMode) return false;
    setMarkingMode(false);
    setHoverPoint(null);
    return true;
  }, [markingMode]);

  const contentRect = useMemo(() => {
    if (!frameSize.width || !frameSize.height || !videoDims.width) return null;
    return computeVideoContentRect(frameSize.width, frameSize.height, videoDims.width, videoDims.height);
  }, [frameSize, videoDims]);

  const surfaceClick = useCallback(
    (clientX: number, clientY: number) => {
      const v = videoRef.current;
      const frame = frameRef.current;
      if (!v || !frame || !contentRect) return;
      const result = resolveVideoSurfaceClick({
        markingMode,
        editMarkMode: false,
        videoPaused: paused,
        hasDraftPoint: pendingPoint !== null,
        blockPlaybackToggle: blockPlayback,
        clientX,
        clientY,
        containerRect: frame.getBoundingClientRect(),
        content: contentRect,
      });
      if (result.action === "letterbox") {
        toast.message("Tap the video picture, not the black bars.");
        return;
      }
      if (result.action === "place_mark" || result.action === "move_draft") {
        const t = v.currentTime;
        setPendingPoint(result.point);
        pendingMarkTimeRef.current = t;
        pause();
        syncPlayhead(t);
        setMarkingMode(false);
        setHoverPoint(null);
      }
    },
    [markingMode, paused, pendingPoint, blockPlayback, contentRect, pause, syncPlayhead],
  );

  const surfaceHover = useCallback(
    (clientX: number, clientY: number) => {
      const frame = frameRef.current;
      if (!markingMode || !paused || !contentRect || !frame) {
        setHoverPoint(null);
        return;
      }
      const result = resolveVideoSurfaceClick({
        markingMode: true,
        editMarkMode: false,
        videoPaused: true,
        hasDraftPoint: false,
        blockPlaybackToggle: false,
        clientX,
        clientY,
        containerRect: frame.getBoundingClientRect(),
        content: contentRect,
      });
      setHoverPoint(result.action === "place_mark" ? result.point : null);
    },
    [markingMode, paused, contentRect],
  );

  const activeComment = activeCommentId ? (store.get(activeCommentId) ?? null) : null;
  const visibleDot: VisibleDot | null = resolveVisibleDot({
    videoPaused: paused,
    pendingPoint,
    activeCommentId,
    activeCommentPoint:
      activeComment?.point_x != null && activeComment.point_y != null
        ? { x: activeComment.point_x, y: activeComment.point_y }
        : null,
    markingMode,
    editMarkMode: false,
    hoverPreviewPoint: hoverPoint,
  });
  const dotPercent =
    visibleDot && contentRect && frameSize.width
      ? normalizedPointToPercent(visibleDot, frameSize.width, frameSize.height, contentRect)
      : null;

  const playbackCommentId = useMemo(
    () => (paused ? null : findPlaybackActiveCommentId(allThreads, playhead)),
    [allThreads, playhead, paused],
  );

  // ---------------------------------------------------------------------------
  // Writes
  // ---------------------------------------------------------------------------
  const blocked = useCallback(() => {
    if (readOnlyReason) {
      toast.message(readOnlyReason);
      return true;
    }
    return false;
  }, [readOnlyReason]);

  /** Posts the draft at the paused moment (and mark). Returns the saved body, or null. */
  const submit = useCallback(async (): Promise<string | null> => {
    const body = draftRef.current.trim();
    if (!body || submitting || !assetId) return null;
    if (blocked()) return null;
    const v = videoRef.current;
    const timestamp = commentTimestampForSubmit({
      playheadSeconds: playhead,
      videoCurrentTime: v?.currentTime ?? null,
      pendingPoint,
      pendingMarkTimestamp: pendingMarkTimeRef.current,
    });
    const point = pendingPoint;
    setSubmitting(true);
    try {
      let res: Response;
      if (reviewId && versionId) {
        res = await fetch(`/api/video-reviews/${reviewId}/comments`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            version_id: versionId,
            body,
            timestamp_seconds: timestamp,
            point_x: point?.x ?? null,
            point_y: point?.y ?? null,
          }),
        });
      } else {
        res = await fetch("/api/video-reviews/lazy-comment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            project_id: projectId,
            media_asset_id: assetId,
            body,
            timestamp_seconds: timestamp,
            point_x: point?.x ?? null,
            point_y: point?.y ?? null,
          }),
        });
      }
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        review_id?: string;
        version_id?: string;
        comment?: VideoReviewCommentEnriched;
      } & Partial<VideoReviewCommentEnriched>;
      if (!res.ok) {
        toast.error(data.error || "Couldn't send your comment. Please try again.");
        return null;
      }
      setDraftState("");
      setPendingPoint(null);
      pendingMarkTimeRef.current = null;
      setMarkingMode(false);
      if (data.review_id && data.version_id) {
        // First comment created the review: remember it, then load the thread.
        const created: LightboxVideoLink = {
          reviewId: data.review_id,
          versionId: data.version_id,
          versionNumber: 1,
          versionCount: 1,
        };
        setLinks((prev) => {
          const next = new Map(prev ?? []);
          next.set(assetId, created);
          return next;
        });
        if (data.comment) setStore((prev) => mergeCommentStore(prev, [data.comment!]));
      } else {
        await loadComments(true);
      }
      return body;
    } catch {
      toast.error("Couldn't send your comment. Check your connection and try again.");
      return null;
    } finally {
      setSubmitting(false);
    }
  }, [submitting, assetId, blocked, playhead, pendingPoint, reviewId, versionId, projectId, loadComments]);

  const reply = useCallback(
    async (parentId: string, body: string): Promise<boolean> => {
      const text = body.trim();
      if (!text || !reviewId) return false;
      if (blocked()) return false;
      try {
        const res = await fetch(`/api/video-reviews/${reviewId}/comments`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ parent_comment_id: parentId, body: text }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          toast.error(data.error || "Couldn't send your reply.");
          return false;
        }
        await loadComments(true);
        return true;
      } catch {
        toast.error("Couldn't send your reply. Check your connection and try again.");
        return false;
      }
    },
    [reviewId, blocked, loadComments],
  );

  const setCommentStatus = useCallback(
    async (commentId: string, action: "resolve" | "reopen"): Promise<boolean> => {
      if (!reviewId) return false;
      if (blocked()) return false;
      try {
        const res = await fetch(`/api/video-reviews/${reviewId}/comments/${commentId}/${action}`, {
          method: "POST",
          credentials: "include",
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          toast.error(data.error || (action === "resolve" ? "Couldn't resolve that." : "Couldn't reopen that."));
          return false;
        }
        await loadComments(true);
        return true;
      } catch {
        toast.error("Couldn't save that. Check your connection and try again.");
        return false;
      }
    },
    [reviewId, blocked, loadComments],
  );

  return {
    /** The list of reviews hasn't come back yet. */
    linksLoading: enabled && links === null,
    linksFailed,
    link,
    // comments
    loading,
    error,
    retry: () => void loadComments(),
    view,
    setView,
    counts,
    threads: snapshot.threads,
    clusters,
    repliesByCommentId,
    activeCommentId,
    setActiveCommentId,
    playbackCommentId,
    // player
    attachVideo,
    attachFrame,
    videoHandlers,
    paused,
    playhead,
    duration,
    seekTo,
    pause,
    // composer + marks
    draft,
    setDraft,
    submitting,
    submit,
    markingMode,
    toggleMarking,
    cancelMarking,
    pendingPoint,
    clearPoint,
    surfaceClick,
    surfaceHover,
    clearHover: () => setHoverPoint(null),
    visibleDot,
    dotPercent,
    // thread actions
    reply,
    setCommentStatus,
  };
}

export type LightboxVideoReview = ReturnType<typeof useLightboxVideoReview>;
