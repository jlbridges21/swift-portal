"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MIN = 8;

export function PartnerInviteAcceptForm({
  token,
  email,
  hasExistingLogin,
}: {
  token: string;
  email: string;
  /** Email already belongs to a ShootPortal login — link it, don't ask for a new password. */
  hasExistingLogin: boolean;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function accept(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!hasExistingLogin) {
      if (password.length < MIN) return setError(`Use at least ${MIN} characters.`);
      if (password !== confirm) return setError("Those passwords don't match.");
    }
    setLoading(true);
    try {
      const res = await fetch("/api/partner-invite/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password: hasExistingLogin ? "" : password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; mode?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");

      if (data.mode === "existing_login") {
        router.push(`/login?redirect=/partner/dashboard&email=${encodeURIComponent(email)}`);
        return;
      }

      const { error: signInError } = await createClient().auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        // Account is ready; the sign-in hiccup shouldn't block them.
        router.push(`/login?redirect=/partner/dashboard&email=${encodeURIComponent(email)}`);
        return;
      }
      router.replace("/partner/dashboard?welcome=1");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  if (hasExistingLogin) {
    return (
      <form onSubmit={accept} className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Accept your invitation</h2>
          <p className="mt-2 text-sm text-slate-600">
            <strong className="text-slate-900">{email}</strong> already has a ShootPortal login.
            Accept, then sign in with your usual password to open your partner dashboard.
          </p>
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="flex min-h-12 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Accepting…" : "Accept & sign in"}
        </button>
      </form>
    );
  }

  const strong = password.length >= MIN;

  return (
    <form onSubmit={accept} className="space-y-5" noValidate>
      <div>
        <h2 className="text-xl font-bold text-slate-900">Create your partner account</h2>
        <p className="mt-1 text-sm text-slate-600">
          You&apos;ll use this email and password to sign in at shootportal.app.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="partner-email">Email</Label>
        <Input
          id="partner-email"
          type="email"
          value={email}
          readOnly
          autoComplete="username"
          className="min-h-11 bg-slate-50 text-slate-700"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="partner-password">Create a password</Label>
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
        <Input
          id="partner-password"
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          minLength={MIN}
          required
          autoFocus
          className="min-h-11"
        />
        <p className={`text-xs ${strong ? "text-emerald-700" : "text-slate-500"}`}>
          {strong ? "✓ " : ""}At least {MIN} characters
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="partner-confirm">Confirm password</Label>
        <Input
          id="partner-confirm"
          type={show ? "text" : "password"}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
          required
          className="min-h-11"
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {loading ? "Setting up your dashboard…" : "Create account & open dashboard"}
      </button>
      <p className="text-center text-xs text-slate-500">
        Partner accounts only see the partner dashboard. They don&apos;t include a ShootPortal
        business subscription.
      </p>
    </form>
  );
}
