import { Suspense } from "react";
import { after } from "next/server";
import { logClientPortalView } from "@/lib/client-portal-activity";
import { getProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getProjectHeroMedia } from "@/lib/cover";
import { filterClientMedia, filterClientTours, filterClientModels } from "@/lib/client-media";
import { redirect, notFound } from "next/navigation";
import { filterClientVisibleActivities } from "@/lib/communications";
import { getClientVisibleQuotes } from "@/lib/quote-display";
import { getAppSettings } from "@/lib/app-settings";
import { requireTenantContext } from "@/lib/tenant";
import { reconcileProjectPaymentsOnLoad } from "@/lib/stripe-payment-reconcile";
import { isBankPaymentAvailable } from "@/lib/stripe-connect";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import {
  filterMediaForVideoReviewDelivery,
  loadVideoReviewVersionMap,
} from "@/lib/video-review-media";
import { listProjectVideoReviews } from "@/lib/video-reviews";
import { resolveAssignedClientId, resolveProjectAccess } from "@/lib/project-access";
import { listClientFavoriteIds } from "@/lib/client-favorites";
import { effectiveRequireDeliveredForDownloads, resolveProjectDownloadAllowed } from "@/lib/deliverables";
import { normalizeStatus } from "@/lib/constants";
import { getProjectPublicVideoIds } from "@/lib/video-public-shares";
import { loadKitSummary } from "@/lib/marketing/server";
import {
  canViewProjectFinancials,
  canViewProjectProgress,
  canAccessVideoReviews,
  sanitizeProjectForMediaViewer,
} from "@/lib/project-page-access";
import type {
  ActivityLog,
  AssetReview,
  Payment,
  ProjectQuote,
  Revision,
  ShootProposal,
} from "@/lib/types";
import { ProjectPageClient } from "@/components/projects/project-page-client";
import { ClientPortalProject } from "@/components/client-portal/client-portal-project";
import { DeliveredWithShootPortal } from "@/components/client-portal/delivered-with-shootportal";
import { getClientPortalInterfaceFor } from "@/lib/ui-rollout-server";
import { loadMarketingPaymentLinks } from "@/lib/marketing/payment-links";
import { resolveTourEmbedMap } from "@/lib/tour-embed-server";
import { UrlToastHandler } from "@/components/ui/url-toast-handler";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ preview?: string; welcome?: string }>;
}

