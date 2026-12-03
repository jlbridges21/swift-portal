/**
 * Google "META" ownership tokens published on the business's own website homepage.
 *
 * Only the validated content value is stored (never HTML) and Next renders it through
 * Metadata.verification.google, so nothing user-controlled reaches the page markup. Tokens are
 * scoped by business AND exact origin: a token saved for one business can only ever render on
 * that business's canonical homepage (see siteMetadata / the classic landing page).
 */
import { revalidateTag, unstable_cache } from "next/cache";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { extractMetaToken, normalizeOrigin } from "@/lib/google-seo/property";

export function verificationTag(businessId: string): string {
  return `gsc-verify:${businessId}`;
}

async function loadTokensUncached(businessId: string, origin: string): Promise<string[]> {
  try {
    const db = await createTenantServiceClient(businessId);
    const { data, error } = await db.from("google_site_verifications").select("token").eq("origin", origin).order("created_at").limit(5);
    if (error || !data) return [];
    return (data as { token: string }[]).map((r) => extractMetaToken(r.token)).filter((t): t is string => Boolean(t));
  } catch {
    return [];
  }
}

/** Tokens to render on this business's homepage at `origin` (cached; busted on change). */
export async function publishedVerificationTokens(businessId: string, origin: string): Promise<string[]> {
  const o = normalizeOrigin(origin);
  if (!o) return [];
  return unstable_cache(loadTokensUncached, ["gsc-verify-tokens-v1", businessId, o], { tags: [verificationTag(businessId)], revalidate: 3600 })(businessId, o);
}

export async function saveVerificationToken(businessId: string, origin: string, tokenOrTag: string): Promise<string> {
  const token = extractMetaToken(tokenOrTag);
  const o = normalizeOrigin(origin);
  if (!token || !o) throw new Error("Google returned an unexpected verification token.");
  const db = await createTenantServiceClient(businessId);
  const { error } = await db
    .from("google_site_verifications")
    .upsert({ origin: o, token, method: "META", status: "pending" }, { onConflict: "business_id,origin,token", ignoreDuplicates: false });
  if (error) throw new Error("Could not save the verification token.");
  try {
    revalidateTag(verificationTag(businessId), { expire: 0 });
  } catch {
    // outside a request scope (scripts) — cache simply expires
  }
  return token;
}

export async function markVerificationToken(businessId: string, origin: string, token: string, status: "verified" | "failed"): Promise<void> {
  const db = await createTenantServiceClient(businessId);
  await db
    .from("google_site_verifications")
    .update({ status, ...(status === "verified" ? { verified_at: new Date().toISOString() } : {}) })
    .eq("origin", origin)
    .eq("token", token);
}

/** Does the live homepage HTML carry our token? (Google's own check is the real verification.) */
export function homepageHasToken(html: string, token: string): boolean {
  const re = /<meta\b[^>]*>/gi;
  for (const m of html.matchAll(re)) {
    const tag = m[0];
    if (/name\s*=\s*["']google-site-verification["']/i.test(tag) && tag.includes(`"${token}"`)) return true;
  }
  return false;
}
