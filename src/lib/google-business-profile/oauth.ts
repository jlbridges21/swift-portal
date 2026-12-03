/**
 * Google OAuth 2.0 (authorization code + PKCE) for the Business Profile API.
 * Same hardening as Search Console (src/lib/google-seo/oauth.ts): AES-256-GCM sealed state that
 * carries the PKCE verifier, single-use nonce checked against gbp_connections, tokens encrypted at
 * rest with their own key purpose, secrets redacted from every error.
 */
import { randomBytes } from "node:crypto";
import { openWithPurpose, sealWithPurpose } from "@/lib/purpose-cipher";
import { OAuthError, tokenRequest, type FetchLike, type TokenResponse } from "@/lib/google-seo/oauth";
import { GBP_SCOPES, gbpClient, gbpRedirectUri } from "@/lib/google-business-profile/config";

const STATE_PURPOSE = "sp-gbp-oauth-state";
const TOKEN_PURPOSE = "sp-gbp-token";
export const GBP_OAUTH_STATE_TTL_MS = 10 * 60 * 1000;

export type GbpOAuthState = {
  businessId: string;
  userId: string;
  returnOrigin: string;
  nonce: string;
  verifier: string;
  exp: number;
};

export function encryptGbpToken(plaintext: string): string {
  if (!plaintext) throw new Error("Refusing to encrypt an empty token.");
  return sealWithPurpose(TOKEN_PURPOSE, "Business Profile tokens", Buffer.from(plaintext, "utf8"));
}

export function decryptGbpToken(ciphertext: string): string {
  return openWithPurpose(TOKEN_PURPOSE, "Business Profile tokens", ciphertext).toString("utf8");
}

export function sealGbpState(input: { businessId: string; userId: string; returnOrigin: string; verifier: string; nonce?: string; exp?: number }): { state: string; nonce: string; exp: number } {
  const body: GbpOAuthState = {
    businessId: input.businessId,
    userId: input.userId,
    returnOrigin: input.returnOrigin,
    verifier: input.verifier,
    nonce: input.nonce ?? randomBytes(18).toString("base64url"),
    exp: input.exp ?? Date.now() + GBP_OAUTH_STATE_TTL_MS,
  };
  return { state: sealWithPurpose(STATE_PURPOSE, "Business Profile OAuth state", Buffer.from(JSON.stringify(body), "utf8")), nonce: body.nonce, exp: body.exp };
}

export function openGbpState(state: string, now = Date.now()): GbpOAuthState | null {
  if (!state || state.length > 4000) return null;
  try {
    const p = JSON.parse(openWithPurpose(STATE_PURPOSE, "Business Profile OAuth state", state).toString("utf8")) as GbpOAuthState;
    if (!p.businessId || !p.userId || !p.returnOrigin || !p.nonce || !p.verifier || !p.exp) return null;
    if (p.exp < now) return null;
    return p;
  } catch {
    return null;
  }
}

export function gbpAuthUrl(args: { state: string; challenge: string; loginHint?: string | null }): string {
  const client = gbpClient();
  if (!client) throw new Error("Business Profile OAuth is not configured.");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", client.id);
  url.searchParams.set("redirect_uri", gbpRedirectUri());
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", GBP_SCOPES.join(" "));
  // Offline: lets ShootPortal refresh the profile without the owner present (read-only refresh;
  // every write still needs the owner's explicit approval in ShootPortal).
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent select_account");
  // Independent grant: never merged with Calendar or Search Console permissions.
  url.searchParams.set("include_granted_scopes", "false");
  url.searchParams.set("code_challenge", args.challenge);
  url.searchParams.set("code_challenge_method", "S256");
  url.searchParams.set("state", args.state);
  if (args.loginHint) url.searchParams.set("login_hint", args.loginHint);
  return url.toString();
}

export async function exchangeGbpCode(code: string, verifier: string, transport: FetchLike = fetch): Promise<TokenResponse> {
  const client = gbpClient();
  if (!client) throw new OAuthError("not_configured", "Business Profile OAuth is not configured.");
  return tokenRequest(
    new URLSearchParams({ code, client_id: client.id, client_secret: client.secret, redirect_uri: gbpRedirectUri(), grant_type: "authorization_code", code_verifier: verifier }),
    transport
  );
}

export async function refreshGbpToken(refreshToken: string, transport: FetchLike = fetch): Promise<TokenResponse> {
  const client = gbpClient();
  if (!client) throw new OAuthError("not_configured", "Business Profile OAuth is not configured.");
  return tokenRequest(new URLSearchParams({ client_id: client.id, client_secret: client.secret, refresh_token: refreshToken, grant_type: "refresh_token" }), transport);
}
