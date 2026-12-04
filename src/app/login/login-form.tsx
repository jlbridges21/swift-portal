"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AuthLinkHelpCard } from "@/components/auth/auth-link-help-card";
import {
  clearAuthFragmentFromUrl,
  parseAuthFragment,
  type AuthLinkErrorKind,
} from "@/lib/auth-fragment";
import { AuthDivider, GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { getCanonicalAuthConfirmUrl } from "@/lib/auth-confirm";
import { resolvePostLoginRedirect } from "@/lib/auth-post-login-client";
import { safeRelativePath } from "@/lib/safe-relative-path";
import { SignupHeader } from "@/components/auth/signup-form";
import { cn } from "@/lib/utils";

/** Platform /login header: same as /signup, with a way to start a trial instead of "Log in". */
const PLATFORM_HEADER_CTA = { text: "New to ShootPortal?", linkLabel: "Start free trial", href: "/signup" };

/** Installed-app sign-in (/app): the business's own identity instead of the website header. */
export type AppLoginBranding = { name: string; logoUrl: string | null };

function AppBrandTop({ app }: { app: AppLoginBranding }) {
  return (
    <div className="flex flex-col items-center px-6 pt-12 text-center">
      {app.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={app.logoUrl} alt="" className="h-16 w-16 rounded-2xl object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.18)]" />
      ) : (
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-2xl font-semibold text-accent-foreground">
          {app.name.trim().charAt(0).toUpperCase() || "S"}
        </span>
      )}
      <p className="mt-4 text-xl font-semibold text-heading">{app.name}</p>
    </div>
  );
}

