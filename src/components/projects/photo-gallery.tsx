"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Download, ZoomIn } from "lucide-react";
import type { ClientFavoritesController } from "@/components/projects/use-client-favorites";
import { MediaViewer } from "@/components/projects/media-viewer/media-viewer";
import { FavoriteHeart } from "@/components/projects/media-viewer/favorite-heart";
import { MediaThumbnailSkeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { RemoteImage } from "@/components/ui/remote-image";
import type { MediaAsset } from "@/lib/types";
import { mediaDisplayName } from "@/lib/media-display-name";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ExpandableMediaList } from "@/components/projects/expandable-media-list";
import { Images } from "lucide-react";
import { createThumbRequestQueue, getCachedThumbUrl } from "@/lib/media-thumb-client";
import { formatFileSize } from "@/lib/brand";

export { FavoriteHeart };

/** Consistent responsive grid for photo galleries */
export const PHOTO_GRID_CLASS =
  "grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 sm:gap-4";

interface PhotoGalleryProps {
  photos: MediaAsset[];
  getDownloadUrl: (asset: MediaAsset, thumb?: boolean) => Promise<string | null>;
  downloadsAllowed?: boolean;
  compactInitialCount?: number;
  /** Override download API base (public link: `/api/public/link/{token}/media/download`). */
  downloadApiBase?: string;
  /**
   * Full POST URL for batch thumbnails.
   * Default `/api/media/thumbnails`. Public link:
   * `/api/public/link/{token}/media/thumbnails`.
   */
  thumbnailsEndpoint?: string;
  /** Signed-in client's hearts. Omitted = no heart controls (business preview, share links). */
  favorites?: ClientFavoritesController;
  /** Shown instead of the default empty state (e.g. the Favorites view). */
  emptyState?: React.ReactNode;
  /**
   * grid (default) — responsive thumbnail grid.
   * list — compact rows (thumbnail, name, size, heart).
   * mosaic — a short preview (`mosaicCount` photos) whose last tile opens `onMore`.
   * The viewer always pages through every photo in `photos`.
   */
  layout?: "grid" | "list" | "mosaic";
  /** Grid layout: replaces PHOTO_GRID_CLASS. */
  gridClassName?: string;
  mosaicCount?: number;
  onMore?: () => void;
  /**
   * Open a photo somewhere else instead of the built-in viewer (the client review opens the
   * review viewer at that photo).
   */
  onOpen?: (photo: MediaAsset, index: number) => void;
  /** Small state pills over each thumbnail (review: approved / comments). */
  renderBadges?: (photo: MediaAsset) => React.ReactNode;
}

