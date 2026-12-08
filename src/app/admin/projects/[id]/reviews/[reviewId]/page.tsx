import { Header } from "@/components/layout/header";
import { requireAdminPage } from "@/lib/admin-access";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { VideoReviewView } from "@/components/video-review/video-review-view";
import { getVideoReviewDetail } from "@/lib/video-reviews";
import { loadReviewForAccess } from "@/lib/video-review-access";
import { notFound } from "next/navigation";
import { studioEnabledFor } from "@/lib/studio/config";
import { studioLinksForMediaAssets } from "@/lib/studio/server";
import { staffCan } from "@/lib/staff-access";

interface PageProps {
  params: Promise<{ id: string; reviewId: string }>;
}

export default async function AdminVideoReviewPage({ params }: PageProps) {
  const { tenant, profile } = await requireAdminPage({ area: 'projects' });
  const { id: projectId, reviewId } = await params;
  const db = await createTenantServiceClient(tenant.businessId);

  try {
    await loadReviewForAccess(db, profile, reviewId, projectId);
  } catch {
    notFound();
  }

  const detail = await getVideoReviewDetail(db, reviewId);
  if (!detail || detail.review.project_id !== projectId) notFound();

  // Versions exported from Studio link back to the editing project (Studio users only).
  const canUseStudio = studioEnabledFor(tenant.businessId) && (profile.role !== "staff" || staffCan(profile, "area.media"));
  const studioLinks = canUseStudio
    ? await studioLinksForMediaAssets(db, detail.versions.map((v) => v.media_asset_id)).catch(() => ({}))
    : {};

  return (
    <div className="min-h-screen bg-background">
      <Header variant="dashboard" userRole="admin" />
      <VideoReviewView
        projectId={projectId}
        reviewId={reviewId}
        review={detail.review}
        versions={detail.versions}
        isAdmin
        currentUserId={profile.id}
        backHref={`/admin/projects/${projectId}`}
        backLabel="Back to project"
        studioLinks={studioLinks}
      />
    </div>
  );
}
