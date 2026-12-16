"use client";

import { PortalSignCard } from "@/components/esign/portal-sign-card";
import { fetchVideoPlayback } from "@/lib/video-stream/client";
import { isPaymentCovered } from "@/lib/payment-status";
import { useState, Suspense, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StatusTimeline } from "@/components/projects/status-timeline";
import { ClientPhotoFolders } from "@/components/projects/client-photo-folders";
import { useClientFavorites } from "@/components/projects/use-client-favorites";
import { VideoGrid, videosToGridEntries } from "@/components/projects/video-grid";
import { ExpandableMediaList } from "@/components/projects/expandable-media-list";
import { TourCard } from "@/components/projects/tour-card";
import { Model3dCard } from "@/components/projects/model-3d-card";
import { ShootScheduling } from "@/components/projects/shoot-scheduling";
import { ProjectActivityTimeline } from "@/components/projects/project-activity-timeline";
import { NextStepBanner } from "@/components/projects/next-step-banner";
import { PaymentOptionsProvider, PaymentsSection, type ClientPaymentOptions } from "@/components/projects/payments-section";
import { ClientMessagesChat } from "@/components/projects/client-messages-chat";
import { getClientNextStep } from "@/lib/journey";
import { usePortalBrand } from "@/components/brand/brand-provider";
import { QuoteSection } from "@/components/projects/quote-section";
import { DeliverableReview } from "@/components/projects/deliverable-review";
import { EmptyState } from "@/components/ui/empty-state";
import { normalizeStatus } from "@/lib/constants";
import { clientDownloadLockMessage, resolveProjectDownloadAllowed } from "@/lib/deliverables";
import type { Project, MediaAsset, Tour, Project3dModel, Payment, Revision, ShootProposal, ActivityLog, ProjectQuote, AssetReview, MediaFolder } from "@/lib/types";
import type { VideoReviewListItem } from "@/lib/video-reviews";
import { formatCurrency, formatDate } from "@/lib/utils";
import { mediaDisplayName } from "@/lib/media-display-name";
import {
  Download, MessageSquare,
  FileText, Clapperboard, Images, Globe, Box, Eye, ArrowLeft, Lock,
} from "lucide-react";
import type { HeroMedia } from "@/lib/cover";
import { ProjectHero } from "@/components/projects/project-hero";
import { ClientMarketingUpsell } from "@/components/marketing/client-marketing-upsell";
import type { KitSummary } from "@/lib/marketing/server";
import type { MarketingProduct } from "@/lib/marketing/model";
import { paidCentsForQuote, quoteOutstandingBalanceCents } from "@/lib/payment-quote";
import type { PaymentAutomationSettings } from "@/lib/workflow-settings";
import { ViewOnlyAccessChip } from "@/components/ui/view-only-access-chip";
import { ProjectQuickActions } from "@/components/projects/project-quick-actions";
import { ClientPricingCta } from "@/components/projects/client-pricing-cta";
import { HashScrollHandler } from "@/components/ui/hash-scroll-handler";
import { documentKindLabel, downloadMediaAsset, downloadMediaFileChecked, viewMediaAsset, isPdf } from "@/lib/download";
import { formatFileSize } from "@/lib/brand";
import { DownloadQualityDialog } from "@/components/projects/download-quality-dialog";
import type { DownloadQuality } from "@/lib/download-quality";
import { toast } from "sonner";
import {
  DEFAULT_PROJECT_MEDIA_SECTIONS,
  isMediaSectionVisibleForClient,
  type ProjectMediaSections,
} from "@/lib/project-media-sections";

