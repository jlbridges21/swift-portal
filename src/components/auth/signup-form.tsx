"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_ICONS } from "@/lib/site-metadata";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { suggestSlugFromName } from "@/lib/signup-validation";
import { AuthDivider, GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { createClient } from "@/lib/supabase/client";
import { resolvePostLoginRedirect } from "@/lib/auth-post-login-client";
import {
  serializeSignupIntent,
  SIGNUP_INTENT_COOKIE,
  SIGNUP_INTENT_MAX_AGE_SECONDS,
  signupIntentCookieDomain,
  type SignupIntent,
  type SignupInterval,
} from "@/lib/signup-intent";
import { formatUsd } from "@/lib/trial-conversion";
import {
  quotePlan,
  quoteTotalSavingsCents,
  subscribeSaveLabel,
  type IntervalQuote,
  type OfferDisplay,
} from "@/lib/intro-offer";
import { cn } from "@/lib/utils";
import { TurnstileWidget, type TurnstileHandle } from "@/components/auth/turnstile-widget";

/** Must match SIGNUP_HONEYPOT_FIELD (src/lib/signup-bot-guard.ts); not imported to keep server code out of the bundle. */
const HONEYPOT_FIELD = "contact_fax_ext";
/** Bot-check codes from /api/signup: shown without the support code suffix. */
const GUARD_CODES = new Set(["rate_limited", "honeypot", "too_fast", "form_token_invalid", "blocked_email_domain", "turnstile_failed"]);

const DEFAULT_INTENT: SignupIntent = { path: "trial", interval: null, source: null };

export function SignupForm({
  platformRootDomain,
  trialDays,
  oauthAllowed,
  initialIntent = DEFAULT_INTENT,
  pricing,
  offer = null,
  adminDemo = null,
  priceNotice = null,
  socialProof = null,
  formToken = "",
  turnstileSiteKey = null,
}: {
  platformRootDomain: string;
  /** Studio plan trial_days for new signups (from plans table). */
  trialDays: number;
  oauthAllowed?: boolean;
  /** From /signup?plan=monthly|annual&source=… — Subscribe Now vs free trial. */
  initialIntent?: SignupIntent;
  pricing?: { monthlyCents: number | null; annualPerMonthCents: number | null };
  /** Prices to show for Subscribe & Save (intro offer) or a partner referral — never both. */
  offer?: (OfferDisplay & { partnerName?: string | null }) | null;
  /**
   * Set only when the server verified a super admin on /signup?source=admin-demo. Shows the
   * "Create without partner referral" option. The server re-verifies on submit.
   */
  adminDemo?: { adminEmail: string | null } | null;
  /** Server-rendered "lock in the current price" note (PriceLockInNote); renders nothing outside the campaign. */
  priceNotice?: ReactNode;
  /** Customer reviews beside the form (below it on phones). */
  socialProof?: ReactNode;
  /** Server-signed "form loaded at" token (src/lib/signup-form-token.ts). */
  formToken?: string;
  /** Cloudflare Turnstile site key; null = Turnstile off (local dev / keys not set). */
  turnstileSiteKey?: string | null;
}) {
  const [intent, setIntent] = useState<SignupIntent>(() =>
    initialIntent.path === "subscribe" && !initialIntent.interval
      ? { ...initialIntent, interval: "annual" }
      : initialIntent
  );
  const subscribing = intent.path === "subscribe" || trialDays <= 0;
  const offerKind = offer?.kind ?? "intro";
  const quotes = offer?.quotes ?? (pricing ? quotePlan(pricing, true) : {});
  // Savings vs. paying monthly: annual $348 − $263 = $85, monthly $15.
  const totalSavingsCents = (q: IntervalQuote) => quoteTotalSavingsCents(q, quotes);
  const save = subscribeSaveLabel(quotes);
  const selectedQuote = quotes[intent.interval === "monthly" ? "monthly" : "annual"] ?? null;
  const referralHasDiscount = Object.values(quotes).some((q) => (q?.savingsCents ?? 0) > 0);

  // Keep the choice through Google sign-up (OAuth → /finish-setup) and existing-user login.
  useEffect(() => {
    try {
      const domain = signupIntentCookieDomain(window.location.hostname, platformRootDomain);
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${SIGNUP_INTENT_COOKIE}=${encodeURIComponent(serializeSignupIntent(intent))}; Path=/; Max-Age=${SIGNUP_INTENT_MAX_AGE_SECONDS}; SameSite=Lax${domain ? `; Domain=${domain}` : ""}${secure}`;
    } catch {
      /* cookies blocked — the POST body still carries the choice */
    }
  }, [intent, platformRootDomain]);

  useEffect(() => {
    document.title = subscribing ? "Subscribe to ShootPortal | ShootPortal" : "Start Your 14-Day Free Trial | ShootPortal";
  }, [subscribing]);

  const [skipReferral, setSkipReferral] = useState(true);
  function toggleSkipReferral(next: boolean) {
    setSkipReferral(next);
    // The source carries the choice through Google sign-up (finish-setup re-verifies the admin).
    setIntent((prev) => ({ ...prev, source: next ? "admin-demo" : "demo" }));
  }

  function chooseInterval(next: SignupInterval) {
    setIntent((prev) => ({ ...prev, path: "subscribe", interval: next }));
  }
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [slugStatus, setSlugStatus] = useState<{
    ok: boolean;
    error?: string;
    suggestion?: string;
    preview?: string | null;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ message: string; portalUrl: string; confirmEmail: boolean } | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  // Errors show after the first submit attempt, next to each field.
  const [submitted, setSubmitted] = useState(false);
  const [editingSlug, setEditingSlug] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // When the address made from the business name is taken, we switch to the suggestion and say so.
  const [takenNote, setTakenNote] = useState<string | null>(null);

  useEffect(() => {
    if (!slugTouched) {
      setSlug(suggestSlugFromName(name));
      setTakenNote(null);
    }
  }, [name, slugTouched]);

  useEffect(() => {
    if (!slug.trim()) {
      setSlugStatus(null);
      return;
    }
    const t = window.setTimeout(() => {
      void (async () => {
        try {
          const res = await fetch(
            `/api/signup/availability?slug=${encodeURIComponent(slug)}&name=${encodeURIComponent(name)}`
          );
          const data = (await res.json()) as {
            ok: boolean;
            error?: string;
            suggestion?: string;
            preview?: string | null;
          };
          if (!data.ok && data.suggestion && !slugTouched) {
            setTakenNote(`${slug}.${platformRootDomain} is taken, so we picked the closest free address.`);
            setSlug(data.suggestion);
            return;
          }
          setSlugStatus(data);
        } catch {
          setSlugStatus(null);
        }
      })();
    }, 300);
    return () => window.clearTimeout(t);
  }, [slug, name, slugTouched, platformRootDomain]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    let turnstileToken: string | null = null;
    try {
      if (turnstileSiteKey) {
        turnstileToken = (await turnstileRef.current?.getToken()) ?? null;
        if (!turnstileToken) {
          const why = turnstileRef.current?.failure();
          throw new Error(
            why
              ? "The security check couldn’t load. If you use an ad or script blocker, allow challenges.cloudflare.com, then try again."
              : "Still running a quick security check. Please try again in a moment."
          );
        }
      }
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          email,
          password,
          signupPath: intent.path,
          interval: intent.interval,
          source: intent.source,
          skipPartnerReferral: adminDemo != null && skipReferral,
          formToken,
          turnstileToken,
          [HONEYPOT_FIELD]: honeypot,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        code?: string;
        requestId?: string;
        suggestion?: string;
        message?: string;
        portalUrl?: string;
        requiresEmailConfirmation?: boolean;
      };
      if (!res.ok) {
        if (data.suggestion) {
          setSlug(data.suggestion);
          setSlugTouched(true);
        }
        const base = data.error || "Signup failed";
        const support =
          data.code && !GUARD_CODES.has(data.code)
            ? ` (code: ${data.code}${data.requestId ? ` · ${data.requestId}` : ""})`
            : data.requestId
              ? ` (ref: ${data.requestId})`
              : "";
        throw new Error(`${base}${support}`);
      }
      if (data.requiresEmailConfirmation === false) {
        // No email step: sign in now and go straight on (Subscribe Now → secure checkout,
        // free trial → portal setup). The login page is only a fallback.
        setSigningIn(true);
        const { error: signInError } = await createClient().auth.signInWithPassword({ email, password });
        const destination = signInError ? null : await resolvePostLoginRedirect("/admin");
        if (destination?.ok) {
          window.location.assign(destination.redirect);
          return;
        }
        setSigningIn(false);
        setDone({
          message: "Your account is ready. Log in with the email and password you just chose to continue.",
          portalUrl: data.portalUrl || "",
          confirmEmail: false,
        });
        return;
      }
      setDone({
        message: data.message || "Check your email to confirm your account.",
        portalUrl: data.portalUrl || "",
        confirmEmail: true,
      });
    } catch (err) {
      // Turnstile tokens are single-use: get a fresh one for the next try.
      if (turnstileToken) turnstileRef.current?.reset();
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SignupHeader />
        <main className="flex flex-1 items-start justify-center px-4 py-12 sm:items-center sm:py-16">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{done.confirmEmail ? "Confirm your email" : "Your account is ready"}</CardTitle>
              <CardDescription>{done.message}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {done.portalUrl && (
                <p className="text-muted">
                  {done.confirmEmail ? "After confirming, your portal will be" : "Your portal is"}{" "}
                  <a className="text-accent underline" href={done.portalUrl}>
                    {done.portalUrl}
                  </a>
                </p>
              )}
              <Link href="/login">
                <Button className="w-full min-h-11" variant="accent">
                  Go to login
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const slugValid = slug.trim().length > 0 && (slugStatus === null || slugStatus.ok);
  const portalHost = slug.trim()
    ? (slugStatus?.ok && slugStatus.preview) || `${slug.trim().toLowerCase()}.${platformRootDomain}`
    : null;
  const saveFor = (interval: SignupInterval) => subscribeSaveLabel(quotes, interval);
  const headline = !subscribing
    ? `Start your ${trialDays}‑day free trial`
    : offerKind === "intro" && selectedQuote && totalSavingsCents(selectedQuote) > 0
      ? `Subscribe and save ${saveFor(selectedQuote.interval)}`
      : offerKind === "referral" && referralHasDiscount
        ? "Subscribe with your partner discount"
        : "Subscribe to ShootPortal";
  const subline = subscribing
    ? "Create your account, then pay securely with Stripe. Same full product as the trial."
    : "No credit card. Your website, booking link and client portal are ready in about 10 minutes.";
  // Tag on the Pay now option, from the prices this visitor would actually be charged (Subscribe & Save
  // or their partner's discount): "Save up to $85" when monthly and annual save different amounts.
  const savingsTag = Object.values(quotes).some((q) => q != null && totalSavingsCents(q) > 0) ? `Save ${save}` : null;
  const payLabel =
    offerKind === "referral" && referralHasDiscount
      ? offer?.partnerName
        ? `${offer.partnerName} discount`
        : "Partner discount"
      : "Subscribe today";

  function fieldError(field: "name" | "email" | "password"): string | null {
    if (!submitted) return null;
    if (field === "name") {
      if (name.trim().length < 2) return "Enter your business name (at least 2 characters).";
      return null;
    }
    if (field === "email") {
      if (!email.trim()) return "Enter your email.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? null : "That email doesn't look right. Check for a typo.";
    }
    if (password.length >= 8) return null;
    return password ? `Use at least 8 characters (${password.length} so far).` : "Create a password with at least 8 characters.";
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    const firstBad = (["name", "email", "password"] as const).find((f) => {
      if (f === "name") return name.trim().length < 2;
      if (f === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
      return password.length < 8;
    });
    if (firstBad) {
      document.getElementById(firstBad === "name" ? "name" : firstBad)?.focus();
      return;
    }
    void onSubmit(event);
  }

  /** Arrow keys move between options in a radio group (and select them), like native radios. */
  function radioKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    const i = radios.findIndex((r) => r === document.activeElement);
    if (i < 0) return;
    event.preventDefault();
    const next = radios[(i + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? radios.length - 1 : 1)) % radios.length];
    next.focus();
    next.click();
  }

  const nameErr = fieldError("name");
  const emailErr = fieldError("email");
  const passwordErr = fieldError("password");
  const inputBad = "border-red-500 focus-visible:ring-red-500/30";

  return (
    <div className="min-h-screen flex flex-col bg-card sm:bg-background">
      <SignupHeader />
      <main className="flex flex-1 flex-col items-center gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pt-12 lg:flex-row lg:items-start lg:justify-center lg:gap-12">
        <div className="w-full max-w-[440px] sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:p-8 sm:shadow-[0_24px_50px_-40px_rgba(79,70,229,0.45)]">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-heading sm:text-[1.65rem] sm:leading-tight">{headline}</h1>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{subline}</p>
          {priceNotice ? <div className="mt-4">{priceNotice}</div> : null}

          {adminDemo && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <p className="font-semibold">Admin demo signup</p>
              <label className="mt-2 flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4"
                  checked={skipReferral}
                  onChange={(e) => toggleSkipReferral(e.target.checked)}
                />
                <span>
                  Create without partner referral
                  <span className="block text-xs">
                    Ignores any partner referral saved in this browser, so this account gets no partner discount and earns
                    no partner commission.
                  </span>
                </span>
              </label>
            </div>
          )}

          {trialDays > 0 && (
            <div
              className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border bg-background p-1"
              role="radiogroup"
              aria-label="How do you want to start?"
              onKeyDown={radioKeys}
            >
              {([
                { key: "trial", title: `${trialDays}-day free trial`, sub: "No card needed", on: !subscribing },
                { key: "pay", title: "Pay now", sub: payLabel, on: subscribing },
              ] as const).map((o) => (
                <button
                  key={o.key}
                  type="button"
                  role="radio"
                  aria-checked={o.on}
                  tabIndex={o.on ? 0 : -1}
                  data-sp-cta={o.key === "trial" ? "signup:path_trial" : "signup:path_subscribe"}
                  onClick={() =>
                    o.key === "trial"
                      ? setIntent((prev) => ({ ...prev, path: "trial", interval: null }))
                      : chooseInterval(intent.interval ?? "annual")
                  }
                  className={cn(
                    "relative flex min-h-12 flex-col items-center justify-center rounded-lg px-2 py-2 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    o.on ? "bg-card text-heading shadow-sm ring-[1.5px] ring-accent" : "text-muted hover:text-heading"
                  )}
                >
                  {o.key === "pay" && savingsTag ? (
                    <span className="pointer-events-none absolute -top-3 right-2 whitespace-nowrap rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
                      {savingsTag}
                    </span>
                  ) : null}
                  <span className="text-sm font-bold">{o.title}</span>
                  <span className="max-w-full truncate text-xs text-muted">{o.sub}</span>
                </button>
              ))}
            </div>
          )}

          {subscribing && (
            <div className="mt-4">
              <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Billing" onKeyDown={radioKeys}>
                {(["monthly", "annual"] as const).map((option) => {
                  const q = quotes[option];
                  const total = q ? totalSavingsCents(q) : 0;
                  // Strike-through only ever shows a price this plan really costs: $29/mo, or $288/yr before the
                  // first-year discount. Savings against paying monthly are stated in words, not as a fake list price.
                  const strikeCents = q && q.savingsCents > 0 ? q.regularCents : 0;
                  const firstPeriod = q && q.introInvoices > 0;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={intent.interval === option}
                      tabIndex={intent.interval === option ? 0 : -1}
                      onClick={() => chooseInterval(option)}
                      className={cn(
                        "flex min-h-11 flex-col items-start gap-0.5 rounded-xl border-[1.5px] p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        intent.interval === option ? "border-accent bg-accent/10" : "border-border bg-card hover:border-accent/50"
                      )}
                    >
                      <span className="flex w-full items-baseline justify-between gap-1 text-sm font-bold text-heading">
                        {option === "monthly" ? "Monthly" : "Annual"}
                        {option === "annual" && <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">Best value</span>}
                      </span>
                      {q ? (
                        <>
                          <span className="text-xl font-extrabold tracking-tight text-heading tabular-nums">
                            {strikeCents > 0 && <span className="mr-1 text-sm font-medium text-muted line-through">{formatUsd(strikeCents)}</span>}
                            {formatUsd(option === "monthly" ? q.introChargeCents : q.firstChargeCents)}
                            <span className="text-xs font-medium text-muted">
                              {option === "monthly" ? "/mo" : firstPeriod ? " first year" : "/yr"}
                            </span>
                          </span>
                          <span className="text-xs text-muted">
                            {option === "monthly"
                              ? firstPeriod
                                ? `For ${q.introInvoices} months, then ${formatUsd(q.regularCents)}/mo`
                                : "Billed monthly"
                              : `${firstPeriod ? "Then " : ""}${formatUsd(q.regularCents)}/year (${formatUsd(Math.round(q.regularCents / 12))}/mo)`}
                          </span>
                          {total > 0 && (
                            <span className="mt-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-px text-xs font-bold text-emerald-700">
                              {option === "annual" && total > q.savingsCents ? `Save ${formatUsd(total)} vs monthly` : `Save ${formatUsd(total)}`}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-muted">{option === "monthly" ? "Billed monthly" : "Billed annually"}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedQuote && (
                <p className="mt-3.5 text-center text-[0.95rem] text-heading">
                  <strong className="text-base text-heading">
                    {selectedQuote.interval === "monthly"
                      ? `${formatUsd(selectedQuote.introChargeCents)}/mo`
                      : formatUsd(selectedQuote.firstChargeCents)}
                  </strong>{" "}
                  {selectedQuote.interval === "monthly"
                    ? selectedQuote.introInvoices > 0
                      ? `for ${selectedQuote.introInvoices} months, then ${formatUsd(selectedQuote.regularCents)}/mo.`
                      : "billed monthly."
                    : selectedQuote.introInvoices > 0
                      ? `for your first year, then ${formatUsd(selectedQuote.regularCents)}/year.`
                      : "billed yearly."}
                  <br />
                  <span className="text-[0.8rem] text-muted">Same product as the trial · Cancel anytime</span>
                </p>
              )}
            </div>
          )}

          {oauthAllowed !== false && (
            <div className="mt-5">
              <GoogleSignInButton label="Continue with Google" disabled={busy} allowed={oauthAllowed} tone="dark" />
              <AuthDivider label="or use email" />
            </div>
          )}

          <form className="mt-1 space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="name">Business name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                autoComplete="organization"
                placeholder="Your business name"
                aria-invalid={nameErr ? true : undefined}
                aria-describedby={nameErr ? "name-error portal-line" : "portal-line"}
                className={cn("min-h-11 text-base", nameErr && inputBad)}
              />
              {nameErr && <p id="name-error" className="text-[0.8rem] text-red-600">{nameErr}</p>}
              {editingSlug ? (
                <div className="space-y-1.5">
                  <div className="flex items-center overflow-hidden rounded-lg border border-border bg-card focus-within:ring-2 focus-within:ring-accent/40">
                    <input
                      id="slug"
                      aria-label="Portal address"
                      value={slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
                      }}
                      autoCapitalize="none"
                      autoComplete="off"
                      spellCheck={false}
                      className="min-h-10 min-w-0 flex-1 bg-transparent px-3 text-[0.95rem] text-heading outline-none"
                    />
                    <span className="self-stretch border-l border-border bg-background px-2.5 text-[0.8rem] leading-10 text-muted">
                      .{platformRootDomain}
                    </span>
                  </div>
                  <p className="text-[0.8rem] text-muted">
                    {slugStatus?.ok ? <span className="text-emerald-700">Available. </span> : null}
                    You can change this later in Settings.{" "}
                    <button type="button" className="font-semibold text-accent hover:underline" onClick={() => setEditingSlug(false)}>
                      Done
                    </button>
                  </p>
                </div>
              ) : slugStatus && !slugStatus.ok ? (
                <p id="portal-line" className="text-[0.8rem] text-amber-700" role="status">
                  {slug.trim()}.{platformRootDomain} is taken.{" "}
                  {slugStatus.suggestion ? (
                    <>
                      <button
                        type="button"
                        className="font-semibold text-accent hover:underline"
                        onClick={() => {
                          setSlugTouched(true);
                          setSlug(slugStatus.suggestion!);
                        }}
                      >
                        Use {slugStatus.suggestion}
                      </button>{" "}
                      or{" "}
                    </>
                  ) : null}
                  <button type="button" className="font-semibold text-accent hover:underline" onClick={() => { setSlugTouched(true); setEditingSlug(true); }}>
                    choose another
                  </button>
                </p>
              ) : portalHost ? (
                <div id="portal-line" className="space-y-0.5">
                  <p className="flex flex-wrap items-center gap-x-1.5 text-[0.8rem] text-muted">
                    Your portal: <span className="break-all font-semibold text-heading">{portalHost}</span> ·{" "}
                    <button type="button" className="font-semibold text-accent hover:underline" onClick={() => { setSlugTouched(true); setEditingSlug(true); }}>
                      Change
                    </button>
                  </p>
                  {takenNote ? <p className="text-[0.8rem] text-muted" role="status">{takenNote}</p> : null}
                </div>
              ) : (
                <p id="portal-line" className="text-[0.8rem] text-muted">Your portal address is created from your business name.</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@example.com"
                aria-invalid={emailErr ? true : undefined}
                aria-describedby={emailErr ? "email-error" : undefined}
                className={cn("min-h-11 text-base", emailErr && inputBad)}
              />
              {emailErr && <p id="email-error" className="text-[0.8rem] text-red-600">{emailErr}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  aria-describedby="password-rule"
                  aria-invalid={passwordErr ? true : undefined}
                  className={cn("min-h-11 pr-16 text-base", passwordErr && inputBad)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md px-2.5 py-1.5 text-sm font-semibold text-muted hover:bg-background hover:text-heading"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {passwordErr ? (
                <p className="text-[0.8rem] text-red-600" id="password-rule">{passwordErr}</p>
              ) : (
                <p className={cn("text-[0.8rem]", password.length >= 8 ? "text-emerald-700" : "text-muted")} id="password-rule">
                  {password.length >= 8 ? "✓ " : ""}At least 8 characters
                </p>
              )}
            </div>
            {/* Honeypot: off-screen, hidden from screen readers, skipped by Tab and password managers. */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
              <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
              <input
                id={HONEYPOT_FIELD}
                name={HONEYPOT_FIELD}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore="true"
                data-lpignore="true"
                data-bwignore="true"
                data-form-type="other"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            {turnstileSiteKey ? (
              <TurnstileWidget ref={turnstileRef} siteKey={turnstileSiteKey} action="signup" className="flex justify-center empty:hidden" />
            ) : null}
            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
            <Button
              type="submit"
              variant="accent"
              className="w-full min-h-12 text-base font-bold"
              disabled={busy || signingIn}
              data-sp-cta={subscribing ? "signup:submit_subscribe" : "signup:submit_trial"}
            >
              {signingIn
                ? subscribing
                  ? "Taking you to secure checkout…"
                  : "Opening your portal…"
                : busy
                  ? "Creating your account…"
                  : subscribing
                    ? "Continue to secure payment"
                    : "Start my free trial"}
            </Button>
            {subscribing ? (
              <p className="text-center text-[0.8rem] text-muted">Secure payment by Stripe · Cancel anytime</p>
            ) : (
              <div className="space-y-1.5 text-center text-[0.8rem]">
                <p className="text-muted">
                  <strong className="font-semibold text-heading">{trialDays} days free</strong> · No credit card · Cancel anytime
                </p>
                {offerKind === "intro" && save ? (
                  <p className="text-emerald-700">
                    You can still save {save} by subscribing before your trial ends.{" "}
                    <button
                      type="button"
                      className="font-bold underline underline-offset-2"
                      onClick={() => chooseInterval(intent.interval ?? "annual")}
                      data-sp-cta="signup:path_subscribe_inline"
                    >
                      Subscribe now
                    </button>
                  </p>
                ) : null}
              </div>
            )}
          </form>
          <p className="mt-5 text-center text-xs text-muted">
            By continuing you agree to the{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-heading">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-heading">
              Privacy Policy
            </Link>
            .
          </p>
          <p className="mt-2 text-center text-xs text-muted">
            Questions? Email <span className="select-all font-medium text-heading">hello@shootportal.app</span>
          </p>
        </div>
        {socialProof ? <aside className="w-full max-w-[440px] lg:w-[340px] lg:pt-2">{socialProof}</aside> : null}
      </main>
    </div>
  );
}

/** Sign-up header: the ShootPortal logo and one link (log in by default). No navigation competes with the form. */
export function SignupHeader({
  cta = { text: "Have an account?", linkLabel: "Log in", href: "/login" },
}: {
  cta?: { text: string; linkLabel: string; href: string };
} = {}) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="ShootPortal home" className="inline-flex items-center">
          <Image src={SITE_ICONS.logoMark} alt="ShootPortal" width={140} height={36} className="h-8 w-auto object-contain" priority />
        </Link>
        <p className="text-sm text-muted">
          <span className="hidden sm:inline">{cta.text} </span>
          <Link href={cta.href} className="font-semibold text-accent hover:underline">
            {cta.linkLabel}
          </Link>
        </p>
      </div>
    </header>
  );
}
