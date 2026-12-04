"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SignupHeader } from "@/components/auth/signup-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { suggestSlugFromName } from "@/lib/signup-validation";

export function FinishSetupForm({
  platformRootDomain,
  defaultOwnerName,
  email,
}: {
  platformRootDomain: string;
  defaultOwnerName: string;
  email: string;
}) {
  const [name, setName] = useState("");
  // Google already gave us the owner's name; it's sent along without asking again.
  const ownerName = defaultOwnerName;
  const [editingSlug, setEditingSlug] = useState(false);
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [slugStatus, setSlugStatus] = useState<{
    ok: boolean;
    error?: string;
    suggestion?: string;
    preview?: string | null;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slugTouched) {
      setSlug(suggestSlugFromName(name));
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
          setSlugStatus(data);
        } catch {
          setSlugStatus(null);
        }
      })();
    }, 300);
    return () => window.clearTimeout(t);
  }, [slug, name]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/finish-setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, slug, ownerName }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        code?: string;
        requestId?: string;
        suggestion?: string;
        redirect?: string;
        portalUrl?: string;
      };
      if (!res.ok) {
        if (data.suggestion) {
          setSlug(data.suggestion);
          setSlugTouched(true);
        }
        if (data.code === "is_partner" && data.redirect) {
          window.location.assign(data.redirect);
          return;
        }
        throw new Error(data.message || data.error || "Could not finish setup");
      }
      const dest = data.redirect || data.portalUrl || "/onboarding";
      window.location.assign(dest);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not finish setup");
      setBusy(false);
    }
  }

  const portalHost = slug.trim()
    ? (slugStatus?.ok && slugStatus.preview) || `${slug.trim().toLowerCase()}.${platformRootDomain}`
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-card sm:bg-background">
      <SignupHeader />
      <main className="flex flex-1 justify-center px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
        <div className="w-full max-w-[440px] sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:p-8 sm:shadow-[0_24px_50px_-40px_rgba(79,70,229,0.45)]">
          <h1 className="text-2xl font-bold tracking-tight text-heading">One last thing</h1>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
            Signed in as {email}. What&apos;s your business called?
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Business name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                maxLength={120}
                autoComplete="organization"
                placeholder="Coastal Light Media"
                className="min-h-11 text-base"
              />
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
              ) : portalHost ? (
                <p className="flex flex-wrap items-center gap-x-1.5 text-[0.8rem] text-muted">
                  Your portal: <span className="break-all font-semibold text-heading">{portalHost}</span> ·{" "}
                  <button
                    type="button"
                    className="font-semibold text-accent hover:underline"
                    onClick={() => {
                      setSlugTouched(true);
                      setEditingSlug(true);
                    }}
                  >
                    Change
                  </button>
                </p>
              ) : (
                <p className="text-[0.8rem] text-muted">Your portal address is created from your business name.</p>
              )}
              {slugStatus && !slugStatus.ok && (
                <p className="text-[0.8rem] text-red-600">
                  {slugStatus.error}
                  {slugStatus.suggestion ? (
                    <>
                      {" "}
                      <button
                        type="button"
                        className="font-semibold text-accent hover:underline"
                        onClick={() => {
                          setSlugTouched(true);
                          setSlug(slugStatus.suggestion!);
                        }}
                      >
                        Use {slugStatus.suggestion}
                      </button>
                    </>
                  ) : null}
                </p>
              )}
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button type="submit" variant="accent" className="w-full min-h-12 text-base font-bold" disabled={busy}>
              {busy ? "Setting up your portal…" : "Continue"}
            </Button>

            <p className="text-center text-sm text-muted">
              Prefer email and password?{" "}
              <Link href="/signup" className="text-accent hover:underline">
                Sign up with email
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
