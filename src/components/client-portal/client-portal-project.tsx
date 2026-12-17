"use client";

import { PortalSignCard } from "@/components/esign/portal-sign-card";
import { fetchVideoPlayback } from "@/lib/video-stream/client";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft, Box, LayoutGrid, CheckCircle2, Clapperboard, Clock, CreditCard, Eye, FileText, Images, Megaphone, Rotate3d, X,
} from "lucide-react";
import { toast } from "sonner";
import type { ProjectPageClientProps } from "@/components/projects/project-page-client";
import { PaymentOptionsProvider, ShowMediaAfterPaymentProvider } from "@/components/projects/payments-section";
import { useLiveFinancials } from "@/components/projects/use-live-financials";
import { useClientFavorites } from "@/components/projects/use-client-favorites";
import { useProjectZipDownload } from "@/components/projects/project-zip-download";
import { videosToGridEntries } from "@/components/projects/video-grid";
import { ClientMessagesChat } from "@/components/projects/client-messages-chat";
import { DownloadQualityDialog } from "@/components/projects/download-quality-dialog";
import { HashScrollHandler } from "@/components/ui/hash-scroll-handler";
import { ReviewMediaViewer } from "@/components/projects/media-viewer/review-media-viewer";
import { buildReviewItems, viewerItemId, viewerItemRef } from "@/components/projects/media-viewer/media-viewer-items";
import { useDeliverableReview } from "@/components/projects/media-viewer/use-deliverable-review";
import { isDeliverableReviewLocked, isReviewStage, type ReviewAssetType } from "@/lib/asset-review-shared";
import { useVisualViewport } from "@/hooks/use-visual-viewport";
import { PortalThumbsEndpointContext, PortalTopBar } from "@/components/client-portal/portal-ui";
import { resolvePortalFinancialState } from "@/components/client-portal/portal-financial-state";
import {
  buildPortalPublicLink,
  parsePortalTab,
  type PortalCtx,
  type PortalReview,
  type PortalTab,
} from "@/components/client-portal/portal-context";
import { GalleryTab, PhotosTab } from "@/components/client-portal/portal-gallery";
import {
  EstimatePayTab, FilesTab, MarketingTab, ModelsTab, ToursTab, VideosTab,
} from "@/components/client-portal/portal-sections";
import { normalizeStatus } from "@/lib/constants";
import { clientDownloadLockMessage, resolveProjectDownloadAllowed } from "@/lib/deliverables";
import { downloadMediaAsset, downloadMediaFileChecked, viewMediaAsset } from "@/lib/download";
import { readDownloadedQualities, rememberDownloadedQuality, type DownloadQuality } from "@/lib/download-quality";
import { mediaDisplayName } from "@/lib/media-display-name";
import { isStorageBackedDeliverable } from "@/lib/project-zip-assets";
import { DEFAULT_PROJECT_MEDIA_SECTIONS, isMediaSectionVisibleForClient } from "@/lib/project-media-sections";
import type { MediaAsset } from "@/lib/types";
import type { VideoReviewListItem } from "@/lib/video-reviews";
import { cn, formatCurrency } from "@/lib/utils";

/** Hash targets used by emails, notifications and the shared proposal/payment components. */
const HASH_TAB: Record<string, PortalTab> = {
  quote: "pay",
  payments: "pay",
  scheduling: "gallery",
  "deliverable-review": "gallery",
  "photo-gallery": "photos",
  video: "videos",
  models: "models",
  documents: "files",
};

/**
 * New-experience client project portal. Receives exactly the props of the classic page
 * (ProjectPageClient) — the server already scoped every list to this viewer — and lays them out
 * as tabs: Gallery (home) | Videos | 360 Tours | 3D Models | Marketing Kit | Files | Estimate & Pay.
 * All actions reuse the classic components and APIs (proposals, Stripe checkout, ZIPs, favorites,
 * reviews, scheduling, messages), so permissions and workflows are unchanged.
 */