/** A same-origin path the user was heading to (notification tap, protected link) — never another site. */
function safeReturnPath(raw: string | null): string | null {
  if (!raw || !safeRelativePath(raw)) return null;
  if (raw === "/" || raw === "/app" || raw.startsWith("/login") || raw.startsWith("/auth")) return null;
  // Only specific screens (a project, a conversation…). Generic homes like "/dashboard" or "/admin"
  // keep the server's role-aware destination (owner vs staff vs client, onboarding, billing).
  const path = raw.split(/[?#]/)[0]!.replace(/\/+$/, "");
  if (path.split("/").filter(Boolean).length < 2) return null;
  return raw;
}

export function LoginForm({
  showRequestLink,
  oauthAllowed,
  app,
  platform = false,
}: {
  showRequestLink: boolean;
  oauthAllowed?: boolean;
  app?: AppLoginBranding;
  /**
   * ShootPortal's own sign-in (not a business portal host): the /signup look. Business portal
   * hosts never set this, so their branded client login is unchanged.
   */
  platform?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";
  const [email, setEmail] = useState(() => searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "forgot" | "email_link" | "link_help" | "oauth_error">("login");
  const [linkSent, setLinkSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [linkErrorKind, setLinkErrorKind] = useState<AuthLinkErrorKind>("generic");
  const [linkDescription, setLinkDescription] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const queryError = searchParams.get("error");
  const queryCode = searchParams.get("code");
  const queryMessage = searchParams.get("message");
  const queryEmail = searchParams.get("email") || "";
  const queryUnavailable =
    queryError === "unavailable"
      ? "This portal is unavailable. Your business is suspended or no longer active."
      : queryError === "team_access_removed" || queryCode === "team_access_removed"
        ? "Your team access to this portal has been removed. Ask the business owner to re-invite you."
      : queryError === "oauth_link_conflict" || queryCode === "oauth_link_conflict"
        ? "An account already exists for this email. Sign in with your password and verify your email before connecting Google."
        : queryError === "tenant_no_match" || queryCode === "tenant_no_match"
          ? "No portal account was found for this email on this business. Ask your studio to invite you, or sign in on shootportal.app if you are starting a new studio."
          : queryError === "no_portal"
            ? queryMessage ||
              "This host has no portal for your account. Open your studio’s portal URL to continue."
            : queryError === "handoff_failed"
              ? queryMessage ||
                "Could not finish signing you into this portal. Try signing in again here."
              : "";

  const [error, setError] = useState(queryUnavailable);
  const [notice, setNotice] = useState("");
  const [oauthDetail, setOauthDetail] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = parseAuthFragment(window.location.hash, window.location.search);
    if (fromHash.kind === "error") {
      setLinkErrorKind(fromHash.errorKind);
      setLinkDescription(fromHash.description);
      setMode("link_help");
      clearAuthFragmentFromUrl();
      return;
    }
    // Success tokens on /login — establish session via shared landing behavior would
    // be unusual; still clear and send through post-login if present.
    if (fromHash.kind === "tokens") {
      clearAuthFragmentFromUrl();
      void (async () => {
        const supabase = createClient();
        await supabase.auth.setSession({
          access_token: fromHash.accessToken,
          refresh_token: fromHash.refreshToken,
        });
        if (fromHash.type === "recovery" || fromHash.type === "invite") {
          await fetch("/api/auth/password-setup-begin", { method: "POST", credentials: "include" });
          window.location.replace(
            `/auth/update-password?reason=${fromHash.type === "invite" ? "invite" : "recovery"}`
          );
          return;
        }
        const destRes = await fetch("/api/auth/post-login", {
          method: "POST",
          credentials: "include",
        });
        const destBody = (await destRes.json().catch(() => ({}))) as { redirect?: string };
        window.location.replace(destBody.redirect || "/admin");
      })();
      return;
    }
    if (fromHash.kind === "code") {
      const next = new URL("/auth/callback", window.location.origin);
      next.searchParams.set("code", fromHash.code);
      window.location.replace(next.toString());
      return;
    }
    if (queryError === "oauth_exchange") {
      setOauthDetail(queryMessage);
      setMode("oauth_error");
      return;
    }
    if (queryError === "otp_expired") {
      setLinkErrorKind("otp_expired");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "auth_callback") {
      setLinkErrorKind("generic");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "access_denied") {
      setLinkErrorKind("access_denied");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "share_expired") {
      setLinkErrorKind("share_expired");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "share_one_time_used") {
      setLinkErrorKind("share_one_time_used");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "share_revoked") {
      setLinkErrorKind("share_revoked");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "share_not_started") {
      setLinkErrorKind("share_not_started");
      setLinkDescription(null);
      setMode("link_help");
    } else if (queryError === "share_rate_limited") {
      setLinkErrorKind("share_rate_limited");
      setLinkDescription(queryMessage);
      setMode("link_help");
    } else if (queryError === "share_invalid") {
      setLinkErrorKind("generic");
      setLinkDescription("This share link is not valid. Request a new one below.");
      setMode("link_help");
    }
  }, [queryError, queryMessage]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    const destination = await resolvePostLoginRedirect(redirect);
    if (!destination.ok) {
      setError(destination.error);
      setLoading(false);
      return;
    }

    let dest = destination.redirect;
    // Same-host destination: honor where the user was going (e.g. the project a notification
    // pointed at). Access is still enforced by the proxy for that path.
    const returnTo = safeReturnPath(searchParams.get("redirect"));
    if (returnTo && !/^https?:\/\//.test(dest)) {
      // Preview deployments answer with a /b/{slug}/… path; the proxy's ?redirect= omits that
      // prefix, so carry it over (production destinations never start with /b/).
      const tenantPrefix = /^\/b\/[a-z0-9-]+(?=\/|$)/.exec(dest)?.[0];
      dest = tenantPrefix && !returnTo.startsWith("/b/") ? `${tenantPrefix}${returnTo}` : returnTo;
    }
    if (dest.startsWith("http://") || dest.startsWith("https://")) {
      window.location.assign(dest);
      return;
    }
    router.push(dest);
    router.refresh();
  }

  async function handleForgot(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    const supabase = createClient();
    // Always use the permanently allowlisted canonical confirm host. After
    // verifyOtp we hand off to this portal (return_to / business origin).
    const redirectTo = getCanonicalAuthConfirmUrl();
    const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setLoading(false);
    if (resetErr) {
      setError(resetErr.message);
      return;
    }
    setResetSent(true);
    setNotice(
      "If an account exists for that email, a reset link was sent. Open it, continue, and you’ll return to this portal."
    );
  }

  /** Client portal: email a one-click link that opens their project (no password). */
  async function handleEmailLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/auth/client-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email: email.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Couldn't send a link right now. Please try again.");
        return;
      }
      setLinkSent(true);
      setNotice(data.message || "If that email is on file with us, a sign-in link is on its way.");
    } catch {
      setError("Couldn't send a link right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (mode === "oauth_error") {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        {app ? <AppBrandTop app={app} /> : platform ? <SignupHeader cta={PLATFORM_HEADER_CTA} /> : <Header />}
        <main className={app ? "flex flex-1 items-start justify-center px-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]" : "flex-1 flex items-center justify-center px-4 py-16"}>
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle>Google sign-in didn’t finish</CardTitle>
              <CardDescription>
                The sign-in session expired or couldn’t be verified on this host. This is not an
                invite or password-reset link — try Google again from this page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {oauthDetail && (
                <p className="text-sm text-muted" role="status">
                  {oauthDetail}
                </p>
              )}
              <GoogleSignInButton
                label="Try Google again"
                disabled={loading}
                allowed={oauthAllowed}
              />
              <p className="text-center text-sm">
                <button
                  type="button"
                  className="text-accent hover:underline"
                  onClick={() => {
                    setMode("login");
                    setError("");
                    setOauthDetail(null);
                  }}
                >
                  Sign in with email instead
                </button>
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (mode === "link_help") {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        {app ? <AppBrandTop app={app} /> : platform ? <SignupHeader cta={PLATFORM_HEADER_CTA} /> : <Header />}
        <main className={app ? "flex flex-1 items-start justify-center px-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]" : "flex-1 flex items-center justify-center px-4 py-16"}>
          <AuthLinkHelpCard
            errorKind={linkErrorKind}
            description={linkDescription}
            initialEmail={queryEmail}
            onDismiss={() => {
              setMode("login");
              setError("");
              setNotice("");
            }}
            dismissLabel="Back to sign in"
          />
        </main>
      </div>
    );
  }

  if (platform && !app) {
    const fieldClass = "min-h-11 text-base";
    const linkButton = "font-semibold text-accent hover:underline";
    const errorLine = error ? (
      <p role="alert" className="text-sm text-red-600">
        {error}
      </p>
    ) : null;
    const noticeLine = notice ? (
      <p role="status" className="text-sm text-muted">
        {notice}
      </p>
    ) : null;
    const emailInput = (id: string) => (
      <Input
        id={id}
        type="email"
        inputMode="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="you@example.com"
        className={fieldClass}
      />
    );
    const backToLogin = (label: string) => (
      <p className="text-center text-sm">
        <button
          type="button"
          className={linkButton}
          onClick={() => {
            setMode("login");
            setError("");
            setNotice("");
          }}
        >
          {label}
        </button>
      </p>
    );

    return (
      <div className="min-h-screen flex flex-col bg-card sm:bg-background">
        <SignupHeader cta={PLATFORM_HEADER_CTA} />
        <main className="flex flex-1 items-start justify-center px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
          <div className="w-full max-w-[440px] sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:p-8 sm:shadow-[0_24px_50px_-40px_rgba(79,70,229,0.45)]">
            <h1 className="text-balance text-2xl font-bold tracking-tight text-heading sm:text-[1.65rem] sm:leading-tight">
              {mode === "forgot" ? "Reset your password" : mode === "email_link" ? "Email me a sign-in link" : "Log in to ShootPortal"}
            </h1>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              {mode === "forgot"
                ? "We’ll email you a link to choose a new password."
                : mode === "email_link"
                  ? "Enter the email you gave us. We’ll send a link that opens your project — no password needed."
                  : "Manage your projects, clients, bookings and deliveries."}
            </p>

            {mode === "login" ? (
              <>
                {oauthAllowed !== false && (
                  <div className="mt-5">
                    <GoogleSignInButton label="Continue with Google" disabled={loading} allowed={oauthAllowed} tone="dark" />
                    <AuthDivider label="or use email" />
                  </div>
                )}
                <form onSubmit={handleLogin} className="mt-1 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    {emailInput("email")}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <Label htmlFor="password">Password</Label>
                      <button
                        type="button"
                        className="text-sm font-semibold text-accent hover:underline"
                        onClick={() => {
                          setMode("forgot");
                          setError("");
                          setNotice("");
                          setResetSent(false);
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        className={cn(fieldClass, "pr-16")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-pressed={showPassword}
                        aria-controls="password"
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md px-2.5 py-1.5 text-sm font-semibold text-muted hover:bg-background hover:text-heading"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  {errorLine}

                  <Button type="submit" variant="accent" className="w-full min-h-12 text-base font-bold" disabled={loading}>
                    {loading ? "Logging in…" : "Log in"}
                  </Button>

                  {showRequestLink && (
                    <div className="rounded-lg border border-border bg-accent-subtle/40 p-3 text-center text-sm">
                      <p className="text-muted">Getting photos or videos from us?</p>
                      <button
                        type="button"
                        className={cn("mt-1", linkButton)}
                        onClick={() => {
                          setMode("email_link");
                          setError("");
                          setNotice("");
                          setLinkSent(false);
                        }}
                      >
                        Email me a sign-in link instead
                      </button>
                    </div>
                  )}
                </form>
              </>
            ) : mode === "email_link" ? (
              <form onSubmit={handleEmailLink} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="link-email">Email</Label>
                  {emailInput("link-email")}
                </div>
                {errorLine}
                {noticeLine}
                <Button type="submit" variant="accent" className="w-full min-h-12 text-base font-bold" disabled={loading || linkSent}>
                  {loading ? "Sending…" : linkSent ? "Link sent — check your email" : "Email me a link"}
                </Button>
                {backToLogin("Log in with a password instead")}
              </form>
            ) : (
              <form onSubmit={handleForgot} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="reset-email">Email</Label>
                  {emailInput("reset-email")}
                </div>
                {errorLine}
                {noticeLine}
                <Button
                  type="submit"
                  variant="accent"
                  className="w-full min-h-12 text-base font-bold"
                  disabled={loading || resetSent}
                >
                  {loading ? "Sending…" : resetSent ? "Email sent" : "Send reset link"}
                </Button>
                {backToLogin("Back to log in")}
              </form>
            )}

            <p className="mt-6 text-center text-sm text-muted">
              {showRequestLink ? (
                <>
                  Need aerial media?{" "}
                  <Link href="/request" className={linkButton}>
                    Request a shoot
                  </Link>
                </>
              ) : (
                <>
                  Don’t have an account?{" "}
                  <Link href="/signup" className={linkButton}>
                    Start your 14-day free trial
                  </Link>
                </>
              )}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {app ? <AppBrandTop app={app} /> : <Header />}
      <main className={app ? "flex flex-1 items-start justify-center px-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]" : "flex-1 flex items-center justify-center px-4 py-16"}>
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>{mode === "forgot" ? "Reset password" : mode === "email_link" ? "Email me a sign-in link" : "Sign in"}</CardTitle>
            <CardDescription>
              {mode === "forgot"
                ? "We’ll email a link that opens on this portal so you stay on the right business."
                : mode === "email_link"
                  ? "Enter the email you gave us. We’ll send a link that opens your project — no password needed."
                : app
                  ? "Sign in to your account"
                  : "Access your ShootPortal admin or client portal"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                {oauthAllowed !== false && (
                  <>
                    <GoogleSignInButton
                      label="Continue with Google"
                      disabled={loading}
                      allowed={oauthAllowed}
                    />
                    <AuthDivider />
                  </>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <Button type="submit" variant="accent" className="w-full min-h-11" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>

                <p className="text-center text-sm">
                  <button
                    type="button"
                    className="text-accent hover:underline"
                    onClick={() => {
                      setMode("forgot");
                      setError("");
                      setNotice("");
                      setResetSent(false);
                    }}
                  >
                    Forgot password?
                  </button>
                </p>
                {showRequestLink && (
                  <div className="rounded-lg border border-border bg-accent-subtle/40 p-3 text-center text-sm">
                    <p className="text-muted">Getting photos or videos from us?</p>
                    <button
                      type="button"
                      className="mt-1 font-medium text-accent hover:underline"
                      onClick={() => {
                        setMode("email_link");
                        setError("");
                        setNotice("");
                        setLinkSent(false);
                      }}
                    >
                      Email me a sign-in link instead
                    </button>
                  </div>
                )}
              </form>
            ) : mode === "email_link" ? (
              <form onSubmit={handleEmailLink} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="link-email">Email</Label>
                  <Input
                    id="link-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                {notice && (
                  <p className="text-sm text-muted" role="status">
                    {notice}
                  </p>
                )}
                <Button type="submit" variant="accent" className="w-full min-h-11" disabled={loading || linkSent}>
                  {loading ? "Sending…" : linkSent ? "Link sent — check your email" : "Email me a link"}
                </Button>
                <p className="text-center text-sm">
                  <button
                    type="button"
                    className="text-accent hover:underline"
                    onClick={() => {
                      setMode("login");
                      setError("");
                      setNotice("");
                    }}
                  >
                    Sign in with a password instead
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleForgot} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reset-email">Email</Label>
                  <Input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                {notice && <p className="text-sm text-muted">{notice}</p>}
                <Button
                  type="submit"
                  variant="accent"
                  className="w-full min-h-11"
                  disabled={loading || resetSent}
                >
                  {loading ? "Sending…" : resetSent ? "Email sent" : "Send reset link"}
                </Button>
                <p className="text-center text-sm">
                  <button
                    type="button"
                    className="text-accent hover:underline"
                    onClick={() => {
                      setMode("login");
                      setError("");
                      setNotice("");
                    }}
                  >
                    Back to sign in
                  </button>
                </p>
              </form>
            )}

            {showRequestLink && (
              <p className="mt-6 text-center text-sm text-muted">
                Need aerial media?{" "}
                <Link href="/request" className="text-accent hover:underline">
                  Request a shoot
                </Link>
              </p>
            )}
            {!showRequestLink && (
              <p className="mt-6 text-center text-sm text-muted">
                New studio?{" "}
                <Link href="/signup" className="text-accent hover:underline">
                  Start a free trial
                </Link>
              </p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