async function ProjectContent({
  id,
  preview,
}: {
  id: string;
  preview: boolean;
}) {
  const profile = await getProfile();
  if (!profile) redirect("/login");

  if (profile.role === "admin" && !preview) {
    redirect(`/admin/projects/${id}`);
  }

  const supabase = await createClient();
  const tenant = await requireTenantContext();

  const access = await resolveProjectAccess(profile, id, {
    tenantBusinessId: tenant.businessId,
  });
  if (!access.allowed) notFound();

  // Recent Activity for the business: the project's own client opened it (not a preview).
  if (access.kind === "assigned_client" && profile.role === "client" && !preview) {
    after(() => logClientPortalView({ businessId: tenant.businessId, projectId: id, profile }));
  }

  const isSharedViewer = access.kind === "share";
  const canViewFinancials = canViewProjectFinancials(access.kind);
  const canViewProgress = canViewProjectProgress(access.kind);
  const canAccessReviews = canAccessVideoReviews(access.kind);

  const [
    { data: projectRow },
    { data: media },
    { data: tours },
    { data: models },
    { data: mediaFolders },
  ] = await Promise.all([
    supabase.from("projects").select("*, clients(*)").eq("business_id", tenant.businessId).eq("id", id).single(),
    supabase
      .from("media_assets")
      .select("*")
      .eq("business_id", tenant.businessId)
      .eq("project_id", id)
      .order("display_order", { ascending: true }),
    supabase.from("tours").select("*").eq("business_id", tenant.businessId).eq("project_id", id).order("display_order"),
    supabase
      .from("project_3d_models")
      .select("*")
      .eq("business_id", tenant.businessId)
      .eq("project_id", id)
      .order("display_order"),
    supabase.from("media_folders").select("*").eq("business_id", tenant.businessId).eq("project_id", id).order("display_order", { ascending: true }),
  ]);

  if (!projectRow) notFound();

  let payments: Payment[] = [];
  let revisions: Revision[] = [];
  let shootProposals: ShootProposal[] = [];
  let activities: ActivityLog[] = [];
  let quotes: ProjectQuote[] = [];
  let assetReviews: AssetReview[] = [];

  if (canViewFinancials) {
    await reconcileProjectPaymentsOnLoad(id, tenant.businessId, "project_page");

    const [
      { data: paymentRows },
      { data: revisionRows },
      { data: proposalRows },
      { data: activityRows },
      { data: quoteRows },
      { data: reviewRows },
    ] = await Promise.all([
      supabase
        .from("payments")
        .select("*")
        .eq("business_id", tenant.businessId)
        .eq("project_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("revisions")
        .select("*")
        .eq("business_id", tenant.businessId)
        .eq("project_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("shoot_proposals")
        .select("*")
        .eq("business_id", tenant.businessId)
        .eq("project_id", id)
        .order("proposed_at", { ascending: true }),
      supabase
        .from("activity_logs")
        .select("*")
        .eq("business_id", tenant.businessId)
        .eq("project_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("project_quotes")
        .select("*")
        .eq("business_id", tenant.businessId)
        .eq("project_id", id)
        .order("created_at", { ascending: false }),
      supabase.from("asset_reviews").select("*").eq("business_id", tenant.businessId).eq("project_id", id),
    ]);

    payments = paymentRows ?? [];
    revisions = revisionRows ?? [];
    shootProposals = proposalRows ?? [];
    activities = activityRows ?? [];
    quotes = quoteRows ?? [];
    assetReviews = reviewRows ?? [];
  }

  const appSettings = await getAppSettings(tenant.businessId);
  // Business download gate + this project's override (v124; absent column = business default).
  const requireDeliveredForDownloads = effectiveRequireDeliveredForDownloads(
    appSettings.payments.requireDeliveredForDownloads,
    (projectRow as { client_download_access?: unknown }).client_download_access
  );
  const project = isSharedViewer ? sanitizeProjectForMediaViewer(projectRow) : projectRow;
  const db = await createTenantServiceClient(tenant.businessId);
  const versionMap = await loadVideoReviewVersionMap(db, id);
  const videoReviews = await listProjectVideoReviews(db, id);
  const { mediaSectionsFromProject, filterMediaByClientSections, filterToursByClientSections, filterModelsByClientSections } =
    await import("@/lib/project-media-sections");
  const mediaSections = mediaSectionsFromProject(projectRow);
  const isAdminViewer = profile.role === "admin";
  const revealHiddenSections = isAdminViewer && !preview;
  const visibleMedia = filterMediaByClientSections(
    filterClientMedia(filterMediaForVideoReviewDelivery(media ?? [], versionMap, revealHiddenSections)),
    mediaSections,
    revealHiddenSections
  );
  const visibleTours = filterToursByClientSections(
    filterClientTours(tours ?? []),
    mediaSections,
    revealHiddenSections
  );
  const visibleModels = filterModelsByClientSections(
    filterClientModels(models ?? []),
    mediaSections,
    revealHiddenSections
  );
  const hero = await getProjectHeroMedia(supabase, projectRow, tenant.businessId, {
    photosSectionVisible: revealHiddenSections || mediaSections.photos,
  });
  // Hidden Estimates & Proposals / Payments: withhold the data, not just the UI.
  const showEstimates = revealHiddenSections || mediaSections.estimates;
  const showPayments = revealHiddenSections || mediaSections.payments;
  const visiblePayments = showPayments ? payments : [];
  // A proposal the client may approve (or just approved) is about to have an invoice to pay.
  const proposalAwaitingPayment =
    showPayments && quotes.some((q) => q.quote_kind !== "preliminary" && (q.status === "sent" || q.status === "approved"));
  const photos = visibleMedia.filter((m) => m.media_type === "photo");
  const videos = visibleMedia.filter((m) => m.media_type === "video");
  // Public video sharing: the assigned client may share delivered videos when the business
  // allows it; anyone with access can copy the link of a video that is already public.
  const publicVideoIds = videos.length ? await getProjectPublicVideoIds(tenant.businessId, id) : [];
  const canShareVideos =
    isAdminViewer ||
    (access.kind === "assigned_client" &&
      appSettings.videoSharing.allowClientPublicSharing &&
      resolveProjectDownloadAllowed({
        projectStatus: normalizeStatus(projectRow.status ?? "new_request"),
        isAdmin: false,
        requireDeliveredForDownloads,
      }));
  const documents = visibleMedia.filter((m) => m.media_type === "document");
  // Marketing Kit offer: assigned client (and admin preview). Shared viewers never see it.
  const marketingKit =
    access.kind === "assigned_client" || (isAdminViewer && preview)
      ? await loadKitSummary(tenant.businessId, id).catch(() => null)
      : null;

  // Photo hearts: only the project's own client (not share viewers, not the business preview),
  // and only once migration v122 exists.
  let clientFavoriteIds: string[] | null = null;
  if (access.kind === "assigned_client" && photos.length > 0) {
    const favoriteClientId = await resolveAssignedClientId(profile, id);
    if (favoriteClientId) {
      const fav = await listClientFavoriteIds(tenant.businessId, id, favoriteClientId);
      const visiblePhotoIds = new Set(photos.map((p) => p.id));
      clientFavoriteIds = fav.available ? fav.ids.filter((pid) => visiblePhotoIds.has(pid)) : null;
    }
  }

  // New Experience portal: clients follow the business owner's interface; a business user
  // previewing the client view sees the portal for the interface they use themselves.
  const portalInterface = await getClientPortalInterfaceFor(profile, tenant.businessId);
  // Shared viewers (email / per-person shares) always get the new portal, like link viewers
  // on /view/{token}: the classic shared-project layout is retired.
  const useNewPortal = isSharedViewer || (portalInterface === "new" && !(isAdminViewer && !preview));
  const PortalPage = useNewPortal ? ClientPortalProject : ProjectPageClient;
  // Which open charges are optional Marketing Kit add-ons (presentation only).
  const marketingPaymentLinks =
    useNewPortal && visiblePayments.length ? await loadMarketingPaymentLinks(tenant.businessId, [id]) : {};
  // How each visible tour is shown: embedded viewer, or a link when the provider blocks framing.
  const tourEmbedUrls = visibleTours.length ? await resolveTourEmbedMap(visibleTours) : {};

  return (
    <>
      <Suspense>
        <UrlToastHandler />
      </Suspense>
      <PortalPage
        project={project}
        hero={hero}
        photos={photos}
        videos={videos}
        documents={documents}
        tours={visibleTours}
        models={visibleModels}
        mediaSections={mediaSections}
        payments={visiblePayments}
        revisions={revisions}
        shootProposals={shootProposals}
        activities={canViewFinancials ? filterClientVisibleActivities(activities) : []}
        quotes={
          canViewFinancials && showEstimates
            ? getClientVisibleQuotes(quotes, {
                showPreliminaryToClients: appSettings.proposals.showPreliminaryToClients,
              })
            : []
        }
        allowClientProposalChanges={canViewFinancials && appSettings.proposals.allowClientProposalChanges}
        requireDeliveredForDownloads={requireDeliveredForDownloads}
        depositMode={appSettings.workflow.payments.depositMode}
        depositPercent={appSettings.workflow.payments.depositPercent}
        depositAmountCents={appSettings.workflow.payments.depositAmountCents}
        allowClientPayInFull={appSettings.workflow.payments.allowClientPayInFull}
        payOnApproval={appSettings.workflow.payments.autoCreatePaymentLinkOnApproval}
        paymentOptions={{
          // An open proposal counts too: approving it opens checkout without a reload.
          bankAvailable: canViewFinancials && (visiblePayments.some((p) => p.status === "pending" || p.status === "sent") || proposalAwaitingPayment) ? await isBankPaymentAvailable(tenant.businessId) : false,
          passCardFee: appSettings.workflow.payments.passCardFeeToClient,
        }}
        assetReviews={canViewFinancials ? assetReviews : []}
        mediaFolders={mediaFolders ?? []}
        videoReviews={videoReviews}
        isPreview={preview && profile.role === "admin"}
        isAdmin={profile.role === "admin"}
        isSharedViewer={isSharedViewer}
        videoSharing={{ canShare: canShareVideos, publicVideoIds }}
        canViewFinancials={canViewFinancials}
        canViewProjectProgress={canViewProgress}
        canAccessVideoReviews={canAccessReviews}
        marketingKit={marketingKit}
        clientFavoriteIds={clientFavoriteIds}
        marketingPaymentLinks={marketingPaymentLinks}
        tourEmbedUrls={tourEmbedUrls}
      />
      <DeliveredWithShootPortal
        businessId={tenant.businessId}
        settings={appSettings}
        className={useNewPortal ? "bg-slate-50 surface-dark:bg-background" : undefined}
      />
    </>
  );
}

export default async function ClientProjectPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { preview } = await searchParams;
  const isPreview = preview === "1";

  // notFound() inside the Suspense boundary below does not set the HTTP status.
  // Deny deleted and unauthorized projects here so the response is a real 404.
  const profile = await getProfile();
  if (!profile) redirect("/login");
  if (profile.role === "admin" && !isPreview) {
    redirect(`/admin/projects/${id}`);
  }
  const tenant = await requireTenantContext();
  const access = await resolveProjectAccess(profile, id, {
    tenantBusinessId: tenant.businessId,
  });
  if (!access.allowed) notFound();

  return (
    <Suspense>
      <ProjectContent id={id} preview={isPreview} />
    </Suspense>
  );
}