export function ClientPortalProject(props: ProjectPageClientProps) {
  const {
    project,
    hero,
    photos,
    videos,
    documents,
    tours,
    models,
    payments: serverPayments,
    revisions: initialRevisions,
    shootProposals,
    activities,
    quotes: serverQuotes,
    assetReviews,
    mediaFolders = [],
    videoReviews = [],
    mediaSections = DEFAULT_PROJECT_MEDIA_SECTIONS,
    isPreview = false,
    allowClientProposalChanges = true,
    requireDeliveredForDownloads = true,
    isSharedViewer = false,
    videoSharing,
    canViewFinancials = false,
    canViewProjectProgress,
    canAccessVideoReviews = false,
    depositMode = "none",
    depositPercent = 50,
    depositAmountCents = 0,
    allowClientPayInFull = false,
    payOnApproval = true,
    paymentOptions = { bankAvailable: false, passCardFee: false },
    marketingKit = null,
    clientFavoriteIds = null,
    marketingPaymentLinks = {},
    tourEmbedUrls,
    publicLink: publicLinkProp = null,
  } = props;

  const publicLink = useMemo(
    () => (publicLinkProp ? buildPortalPublicLink(publicLinkProp) : null),
    [publicLinkProp]
  );
  const downloadApiBase = publicLink?.downloadApiBase;

  // Approving a proposal updates the summary, nav and Payments at once (no reload needed).
  const { quotes, payments, upsertQuote, upsertPayment } = useLiveFinancials(serverQuotes, serverPayments);
  const searchParams = useSearchParams();
  const requestedTab = parsePortalTab(searchParams.get("tab"));
  const [revisions, setRevisionsState] = useState(initialRevisions);
  const setRevisions = useCallback((fn: (prev: typeof initialRevisions) => typeof initialRevisions) => setRevisionsState(fn), []);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const messagesViewport = useVisualViewport(messagesOpen);
  const [pendingPhotoDownload, setPendingPhotoDownload] = useState<MediaAsset | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const favoritesController = useClientFavorites(project.id, clientFavoriteIds ?? []);
  const favorites = clientFavoriteIds && !isPreview ? favoritesController : undefined;

  const status = normalizeStatus(project.status);
  const clientDownloadsUnlocked = resolveProjectDownloadAllowed({
    projectStatus: status,
    isAdmin: false,
    requireDeliveredForDownloads,
  });
  const downloadsUnlocked = isPreview || clientDownloadsUnlocked;
  const downloadLockMessage = clientDownloadLockMessage(status, requireDeliveredForDownloads);

  const show = {
    photos: isMediaSectionVisibleForClient(mediaSections, "photos"),
    videos: isMediaSectionVisibleForClient(mediaSections, "videos"),
    tours: isMediaSectionVisibleForClient(mediaSections, "tours"),
    models: isMediaSectionVisibleForClient(mediaSections, "models"),
    documents: isMediaSectionVisibleForClient(mediaSections, "documents"),
    estimates: isMediaSectionVisibleForClient(mediaSections, "estimates"),
    payments: isMediaSectionVisibleForClient(mediaSections, "payments"),
  };

  const hasAnyMedia =
    (show.photos && photos.length > 0) ||
    (show.videos && videos.length > 0) ||
    (show.tours && tours.length > 0) ||
    (show.models && models.length > 0) ||
    (show.documents && documents.length > 0);

  const uploadedVideos = videos.filter((v) => v.media_source !== "youtube");
  const downloadableFileCount = [...(show.photos ? photos : []), ...(show.videos ? uploadedVideos : [])].filter(
    (m) => m.file_path && m.media_source !== "youtube" && m.media_source !== "kuula" && m.media_source !== "external"
  ).length;
  const favoriteDownloadCount = favorites
    ? photos.filter((p) => favorites.isFavorite(p.id) && isStorageBackedDeliverable(p)).length
    : 0;

  const financial = useMemo(
    () =>
      canViewFinancials && !isSharedViewer
        ? resolvePortalFinancialState(show.estimates ? quotes : [], show.payments ? payments : [], marketingPaymentLinks)
        : resolvePortalFinancialState([], []),
    [canViewFinancials, isSharedViewer, quotes, payments, show.estimates, show.payments, marketingPaymentLinks]
  );

  const marketingProducts = useMemo(() => {
    if (!marketingKit?.visibleToClient || isSharedViewer) return [] as ("website" | "social")[];
    return (["website", "social"] as const).filter((p) => marketingKit.access[p].state !== "unavailable");
  }, [marketingKit, isSharedViewer]);

  const availableTabs = useMemo(() => {
    const set = new Set<PortalTab>(["gallery"]);
    if (show.photos && photos.length > 0) set.add("photos");
    if (show.videos && videos.length > 0) set.add("videos");
    if (show.tours && tours.length > 0) set.add("tours");
    if (show.models && models.length > 0) set.add("models");
    if (marketingProducts.length > 0) set.add("marketing");
    if (show.documents && documents.length > 0) set.add("files");
    if (canViewFinancials && !isSharedViewer && (show.estimates || show.payments)) set.add("pay");
    return set;
  }, [show.photos, photos.length, show.videos, show.tours, show.models, show.documents, show.estimates, show.payments, videos.length, tours.length, models.length, documents.length, marketingProducts.length, canViewFinancials, isSharedViewer]);

  // Links from before the Photos tab (?album=… with no tab) open the Photos tab.
  const legacyAlbum = requestedTab === "gallery" && Boolean(searchParams.get("album"));
  const wanted: PortalTab = legacyAlbum ? "photos" : requestedTab;
  const tab: PortalTab = availableTabs.has(wanted) ? wanted : "gallery";

  const goTo = useCallback(
    (next: PortalTab, extra?: Record<string, string | null>, hash?: string) => {
      const params = new URLSearchParams(window.location.search);
      if (next === "gallery") params.delete("tab");
      else params.set("tab", next);
      // Only the Photos tab keeps an album (folder / all / favorites); callers pass it when they want one.
      if (next !== "photos" || !extra || !("album" in extra)) params.delete("album");
      for (const [k, v] of Object.entries(extra ?? {})) {
        if (v == null) params.delete(k);
        else params.set(k, v);
      }
      const qs = params.toString();
      const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${hash ? `#${hash}` : ""}`;
      window.history.pushState(null, "", url);
      if (hash) {
        // HashScrollHandler listens for hashchange; pushState doesn't fire it.
        window.dispatchEvent(new HashChangeEvent("hashchange"));
        return;
      }
      // Keep the tab bar in view without jumping to the very top of a long page.
      const nav = navRef.current;
      if (nav) {
        const top = nav.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top - 8), behavior: "auto" });
      }
    },
    []
  );

  // Deep links: #quote / #payments / #scheduling … land on the tab that holds them.
  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      if (hash === "messages") {
        if (canViewFinancials && !isSharedViewer) setMessagesOpen(true);
        return;
      }
      const target = HASH_TAB[hash];
      if (!target || !availableTabs.has(target)) return;
      const params = new URLSearchParams(window.location.search);
      const current = parsePortalTab(params.get("tab"));
      if (current === target && !params.get("album")) return;
      if (target === "gallery") params.delete("tab");
      else params.set("tab", target);
      params.delete("album");
      const qs = params.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}#${hash}`);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [availableTabs, canViewFinancials, isSharedViewer]);

  // Messages drawer: Escape closes, page behind doesn't scroll.
  useEffect(() => {
    if (!messagesOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMessagesOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [messagesOpen]);

  const getDownloadUrl = useCallback(
    async (asset: MediaAsset, thumb = false): Promise<string | null> => {
      try {
        const preview = !downloadsUnlocked && !thumb;
        const base = downloadApiBase ?? "/api/media/download";
        const res = await fetch(`${base}/${asset.id}${thumb ? "?thumb=1" : preview ? "?preview=1" : ""}`, {
          credentials: downloadApiBase ? "omit" : "include",
        });
        const text = await res.text();
        if (!text) return null;
        const data = JSON.parse(text);
        if (!res.ok) {
          if (res.status !== 404) toast.error(data.error || "Couldn't load media preview");
          return null;
        }
        return data.url as string;
      } catch {
        return null;
      }
    },
    [downloadsUnlocked, downloadApiBase]
  );

  /** Video player source incl. the optional fast-playback stream (VIDEO_STREAMING_ENABLED). */
  const getVideoPlayback = useCallback(
    (asset: MediaAsset) => {
      const preview = !downloadsUnlocked;
      const base = downloadApiBase ?? "/api/media/download";
      return fetchVideoPlayback(`${base}/${asset.id}${preview ? "?preview=1" : ""}`, downloadApiBase ? "omit" : "include");
    },
    [downloadsUnlocked, downloadApiBase]
  );

  const handleDownload = useCallback(
    async (asset: MediaAsset) => {
      if (!downloadsUnlocked) {
        toast.error(downloadLockMessage ?? "Downloads are not available yet");
        return;
      }
      if (asset.media_type === "photo") {
        setPendingPhotoDownload(asset);
        return;
      }
      if (asset.media_type === "document") {
        const pending = toast.loading(`Downloading ${mediaDisplayName(asset)}…`);
        try {
          await downloadMediaFileChecked(asset, { apiBase: downloadApiBase });
          toast.success("Download started", { id: pending });
        } catch (e) {
          toast.error(e instanceof Error ? e.message : "The download failed. Please try again.", { id: pending });
        }
        return;
      }
      await downloadMediaAsset(asset, { apiBase: downloadApiBase });
    },
    [downloadsUnlocked, downloadLockMessage, downloadApiBase]
  );

  const handleView = useCallback(
    async (asset: MediaAsset) => {
      // Link viewers have no inline file route: open the short-lived signed URL instead.
      if (!downloadsUnlocked || downloadApiBase) {
        const url = await getDownloadUrl(asset);
        if (url) window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      viewMediaAsset(asset);
    },
    [downloadsUnlocked, getDownloadUrl, downloadApiBase]
  );

  const zipAll = useProjectZipDownload({
    projectId: project.id,
    zipApiBase: publicLink?.zipApiBase,
    expectedFileCount: downloadableFileCount,
  });
  const zipFavorites = useProjectZipDownload({
    projectId: project.id,
    favoritesOnly: true,
    folderLabel: "Favorites",
    expectedFileCount: favoriteDownloadCount,
  });

  const reviewByAssetId = useMemo(() => {
    const map = new Map<string, VideoReviewListItem>();
    for (const item of videoReviews) for (const v of item.versions) map.set(v.media_asset_id, item);
    return map;
  }, [videoReviews]);
  const videoEntries = useMemo(() => videosToGridEntries(videos), [videos]);

  // Deliverable review: the client's own approvals + comment threads in the full-screen viewer.
  const reviewEnabled = isReviewStage(project.status) && canViewFinancials && !isSharedViewer && !publicLink;
  const reviewItems = useMemo(
    () =>
      buildReviewItems({
        photos,
        videos,
        tours,
        documents,
        show: { photos: show.photos, videos: show.videos, tours: show.tours, documents: show.documents },
      }),
    [photos, videos, tours, documents, show.photos, show.videos, show.tours, show.documents]
  );
  const reviewRefs = useMemo(() => reviewItems.map(viewerItemRef), [reviewItems]);
  const reviewController = useDeliverableReview({
    projectId: project.id,
    initialReviews: assetReviews,
    items: reviewRefs,
    mode: "client",
    enabled: reviewEnabled,
    locked: isDeliverableReviewLocked({
      status: project.status,
      deliverablesApprovedAt: project.deliverables_approved_at,
      payments,
    }),
    awaitingPayment: status === "awaiting_payment",
    readOnlyReason: isPreview ? "Your client approves and comments here. This is turned off in preview." : null,
  });
  const [reviewViewer, setReviewViewer] = useState<{ index: number; comments: boolean } | null>(null);
  const openReviewAt = useCallback(
    (type: ReviewAssetType, id: string) => {
      const index = reviewItems.findIndex((it) => it.kind === type && viewerItemId(it) === id);
      if (index >= 0) setReviewViewer({ index, comments: false });
    },
    [reviewItems]
  );
  const statusOf = reviewController.statusOf;
  const openFirstPending = useCallback(() => {
    if (!reviewItems.length) return;
    const index = reviewItems.findIndex((it) => statusOf(viewerItemRef(it)) !== "approved");
    setReviewViewer({ index: Math.max(0, index), comments: false });
  }, [reviewItems, statusOf]);
  const review: PortalReview | undefined =
    reviewEnabled && reviewItems.length > 0
      ? { controller: reviewController, open: openReviewAt, openFirstPending }
      : undefined;

  // #deliverable-review (status card, older emails) opens the viewer; ?review=comments (comment
  // emails) opens it at the first item with comments, once the threads have loaded.
  const reviewReady = Boolean(review);
  const openFirstPendingRef = useRef(openFirstPending);
  useEffect(() => {
    openFirstPendingRef.current = openFirstPending;
  }, [openFirstPending]);
  useEffect(() => {
    if (!reviewReady) return;
    const onHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash !== "deliverable-review" && hash !== "deliverables") return;
      openFirstPendingRef.current();
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [reviewReady]);
  const [commentsLinkPending, setCommentsLinkPending] = useState(() => searchParams.get("review") === "comments");
  useEffect(() => {
    if (!commentsLinkPending || !reviewReady || reviewController.commentsAvailable === null) return;
    setCommentsLinkPending(false);
    const params = new URLSearchParams(window.location.search);
    params.delete("review");
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
    let index = -1;
    for (let i = reviewItems.length - 1; i >= 0; i--) {
      if (reviewController.commentCount(viewerItemRef(reviewItems[i])) > 0) {
        index = i;
        break;
      }
    }
    if (index >= 0) setReviewViewer({ index, comments: true });
    else openFirstPendingRef.current();
  }, [commentsLinkPending, reviewReady, reviewController, reviewItems]);

  const canMessage = canViewFinancials && !isSharedViewer && !publicLink;
  const openMessages = canMessage ? () => setMessagesOpen(true) : null;

  const ctx: PortalCtx = {
    project,
    hero,
    photos,
    videos,
    documents,
    tours,
    models,
    payments,
    shootProposals,
    activities,
    quotes,
    assetReviews,
    mediaFolders,
    depositMode,
    depositPercent,
    depositAmountCents,
    allowClientPayInFull,
    allowClientProposalChanges,
    payOnApproval,
    upsertQuote,
    upsertPayment,
    marketingKit,
    revisions,
    setRevisions,
    isPreview,
    isSharedViewer,
    canViewFinancials,
    canViewProjectProgress,
    canAccessVideoReviews,
    videoSharing,
    show,
    clientDownloadsUnlocked,
    downloadsUnlocked,
    downloadLockMessage,
    hasAnyMedia,
    downloadableFileCount,
    favorites,
    financial,
    videoEntries,
    reviewByAssetId,
    getDownloadUrl,
    getVideoPlayback,
    handleDownload,
    handleView,
    goTo,
    openMessages,
    zipAll,
    zipFavorites,
    favoriteDownloadCount,
    availableTabs,
    marketingProducts,
    tourEmbedUrls,
    publicLink,
    review,
  };

  // After a payment unlocks downloads, "Download media" opens the gallery, where Download All waits.
  const showMediaAfterPayment = useCallback(() => {
    goTo("gallery");
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  }, [goTo]);

  const pageTitle = project.property_address?.trim() || project.project_name;

  return (
    <PortalThumbsEndpointContext.Provider value={publicLink?.thumbnailsEndpoint}>
    <PaymentOptionsProvider value={paymentOptions}>
      <ShowMediaAfterPaymentProvider value={showMediaAfterPayment}>
      <div className="min-h-screen bg-slate-50 surface-dark:bg-background">
        <HashScrollHandler />
        {isPreview ? (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
            <Eye className="mr-1 inline h-4 w-4" />
            Preview — this is what your client sees
            <Link href={`/admin/projects/${project.id}`} className="ml-3 font-medium text-accent hover:underline">
              <ArrowLeft className="inline h-3 w-3" /> Back to project
            </Link>
          </div>
        ) : null}
        <PortalTopBar
          title={pageTitle}
          onOpenMessages={openMessages ?? undefined}
          showMyProjects={!isPreview}
          preview={isPreview}
          signInHref={publicLink?.signInHref}
        >
          <div ref={navRef} className="border-t border-border/70">
            <ProjectTabsNav tab={tab} ctx={ctx} />
          </div>
        </PortalTopBar>

        <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pt-6 lg:px-8">
          {canViewFinancials && !isSharedViewer && !publicLink ? (
            <PortalSignCard projectId={project.id} preview={isPreview} className="mb-5" />
          ) : null}
          {tab === "gallery" && <GalleryTab ctx={ctx} />}
          {tab === "photos" && <PhotosTab ctx={ctx} />}
          {tab === "videos" && <VideosTab ctx={ctx} />}
          {tab === "tours" && <ToursTab ctx={ctx} />}
          {tab === "models" && <ModelsTab ctx={ctx} />}
          {tab === "marketing" && <MarketingTab ctx={ctx} />}
          {tab === "files" && <FilesTab ctx={ctx} />}
          {tab === "pay" && <EstimatePayTab ctx={ctx} />}
          {publicLink ? (
            <p className="mt-10 border-t border-border/60 pt-6 text-xs text-muted">
              This page is not indexed by search engines. Link views (anonymous, not identifiable):{" "}
              {publicLink.viewCount.toLocaleString()}. Signed media links expire in 30 minutes.
            </p>
          ) : null}
        </main>

        {reviewViewer && review ? (
          <ReviewMediaViewer
            items={reviewItems}
            startIndex={reviewViewer.index}
            onClose={() => setReviewViewer(null)}
            getDownloadUrl={getDownloadUrl}
            getVideoPlayback={getVideoPlayback}
            thumbnailsEndpoint={publicLink?.thumbnailsEndpoint}
            downloadsAllowed={downloadsUnlocked}
            downloadApiBase={downloadApiBase}
            favorites={favorites}
            review={{ controller: review.controller, startWithComments: reviewViewer.comments }}
            onOpenDocument={(asset) => void handleView(asset)}
          />
        ) : null}

        {/* ZIP pickers + progress, shared by every Download All / Download Favorites button. */}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-md empty:hidden">
            {zipAll.panel}
            {zipFavorites.panel}
          </div>
        </div>

        {messagesOpen && canMessage ? (
          // Pinned to the visual viewport so the composer rides directly above the phone keyboard
          // (iOS pans instead of resizing); falls back to inset-0 before the first measurement.
          <div
            className={cn("fixed inset-x-0 z-[60] flex justify-end", !messagesViewport && "inset-y-0")}
            style={messagesViewport ? { top: messagesViewport.top, height: messagesViewport.height } : undefined}
            role="dialog"
            aria-modal="true"
            aria-label="Messages"
          >
            <button type="button" aria-label="Close messages" className="absolute inset-0 bg-slate-900/40" onClick={() => setMessagesOpen(false)} />
            <div
              className="relative flex h-full w-full max-w-md flex-col bg-card shadow-2xl"
              style={{ paddingTop: messagesViewport?.keyboardOpen ? undefined : "env(safe-area-inset-top, 0px)" }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
                <p className="text-base font-semibold text-heading">Messages</p>
                <button
                  type="button"
                  onClick={() => setMessagesOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-accent-subtle hover:text-heading"
                  aria-label="Close messages"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <ClientMessagesChat
                  projectId={project.id}
                  clientId={project.client_id ?? undefined}
                  layout="fill"
                  showHeader={false}
                />
              </div>
            </div>
          </div>
        ) : null}

        <DownloadQualityDialog
          open={!!pendingPhotoDownload}
          onClose={() => setPendingPhotoDownload(null)}
          title="Download photo"
          downloaded={pendingPhotoDownload ? readDownloadedQualities(`photo:${pendingPhotoDownload.id}`) : []}
          onConfirm={(q: DownloadQuality) => {
            if (pendingPhotoDownload) {
              void downloadMediaAsset(pendingPhotoDownload, { quality: q, apiBase: downloadApiBase });
              rememberDownloadedQuality(`photo:${pendingPhotoDownload.id}`, q);
            }
            setPendingPhotoDownload(null);
          }}
        />
      </div>
      </ShowMediaAfterPaymentProvider>
    </PaymentOptionsProvider>
    </PortalThumbsEndpointContext.Provider>
  );
}

const TAB_META: Record<PortalTab, { label: string; icon: ComponentType<{ className?: string }> }> = {
  gallery: { label: "Gallery", icon: LayoutGrid },
  photos: { label: "Photos", icon: Images },
  videos: { label: "Videos", icon: Clapperboard },
  tours: { label: "360 Tours", icon: Rotate3d },
  models: { label: "3D Models", icon: Box },
  marketing: { label: "Marketing Kit", icon: Megaphone },
  files: { label: "Files", icon: FileText },
  pay: { label: "Estimate & Pay", icon: CreditCard },
};

/** Estimate & Pay button state: blue (review), red (due), green (paid). */
function payTabAppearance(ctx: PortalCtx): { suffix: string | null; tone: "blue" | "red" | "green" | "amber" | "plain"; icon?: ComponentType<{ className?: string }> } {
  const f = ctx.financial;
  switch (f.kind) {
    case "due":
      return { suffix: `${formatCurrency(f.dueCents)} Due`, tone: "red" };
    case "checkout":
      return { suffix: `${formatCurrency(f.optionalDueCents)} Checkout`, tone: "blue" };
    case "balance":
      return { suffix: `${formatCurrency(f.balanceCents)} Balance`, tone: "amber" };
    case "review":
      return { suffix: "Review", tone: "blue" };
    case "processing":
      return { suffix: "Processing", tone: "amber", icon: Clock };
    case "paid":
      return { suffix: "Paid", tone: "green", icon: CheckCircle2 };
    default:
      return { suffix: null, tone: "plain" };
  }
}

function ProjectTabsNav({ tab, ctx }: { tab: PortalTab; ctx: PortalCtx }) {
  const order: PortalTab[] = ["gallery", "photos", "videos", "tours", "models", "marketing", "files"];
  const items = order.filter((t) => ctx.availableTabs.has(t));
  const pay = ctx.availableTabs.has("pay") ? payTabAppearance(ctx) : null;
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Keep the active tab visible on narrow screens.
  useEffect(() => {
    const el = scrollerRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);

  return (
    <nav aria-label="Project sections" className="mx-auto w-full max-w-7xl px-2 sm:px-4 lg:px-6">
      {/* overflow-x-auto clips to the padding box: px/-mx leave room for the active ring and focus ring
          at both ends without changing alignment or bar height. */}
      <div ref={scrollerRef} className="no-scrollbar -mx-2 flex items-center gap-1 overflow-x-auto px-2 py-2">
        {items.map((t) => {
          const { label, icon: Icon } = TAB_META[t];
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => ctx.goTo(t)}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                active ? "bg-accent text-accent-foreground shadow-sm" : "text-foreground hover:bg-accent-subtle hover:text-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
        {pay ? (
          <button
            type="button"
            aria-current={tab === "pay" ? "page" : undefined}
            onClick={() => ctx.goTo("pay")}
            className={cn(
              "order-first inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold sm:order-none sm:ml-auto transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              pay.tone === "red" && "border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
              pay.tone === "amber" && "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100",
              pay.tone === "green" && "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
              pay.tone === "blue" && "border-accent/30 bg-accent-subtle text-accent hover:bg-accent/15",
              pay.tone === "plain" && "border-transparent text-foreground hover:bg-accent-subtle hover:text-accent",
              tab === "pay" && "ring-2 ring-offset-1",
              tab === "pay" && pay.tone === "red" && "ring-red-300",
              tab === "pay" && pay.tone === "amber" && "ring-amber-300",
              tab === "pay" && pay.tone === "green" && "ring-emerald-300",
              tab === "pay" && (pay.tone === "blue" || pay.tone === "plain") && "bg-accent text-accent-foreground ring-accent/30 hover:bg-accent-hover"
            )}
          >
            <CreditCard className="h-4 w-4" />
            Estimate &amp; Pay
            {pay.suffix ? (
              <span className="inline-flex items-center gap-1">
                <span aria-hidden>·</span>
                {pay.suffix}
                {pay.icon ? <pay.icon className="h-4 w-4" /> : null}
              </span>
            ) : null}
          </button>
        ) : null}
      </div>
    </nav>
  );
}
