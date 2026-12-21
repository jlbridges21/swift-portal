import { logProjectActivity } from "@/lib/activity";
import type { ActivityLog, Profile } from "@/lib/types";

/**
 * Client portal activity in the project's Recent Activity (business-only, no emails):
 * logged in, viewed the project, downloaded files. Only the project's own client counts:
 * never the business previewing the portal, staff or share-link viewers.
 *
 * Views and single-file downloads are collapsed to one row per client, project and hour
 * (idempotency key), so opening the page repeatedly or saving 40 photos one by one adds
 * a single line. Logins are recorded on the client (no project) and merged into each of
 * that client's project timelines by `loadClientPortalLogins`.
 */
export const CLIENT_PORTAL_LOGIN = "client_portal_login";
export const CLIENT_PORTAL_VIEWED = "client_portal_viewed";
export const CLIENT_PORTAL_DOWNLOADED = "client_portal_downloaded";

type ClientProfile = Pick<Profile, "id" | "role" | "full_name" | "email">;

function clientLabel(profile: Pick<Profile, "full_name" | "email">): string {
  return profile.full_name?.trim() || profile.email?.trim() || "Your client";
}

function hourBucket(now = Date.now()): string {
  return new Date(now).toISOString().slice(0, 13);
}

/** Client opened a project in the portal (deliverables, proposals, invoices). */
export async function logClientPortalView(options: { businessId: string; projectId: string; profile: ClientProfile }) {
  const { profile } = options;
  if (profile.role !== "client") return;
  await logProjectActivity(CLIENT_PORTAL_VIEWED, `${clientLabel(profile)} viewed the project in the client portal`, {
    businessId: options.businessId,
    projectId: options.projectId,
    userId: profile.id,
    visibility: "admin",
    idempotencyKey: `${CLIENT_PORTAL_VIEWED}:${options.projectId}:${profile.id}:${hourBucket()}`,
  });
}

/** Client downloaded deliverables: a ZIP (always its own row) or single files (one row an hour). */
export async function logClientPortalDownload(options: {
  businessId: string;
  projectId: string | null | undefined;
  profile: ClientProfile;
  /** File name for a single download; omitted for a ZIP. */
  fileName?: string | null;
  zip?: { fileCount: number; label?: string | null };
}) {
  const { profile, projectId } = options;
  if (profile.role !== "client" || !projectId) return;
  const who = clientLabel(profile);
  const description = options.zip
    ? `${who} downloaded ${options.zip.label ? `“${options.zip.label}” ` : ""}as a ZIP (${options.zip.fileCount} file${options.zip.fileCount === 1 ? "" : "s"})`
    : `${who} downloaded deliverables${options.fileName ? ` (starting with ${options.fileName})` : ""}`;
  await logProjectActivity(CLIENT_PORTAL_DOWNLOADED, description, {
    businessId: options.businessId,
    projectId,
    userId: profile.id,
    visibility: "admin",
    metadata: options.zip ? { zip: true, fileCount: options.zip.fileCount } : { fileName: options.fileName ?? null },
    ...(options.zip ? {} : { idempotencyKey: `${CLIENT_PORTAL_DOWNLOADED}:${projectId}:${profile.id}:${hourBucket()}` }),
  });
}

/** A client signed in (or came back after an hour away). Recorded once per session on the client. */
export async function logClientPortalLogin(options: {
  businessId: string;
  clientId: string;
  profile: Pick<Profile, "id" | "full_name" | "email">;
}) {
  await logProjectActivity(CLIENT_PORTAL_LOGIN, `${clientLabel(options.profile)} logged in to the client portal`, {
    businessId: options.businessId,
    clientId: options.clientId,
    userId: options.profile.id,
    visibility: "admin",
    // Two requests starting the same session race past the hourly check; the key keeps one row.
    idempotencyKey: `${CLIENT_PORTAL_LOGIN}:${options.profile.id}:${hourBucket()}`,
  });
}

type ActivityReader = {
  from: (table: string) => {
    // Supabase query builder; kept loose so both the cookie and service clients fit.
    select: (columns: string) => any;
  };
};

/** Recent portal logins of a project's clients, for its activity timeline. Never throws. */
export async function loadClientPortalLogins(
  db: ActivityReader,
  businessId: string,
  projectId: string,
  primaryClientId: string | null | undefined
): Promise<ActivityLog[]> {
  try {
    const ids = new Set<string>(primaryClientId ? [primaryClientId] : []);
    const { data: links } = await db.from("project_clients").select("client_id").eq("project_id", projectId);
    for (const row of (links ?? []) as { client_id: string | null }[]) if (row.client_id) ids.add(row.client_id);
    if (!ids.size) return [];
    const { data, error } = await db
      .from("activity_logs")
      .select("*")
      .eq("business_id", businessId)
      .eq("activity_type", CLIENT_PORTAL_LOGIN)
      .is("project_id", null)
      .in("client_id", [...ids])
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) return [];
    return (data ?? []) as ActivityLog[];
  } catch {
    return [];
  }
}

/** Project rows plus merged login rows, newest first. */
export function mergeActivity(projectRows: ActivityLog[], loginRows: ActivityLog[]): ActivityLog[] {
  if (!loginRows.length) return projectRows;
  return [...projectRows, ...loginRows].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}
