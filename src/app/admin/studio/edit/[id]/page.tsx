import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin-access";
import { isOwnerAdmin, staffCan, visibleProjectIdsFor } from "@/lib/staff-access";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { studioEnabledFor } from "@/lib/studio/config";
import { canSeeStudioProject, loadStudioProject } from "@/lib/studio/server";
import { isUuid } from "@/lib/studio/shared";
import { readStudioEngineManifest } from "@/lib/studio/engine-manifest";
import { StudioEditorHost, type StudioEditorHostConfig } from "@/components/studio/studio-editor-host";

export const metadata: Metadata = { title: "Studio editor", robots: { index: false } };
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ action?: string; t?: string }>;
}

/**
 * Full-screen Studio editor. The page passes only metadata; the engine fetches the
 * project document itself and every API call re-checks access.
 */
export default async function StudioEditorPage({ params, searchParams }: PageProps) {
  const { profile, tenant } = await requireAdminPage({ area: "media" });
  if (!studioEnabledFor(tenant.businessId)) notFound();
  const { id } = await params;
  const { action, t } = await searchParams;
  if (!isUuid(id)) notFound();
  const db = await createTenantServiceClient(tenant.businessId);
  const isOwner = isOwnerAdmin(profile);
  const visibleProjects = isOwner ? ("all" as const) : await visibleProjectIdsFor(tenant.businessId, profile);
  const { row, schemaMissing } = await loadStudioProject(db, id);
  if (schemaMissing) notFound();
  if (!row || !canSeeStudioProject(row, { id: profile.id, isOwner, visibleProjects })) notFound();

  let spProjectName: string | null = null;
  if (row.shootportal_project_id) {
    const { data } = await db.from("projects").select("project_name, property_address").eq("id", row.shootportal_project_id).maybeSingle();
    const p = data as { project_name?: string | null; property_address?: string | null } | null;
    spProjectName = p?.project_name || p?.property_address || null;
  }
  const brand = getPortalBrandFromSettings(await getAppSettings(tenant.businessId));
  const engine = readStudioEngineManifest();
  const seek = Number(t);

  const config: StudioEditorHostConfig = {
    projectId: row.id,
    businessId: tenant.businessId,
    userId: profile.id,
    userName: profile.full_name || "You",
    apiBase: "/api/admin/studio",
    exitUrl: "/admin/studio",
    brand: {
      businessName: brand.name,
      logoUrl: brand.logoUrl || null,
      primaryColor: brand.primaryColor,
      accentColor: brand.accentColor || null,
      website: brand.websiteUrl || null,
      phone: brand.phoneNumber || null,
      email: brand.contactEmail || null,
    },
    project: {
      id: row.id,
      name: row.name,
      status: row.status,
      revision: row.revision,
      document: null,
      mediaManifest: {},
      width: row.width,
      height: row.height,
      fps: Number(row.fps),
      shootportalProjectId: row.shootportal_project_id,
      shootportalProjectName: spProjectName,
      brandKitId: row.brand_kit_id,
      creationMode: row.creation_mode,
      templateId: row.template_id,
      updatedAt: row.updated_at,
    },
    features: { cloudBackup: true, clientFeedback: true },
    permissions: {
      saveToProject: isOwner || staffCan(profile, "media.upload"),
      saveToLibrary: isOwner,
    },
    initialAction: action === "save-template" ? "save-template" : null,
    seekSeconds: Number.isFinite(seek) && seek >= 0 ? seek : undefined,
  };

  return <StudioEditorHost config={config} engine={engine} />;
}
