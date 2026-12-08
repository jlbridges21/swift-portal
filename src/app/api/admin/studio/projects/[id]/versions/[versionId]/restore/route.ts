import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import {
  canSeeStudioProject,
  decodeDocumentPayload,
  downloadDocument,
  loadStudioProject,
  saveProjectDocument,
  storeSnapshot,
} from "@/lib/studio/server";
import { isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string; versionId: string }> };

/**
 * POST — restore a saved version. The current document is first kept as a
 * "before-restore" version, then the chosen snapshot becomes a new revision, so a
 * restore can itself be undone from Version history.
 */
export async function POST(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id, versionId } = await params;
  if (!isUuid(id) || !isUuid(versionId)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  const { data: version } = await ctx.db
    .from("studio_project_versions")
    .select("document_path")
    .eq("id", versionId)
    .eq("studio_project_id", id)
    .maybeSingle();
  const path = (version as { document_path?: string } | null)?.document_path;
  if (!path) return studioNotFound("Version not found.");
  const snapshot = await downloadDocument(ctx.db, path);
  if (!snapshot) return NextResponse.json({ error: "That version could not be loaded." }, { status: 502 });

  if (row.document_path) {
    const current = await downloadDocument(ctx.db, row.document_path);
    if (current) {
      await storeSnapshot(ctx.db, row, current, decodeDocumentPayload(current), {
        kind: "before-restore",
        label: "Before restoring an earlier version",
        userId: ctx.profile.id,
      });
    }
  }
  const result = await saveProjectDocument(ctx.db, row, snapshot, decodeDocumentPayload(snapshot), {
    baseRevision: row.revision,
    force: false,
    userId: ctx.profile.id,
  });
  if (!result.ok) return NextResponse.json({ error: "The project changed while restoring. Try again." }, { status: 409 });
  return NextResponse.json({ revision: result.revision });
}
