import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { createServiceClient } from "@/lib/supabase/server";
import {
  SUPPORT_ATTACHMENTS_BUCKET,
  SUPPORT_ATTACHMENT_MAX_BYTES,
  SUPPORT_ATTACHMENT_MAX_FILES,
  formatAttachmentSize,
  supportAttachmentBlocked,
} from "@/lib/support-inbox.shared";

export const dynamic = "force-dynamic";

/**
 * POST { files: [{ name, type, size }] } → { uploads: [{ path, token }] }
 * Signed upload URLs for files attached in the ? menu's message box. The browser uploads straight
 * to storage (no Vercel body limit); /api/support/messages then checks each path belongs to the
 * sender before saving it on the message. 503 until v152 creates the bucket.
 */
export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (!["admin", "staff", "super_admin"].includes(profile.role)) {
    return NextResponse.json({ error: "Not available." }, { status: 403 });
  }

  const raw = (await request.json().catch(() => ({}))) as { files?: unknown };
  const files = Array.isArray(raw.files) ? raw.files : [];
  if (!files.length) return NextResponse.json({ error: "No files." }, { status: 400 });
  if (files.length > SUPPORT_ATTACHMENT_MAX_FILES) {
    return NextResponse.json({ error: `Attach up to ${SUPPORT_ATTACHMENT_MAX_FILES} files.` }, { status: 400 });
  }

  const db = await createServiceClient();
  const uploads: { path: string; token: string }[] = [];
  for (const f of files as { name?: unknown; type?: unknown; size?: unknown }[]) {
    const name = typeof f.name === "string" ? f.name.slice(0, 200) : "";
    const type = typeof f.type === "string" ? f.type : "";
    const size = Number(f.size);
    if (!name || !Number.isFinite(size) || size <= 0) return NextResponse.json({ error: "A file is missing." }, { status: 400 });
    if (supportAttachmentBlocked(name, type)) return NextResponse.json({ error: `${name} can't be attached.` }, { status: 400 });
    if (size > SUPPORT_ATTACHMENT_MAX_BYTES) {
      return NextResponse.json({ error: `${name} is over ${formatAttachmentSize(SUPPORT_ATTACHMENT_MAX_BYTES)}.` }, { status: 400 });
    }
    const ext = (name.match(/\.([a-z0-9]{1,8})$/i)?.[1] ?? "bin").toLowerCase();
    const path = `${profile.id}/${crypto.randomUUID()}.${ext}`;
    const { data, error } = await db.storage.from(SUPPORT_ATTACHMENTS_BUCKET).createSignedUploadUrl(path);
    if (error || !data) {
      if (/not.?found|bucket/i.test(error?.message ?? "")) {
        return NextResponse.json({ error: "attachments_not_ready" }, { status: 503 });
      }
      console.error("[support/attachments] sign failed", error?.message);
      return NextResponse.json({ error: "Your files couldn't be uploaded. Try again in a moment." }, { status: 500 });
    }
    uploads.push({ path, token: data.token });
  }
  return NextResponse.json({ uploads });
}
