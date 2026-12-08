import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { DocumentError, canSeeStudioProject, decodeDocumentPayload, listVersions, loadStudioProject, storeSnapshot } from "@/lib/studio/server";
import { MAX_DOCUMENT_GZIP_BYTES, cleanName, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/** GET — version history (automatic snapshots, named checkpoints, conflict copies). */
export async function GET(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  return NextResponse.json({ versions: await listVersions(ctx.db, id), currentRevision: row.revision });
}

/**
 * POST — store a snapshot (gzipped document body). Headers: X-Studio-Label, X-Studio-Kind
 * ("named" checkpoint, or "conflict" for unsynced local edits preserved on open).
 */
export async function POST(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_DOCUMENT_GZIP_BYTES) return NextResponse.json({ error: "This project is too large to save to the cloud." }, { status: 413 });
  const kind = request.headers.get("x-studio-kind") === "conflict" ? "conflict" : "named";
  let rawLabel = "";
  try {
    rawLabel = decodeURIComponent(request.headers.get("x-studio-label") ?? "");
  } catch {
    rawLabel = "";
  }
  const label = cleanName(rawLabel, kind === "named" ? "Checkpoint" : "Unsynced changes", 160);
  try {
    const gzip = Buffer.from(await request.arrayBuffer());
    const decoded = decodeDocumentPayload(gzip);
    const version = await storeSnapshot(ctx.db, row, gzip, decoded, { kind, label, userId: ctx.profile.id });
    return NextResponse.json({ version }, { status: 201 });
  } catch (err) {
    if (err instanceof DocumentError) return NextResponse.json({ error: err.message }, { status: err.status });
    return NextResponse.json({ error: "Could not save the version." }, { status: 500 });
  }
}
