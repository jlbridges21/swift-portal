/**
 * Per-IP signup attempt history: the rate limit and the "is this catching bots?" log.
 *
 * Backed by signup_attempts (migration v160) so limits hold across serverless instances. Until
 * the migration is applied (or if the DB read fails) it falls back to this instance's memory,
 * which is what signup had before.
 */
import { createServiceClient } from "@/lib/supabase/server";

export const SIGNUP_RATE_LIMITS = {
  perHour: 5,
  perMinute: 2,
} as const;

export type SignupBlockReason =
  | "turnstile_failed"
  | "honeypot"
  | "too_fast"
  | "form_token_invalid"
  | "rate_limited"
  | "blocked_email_domain";

export type SignupAttemptOutcome = "allowed" | SignupBlockReason;

export type SignupAttemptRow = {
  ipHash: string;
  outcome: SignupAttemptOutcome;
  detail?: string | null;
  userAgent?: string | null;
  emailDomain?: string | null;
  requestId?: string | null;
};

export interface SignupAttemptStore {
  /** Times (ms) of this IP's attempts since `sinceMs`, rate-limited ones excluded. */
  recentAttempts(ipHash: string, sinceMs: number): Promise<number[]>;
  record(row: SignupAttemptRow): Promise<void>;
}

/** Decide from recent attempt times; pure so the verify script can drive it. */
export function rateLimitDecision(
  times: number[],
  nowMs: number,
  limits: { perHour: number; perMinute: number } = SIGNUP_RATE_LIMITS
): { allowed: true } | { allowed: false; retryAfterSec: number; window: "minute" | "hour" } {
  const inMinute = times.filter((t) => t > nowMs - 60_000).sort((a, b) => a - b);
  if (inMinute.length >= limits.perMinute) {
    return { allowed: false, window: "minute", retryAfterSec: Math.max(1, Math.ceil((inMinute[0] + 60_000 - nowMs) / 1000)) };
  }
  const inHour = times.filter((t) => t > nowMs - 3_600_000).sort((a, b) => a - b);
  if (inHour.length >= limits.perHour) {
    return { allowed: false, window: "hour", retryAfterSec: Math.max(1, Math.ceil((inHour[0] + 3_600_000 - nowMs) / 1000)) };
  }
  return { allowed: true };
}

// ---------------------------------------------------------------------------------------------
// In-memory store (fallback + tests)

export function createMemoryAttemptStore(): SignupAttemptStore & { rows: (SignupAttemptRow & { at: number })[] } {
  const rows: (SignupAttemptRow & { at: number })[] = [];
  return {
    rows,
    async recentAttempts(ipHash, sinceMs) {
      return rows.filter((r) => r.ipHash === ipHash && r.at >= sinceMs && r.outcome !== "rate_limited").map((r) => r.at);
    },
    async record(row) {
      rows.push({ ...row, at: Date.now() });
      // Bound memory on a long-lived instance.
      const cutoff = Date.now() - 2 * 3_600_000;
      while (rows.length && (rows[0].at < cutoff || rows.length > 5000)) rows.shift();
    },
  };
}

const memoryFallback = createMemoryAttemptStore();

// ---------------------------------------------------------------------------------------------
// Database store

let tableMissingUntil = 0;
function isMissingTable(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  return err.code === "42P01" || err.code === "PGRST205" || /signup_attempts/.test(err.message ?? "") && /does not exist|schema cache/.test(err.message ?? "");
}

export const dbAttemptStore: SignupAttemptStore = {
  async recentAttempts(ipHash, sinceMs) {
    if (Date.now() < tableMissingUntil) return memoryFallback.recentAttempts(ipHash, sinceMs);
    try {
      const db = await createServiceClient();
      const { data, error } = await db
        .from("signup_attempts")
        .select("created_at")
        .eq("ip_hash", ipHash)
        .neq("outcome", "rate_limited")
        .gte("created_at", new Date(sinceMs).toISOString())
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data ?? []).map((r) => new Date(r.created_at as string).getTime());
    } catch (err) {
      noteDbFailure(err);
      return memoryFallback.recentAttempts(ipHash, sinceMs);
    }
  },
  async record(row) {
    // Always mirror into memory so a later DB failure still has this instance's history.
    await memoryFallback.record(row);
    if (Date.now() < tableMissingUntil) return;
    try {
      const db = await createServiceClient();
      const { error } = await db.from("signup_attempts").insert({
        ip_hash: row.ipHash,
        outcome: row.outcome,
        detail: row.detail?.slice(0, 300) ?? null,
        user_agent: row.userAgent?.slice(0, 400) ?? null,
        email_domain: row.emailDomain?.slice(0, 200) ?? null,
        request_id: row.requestId ?? null,
      });
      if (error) throw error;
    } catch (err) {
      noteDbFailure(err);
    }
  },
};

function noteDbFailure(err: unknown) {
  const e = err as { code?: string; message?: string } | null;
  if (isMissingTable(e)) {
    // Don't hammer a missing table on every signup; re-check every 10 minutes.
    if (tableMissingUntil === 0) console.warn("[signup-guard] signup_attempts table missing (apply migration v160); using in-memory rate limits");
    tableMissingUntil = Date.now() + 10 * 60_000;
    return;
  }
  console.error("[signup-guard] signup_attempts DB error; using in-memory rate limits", e?.message ?? err);
}
