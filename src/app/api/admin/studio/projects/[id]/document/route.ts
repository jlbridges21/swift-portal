import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import {
  DocumentError,
  canSeeStudioProject,
  decodeDocumentPayload,
  downloadDocument,
  loadStudioProject,
  saveProjectDocument,
} from "@/lib/studio/server";
import { MAX_DOCUMENT_GZIP_BYTES, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/**
 * GET — the current project document (gzipped `{ document, mediaManifest }`), served with
 * Content-Encoding: gzip so the browser inflates it. 204 when nothing was saved yet.
 */
export async function GET(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  if (!row.document_path) return new NextResponse(null, { status: 204, headers: { "X-Studio-Revision": String(row.revision) } });
  const gzip = await downloadDocument(ctx.db, row.document_path);
  if (!gzip) return NextResponse.json({ error: "The saved project could not be loaded." }, { status: 502 });
  return new NextResponse(new Uint8Array(gzip), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Encoding": "gzip",
      "Cache-Control": "private, no-store",
      "X-Studio-Revision": String(row.revision),
    },
  });
}

/**
 * PUT — save a new revision. Body: gzipped JSON. Headers: X-Studio-Base-Revision (the
 * revision this edit started from) and optional X-Studio-Force: 1 ("keep mine" after a
 * conflict; the overwritten version is preserved in Version history).
 * 409 → someone else saved first; nothing was changed.
 */
export async function PUT(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_DOCUMENT_GZIP_BYTES) return NextResponse.json({ error: "This project is too large to save to the cloud." }, { status: 413 });
  const baseRevision = Number(request.headers.get("x-studio-base-revision"));
  if (!Number.isInteger(baseRevision) || baseRevision < 0) return NextResponse.json({ error: "Missing base revision." }, { status: 400 });
  const force = request.headers.get("x-studio-force") === "1";

  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();

  let gzip: Buffer;
  try {
    gzip = Buffer.from(await request.arrayBuffer());
  } catch {
    return NextResponse.json({ error: "Could not read the upload." }, { status: 400 });
  }
  let decoded;
  try {
    decoded = decodeDocumentPayload(gzip);
  } catch (err) {
    if (err instanceof DocumentError) return NextResponse.json({ error: err.message }, { status: err.status });
    throw err;
  }
  try {
    const result = await saveProjectDocument(ctx.db, row, gzip, decoded, { baseRevision, force, userId: ctx.profile.id });
    if (!result.ok) {
      return NextResponse.json(
        { error: "This project was saved from another window or computer.", currentRevision: result.currentRevision },
        { status: 409 }
      );
    }
    return NextResponse.json({ revision: result.revision, updatedAt: result.updatedAt });
  } catch {
    return NextResponse.json({ error: "Cloud save failed. Your edits are still on this computer." }, { status: 500 });
  }
}