export interface ProjectPageClientProps {
  project: Project;
  hero: HeroMedia;
  photos: MediaAsset[];
  videos: MediaAsset[];
  documents: MediaAsset[];
  tours: Tour[];
  models: Project3dModel[];
  payments: Payment[];
  revisions: Revision[];
  shootProposals: ShootProposal[];
  activities: ActivityLog[];
  quotes: ProjectQuote[];
  assetReviews: AssetReview[];
  mediaFolders?: MediaFolder[];
  videoReviews?: VideoReviewListItem[];
  mediaSections?: ProjectMediaSections;
  isPreview?: boolean;
  isAdmin?: boolean;
  allowClientProposalChanges?: boolean;
  requireDeliveredForDownloads?: boolean;
  isSharedViewer?: boolean;
  /** Public video sharing (Share button in the player). Server-computed; actions re-check. */
  videoSharing?: { canShare: boolean; publicVideoIds: string[] };
  /** Assigned client + admin only — quotes, payments, estimates, proposals. */
  canViewFinancials?: boolean;
  /**
   * Assigned client + admin only — "Your Progress" timeline and next-step banner.
   * Required. A default of false hid the section whenever a caller forgot the prop.
   */
  canViewProjectProgress: boolean;
  /** Authenticated project viewers — video review links and comment UI. */
  canAccessVideoReviews?: boolean;
  depositMode?: PaymentAutomationSettings["depositMode"];
  depositPercent?: number;
  depositAmountCents?: number;
  allowClientPayInFull?: boolean;
  /** Payment automation: approving a proposal makes its invoice payable at once. */
  payOnApproval?: boolean;
  paymentOptions?: ClientPaymentOptions;
  /** Marketing Kit offer (assigned client / admin preview only). */
  marketingKit?: KitSummary | null;
  /** The signed-in client's liked photo ids; null hides the heart controls. */
  clientFavoriteIds?: string[] | null;
  /** payment id → Marketing Kit add-ons it pays for (optional charges). New client portal only. */
  marketingPaymentLinks?: Record<string, MarketingProduct[]>;
  /** tour id → iframe URL from resolveTourEmbedUrl (null = provider blocks embedding). */
  tourEmbedUrls?: Record<string, string | null>;
  /**
   * Anonymous "Anyone with the link" viewer (/view/{token}), new client portal only. Media,
   * thumbnails and ZIPs go through the token routes; no session-backed features are shown.
   */
  publicLink?: { token: string; viewCount: number } | null;
}

const REVISION_STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

