"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Heart,
  Keyboard,
  Loader2,
  Lock,
  MessageSquare,
  RotateCcw,
  Rotate3d,
} from "lucide-react";
import { toast } from "sonner";
import type { ClientFavoritesController } from "@/components/projects/use-client-favorites";
import { Button } from "@/components/ui/button";
import { SafeAreaCloseButton } from "@/components/ui/safe-area-close-button";
import { MediaThumbnailSkeleton } from "@/components/ui/skeleton";
import { RemoteImage } from "@/components/ui/remote-image";
import { DownloadQualityDialog } from "@/components/projects/download-quality-dialog";
import { FavoriteHeart } from "@/components/projects/media-viewer/favorite-heart";
import { ReviewCommentsPanel } from "@/components/projects/media-viewer/review-comments-panel";
import {
  VideoCommentsPanel,
  VideoCommentTimeline,
  VideoMarkOverlay,
} from "@/components/projects/media-viewer/video-comments-panel";
import { useLightboxVideoReview } from "@/components/projects/media-viewer/use-lightbox-video-review";
import {
  viewerItemId,
  viewerItemNoun,
  viewerItemRef,
  type MediaViewerItem,
} from "@/components/projects/media-viewer/media-viewer-items";
import type { DeliverableReviewController } from "@/components/projects/media-viewer/use-deliverable-review";
import { useVisualViewport } from "@/hooks/use-visual-viewport";
import { mediaDisplayName } from "@/lib/media-display-name";
import { downloadMediaAsset } from "@/lib/download";
import type { DownloadQuality } from "@/lib/download-quality";
import type { MediaAsset } from "@/lib/types";
import { QualityToggle, useSmartVideoSource } from "@/components/media/smart-video";
import type { VideoPlayback } from "@/lib/video-stream/client";
import type { StreamSources } from "@/lib/video-stream/playable";
import { cn } from "@/lib/utils";

export type MediaViewerReview = {
  controller: DeliverableReviewController;
  /** Studio view: names of clients who hearted an item (read-only ♥). */
  likedBy?: (item: MediaViewerItem) => string[];
  /** Open the comment panel when the viewer opens (links from comment emails). */
  startWithComments?: boolean;
};

