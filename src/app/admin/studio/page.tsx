import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin-access";
import { isOwnerAdmin, staffCan, visibleProjectIdsFor } from "@/lib/staff-access";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { studioEnabledFor } from "@/lib/studio/config";
import { listStudioProjects } from "@/lib/studio/server";
import { getUiExperience } from "@/lib/ui-rollout-server";
import { Header, PageHeader } from "@/components/layout/header";
import { StudioHome } from "@/components/studio/studio-home";

export const metadata: Metadata = { title: "Studio", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Studio landing: create a video (Quick Edit / Template / Advanced) and manage editing projects. */
export default async function StudioPage() {
  const { profile, tenant } = await requireAdminPage({ area: "media" });
  if (!studioEnabledFor(tenant.businessId)) notFound();
  const isOwner = isOwnerAdmin(profile);
  const db = await createTenantServiceClient(tenant.businessId);
  const visibleProjects = isOwner ? ("all" as const) : await visibleProjectIdsFor(tenant.businessId, profile);
  const { projects, schemaMissing } = await listStudioProjects(db, { id: profile.id, isOwner, visibleProjects });
  const body = (
    <StudioHome
      initialProjects={projects}
      schemaMissing={schemaMissing}
      canSaveToLibrary={isOwner}
      canUpload={isOwner || staffCan(profile, "media.upload")}
      businessId={tenant.businessId}
      userId={profile.id}
    />
  );
  if ((await getUiExperience(profile)).mode === "new") {
    return (
      <div className="min-h-screen bg-background">
        <main className="app-page mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">{body}</main>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <Header variant="dashboard" userRole={profile.role === "staff" ? "staff" : "admin"} />
      <main className="app-page mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader title="Studio" description="Edit and deliver videos" />
        {body}
      </main>
    </div>
  );
}
