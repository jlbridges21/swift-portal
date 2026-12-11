"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { ClientFavoritesController } from "@/components/projects/use-client-favorites";
import { MediaViewer, type MediaViewerReview } from "@/components/projects/media-viewer/media-viewer";
import type { MediaViewerItem } from "@/components/projects/media-viewer/media-viewer-items";
import { createThumbRequestQueue } from "@/lib/media-thumb-client";
import type { MediaAsset } from "@/lib/types";
import type { VideoPlayback } from "@/lib/video-stream/client";

/**
 * MediaViewer with its own URL loading (thumbnails, full photos, video streams and posters), for
 * surfaces that open the viewer without a PhotoGallery behind it: the client review and the
 * studio's review threads.
 */
export function ReviewMediaViewer({
  items,
  startIndex,
  onClose,
  getDownloadUrl,
  thumbnailsEndpoint,
  downloadsAllowed,
  downloadApiBase,
  favorites,
  review,
  onOpenDocument,
  getVideoPlayback,
}: {
  items: MediaViewerItem[];
  startIndex: number;
  onClose: () => void;
  /** thumb=false → full photo or video stream. */
  getDownloadUrl: (asset: MediaAsset, thumb?: boolean) => Promise<string | null>;
  thumbnailsEndpoint?: string;
  downloadsAllowed?: boolean;
  downloadApiBase?: string;
  favorites?: ClientFavoritesController;
  review: MediaViewerReview;
  onOpenDocument?: (asset: MediaAsset) => void;
  /** Original URL + 1080p stream; videos start on the stream with a "Watch in 4K" switch. */
  getVideoPlayback?: (asset: MediaAsset) => Promise<VideoPlayback | null>;
}) {
  const [index, setIndex] = useState(() => Math.min(Math.max(0, startIndex), Math.max(0, items.length - 1)));
  const [thumbUrls, setThumbUrls] = useState<Record<string, string>>({});
  const [posterUrls, setPosterUrls] = useState<Record<string, string>>({});
  const [fullUrls, setFullUrls] = useState<Record<string, string>>({});

  const onThumbs = useCallback((urls: Record<string, string>) => setThumbUrls((prev) => ({ ...prev, ...urls })), []);
  const onPosters = useCallback((urls: Record<string, string>) => setPosterUrls((prev) => ({ ...prev, ...urls })), []);
  const thumbQueue = useMemo(() => createThumbRequestQueue(onThumbs, { endpoint: thumbnailsEndpoint }), [onThumbs, thumbnailsEndpoint]);
  const posterQueue = useMemo(
    () => createThumbRequestQueue(onPosters, { endpoint: thumbnailsEndpoint, variant: "poster" }),
    [onPosters, thumbnailsEndpoint]
  );
  useEffect(() => () => thumbQueue.reset(), [thumbQueue]);
  useEffect(() => () => posterQueue.reset(), [posterQueue]);

  const loadThumb = useCallback((asset: MediaAsset) => thumbQueue.request(asset.id), [thumbQueue]);
  const loadPoster = useCallback(
    (asset: MediaAsset) => {
      if (asset.media_source !== "youtube") posterQueue.request(asset.id);
    },
    [posterQueue]
  );

  const loadFull = useCallback(
    async (asset: MediaAsset) => {
      try {
        const url = await getDownloadUrl(asset, false);
        if (url) {
          setFullUrls((prev) => (prev[asset.id] === url ? prev : { ...prev, [asset.id]: url }));
          return url;
        }
      } catch {
        toast.error("Couldn't load this photo");
      }
      return null;
    },
    [getDownloadUrl]
  );
  const getVideoUrl = useCallback((asset: MediaAsset) => getDownloadUrl(asset, false), [getDownloadUrl]);

  // The list can shrink while open (an item hidden on refresh): stay on a real item.
  const safeIndex = Math.min(index, items.length - 1);
  if (safeIndex < 0) return null;

  return (
    <MediaViewer
      items={items}
      currentIndex={safeIndex}
      onNavigate={setIndex}
      onClose={onClose}
      thumbUrls={thumbUrls}
      fullUrls={fullUrls}
      loadFull={loadFull}
      loadThumb={loadThumb}
      getVideoUrl={getVideoUrl}
      getVideoPlayback={getVideoPlayback}
      posterUrls={posterUrls}
      loadPoster={loadPoster}
      downloadsAllowed={downloadsAllowed}
      downloadApiBase={downloadApiBase}
      favorites={favorites}
      review={review}
      onOpenDocument={onOpenDocument}
    />
  );
}