export type MediaViewerProps = {
  items: MediaViewerItem[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
  /** Small grid thumbnails (filmstrip, loading placeholders). */
  thumbUrls: Record<string, string>;
  /** Full-size photo URLs already loaded. */
  fullUrls: Record<string, string>;
  loadFull: (asset: MediaAsset) => Promise<string | null>;
  loadThumb: (asset: MediaAsset) => void;
  /** Uploaded videos: stream URL. YouTube videos play from their embed URL. */
  getVideoUrl?: (asset: MediaAsset) => Promise<string | null>;
  /** Uploaded videos: original URL plus the 1080p stream when ready (plays first, "Watch in 4K" switch). */
  getVideoPlayback?: (asset: MediaAsset) => Promise<VideoPlayback | null>;
  /** Large video posters (v154), falling back to the thumbnail. */
  posterUrls?: Record<string, string>;
  loadPoster?: (asset: MediaAsset) => void;
  downloadsAllowed?: boolean;
  downloadApiBase?: string;
  /** Signed-in client's hearts. Omitted = no heart control. */
  favorites?: ClientFavoritesController;
  /** File name over the media. The review UI never shows file names. */
  showFileName?: boolean;
  /** Review mode: Favorite / Approve / Comment, counter, comment threads. */
  review?: MediaViewerReview;
  /** Documents in review: open the file. */
  onOpenDocument?: (asset: MediaAsset) => void;
};

function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

/**
 * The full-screen viewer shared by the photo gallery, the client review and the studio's review
 * page. Photos and videos page in one sequence (keyboard arrows, swipe, pull down to close,
 * double-tap zoom on photos). Without `review` it is the classic photo lightbox.
 */
export function MediaViewer(props: MediaViewerProps) {
  const {
    items,
    currentIndex,
    onNavigate,
    onClose,
    thumbUrls,
    fullUrls,
    loadFull,
    loadThumb,
    getVideoUrl,
    getVideoPlayback,
    posterUrls,
    loadPoster,
    downloadsAllowed = true,
    downloadApiBase,
    favorites,
    review,
    onOpenDocument,
  } = props;
  const showFileName = props.showFileName ?? !review;
  const item = items[currentIndex];
  const itemId = viewerItemId(item);
  const photo = item.kind === "photo" ? item.asset : null;
  const video = item.kind === "video" ? item.asset : null;
  const isYoutube = Boolean(video && video.media_source === "youtube");

  const [qualityOpen, setQualityOpen] = useState(false);
  const [url, setUrl] = useState<string | undefined>(photo ? fullUrls[photo.id] : undefined);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoLoading, setVideoLoading] = useState(false);
  const [scale, setScale] = useState(1);
  const [dragY, setDragY] = useState(0);
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const lastTap = useRef(0);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) onNavigate(currentIndex - 1);
  }, [currentIndex, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex < items.length - 1) onNavigate(currentIndex + 1);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    setScale(1);
    setDragY(0);
    if (!photo) {
      setUrl(undefined);
      return;
    }
    if (fullUrls[photo.id]) {
      setUrl(fullUrls[photo.id]);
    } else {
      setUrl(undefined);
      loadFull(photo).then((u) => {
        if (u) setUrl(u);
      });
    }
  }, [photo, fullUrls, loadFull]);

  // Video stream for the current slide (keyed on the asset, not the callback identity).
  const getVideoUrlRef = useRef(getVideoUrl);
  const getVideoPlaybackRef = useRef(getVideoPlayback);
  useEffect(() => {
    getVideoUrlRef.current = getVideoUrl;
    getVideoPlaybackRef.current = getVideoPlayback;
  }, [getVideoUrl, getVideoPlayback]);
  const [videoStream, setVideoStream] = useState<StreamSources | null>(null);
  const videoId = video && !isYoutube ? video.id : null;
  useEffect(() => {
    setVideoUrl(null);
    setVideoStream(null);
    const fromUrl = getVideoUrlRef.current;
    const fromPlayback = getVideoPlaybackRef.current;
    if (!video || !videoId || (!fromUrl && !fromPlayback)) return;
    let cancelled = false;
    setVideoLoading(true);
    const original = async (): Promise<VideoPlayback | null> => {
      const u = fromUrl ? await fromUrl(video) : null;
      return u ? { url: u, stream: null } : null;
    };
    const load = fromPlayback ? fromPlayback(video).then((p) => p ?? original()) : original();
    void load.then((p) => {
      if (cancelled) return;
      setVideoUrl(p?.url ?? null);
      setVideoStream(p?.stream ?? null);
      setVideoLoading(false);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload only when the video changes
  }, [videoId]);

  useEffect(() => {
    if (video && !isYoutube) loadPoster?.(video);
  }, [video, isYoutube, loadPoster]);

  useEffect(() => {
    items.forEach((it) => {
      if (it.kind === "photo" || (it.kind === "video" && it.asset.media_source !== "youtube")) loadThumb(it.asset);
    });
  }, [items, loadThumb]);

  // ---------------------------------------------------------------------------
  // Review mode state
  // ---------------------------------------------------------------------------
  const ctrl = review?.controller;
  const isDesktop = useIsDesktop();
  // Uploaded videos in review: comments are pinned to the paused moment (video review threads).
  const reviewVideo = ctrl && video && !isYoutube ? video : null;
  const vr = useLightboxVideoReview({
    projectId: ctrl?.projectId ?? "",
    asset: reviewVideo,
    enabled: Boolean(ctrl),
    readOnlyReason: ctrl?.readOnlyReason ?? null,
  });
  // 1080p stream by default (fast start); "Watch in 4K" switches to the original at the same spot.
  const videoElRef = useRef<HTMLVideoElement | null>(null);
  const attachVideo = vr.attachVideo;
  const setVideoEl = useCallback(
    (el: HTMLVideoElement | null) => {
      videoElRef.current = el;
      attachVideo(el);
    },
    [attachVideo]
  );
  const smartVideo = useSmartVideoSource(videoElRef, {
    stream: videoStream,
    originalSrc: videoUrl,
    defaultQuality: "stream",
  });
  const qualityToggle =
    video && !isYoutube && videoUrl && smartVideo.label ? (
      <div className="flex shrink-0 justify-center px-4 pt-1">
        <QualityToggle
          label={smartVideo.label}
          quality={smartVideo.quality}
          onChange={smartVideo.switchQuality}
          tone="dark"
          compact
        />
      </div>
    ) : null;
  const [panelOpen, setPanelOpen] = useState(Boolean(review?.startWithComments));
  const [confirmAll, setConfirmAll] = useState(false);
  const vv = useVisualViewport(Boolean(review) && panelOpen && !isDesktop);
  const ref = viewerItemRef(item);
  const status = ctrl ? ctrl.statusOf(ref) : "pending";
  const canFavorite = Boolean(favorites) && (item.kind === "photo" || item.kind === "video");
  const itemLabel = `${viewerItemNoun(item)} ${items.slice(0, currentIndex + 1).filter((it) => it.kind === item.kind).length}`;
  const remaining = ctrl
    ? items.filter((it) => ctrl.statusOf(viewerItemRef(it)) !== "approved").map(viewerItemRef)
    : [];

  function toggleApprove() {
    if (!ctrl || ctrl.mode !== "client") return;
    if (ctrl.locked) {
      toast.message("Approvals are locked. Contact your photographer to reopen.");
      return;
    }
    void ctrl.setStatus({ type: item.kind, id: itemId }, status === "approved" ? "pending" : "approved");
  }

  function toggleComments() {
    // Opening comments on a video stops it so the note lands on the frame you're looking at.
    if (!panelOpen && reviewVideo) vr.pause();
    setPanelOpen(!panelOpen);
  }

  function toggleFavorite() {
    if (!favorites || !canFavorite) return;
    favorites.toggle(itemId);
  }

  // One window listener; it always calls the latest handler (state changes every keypress).
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyHandler.current = function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (qualityOpen) return;
        if (reviewVideo && vr.cancelMarking()) return;
        if (review && panelOpen) {
          setPanelOpen(false);
          return;
        }
        onClose();
        return;
      }
      if (isTypingTarget(e.target)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (!review) return;
      const k = e.key.toLowerCase();
      if (k === "a" && review.controller.mode === "client") {
        e.preventDefault();
        toggleApprove();
      } else if (k === "f" && canFavorite) {
        e.preventDefault();
        toggleFavorite();
      } else if (k === "c") {
        e.preventDefault();
        toggleComments();
      }
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onTouchStart(e: React.TouchEvent) {
    if (scale > 1) return;
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  }

  function onTouchMove(e: React.TouchEvent) {
    if (!touchStart.current || scale > 1) return;
    const t = e.touches[0];
    const dy = t.clientY - touchStart.current.y;
    if (dy > 0) setDragY(dy);
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    const dt = Date.now() - touchStart.current.t;

    if (scale === 1 && dy > 80 && Math.abs(dy) > Math.abs(dx)) {
      onClose();
      touchStart.current = null;
      return;
    }

    if (scale === 1 && dt < 300 && Math.abs(dx) > 50) {
      if (dx < 0) goNext();
      else goPrev();
    }

    const now = Date.now();
    if (now - lastTap.current < 300 && photo) {
      setScale((s) => (s > 1 ? 1 : 2));
    }
    lastTap.current = now;

    setDragY(0);
    touchStart.current = null;
  }

  const dismissOpacity = Math.max(0.3, 1 - dragY / 280);
  const posterUrl = video ? posterUrls?.[video.id] ?? thumbUrls[video.id] ?? undefined : undefined;
  const altText = photo ? photo.alt_text || (showFileName ? mediaDisplayName(photo) : itemLabel) : "";

  const stage = (
    <div
      className="relative h-full w-full max-w-6xl transition-transform duration-200"
      style={{ transform: `translateY(${dragY}px) scale(${scale})` }}
    >
      {item.kind === "photo" ? (
        url ? (
          <RemoteImage src={url} alt={altText} fill className="object-contain" sizes="100vw" priority />
        ) : (
          <div className="flex h-full items-center justify-center">
            <MediaThumbnailSkeleton className="h-48 w-64 rounded-xl bg-white/10" />
          </div>
        )
      ) : item.kind === "video" ? (
        <div className="flex h-full w-full items-center justify-center">
          <div
            ref={reviewVideo ? vr.attachFrame : undefined}
            className="relative aspect-video max-h-full w-full overflow-hidden rounded-lg bg-black"
          >
            {isYoutube && item.asset.embed_url ? (
              <iframe
                key={item.asset.id}
                src={`${item.asset.embed_url}${item.asset.embed_url.includes("?") ? "&" : "?"}autoplay=1`}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                title={showFileName ? mediaDisplayName(item.asset) : itemLabel}
              />
            ) : videoLoading || (!videoUrl && getVideoUrl) ? (
              <div
                className="flex h-full items-center justify-center bg-contain bg-center bg-no-repeat text-white/70"
                style={posterUrl ? { backgroundImage: `url("${posterUrl}")` } : undefined}
              >
                {videoLoading ? <Loader2 className="h-8 w-8 animate-spin drop-shadow" /> : null}
              </div>
            ) : videoUrl ? (
              <>
                <video
                  key={item.asset.id}
                  ref={setVideoEl}
                  // With a stream, useSmartVideoSource sets the source (HLS or the original).
                  src={videoStream ? undefined : videoUrl}
                  poster={posterUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                  {...(reviewVideo ? vr.videoHandlers : {})}
                />
                {reviewVideo ? <VideoMarkOverlay vr={vr} /> : null}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-white/60">Could not load video</div>
            )}
          </div>
        </div>
      ) : item.kind === "tour" ? (
        <div className="flex h-full items-center justify-center p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white/5 text-center ring-1 ring-white/10">
            {item.tour.thumbnail_url?.startsWith("https://") ? (
              <div className="relative aspect-video">
                <RemoteImage src={item.tour.thumbnail_url} alt="" fill className="object-cover" sizes="512px" />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center bg-white/5">
                <Rotate3d className="h-12 w-12 text-white/40" aria-hidden />
              </div>
            )}
            <div className="space-y-3 p-5">
              <p className="text-base font-semibold text-white">{item.tour.tour_name || "360 virtual tour"}</p>
              {item.tour.kuula_url ? (
                <a
                  href={item.tour.kuula_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20"
                >
                  <ExternalLink className="h-4 w-4" /> Open the tour
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center p-4">
          <div className="w-full max-w-md space-y-3 rounded-2xl bg-white/5 p-6 text-center ring-1 ring-white/10">
            <FileText className="mx-auto h-12 w-12 text-white/50" aria-hidden />
            <p className="break-words text-base font-semibold text-white">{mediaDisplayName(item.asset)}</p>
            {onOpenDocument ? (
              <button
                type="button"
                onClick={() => onOpenDocument(item.asset)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20"
              >
                <ExternalLink className="h-4 w-4" /> Open document
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );

  const arrows = (
    <>
      {currentIndex > 0 && (
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 top-1/2 z-10 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4"
          aria-label={review ? "Previous" : "Previous photo"}
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
      )}
      {currentIndex < items.length - 1 && (
        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 top-1/2 z-10 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4"
          aria-label={review ? "Next" : "Next photo"}
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      )}
    </>
  );

  const filmstrip = (
    <div className={cn("flex gap-2 overflow-x-auto border-t border-white/10 px-4", review ? "py-2" : "py-3")}>
      {items.map((it, i) => {
        const id = viewerItemId(it);
        const thumb =
          it.kind === "tour"
            ? it.tour.thumbnail_url?.startsWith("https://")
              ? it.tour.thumbnail_url
              : undefined
            : thumbUrls[id];
        const itStatus = ctrl ? ctrl.statusOf(viewerItemRef(it)) : null;
        return (
          <button
            key={`${it.kind}-${id}`}
            type="button"
            onClick={() => onNavigate(i)}
            aria-label={review ? `${viewerItemNoun(it)} ${i + 1}` : undefined}
            aria-current={i === currentIndex ? "true" : undefined}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-lg ring-2 transition min-h-11",
              review ? "h-12 w-16" : "h-14 w-20",
              i === currentIndex ? "ring-white" : "ring-transparent opacity-60 hover:opacity-100"
            )}
          >
            {thumb ? (
              <RemoteImage src={thumb} alt="" fill className="object-cover" sizes="80px" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-white/10 text-white/50">
                {it.kind === "tour" ? <Rotate3d className="h-4 w-4" /> : it.kind === "document" ? <FileText className="h-4 w-4" /> : null}
              </div>
            )}
            {itStatus === "approved" ? (
              <span className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden />
              </span>
            ) : itStatus === "rejected" ? (
              <span className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-white">
                <RotateCcw className="h-2.5 w-2.5" aria-hidden />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );

  const downloadDialog = photo ? (
    <DownloadQualityDialog
      open={qualityOpen}
      onClose={() => setQualityOpen(false)}
      title="Download photo"
      confirmLabel="Download"
      onConfirm={(quality: DownloadQuality) => {
        void downloadMediaAsset(photo, { quality, apiBase: downloadApiBase });
      }}
    />
  ) : null;

  // ---------------------------------------------------------------------------
  // Classic photo lightbox (no review): unchanged layout.
  // ---------------------------------------------------------------------------
  if (!review || !ctrl) {
    return (
      <div
        className="fixed inset-0 z-[200] flex flex-col bg-black"
        style={{
          opacity: dismissOpacity,
          paddingTop: "env(safe-area-inset-top, 0px)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
          paddingLeft: "env(safe-area-inset-left, 0px)",
          paddingRight: "env(safe-area-inset-right, 0px)",
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <SafeAreaCloseButton onClick={onClose} />

        <div
          className="flex items-center justify-between gap-3 px-4 pb-3"
          style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 56px)" }}
        >
          <span className="min-w-0 truncate text-sm text-white/80 pr-14">
            {showFileName && item.kind !== "tour" ? mediaDisplayName(item.asset) : null}
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 sm:px-12">
          {arrows}
          {stage}
        </div>

        {qualityToggle}

        {filmstrip}

        <div className="flex flex-wrap items-center justify-center gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
          <span className="text-sm text-white/70">
            {currentIndex + 1} / {items.length}
          </span>
          {favorites && canFavorite && "asset" in item ? (
            <span className="flex items-center gap-2 text-sm text-white/80">
              <FavoriteHeart
                size="lg"
                liked={favorites.isFavorite(itemId)}
                onToggle={() => favorites.toggle(itemId)}
                label={showFileName ? mediaDisplayName(item.asset) : itemLabel}
              />
              {favorites.isFavorite(itemId) ? "Favorited" : "Favorite"}
            </span>
          ) : null}
          {!downloadsAllowed && <span className="text-xs text-white/50">Preview only</span>}
          {downloadsAllowed && url && photo && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-11 border-white/20 bg-white/10 text-white hover:bg-white/20"
              onClick={() => setQualityOpen(true)}
            >
              <Download className="h-4 w-4" /> Download
            </Button>
          )}
        </div>

        {downloadDialog}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Review mode
  // ---------------------------------------------------------------------------
  const isClient = ctrl.mode === "client";
  const busy = ctrl.busyKey === `${ref.type}:${ref.id}` || ctrl.busyKey === "bulk";
  const liked = favorites ? favorites.isFavorite(itemId) : false;
  const likedBy = review.likedBy?.(item) ?? [];
  const commentCount = ctrl.commentCount(ref) + (reviewVideo ? vr.counts.all : 0);

  const bigButton =
    // Phones: equal columns, icon over label (fits 375px). Desktop: a row of pills.
    "inline-flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60 lg:min-h-11 lg:flex-none lg:flex-row lg:gap-2 lg:px-4 lg:text-sm";

  const actionButtons = (
    <>
      {isClient && canFavorite ? (
        <button
          type="button"
          onClick={toggleFavorite}
          aria-pressed={liked}
          aria-keyshortcuts="F"
          className={cn(bigButton, liked ? "bg-accent text-white hover:bg-accent-hover" : "bg-white/12 text-white hover:bg-white/20")}
        >
          <Heart className={cn("h-5 w-5", liked && "fill-current")} aria-hidden />
          {liked ? "Favorited" : "Favorite"}
        </button>
      ) : !isClient && likedBy.length ? (
        <span
          className={cn(bigButton, "bg-accent/90 text-white")}
          title={`Favorited by ${likedBy.join(", ")}`}
        >
          <Heart className="h-5 w-5 fill-current" aria-hidden /> Client favorite
        </span>
      ) : null}

      {isClient ? (
        <button
          type="button"
          onClick={toggleApprove}
          disabled={busy}
          aria-disabled={ctrl.locked || undefined}
          aria-pressed={status === "approved"}
          aria-keyshortcuts="A"
          title={status === "approved" && !ctrl.locked ? "Click to un-approve" : undefined}
          className={cn(
            bigButton,
            status === "approved"
              ? cn("bg-emerald-500 text-white", ctrl.locked ? "cursor-default" : "hover:bg-emerald-600")
              : "bg-white text-neutral-900 hover:bg-white/90"
          )}
        >
          {busy ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : status === "approved" ? (
            ctrl.locked ? <Lock className="h-5 w-5" aria-hidden /> : <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
          ) : (
            <Check className="h-5 w-5" aria-hidden />
          )}
          {status === "approved" ? "Approved" : "Approve"}
        </button>
      ) : (
        <span
          className={cn(
            bigButton,
            status === "approved"
              ? "bg-emerald-500 text-white"
              : status === "rejected"
                ? "bg-amber-500 text-white"
                : "bg-white/12 text-white/80"
          )}
        >
          {status === "approved" ? (
            <>
              <Check className="h-5 w-5" strokeWidth={3} aria-hidden /> Approved
            </>
          ) : status === "rejected" ? (
            <>
              <RotateCcw className="h-5 w-5" aria-hidden /> Changes requested
            </>
          ) : (
            "Waiting for approval"
          )}
        </span>
      )}

      <button
        type="button"
        onClick={toggleComments}
        aria-pressed={panelOpen}
        aria-keyshortcuts="C"
        className={cn(bigButton, panelOpen ? "bg-white/25 text-white" : "bg-white/12 text-white hover:bg-white/20")}
      >
        <MessageSquare className="h-5 w-5" aria-hidden />
        <span className="flex items-center gap-1.5">
          Comment
          {commentCount > 0 ? (
            <span className="rounded-full bg-white/20 px-1.5 text-xs tabular-nums">{commentCount}</span>
          ) : null}
        </span>
      </button>
    </>
  );

  const lockedNote =
    isClient && ctrl.locked && status === "approved" ? (
      <p className="text-xs text-white/60">Contact your photographer to reopen.</p>
    ) : isClient && status === "rejected" ? (
      <p className="text-xs text-emerald-300">Feedback sent on this one.</p>
    ) : null;

  const shortcuts = (
    <span className="group relative hidden lg:inline-flex">
      <button
        type="button"
        aria-label="Keyboard shortcuts"
        aria-describedby="viewer-shortcuts"
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Keyboard className="h-4 w-4" aria-hidden />
      </button>
      <span
        id="viewer-shortcuts"
        role="tooltip"
        className="pointer-events-none absolute left-0 top-full z-20 mt-1 hidden w-56 rounded-lg bg-white p-3 text-xs text-neutral-800 shadow-xl group-hover:block group-focus-within:block"
      >
        <span className="mb-1 block font-semibold">Keyboard shortcuts</span>
        {isClient ? (
          <>
            <span className="block">A: approve or un-approve</span>
            {canFavorite ? <span className="block">F: favorite</span> : null}
          </>
        ) : null}
        <span className="block">C: comments</span>
        <span className="block">← →: previous and next</span>
        <span className="block">Esc: close</span>
      </span>
    </span>
  );

  const allApproved = remaining.length === 0;
  const footer = (
    <div className="flex flex-wrap items-center justify-center gap-2 px-4 pb-2 pt-1 lg:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {isClient && !ctrl.locked && remaining.length > 0 ? (
        confirmAll ? (
          <span className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/80">
            Approve {remaining.length === 1 ? "the last item" : `all ${remaining.length} remaining items`}?
            <Button
              size="sm"
              variant="accent"
              className="min-h-11"
              disabled={ctrl.busyKey === "bulk"}
              onClick={() => {
                void ctrl.approveMany(remaining).then(() => setConfirmAll(false));
              }}
            >
              {ctrl.busyKey === "bulk" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCheck className="h-4 w-4" />} Yes, approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="min-h-11 border-white/20 bg-transparent text-white hover:bg-white/10"
              onClick={() => setConfirmAll(false)}
            >
              Cancel
            </Button>
          </span>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="min-h-11 border-white/20 bg-white/5 text-white hover:bg-white/15"
            onClick={() => (ctrl.readOnlyReason ? toast.message(ctrl.readOnlyReason) : setConfirmAll(true))}
          >
            <CheckCheck className="h-4 w-4" /> Approve all remaining ({remaining.length})
          </Button>
        )
      ) : isClient && allApproved && ctrl.total > 0 ? (
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
          <CheckCheck className="h-4 w-4" /> Everything is approved. Thank you!
        </span>
      ) : null}
      {downloadsAllowed && url && photo ? (
        <Button
          variant="outline"
          size="sm"
          className="min-h-11 border-white/20 bg-white/5 text-white hover:bg-white/15"
          onClick={() => setQualityOpen(true)}
        >
          <Download className="h-4 w-4" /> Download
        </Button>
      ) : null}
    </div>
  );

  const panelClassName = cn(
    "fixed inset-x-0 bottom-0 z-[260] max-h-[75dvh] rounded-t-2xl border-t border-white/10 shadow-2xl",
    "lg:static lg:z-auto lg:max-h-none lg:w-[380px] lg:shrink-0 lg:rounded-none lg:border-l lg:border-t-0 lg:shadow-none"
  );
  // Phones: when the keyboard is up, fill the visible area so the composer stays above it.
  const panelStyle: React.CSSProperties | undefined =
    !isDesktop && vv?.keyboardOpen ? { top: vv.top, height: vv.height, maxHeight: "none", bottom: "auto" } : undefined;
  const reviewPathPrefix = isClient ? "/dashboard/projects" : "/admin/projects";

  const panel = !panelOpen ? null : reviewVideo ? (
    <VideoCommentsPanel
      key={`${ref.type}:${ref.id}`}
      vr={vr}
      mode={ctrl.mode}
      itemLabel={itemLabel}
      generalComments={ctrl.commentsFor(ref)}
      status={status}
      locked={ctrl.locked}
      canResolve={!isClient}
      canReopen
      fullReviewHref={
        vr.link ? `${reviewPathPrefix}/${ctrl.projectId}/reviews/${vr.link.reviewId}?version=${vr.link.versionId}` : null
      }
      onRequestChanges={
        isClient
          ? async () => {
              if (ctrl.readOnlyReason) {
                toast.message(ctrl.readOnlyReason);
                return;
              }
              let body: string | null = null;
              if (vr.draft.trim()) {
                body = await vr.submit();
                if (!body) return;
              }
              const ok = await ctrl.setStatus(ref, "rejected", body ?? undefined);
              if (ok) toast.success("Feedback sent. Your photographer has been notified.");
            }
          : undefined
      }
      onClose={() => setPanelOpen(false)}
      // Phones: step the sheet aside while placing a mark so the whole frame is tappable.
      className={cn(panelClassName, vr.markingMode && !isDesktop && "hidden")}
      style={panelStyle}
    />
  ) : (
    <ReviewCommentsPanel
      key={`${ref.type}:${ref.id}`}
      mode={ctrl.mode}
      itemLabel={itemLabel}
      comments={ctrl.commentsFor(ref)}
      available={ctrl.commentsAvailable}
      status={status}
      locked={ctrl.locked}
      onSend={(body) => ctrl.addComment(ref, body)}
      onRequestChanges={
        isClient
          ? async (body) => {
              if (ctrl.readOnlyReason) {
                toast.message(ctrl.readOnlyReason);
                return;
              }
              if (body) {
                const ok = await ctrl.addComment(ref, body);
                if (!ok) return;
              }
              const ok = await ctrl.setStatus(ref, "rejected", body || undefined);
              if (ok) toast.success("Feedback sent. Your photographer has been notified.");
            }
          : undefined
      }
      onClose={() => setPanelOpen(false)}
      className={panelClassName}
      style={panelStyle}
    />
  );

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-black lg:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label="Review your media"
      style={{
        opacity: dismissOpacity,
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
    >
      <SafeAreaCloseButton onClick={onClose} />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-center gap-3 px-4 pb-2 pt-4 pr-16 lg:pt-4">
          <div className="min-w-0">
            <p className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-white">
              {currentIndex + 1} of {items.length}
              <span className="font-normal text-white/60"> · {ctrl.approvedCount} approved</span>
              {shortcuts}
            </p>
            <p className="truncate text-xs text-white/55">{itemLabel}</p>
          </div>
          <div className="ml-auto hidden flex-col items-end gap-1 lg:flex">
            <div className="flex items-center gap-2">{actionButtons}</div>
            {lockedNote}
          </div>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-12"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {arrows}
          {stage}
        </div>

        {qualityToggle}
        {reviewVideo ? <VideoCommentTimeline vr={vr} className="mx-auto w-full max-w-6xl px-4 sm:px-14" /> : null}
        {filmstrip}
        {footer}

        <div className="shrink-0 border-t border-white/10 bg-black px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
          {lockedNote ? <div className="mb-1.5 text-center">{lockedNote}</div> : null}
          <div className="flex items-stretch gap-2">{actionButtons}</div>
        </div>
      </div>

      {panel}
      {downloadDialog}
    </div>
  );
}
