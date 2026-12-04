import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { getPublicHostContext, isActivePublicTenant } from "@/lib/host-resolution";
import { loadPublicProjectView } from "@/lib/load-public-project-view";
import { allowPublicLinkPageView } from "@/lib/public-link-rate-limit";
import {
  incrementPublicLinkViewCount,
  resolvePublicLinkProject,
} from "@/lib/project-link-access";
import { resolveProjectAccess } from "@/lib/project-access";
import { ClientPortalProject } from "@/components/client-portal/client-portal-project";
import { DeliveredWithShootPortal } from "@/components/client-portal/delivered-with-shootportal";
import { BrandProvider } from "@/components/brand/brand-provider";
import { parseSurfaceMode, surfaceChrome } from "@/lib/brand-color";

interface PageProps {
  params: Promise<{ token: string }>;
}

export async function generateViewport({ params }: PageProps): Promise<Viewport> {
  const { token } = await params;
  const host = await getPublicHostContext();
  const ctx = await resolvePublicLinkProject(token, host.businessId);
  if (!ctx) return { themeColor: "#F8FAFC", colorScheme: "light" };
  const settings = await getAppSettings(ctx.businessId);
  return surfaceChrome(settings.business);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { token } = await params;
  const host = await getPublicHostContext();
  const ctx = await resolvePublicLinkProject(token, host.businessId);
  return {
    title: ctx ? ctx.project.project_name : "Project",
    robots: { index: false, follow: false },
  };
}

export default async function PublicProjectViewPage({ params }: PageProps) {
  const { token } = await params;
  const host = await getPublicHostContext();
  if (!isActivePublicTenant(host)) notFound();

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rate = allowPublicLinkPageView(ip, token);
  if (!rate.allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center">
        <p className="text-muted">Too many requests. Please wait {rate.retryAfterSec}s and try again.</p>
      </div>
    );
  }

  const data = await loadPublicProjectView(token, host.businessId);
  if (!data) notFound();

  const profile = await getProfile();
  if (profile) {
    const access = await resolveProjectAccess(profile, data.ctx.projectId, {
      tenantBusinessId: host.businessId,
    });
    if (access.kind === "admin") {
      redirect(`/admin/projects/${data.ctx.projectId}`);
    }
    if (access.kind === "assigned_client" || access.kind === "share") {
      redirect(`/dashboard/projects/${data.ctx.projectId}`);
    }
  }

  void incrementPublicLinkViewCount(data.ctx.projectId, data.ctx.businessId);

  const settings = await getAppSettings(data.ctx.businessId);
  const brand = getPortalBrandFromSettings(settings);

  // Same tabbed portal clients get, scoped like an email-share viewer and then narrower:
  // media only (view/download), no financials, progress, messages, revisions or favorites.
  // Video comments need an account, so the top bar offers "Sign in to comment".
  return (
    <BrandProvider brand={brand} surfaceMode={parseSurfaceMode(settings.business.surfaceMode)}>
      <Suspense>
        <ClientPortalProject
          project={data.project}
          hero={data.hero}
          photos={data.photos}
          videos={data.videos}
          documents={data.documents}
          tours={data.tours}
          models={data.models}
          mediaFolders={data.mediaFolders}
          videoReviews={data.videoReviews}
          mediaSections={data.mediaSections}
          requireDeliveredForDownloads={data.requireDeliveredForDownloads}
          tourEmbedUrls={data.tourEmbedUrls}
          payments={[]}
          revisions={[]}
          shootProposals={[]}
          activities={[]}
          quotes={[]}
          assetReviews={[]}
          isSharedViewer
          canViewFinancials={false}
          canViewProjectProgress={false}
          canAccessVideoReviews={false}
          allowClientProposalChanges={false}
          clientFavoriteIds={null}
          marketingKit={null}
          publicLink={{
            token,
            viewCount: (data.ctx.project.link_access_view_count ?? 0) + 1,
          }}
        />
      </Suspense>
      <DeliveredWithShootPortal businessId={data.ctx.businessId} settings={settings} className="bg-slate-50 surface-dark:bg-background" />
    </BrandProvider>
  );
}