export function PhotoGallery({
  photos,
  getDownloadUrl,
  downloadsAllowed = true,
  compactInitialCount,
  downloadApiBase,
  thumbnailsEndpoint,
  favorites,
  emptyState,
  layout = "grid",
  gridClassName,
  mosaicCount = 7,
  onMore,
  onOpen,
  renderBadges,
}: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const viewerItems = useMemo(() => photos.map((asset) => ({ kind: "photo" as const, asset })), [photos]);
  const [thumbUrls, setThumbUrls] = useState<Record<string, string>>({});
  const [fullUrls, setFullUrls] = useState<Record<string, string>>({});
  const [loadErrors, setLoadErrors] = useState<Record<string, boolean>>({});
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());
  const onThumbUrls = useCallback((urls: Record<string, string>, attemptedIds?: string[]) => {
    setThumbUrls((prev) => ({ ...prev, ...urls }));
    setLoadingIds((prev) => {
      const next = new Set(prev);
      for (const id of attemptedIds ?? Object.keys(urls)) next.delete(id);
      return next;
    });
  }, []);
  const thumbQueue = useMemo(
    () => createThumbRequestQueue(onThumbUrls, { endpoint: thumbnailsEndpoint }),
    [onThumbUrls, thumbnailsEndpoint]
  );
  useEffect(() => () => thumbQueue.reset(), [thumbQueue]);

  const loadThumb = useCallback(
    (asset: MediaAsset) => {
      if (getCachedThumbUrl(asset.id)) {
        thumbQueue.request(asset.id);
        return;
      }
      setLoadingIds((prev) => {
        if (prev.has(asset.id)) return prev;
        const next = new Set(prev);
        next.add(asset.id);
        return next;
      });
      // Queue dedupes via inFlight; safe to call repeatedly from IntersectionObserver.
      thumbQueue.request(asset.id);
    },
    [thumbQueue]
  );

  async function loadFull(asset: MediaAsset): Promise<string | null> {
    if (fullUrls[asset.id]) return fullUrls[asset.id];
    try {
      const url = await getDownloadUrl(asset, false);
      if (url) {
        setFullUrls((prev) => ({ ...prev, [asset.id]: url }));
        return url;
      }
    } catch {
      toast.error(`Couldn't load ${mediaDisplayName(asset)}`);
    }
    return null;
  }

  // The Favorites view shrinks as hearts are removed — keep the viewer on a real photo.
  const safeLightboxIndex =
    lightboxIndex === null || photos.length === 0 ? null : Math.min(lightboxIndex, photos.length - 1);

  if (photos.length === 0) {
    if (emptyState) return <>{emptyState}</>;
    return (
      <EmptyState
        icon={Images}
        title="No photos yet"
        description="Your photo gallery will appear here once your shoot is complete."
      />
    );
  }

  const openAt = async (photo: MediaAsset, index: number) => {
    if (onOpen) {
      onOpen(photo, index);
      return;
    }
    const url = await loadFull(photo);
    if (url) setLightboxIndex(index);
  };

  const renderThumbnail = (photo: MediaAsset, index: number, className?: string) => {
    const badges = renderBadges?.(photo);
    const thumb = (
      <PhotoThumbnail
        key={favorites || badges ? undefined : `gallery-${photo.project_id}-${photo.id}-${index}`}
        photo={photo}
        thumbUrl={thumbUrls[photo.id]}
        failed={loadErrors[photo.id]}
        loading={loadingIds.has(photo.id) && !thumbUrls[photo.id]}
        onLoadThumb={() => loadThumb(photo)}
        onClick={() => void openAt(photo, index)}
        downloadsAllowed={downloadsAllowed}
        className={favorites || badges ? "w-full" : className}
      />
    );
    if (!favorites && !badges) return thumb;
    // The heart sits beside (not inside) the thumbnail button, so liking never opens the viewer.
    return (
      <div key={`gallery-${photo.project_id}-${photo.id}-${index}`} className={cn("relative", className)}>
        {thumb}
        {favorites ? (
          <FavoriteHeart
            liked={favorites.isFavorite(photo.id)}
            onToggle={() => favorites.toggle(photo.id)}
            label={mediaDisplayName(photo)}
            className="absolute right-2 top-2"
          />
        ) : null}
        {badges ? <div className="pointer-events-none absolute bottom-2 left-2 z-10">{badges}</div> : null}
      </div>
    );
  };

  let body: React.ReactNode;
  if (layout === "mosaic") {
    const shown = photos.slice(0, mosaicCount);
    const extra = photos.length - shown.length;
    body = (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-12 sm:gap-3">
        {shown.map((photo, index) => {
          const span = index < 3 ? "sm:col-span-4" : "sm:col-span-3";
          const first = index === 0 ? "col-span-2" : "";
          const isMore = extra > 0 && index === shown.length - 1 && onMore;
          return (
            <div key={`mosaic-${photo.id}`} className={cn("relative min-w-0", first, span)}>
              {renderThumbnail(photo, index, "w-full")}
              {isMore ? (
                <button
                  type="button"
                  onClick={onMore}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-1 rounded-xl bg-black/55 text-white transition hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  aria-label={`View all ${photos.length} photos`}
                >
                  <Images className="h-6 w-6" aria-hidden />
                  <span className="text-base font-semibold">+{extra + 1} more</span>
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  } else if (layout === "list") {
    body = (
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {photos.map((photo, index) => (
          <li key={`list-${photo.id}`} className="flex items-center gap-3 p-2 pr-3">
            <PhotoThumbnail
              photo={photo}
              thumbUrl={thumbUrls[photo.id]}
              failed={loadErrors[photo.id]}
              loading={loadingIds.has(photo.id) && !thumbUrls[photo.id]}
              onLoadThumb={() => loadThumb(photo)}
              onClick={() => void openAt(photo, index)}
              className="w-24 shrink-0 rounded-lg sm:w-28"
            />
            <button
              type="button"
              onClick={() => void openAt(photo, index)}
              className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:underline"
            >
              <span className="block truncate text-sm font-medium text-heading">{mediaDisplayName(photo)}</span>
              <span className="block text-xs text-muted">
                {[photo.file_size ? formatFileSize(photo.file_size) : null, `Photo ${index + 1} of ${photos.length}`]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </button>
            {favorites ? (
              <FavoriteHeart
                liked={favorites.isFavorite(photo.id)}
                onToggle={() => favorites.toggle(photo.id)}
                label={mediaDisplayName(photo)}
                className={favorites.isFavorite(photo.id) ? "" : "bg-slate-500/70 hover:bg-slate-600/80"}
              />
            ) : null}
          </li>
        ))}
      </ul>
    );
  } else {
    body =
      compactInitialCount != null && photos.length > compactInitialCount ? (
        <ExpandableMediaList
          items={photos}
          initialCount={compactInitialCount}
          labelSingular="photo"
          labelPlural="photos"
          listClassName={gridClassName ?? PHOTO_GRID_CLASS}
          viewAllLabel={(n) => `View all ${n} photos`}
          renderItem={(photo, index) => renderThumbnail(photo, index, "w-full")}
        />
      ) : (
        <div className={gridClassName ?? PHOTO_GRID_CLASS}>
          {photos.map((photo, index) => renderThumbnail(photo, index))}
        </div>
      );
  }

  return (
    <>
      {body}
      {safeLightboxIndex !== null && (
        <MediaViewer
          items={viewerItems}
          currentIndex={safeLightboxIndex}
          thumbUrls={thumbUrls}
          fullUrls={fullUrls}
          loadFull={loadFull}
          loadThumb={loadThumb}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          downloadsAllowed={downloadsAllowed}
          downloadApiBase={downloadApiBase}
          favorites={favorites}
        />
      )}
    </>
  );
}

function PhotoThumbnail({
  photo,
  thumbUrl,
  failed,
  loading,
  onLoadThumb,
  onClick,
  downloadsAllowed,
  className,
}: {
  photo: MediaAsset;
  thumbUrl?: string;
  failed?: boolean;
  loading?: boolean;
  onLoadThumb: () => void;
  onClick: () => void;
  downloadsAllowed?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadThumb();
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onLoadThumb]);

  return (
    <button
      ref={ref}
      type="button"
      onMouseEnter={onLoadThumb}
      onFocus={onLoadThumb}
      onClick={() => {
        onLoadThumb();
        onClick();
      }}
      className={cn(
        "group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 surface-dark:bg-subtle shadow-sm ring-1 ring-black/5 transition-all hover:shadow-lg hover:ring-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        className
      )}
      aria-label={`View ${mediaDisplayName(photo)}`}
    >
      {thumbUrl ? (
        <>
          <RemoteImage
            src={thumbUrl}
            alt={photo.alt_text || mediaDisplayName(photo)}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, 33vw"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/25 group-hover:opacity-100 group-focus-visible:bg-black/25 group-focus-visible:opacity-100">
            <ZoomIn className="h-8 w-8 text-white drop-shadow-lg" />
          </div>
          {downloadsAllowed && (
            <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Download className="h-3.5 w-3.5" aria-hidden />
            </div>
          )}
        </>
      ) : failed ? (
        <div className="flex h-full items-center justify-center px-2 text-center text-xs text-muted">
          Preview unavailable
        </div>
      ) : loading || !thumbUrl ? (
        <MediaThumbnailSkeleton className="h-full w-full rounded-xl" />
      ) : null}
    </button>
  );
}
