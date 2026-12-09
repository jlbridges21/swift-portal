/**
 * ShootPortal Studio — rollout gate (server-authoritative).
 *
 * Studio is part of the existing subscription (no separate plan or add-on). Until it is
 * released, production access needs one of:
 *   - STUDIO_ENABLED=1                         → on for every business
 *   - STUDIO_BETA_BUSINESS_IDS=<uuid,uuid,…>   → on for listed businesses (internal testers)
 * It is always on in local development and on Vercel preview deployments
 * (VERCEL_ENV=preview), and can be forced off anywhere with STUDIO_DISABLED=1.
 *
 * Every Studio page and API route calls `studioEnabledFor(businessId)`; the sidebar item is
 * only a convenience, never the protection.
 */

export function studioBetaBusinessIds(): Set<string> {
  return new Set(
    (process.env.STUDIO_BETA_BUSINESS_IDS ?? "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => /^[0-9a-f-]{36}$/.test(s))
  );
}

export type StudioGateReason = "development" | "preview" | "enabled" | "beta" | "disabled" | "not-released";

export function studioGate(businessId: string | null | undefined): { enabled: boolean; reason: StudioGateReason } {
  if (process.env.STUDIO_DISABLED === "1") return { enabled: false, reason: "disabled" };
  if (process.env.NODE_ENV !== "production") return { enabled: true, reason: "development" };
  if (process.env.VERCEL_ENV === "preview") return { enabled: true, reason: "preview" };
  if (process.env.STUDIO_ENABLED === "1") return { enabled: true, reason: "enabled" };
  if (businessId && studioBetaBusinessIds().has(businessId.toLowerCase())) return { enabled: true, reason: "beta" };
  return { enabled: false, reason: "not-released" };
}

export function studioEnabledFor(businessId: string | null | undefined): boolean {
  return studioGate(businessId).enabled;
}
