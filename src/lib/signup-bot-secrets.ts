import { createHash, createHmac, timingSafeEqual } from "crypto";

/**
 * Server-only secret for the signup form-timing token, the email-verification link and the IP
 * hash. SIGNUP_FORM_SECRET when set; otherwise derived from the Supabase service role key so the
 * feature works with no new env var (rotating either one just invalidates open forms/links).
 */
function baseSecret(): string {
  const explicit = process.env.SIGNUP_FORM_SECRET?.trim();
  if (explicit) return explicit;
  const fallback = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (fallback) return createHmac("sha256", fallback).update("shootportal-signup-guard-v1").digest("hex");
  if (process.env.NODE_ENV === "production") {
    console.error("[signup-guard] no SIGNUP_FORM_SECRET or SUPABASE_SERVICE_ROLE_KEY: using an insecure dev secret");
  }
  return "dev-only-signup-secret";
}

export function signupHmac(purpose: string, payload: string): string {
  return createHmac("sha256", baseSecret()).update(`${purpose}\n${payload}`).digest("base64url");
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Stable, non-reversible key for an IP (rate limits + logs in the DB never hold the raw IP). */
export function hashIp(ip: string): string {
  return createHash("sha256").update(`${baseSecret()}:ip:${ip || "unknown"}`).digest("hex").slice(0, 32);
}