function MicrositeSection({
  id, title, icon: Icon, subtitle, children, hiddenFromClients,
}: {
  id?: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  subtitle?: string;
  children: React.ReactNode;
  hiddenFromClients?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
            <Icon className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-heading sm:text-2xl">{title}</h2>
              {hiddenFromClients ? (
                <Badge variant="warning" className="text-xs">
                  Hidden from clients
                </Badge>
              ) : null}
            </div>
            {subtitle && <p className="text-sm text-muted mt-0.5">{subtitle}</p>}
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}

export function ProjectPageClient({
  project,
  hero,
  photos,
  videos,
  documents,
  tours,
  models,
  payments,
  revisions: initialRevisions,
  shootProposals,
  activities,
  quotes,
  assetReviews,
  mediaFolders = [],
  videoReviews = [],
  mediaSections = DEFAULT_PROJECT_MEDIA_SECTIONS,
  isPreview,
  isAdmin,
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
  paymentOptions = { bankAvailable: false, passCardFee: false },
  marketingKit = null,
  clientFavoriteIds = null,
  tourEmbedUrls,
}: ProjectPageClientProps) {
  const router = useRouter();
  const favoritesController = useClientFavorites(project.id, clientFavoriteIds ?? []);
  const photoFavorites = clientFavoriteIds && !isPreview ? favoritesController : undefined;
  const brand = usePortalBrand();
  const reviewByAssetId = useMemo(() => {
    const map = new Map<string, VideoReviewListItem>();
    for (const item of videoReviews) {
      for (const version of item.versions) {
        map.set(version.media_asset_id, item);
      }
    }
    return map;
  }, [videoReviews]);
  const [showRevisionForm, setShowRevisionForm] = useState(false);
  const [revisionText, setRevisionText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [revisions, setRevisions] = useState(initialRevisions);
  const [pendingPhotoDownload, setPendingPhotoDownload] = useState<MediaAsset | null>(null);

  const status = normalizeStatus(project.status);
  // What the client gets (also drives client copy in preview). Business viewers always download.
  const clientDownloadsUnlocked = resolveProjectDownloadAllowed({
    projectStatus: status,
    isAdmin: false,
    requireDeliveredForDownloads,
  });
  const downloadsUnlocked = isPreview || isAdmin || clientDownloadsUnlocked;
  const downloadLockMessage = clientDownloadLockMessage(status, requireDeliveredForDownloads);
  const revealHiddenSections = !!isAdmin && !isPreview;
  const showPhotos = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "photos");
  const showVideos = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "videos");
  const showTours = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "tours");
  const showModels = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "models");
  const showDocuments = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "documents");
  const photosHidden = revealHiddenSections && !isMediaSectionVisibleForClient(mediaSections, "photos");
  const videosHidden = revealHiddenSections && !isMediaSectionVisibleForClient(mediaSections, "videos");
  const toursHidden = revealHiddenSections && !isMediaSectionVisibleForClient(mediaSections, "tours");
  const modelsHidden = revealHiddenSections && !isMediaSectionVisibleForClient(mediaSections, "models");
  const documentsHidden = revealHiddenSections && !isMediaSectionVisibleForClient(mediaSections, "documents");
  // Visibility only — the server already withholds hidden quotes/payments from clients.
  const showEstimates = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "estimates");
  const showPayments = revealHiddenSections || isMediaSectionVisibleForClient(mediaSections, "payments");
  const mirrorClient = !isAdmin || !!isPreview;
  /** True when any visible section has files — used for Download All / deliverable review, not section chrome. */
  const hasAnyMedia =
    (showPhotos && photos.length > 0) ||
    (showVideos && videos.length > 0) ||
    (showTours && tours.length > 0) ||
    (showModels && models.length > 0) ||
    (showDocuments && documents.length > 0);
  const anySectionVisible = showPhotos || showVideos || showTours || showModels || showDocuments;
  const pendingPayments = payments.filter((p) => p.status === "pending" || p.status === "sent");
  const rawClientStep = getClientNextStep(
    project,
    showPayments && pendingPayments.length > 0,
    shootProposals,
    brand.name,
    { hasQuote: showEstimates && quotes.length > 0, downloadsUnlocked: clientDownloadsUnlocked }
  );
  // Don't point the banner at a section the client can't see.
  const clientStep =
    (rawClientStep.actionHref === "#quote" && !showEstimates) ||
    (rawClientStep.actionHref === "#payments" && !showPayments)
      ? { ...rawClientStep, actionLabel: undefined, actionHref: undefined }
      : rawClientStep;
  const uploadedVideos = videos.filter((v) => v.media_source !== "youtube");
  const youtubeVideos = videos.filter((v) => v.media_source === "youtube");
  const videoEntries = useMemo(() => videosToGridEntries(videos), [videos]);
  const reviewPathPrefix = isAdmin ? "/admin/projects" : "/dashboard/projects";
  const hasMedia = hasAnyMedia;
  const downloadableFileCount = [...(showPhotos ? photos : []), ...(showVideos ? uploadedVideos : [])].filter(
    (m) =>
      m.file_path &&
      m.media_source !== "youtube" &&
      m.media_source !== "kuula" &&
      m.media_source !== "external"
  ).length;
  const isClientView = !isPreview && !isAdmin;

  const paymentStatus = (() => {
    if (!canViewFinancials) return undefined;
    if (!isClientView && !isPreview) return undefined;
    if (!showPayments) return undefined;
    const linkedQuote = quotes.find((quote) =>
      payments.some((payment) => payment.quote_id === quote.id && payment.status !== "cancelled")
    );
    if (linkedQuote) {
      const balance = quoteOutstandingBalanceCents(linkedQuote, payments);
      const paid = paidCentsForQuote(payments, linkedQuote.id);
      const open = payments.filter(
        (payment) => payment.quote_id === linkedQuote.id && (payment.status === "pending" || payment.status === "sent")
      );
      if (open.length > 0) {
        return { label: `${formatCurrency(open[0].amount)} due`, variant: "warning" as const };
      }
      if (balance > 0 && paid > 0) {
        return { label: `${formatCurrency(balance)} still owed`, variant: "warning" as const };
      }
      if (balance === 0 && paid > 0) {
        const processing = payments.some((payment) => payment.quote_id === linkedQuote.id && payment.status === "processing");
        return processing ? { label: "Payment processing", variant: "success" as const } : { label: "Paid", variant: "success" as const };
      }
      return undefined;
    }
    const outstanding = pendingPayments.length;
    const paidCents = payments.filter((p) => isPaymentCovered(p.status)).reduce((sum, p) => sum + p.amount, 0);
    const allPaid = payments.length > 0 && payments.every((p) => isPaymentCovered(p.status) || p.status === "cancelled");
    if (outstanding > 0) {
      return { label: "Payment due", variant: "warning" as const };
    }
    if (allPaid && paidCents > 0) {
      return payments.some((p) => p.status === "processing")
        ? { label: "Payment processing", variant: "success" as const }
        : { label: "Paid", variant: "success" as const };
    }
    return undefined;
  })();

  async function getDownloadUrl(asset: MediaAsset, thumb = false): Promise<string | null> {
    try {
      const preview = !downloadsUnlocked && !thumb;
      const res = await fetch(
        `/api/media/download/${asset.id}${thumb ? "?thumb=1" : preview ? "?preview=1" : ""}`,
        { credentials: "include" }
      );
      const text = await res.text();
      if (!text) return null;
      const data = JSON.parse(text);
      if (!res.ok) {
        if (res.status !== 404) {
          toast.error(data.error || "Couldn't load media preview");
        }
        return null;
      }
      return data.url as string;
    } catch {
      return null;
    }
  }

  /** Video player source incl. the optional fast-playback stream (VIDEO_STREAMING_ENABLED). */
  function getVideoPlayback(asset: MediaAsset) {
    const preview = !downloadsUnlocked;
    return fetchVideoPlayback(`/api/media/download/${asset.id}${preview ? "?preview=1" : ""}`);
  }

  async function handleDownload(asset: MediaAsset) {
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
        await downloadMediaFileChecked(asset);
        toast.success("Download started", { id: pending });
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "The download failed. Please try again.", { id: pending });
      }
      return;
    }
    await downloadMediaAsset(asset);
  }

  async function confirmPhotoDownload(quality: DownloadQuality) {
    if (!pendingPhotoDownload) return;
    await downloadMediaAsset(pendingPhotoDownload, { quality });
    setPendingPhotoDownload(null);
  }

  async function handleView(asset: MediaAsset) {
    if (!downloadsUnlocked) {
      const url = await getDownloadUrl(asset);
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    viewMediaAsset(asset);
  }

  async function handleRevisionSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await fetch("/api/revisions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ project_id: project.id, description: revisionText }),
    });
    setSubmitting(false);
    if (res.ok) {
      const newRevision = await res.json();
      setRevisions((prev) => [newRevision, ...prev]);
      setShowRevisionForm(false);
      setRevisionText("");
      toast.success("Revision request submitted");
    } else {
      toast.error("Failed to submit request");
    }
  }

  return (
    <PaymentOptionsProvider value={paymentOptions}>
    <div className="min-h-screen bg-[#F8FAFC] surface-dark:bg-background">
      <HashScrollHandler />
      {isPreview ? (
        <div className="app-sticky-top sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
          <Eye className="inline h-4 w-4 mr-1" />
          Admin preview — this is what the client sees
          <Link href={`/admin/projects/${project.id}`} className="ml-3 font-medium text-accent hover:underline">
            <ArrowLeft className="inline h-3 w-3" /> Back to editor
          </Link>
        </div>
      ) : (
        <Header variant="dashboard" userRole={isAdmin ? "admin" : "client"} />
      )}

      <ProjectHero
        hero={hero}
        projectName={project.project_name}
        propertyAddress={project.property_address}
        serviceType={project.service_type}
        status={project.status}
        audience={isAdmin ? "admin" : "client"}
        microsite={isClientView || isPreview}
        paymentStatus={paymentStatus}
        accessChip={
          isSharedViewer ? <ViewOnlyAccessChip tone="onDark" /> : undefined
        }
      >
        {(isClientView || isPreview) && canViewFinancials && (
          <ProjectQuickActions
            status={project.status}
            hasPendingPayment={showPayments && pendingPayments.length > 0}
            hasMedia={hasAnyMedia}
            projectId={project.id}
            downloadableFileCount={downloadableFileCount}
            requireDeliveredForDownloads={requireDeliveredForDownloads}
          />
        )}
      </ProjectHero>

      <main className="mobile-container py-12 pb-16 space-y-16">
        {canViewProjectProgress && <NextStepBanner step={clientStep} />}

        {canViewFinancials && !isSharedViewer && (isClientView || isPreview) && (
          <PortalSignCard projectId={project.id} preview={!!isPreview} />
        )}

        {canViewProjectProgress && (
        <Card className="border-0 shadow-lg shadow-slate-200/50 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white surface-dark:bg-card border-b border-border/60 pb-4">
            <CardTitle className="text-lg font-semibold">Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="p-6 sm:p-8 bg-white surface-dark:bg-card">
            <StatusTimeline currentStatus={project.status} />
          </CardContent>
        </Card>
        )}

        {marketingKit?.visibleToClient &&
        (isClientView || isPreview) &&
        (status === "delivered" ||
          marketingKit.websiteStatus === "published" ||
          marketingKit.access.website.state === "purchased" ||
          marketingKit.access.social.state === "purchased") ? (
          <ClientMarketingUpsell projectId={project.id} summary={marketingKit} />
        ) : null}

        {(isClientView || isPreview) && canViewFinancials && (showEstimates || (showPayments && payments.length > 0)) && (
          <ClientPricingCta
            project={project}
            quotes={quotes}
            payments={payments}
            depositMode={depositMode}
            depositPercent={depositPercent}
            depositAmountCents={depositAmountCents}
            allowClientPayInFull={allowClientPayInFull}
          />
        )}

        {canViewFinancials && showEstimates && (
        <QuoteSection
          projectId={project.id}
          quotes={quotes}
          isAdmin={!!isAdmin}
          previewMode={isPreview}
          allowClientProposalChanges={allowClientProposalChanges}
          clientName={project.clients?.full_name || project.clients?.name || "Client"}
          projectName={project.project_name}
          propertyAddress={project.property_address}
          depositMode={depositMode}
          depositPercent={depositPercent}
          depositAmountCents={depositAmountCents}
        />
        )}

        {canViewFinancials && (
          <Suspense fallback={null}>
            <ShootScheduling
              projectId={project.id}
              proposals={shootProposals}
              isAdmin={!!isAdmin}
              onUpdate={() => router.refresh()}
            />
          </Suspense>
        )}

        {mirrorClient && showPhotos && (
          <MicrositeSection
            id="photo-gallery"
            title="Photo Gallery"
            icon={Images}
            subtitle={
              photos.length > 0
                ? downloadsUnlocked
                  ? "Full-resolution downloads available"
                  : downloadLockMessage
                    ? `Tap any photo to view fullscreen. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            <div className="rounded-2xl bg-white surface-dark:bg-card p-4 sm:p-6 shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
              {photos.length > 0 ? (
                <ClientPhotoFolders
                  projectId={project.id}
                  photos={photos}
                  folders={mediaFolders}
                  getDownloadUrl={getDownloadUrl}
                  downloadsAllowed={downloadsUnlocked}
                  compactInitialCount={12}
                  isAdmin={!!isAdmin}
                  favorites={photoFavorites}
                />
              ) : (
                <EmptyState
                  icon={Images}
                  title="No photos yet"
                  description="Photos will appear here once your shoot is ready."
                />
              )}
            </div>
          </MicrositeSection>
        )}

        {mirrorClient && showVideos && (
          <MicrositeSection
            id="video"
            title="Video"
            icon={Clapperboard}
            subtitle={
              uploadedVideos.length > 0 || youtubeVideos.length > 0
                ? downloadsUnlocked
                  ? undefined
                  : downloadLockMessage
                    ? `Stream previews below. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            {videoEntries.length > 0 ? (
              <div className="rounded-2xl bg-white surface-dark:bg-card p-4 sm:p-6 shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                <VideoGrid
                  entries={videoEntries}
                  projectId={project.id}
                  reviewByAssetId={reviewByAssetId}
                  getDownloadUrl={getDownloadUrl}
                  getVideoPlayback={getVideoPlayback}
                  reviewPathPrefix={reviewPathPrefix}
                  downloadsAllowed={downloadsUnlocked}
                  onDownload={handleDownload}
                  canAccessVideoReviews={canAccessVideoReviews}
                  canShareVideos={videoSharing?.canShare}
                  publicVideoIds={videoSharing?.publicVideoIds}
                  compactRows={2}
                />
              </div>
            ) : (
              <EmptyState
                icon={Clapperboard}
                title="No videos yet"
                description="Videos will appear here once they're ready to review."
              />
            )}
          </MicrositeSection>
        )}

        {mirrorClient && showTours && (
          <MicrositeSection title="360° Virtual Tours" icon={Globe} subtitle={tours.length > 0 ? "Explore immersive walkthroughs" : undefined}>
            {tours.length > 0 ? (
              <div className="space-y-6">
                {tours.map((tour) => (
                  <div key={tour.id} className="rounded-2xl overflow-hidden shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                    <TourCard tour={tour} embedInPortal embedUrl={tourEmbedUrls ? tourEmbedUrls[tour.id] ?? null : undefined} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Globe}
                title="No 360° tours yet"
                description="Interactive tour links will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {mirrorClient && showModels && (
          <MicrositeSection
            id="models"
            title="3D Models"
            icon={Box}
            subtitle={models.length > 0 ? "Explore interactive 3D viewers" : undefined}
          >
            {models.length > 0 ? (
              <div className="space-y-6">
                {models.map((model) => (
                  <div key={model.id} className="rounded-2xl overflow-hidden shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                    <Model3dCard model={model} embedInPortal />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Box}
                title="No 3D models yet"
                description="External 3D viewer links will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {mirrorClient && showDocuments && (
          <MicrositeSection
            id="documents"
            title="Documents"
            icon={FileText}
            subtitle={
              documents.length > 0
                ? downloadsUnlocked
                  ? "Download your files below"
                  : downloadLockMessage
                    ? `Preview available. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            {documents.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col gap-3 rounded-xl bg-white surface-dark:bg-card p-5 shadow-md shadow-slate-200/30 ring-1 ring-black/5 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-heading" title={mediaDisplayName(doc)}>
                        {mediaDisplayName(doc)}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {[documentKindLabel(doc), doc.file_size ? formatFileSize(doc.file_size) : null]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {!downloadsUnlocked && !isPreview && downloadLockMessage && (
                        <p className="text-xs text-muted mt-1 flex items-center gap-1">
                          <Lock className="h-3 w-3" /> {downloadLockMessage}
                        </p>
                      )}
                    </div>
                    {!isPreview && (
                      <div className="flex shrink-0 flex-wrap gap-2">
                        {isPdf(doc) && (
                          <Button variant="outline" size="sm" className="min-h-11 flex-1 sm:flex-none" onClick={() => handleView(doc)}>
                            <Eye className="h-4 w-4" /> Preview
                          </Button>
                        )}
                        {downloadsUnlocked && (
                          <Button
                            variant="accent"
                            size="sm"
                            className="min-h-11 flex-1 sm:flex-none"
                            aria-label={`Download ${mediaDisplayName(doc)}`}
                            onClick={() => handleDownload(doc)}
                          >
                            <Download className="h-4 w-4" /> Download
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={FileText}
                title="No documents yet"
                description="Project documents will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {mirrorClient && !anySectionVisible && (
          <EmptyState
            icon={Images}
            title="No media available"
            description="Media sections for this project aren’t visible right now."
          />
        )}

        {!mirrorClient && showPhotos && (
          <MicrositeSection
            id="photo-gallery"
            title="Photo Gallery"
            icon={Images}
            hiddenFromClients={photosHidden}
            subtitle={
              photos.length > 0
                ? downloadsUnlocked
                  ? "Full-resolution downloads available"
                  : downloadLockMessage
                    ? `Tap any photo to view fullscreen. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            <div className="rounded-2xl bg-white surface-dark:bg-card p-4 sm:p-6 shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
              {photos.length > 0 ? (
                <ClientPhotoFolders
                  projectId={project.id}
                  photos={photos}
                  folders={mediaFolders}
                  getDownloadUrl={getDownloadUrl}
                  downloadsAllowed={downloadsUnlocked}
                  compactInitialCount={12}
                  isAdmin={!!isAdmin}
                  favorites={photoFavorites}
                />
              ) : (
                <EmptyState
                  icon={Images}
                  title="No photos yet"
                  description="Photos will appear here once your shoot is ready."
                />
              )}
            </div>
          </MicrositeSection>
        )}

        {!mirrorClient && showVideos && (
          <MicrositeSection
            id="video"
            title="Video"
            icon={Clapperboard}
            hiddenFromClients={videosHidden}
            subtitle={
              uploadedVideos.length > 0 || youtubeVideos.length > 0
                ? downloadsUnlocked
                  ? undefined
                  : downloadLockMessage
                    ? `Stream previews below. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            {videoEntries.length > 0 ? (
              <div className="rounded-2xl bg-white surface-dark:bg-card p-4 sm:p-6 shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                <VideoGrid
                  entries={videoEntries}
                  projectId={project.id}
                  reviewByAssetId={reviewByAssetId}
                  getDownloadUrl={getDownloadUrl}
                  getVideoPlayback={getVideoPlayback}
                  reviewPathPrefix={reviewPathPrefix}
                  downloadsAllowed={downloadsUnlocked}
                  onDownload={handleDownload}
                  isAdmin={!!isAdmin}
                  canAccessVideoReviews={canAccessVideoReviews || !!isAdmin}
                  canShareVideos={videoSharing?.canShare}
                  publicVideoIds={videoSharing?.publicVideoIds}
                  compactRows={2}
                />
              </div>
            ) : (
              <EmptyState
                icon={Clapperboard}
                title="No videos yet"
                description="Videos will appear here once they're ready to review."
              />
            )}
          </MicrositeSection>
        )}

        {!mirrorClient && showTours && (
          <MicrositeSection
            title="360° Virtual Tours"
            icon={Globe}
            subtitle={tours.length > 0 ? "Explore immersive walkthroughs" : undefined}
            hiddenFromClients={toursHidden}
          >
            {tours.length > 0 ? (
              <div className="space-y-6">
                {tours.map((tour) => (
                  <div key={tour.id} className="rounded-2xl overflow-hidden shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                    <TourCard tour={tour} embedInPortal embedUrl={tourEmbedUrls ? tourEmbedUrls[tour.id] ?? null : undefined} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Globe}
                title="No 360° tours yet"
                description="Interactive tour links will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {!mirrorClient && showModels && (
          <MicrositeSection
            id="models"
            title="3D Models"
            icon={Box}
            subtitle={models.length > 0 ? "Explore interactive 3D viewers" : undefined}
            hiddenFromClients={modelsHidden}
          >
            {models.length > 0 ? (
              <div className="space-y-6">
                {models.map((model) => (
                  <div key={model.id} className="rounded-2xl overflow-hidden shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
                    <Model3dCard model={model} embedInPortal />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Box}
                title="No 3D models yet"
                description="External 3D viewer links will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {!mirrorClient && showDocuments && (
          <MicrositeSection
            id="documents"
            title="Documents"
            icon={FileText}
            hiddenFromClients={documentsHidden}
            subtitle={
              documents.length > 0
                ? downloadsUnlocked
                  ? "Download your files below"
                  : downloadLockMessage
                    ? `Preview available. ${downloadLockMessage}`
                    : undefined
                : undefined
            }
          >
            {documents.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col gap-3 rounded-xl bg-white surface-dark:bg-card p-5 shadow-md shadow-slate-200/30 ring-1 ring-black/5 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-heading" title={mediaDisplayName(doc)}>
                        {mediaDisplayName(doc)}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {[documentKindLabel(doc), doc.file_size ? formatFileSize(doc.file_size) : null]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {!downloadsUnlocked && !isPreview && downloadLockMessage && (
                        <p className="text-xs text-muted mt-1 flex items-center gap-1">
                          <Lock className="h-3 w-3" /> {downloadLockMessage}
                        </p>
                      )}
                    </div>
                    {!isPreview && (
                      <div className="flex shrink-0 flex-wrap gap-2">
                        {isPdf(doc) && (
                          <Button variant="outline" size="sm" className="min-h-11 flex-1 sm:flex-none" onClick={() => handleView(doc)}>
                            <Eye className="h-4 w-4" /> Preview
                          </Button>
                        )}
                        {downloadsUnlocked && (
                          <Button
                            variant="accent"
                            size="sm"
                            className="min-h-11 flex-1 sm:flex-none"
                            aria-label={`Download ${mediaDisplayName(doc)}`}
                            onClick={() => handleDownload(doc)}
                          >
                            <Download className="h-4 w-4" /> Download
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={FileText}
                title="No documents yet"
                description="Project documents will appear here when they're ready."
              />
            )}
          </MicrositeSection>
        )}

        {status === "ready_for_review" && (mirrorClient || hasAnyMedia) && canViewFinancials && (
          <DeliverableReview
            projectId={project.id}
            photos={photos}
            videos={videos}
            tours={tours}
            documents={documents}
            reviews={assetReviews}
          />
        )}

        {canViewFinancials && showPayments && (
        <PaymentsSection
          payments={payments}
          quotes={quotes}
          isPreview={isPreview}
          alwaysShow={isClientView}
          depositMode={depositMode}
          depositPercent={depositPercent}
          depositAmountCents={depositAmountCents}
          allowClientPayInFull={allowClientPayInFull}
          downloadsUnlocked={clientDownloadsUnlocked}
        />
        )}

        {canViewFinancials && (
          <ClientMessagesChat projectId={project.id} clientId={project.client_id ?? undefined} compact />
        )}

        {canViewFinancials && status !== "ready_for_review" && status !== "awaiting_payment" && (
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageSquare className="h-5 w-5 text-accent" /> Request Revision
              </CardTitle>
              {!showRevisionForm && (
                <Button variant="outline" size="sm" onClick={() => setShowRevisionForm(true)}>New Request</Button>
              )}
            </CardHeader>
            <CardContent>
              {revisions.length > 0 && (
                <div className="mb-4 space-y-2">
                  {revisions.map((rev) => (
                    <div key={rev.id} className="rounded-xl border border-border p-4 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={rev.status === "completed" ? "success" : rev.status === "in_progress" ? "warning" : "default"}>
                          {REVISION_STATUS_LABEL[rev.status] || rev.status}
                        </Badge>
                        <span className="text-xs text-muted">{formatDate(rev.created_at)}</span>
                      </div>
                      <p className="mt-2 text-muted">{rev.description}</p>
                    </div>
                  ))}
                </div>
              )}
              {showRevisionForm ? (
                <form onSubmit={handleRevisionSubmit} className="space-y-3">
                  <Textarea value={revisionText} onChange={(e) => setRevisionText(e.target.value)} required rows={3} placeholder="Describe the changes you need..." />
                  <div className="flex gap-2">
                    <Button type="submit" variant="accent" size="sm" disabled={submitting}>
                      {submitting ? "Submitting…" : "Submit"}
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={() => setShowRevisionForm(false)}>Cancel</Button>
                  </div>
                </form>
              ) : revisions.length === 0 ? (
                <p className="text-sm text-muted">No revision requests yet.</p>
              ) : null}
            </CardContent>
          </Card>
        )}

        {canViewFinancials && (
          <MicrositeSection title="Project Activity" icon={MessageSquare}>
            <div className="rounded-2xl bg-white surface-dark:bg-card p-6 shadow-lg shadow-slate-200/40 ring-1 ring-black/5">
              <ProjectActivityTimeline activities={activities} clientMode={isClientView} />
            </div>
          </MicrositeSection>
        )}
      </main>

      <DownloadQualityDialog
        open={!!pendingPhotoDownload}
        onClose={() => setPendingPhotoDownload(null)}
        title="Download photo"
        onConfirm={(q) => void confirmPhotoDownload(q)}
      />
    </div>
    </PaymentOptionsProvider>
  );
}

