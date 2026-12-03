/**
 * Google OAuth 2.0 (authorization code + PKCE) for Search Console.
 *
 * - state: AES-256-GCM sealed (not just signed) so the PKCE verifier can ride along without a
 *   cookie (the callback lands on the platform host, not the tenant host the user started on).
 *   It is also single-use: its nonce must match search_console_connections.pending_oauth_nonce.
 * - Tokens never leave the server; errors are redacted before logging/storing.
 */
import { createHash, randomBytes } from "node:crypto";
import { openWithPurpose, sealWithPurpose } from "@/lib/purpose-cipher";
import { SEARCH_CONSOLE_SCOPES, searchConsoleClient, searchConsoleRedirectUri } from "@/lib/google-seo/config";

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

const STATE_PURPOSE = "sp-gsc-oauth-state";
const TOKEN_PURPOSE = "sp-gsc-token";
export const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;

export type SeoOAuthState = {
  businessId: string;
  userId: string;
  returnOrigin: string;
  nonce: string;
  verifier: string;
  exp: number;
};

export function encryptSeoToken(plaintext: string): string {
  if (!plaintext) throw new Error("Refusing to encrypt an empty token.");
  return sealWithPurpose(TOKEN_PURPOSE, "Search Console tokens", Buffer.from(plaintext, "utf8"));
}

export function decryptSeoToken(ciphertext: string): string {
  return openWithPurpose(TOKEN_PURPOSE, "Search Console tokens", ciphertext).toString("utf8");
}

export function redactSecrets(message: string): string {
  return message
    .replace(/ya29\.[A-Za-z0-9_\-.]+/g, "[redacted]")
    .replace(/1\/\/[A-Za-z0-9_\-]+/g, "[redacted]")
    .replace(/Bearer\s+\S+/gi, "Bearer [redacted]")
    .replace(/(refresh_token|access_token|client_secret|code)=([^&\s]+)/gi, "$1=[redacted]")
    .slice(0, 300);
}

export function newPkce(): { verifier: string; challenge: string } {
  const verifier = randomBytes(48).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export function sealOAuthState(input: Omit<SeoOAuthState, "exp" | "nonce" | "verifier"> & { verifier: string; nonce?: string; exp?: number }): {
  state: string;
  nonce: string;
  exp: number;
} {
  const body: SeoOAuthState = {
    businessId: input.businessId,
    userId: input.userId,
    returnOrigin: input.returnOrigin,
    verifier: input.verifier,
    nonce: input.nonce ?? randomBytes(18).toString("base64url"),
    exp: input.exp ?? Date.now() + OAUTH_STATE_TTL_MS,
  };
  const state = sealWithPurpose(STATE_PURPOSE, "Search Console OAuth state", Buffer.from(JSON.stringify(body), "utf8"));
  return { state, nonce: body.nonce, exp: body.exp };
}

export function openOAuthState(state: string, now = Date.now()): SeoOAuthState | null {
  if (!state || state.length > 4000) return null;
  try {
    const parsed = JSON.parse(openWithPurpose(STATE_PURPOSE, "Search Console OAuth state", state).toString("utf8")) as SeoOAuthState;
    if (!parsed.businessId || !parsed.userId || !parsed.returnOrigin || !parsed.nonce || !parsed.verifier || !parsed.exp) return null;
    if (parsed.exp < now) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function searchConsoleAuthUrl(args: { state: string; challenge: string; loginHint?: string | null }): string {
  const client = searchConsoleClient();
  if (!client) throw new Error("Search Console OAuth is not configured.");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", client.id);
  url.searchParams.set("redirect_uri", searchConsoleRedirectUri());
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", SEARCH_CONSOLE_SCOPES.join(" "));
  // Offline: the daily sync runs without the user present.
  url.searchParams.set("access_type", "offline");
  // consent: Google only returns a refresh token on first consent otherwise.
  url.searchParams.set("prompt", "consent select_account");
  // Never merge with Calendar (or other) grants — this grant stays independent.
  url.searchParams.set("include_granted_scopes", "false");
  url.searchParams.set("code_challenge", args.challenge);
  url.searchParams.set("code_challenge_method", "S256");
  url.searchParams.set("state", args.state);
  if (args.loginHint) url.searchParams.set("login_hint", args.loginHint);
  return url.toString();
}

export type TokenResponse = {
  accessToken: string;
  /** Absent when Google did not issue a new one — callers keep the stored token. */
  refreshToken: string | null;
  expiresAt: string | null;
  scopes: string[];
  sub: string | null;
  email: string | null;
};

class OAuthError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}
export { OAuthError };

/** Reads sub/email from the id_token Google returned on the token endpoint (TLS, direct). */
export function decodeIdTokenClaims(idToken: string | undefined): { sub: string | null; email: string | null } {
  if (!idToken) return { sub: null, email: null };
  const part = idToken.split(".")[1];
  if (!part) return { sub: null, email: null };
  try {
    const claims = JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as { sub?: unknown; email?: unknown; email_verified?: unknown };
    return {
      sub: typeof claims.sub === "string" ? claims.sub : null,
      email: typeof claims.email === "string" && claims.email_verified !== false ? claims.email.slice(0, 254) : null,
    };
  } catch {
    return { sub: null, email: null };
  }
}

/** Google token endpoint (shared with the Business Profile client). */
export async function tokenRequest(body: URLSearchParams, transport: FetchLike): Promise<TokenResponse> {
  const res = await transport("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const json = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    scope?: string;
    id_token?: string;
    error?: string;
  };
  if (!res.ok || !json.access_token) {
    throw new OAuthError(json.error || `http_${res.status}`, redactSecrets(json.error || "Google token request failed"));
  }
  const claims = decodeIdTokenClaims(json.id_token);
  return {
    accessToken: json.access_token,
    refreshToken: json.refresh_token || null,
    expiresAt: json.expires_in ? new Date(Date.now() + json.expires_in * 1000).toISOString() : null,
    scopes: (json.scope || "").split(/\s+/).filter(Boolean),
    ...claims,
  };
}

export async function exchangeSeoAuthCode(code: string, verifier: string, transport: FetchLike = fetch): Promise<TokenResponse> {
  const client = searchConsoleClient();
  if (!client) throw new OAuthError("not_configured", "Search Console OAuth is not configured.");
  return tokenRequest(
    new URLSearchParams({
      code,
      client_id: client.id,
      client_secret: client.secret,
      redirect_uri: searchConsoleRedirectUri(),
      grant_type: "authorization_code",
      code_verifier: verifier,
    }),
    transport
  );
}

export async function refreshSeoAccessToken(refreshToken: string, transport: FetchLike = fetch): Promise<TokenResponse> {
  const client = searchConsoleClient();
  if (!client) throw new OAuthError("not_configured", "Search Console OAuth is not configured.");
  return tokenRequest(
    new URLSearchParams({
      client_id: client.id,
      client_secret: client.secret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    transport
  );
}

export async function revokeSeoToken(token: string, transport: FetchLike = fetch): Promise<boolean> {
  try {
    const res = await transport("https://oauth2.googleapis.com/revoke", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ token }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** invalid_grant / unauthorized_client: the grant is gone — stop retrying until reconnect. */
export function isPermanentOAuthFailure(code: string | undefined): boolean {
  return code === "invalid_grant" || code === "unauthorized_client" || code === "invalid_client" || code === "not_configured";
}
