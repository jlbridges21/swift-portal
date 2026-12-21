/**
 * When was a portal invite last emailed? Server only.
 *
 * Primary record: `portal_invite_sent` activity_logs rows. Those inserts silently failed
 * until migration v163 added the value to the `activity_type` enum, so invites sent before
 * it (and every invite while it isn't applied) only exist as `email_events` rows
 * (email_type 'client_portal_invite', event 'sent', keyed by recipient address). Callers
 * take the newest of both, so the "Invited" state works with or without v163.
 */
import type { createTenantServiceClient } from "@/lib/supabase/tenant-service";

type TenantDb = Awaited<ReturnType<typeof createTenantServiceClient>>;

export const PORTAL_INVITE_EMAIL_TYPE = "client_portal_invite";

const PAGE = 1000;
const MAX_PAGES = 10;

/**
 * Newest invite email per recipient (lowercased), for this business. Pass `emails` to
 * restrict the lookup (one client); omit for the whole business (Clients page).
 */
export async function loadPortalInviteEmailTimes(
  db: TenantDb,
  emails?: string[]
): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const wanted = emails?.map((e) => e.trim().toLowerCase()).filter(Boolean);
  if (wanted && wanted.length === 0) return out;
  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      let query = db
        .from("email_events")
        .select("recipient, occurred_at")
        .eq("email_type", PORTAL_INVITE_EMAIL_TYPE)
        .eq("event_type", "sent");
      if (wanted) query = query.in("recipient", wanted);
      const { data, error } = await query
        .order("occurred_at", { ascending: false })
        .range(page * PAGE, page * PAGE + PAGE - 1);
      if (error || !data) break;
      for (const row of data as { recipient: string | null; occurred_at: string | null }[]) {
        const key = row.recipient?.trim().toLowerCase();
        if (key && row.occurred_at && !out.has(key)) out.set(key, row.occurred_at); // newest first
      }
      if (data.length < PAGE) break;
    }
  } catch {
    /* table missing or unreachable — activity logs alone decide */
  }
  return out;
}

/** Later of two ISO timestamps (either may be null). */
export function laterIso(a: string | null | undefined, b: string | null | undefined): string | null {
  if (!a) return b ?? null;
  if (!b) return a;
  return new Date(b).getTime() > new Date(a).getTime() ? b : a;
}
