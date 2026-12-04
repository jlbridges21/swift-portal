"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPlanPrice, type PlanRow } from "@/lib/plan-catalog";
import { suggestSlugFromName } from "@/lib/signup-validation";
import { ConsoleSection } from "@/components/platform/console/page-header";

type PartnerOption = {
  id: string;
  brand_name: string;
  referral_code: string;
  email: string;
};

type Availability = { ok: boolean; error?: string; suggestion?: string; preview?: string | null };

const SELECT_CLASS = "mt-1 flex h-11 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewBusinessForm({ plans, partners }: { plans: PlanRow[]; partners: PartnerOption[] }) {
  const router = useRouter();
  const defaultPlan = plans.find((p) => p.key === "studio")?.key ?? plans[0]?.key ?? "studio";

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [checking, setChecking] = useState(false);
  const [plan, setPlan] = useState(defaultPlan);
  const [email, setEmail] = useState("");
  const [emailBlurred, setEmailBlurred] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    portalUrl: string;
    adminEmail: string;
    stagesNote: string;
    businessId?: string;
    inviteSent?: boolean;
    inviteError?: string | null;
    attachedExisting?: boolean;
  } | null>(null);

  const selectedPlan = plans.find((p) => p.key === plan) ?? null;
  const planAllowsDomain = selectedPlan?.entitlements?.custom_domain === true;
  const emailInvalid = email.trim() !== "" && !EMAIL_RE.test(email.trim());

  // Fill the address from the name until the person edits it themselves.
  useEffect(() => {
    if (!slugTouched) setSlug(suggestSlugFromName(name));
  }, [name, slugTouched]);

  useEffect(() => {
    if (!slug.trim()) {
      setAvailability(null);
      return;
    }
    setChecking(true);
    const t = window.setTimeout(() => {
      void (async () => {
        try {
          const res = await fetch(`/api/signup/availability?slug=${encodeURIComponent(slug)}&name=${encodeURIComponent(name)}`);
          setAvailability((await res.json()) as Availability);
        } catch {
          setAvailability(null);
        } finally {
          setChecking(false);
        }
      })();
    }, 300);
    return () => window.clearTimeout(t);
  }, [slug, name]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (emailInvalid) {
      setEmailBlurred(true);
      return;
    }
    setBusy(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const referredByPartnerId = String(form.get("referredByPartnerId") || "").trim() || null;
    try {
      const res = await fetch("/api/platform/businesses", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          customDomain: planAllowsDomain ? form.get("customDomain") || null : null,
          plan: plan || defaultPlan,
          adminEmail: email.trim(),
          adminName: form.get("adminName") || undefined,
          referredByPartnerId,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        portalUrl?: string;
        adminEmail?: string;
        stagesNote?: string;
        businessId?: string;
        inviteSent?: boolean;
        inviteError?: string | null;
        attachedExisting?: boolean;
      };
      if (!res.ok) throw new Error(data.error || "Couldn't create the business.");
      setResult({
        portalUrl: data.portalUrl || "",
        adminEmail: data.adminEmail || "",
        stagesNote: data.stagesNote || "",
        businessId: data.businessId,
        inviteSent: data.inviteSent,
        inviteError: data.inviteError,
        attachedExisting: data.attachedExisting,
      });
      if (data.businessId) router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't create the business.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <ConsoleSection title="Business created">
        <div className="space-y-3 text-sm">
          {result.attachedExisting ? (
            <p className="rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-sky-950">
              {result.adminEmail} already had an account, so it was added as this business&apos;s admin
              {result.inviteSent ? ". They can sign in now." : ", but the email didn't send. Use Resend invite on the business page."}
            </p>
          ) : null}
          {!result.attachedExisting && result.inviteSent === false ? (
            <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-950">
              The business was created, but the invite email didn&apos;t send. Resend it from the business page.
              {result.inviteError ? ` (${result.inviteError})` : ""}
            </p>
          ) : null}
          <p>
            Their portal:{" "}
            <a className="break-all font-medium text-accent underline" href={result.portalUrl} target="_blank" rel="noreferrer">
              {result.portalUrl}
            </a>
          </p>
          <p>Admin invite sent to {result.adminEmail}.</p>
          {result.stagesNote ? <p className="text-muted">{result.stagesNote}</p> : null}
          <div className="flex flex-wrap gap-2 pt-1">
            {result.businessId ? (
              <Link href={`/platform/businesses/${result.businessId}`} className={buttonVariants({ variant: "accent" })}>
                Open business
              </Link>
            ) : null}
            <Link href="/platform/businesses" className={buttonVariants({ variant: "outline" })}>
              Back to businesses
            </Link>
          </div>
        </div>
      </ConsoleSection>
    );
  }

  const slugOk = availability?.ok === true;
  const slugMessage = checking
    ? null
    : availability
      ? availability.ok
        ? `${availability.preview ?? `${slug}.shootportal.app`} is available`
        : `${availability.error ?? "Not available."}${availability.suggestion ? ` Try ${availability.suggestion}.` : ""}`
      : null;

  return (
    <ConsoleSection>
      <form className="space-y-5" onSubmit={onSubmit} noValidate={false}>
        {error ? (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        ) : null}

        <div>
          <Label htmlFor="name">Business name</Label>
          <Input id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Acme Media" className="mt-1" autoComplete="off" />
        </div>

        <div>
          <Label htmlFor="slug">ShootPortal address</Label>
          <div className="mt-1 flex items-center rounded-lg border border-border bg-card focus-within:ring-2 focus-within:ring-accent/40">
            <input
              id="slug"
              name="slug"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value.toLowerCase());
              }}
              placeholder="acme-media"
              autoComplete="off"
              spellCheck={false}
              aria-describedby="slug-status"
              className="h-11 min-w-0 flex-1 rounded-l-lg bg-transparent px-3 text-sm text-heading focus:outline-none"
            />
            <span className="shrink-0 pr-3 text-sm text-muted">.shootportal.app</span>
          </div>
          <p id="slug-status" aria-live="polite" className="mt-1 flex min-h-5 items-center gap-1 text-xs">
            {checking ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-muted" aria-hidden />
                <span className="text-muted">Checking…</span>
              </>
            ) : slugMessage ? (
              <>
                {slugOk ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <XCircle className="h-3.5 w-3.5 text-red-600" aria-hidden />}
                <span className={slugOk ? "text-emerald-700" : "text-red-700"}>{slugMessage}</span>
                {!slugOk && availability?.suggestion ? (
                  <button
                    type="button"
                    className="ml-1 font-medium text-accent hover:underline"
                    onClick={() => {
                      setSlugTouched(true);
                      setSlug(availability.suggestion!);
                    }}
                  >
                    Use it
                  </button>
                ) : null}
              </>
            ) : null}
          </p>
        </div>

        <div>
          <Label htmlFor="plan">Plan</Label>
          <select id="plan" name="plan" required value={plan} onChange={(e) => setPlan(e.target.value)} className={SELECT_CLASS}>
            {plans.map((p) => (
              <option key={p.id} value={p.key}>
                {p.name} · {formatPlanPrice(p.price_monthly_cents)}/mo
              </option>
            ))}
          </select>
        </div>

        {planAllowsDomain ? (
          <div>
            <Label htmlFor="customDomain">Custom domain (optional)</Label>
            <Input id="customDomain" name="customDomain" placeholder="portal.example.com" className="mt-1" autoComplete="off" />
            <p className="mt-1 text-xs text-muted">You can also add it later from the business&apos;s Domain tab.</p>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="adminEmail">Admin email</Label>
            <Input
              id="adminEmail"
              name="adminEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailBlurred(true)}
              aria-invalid={emailBlurred && emailInvalid}
              aria-describedby="email-hint"
              className="mt-1"
              autoComplete="off"
            />
            <p id="email-hint" className={`mt-1 text-xs ${emailBlurred && emailInvalid ? "text-red-700" : "text-muted"}`}>
              {emailBlurred && emailInvalid ? "Enter a valid email address." : "We'll email them an invite to sign in."}
            </p>
          </div>
          <div>
            <Label htmlFor="adminName">Admin name (optional)</Label>
            <Input id="adminName" name="adminName" className="mt-1" autoComplete="off" />
          </div>
        </div>

        <div>
          <Label htmlFor="referredByPartnerId">Referred by a partner (optional)</Label>
          <select id="referredByPartnerId" name="referredByPartnerId" defaultValue="" className={SELECT_CLASS}>
            <option value="">No partner</option>
            {partners.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand_name} ({p.referral_code})
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted">For referrals that happened outside ShootPortal. This can&apos;t be changed later.</p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="submit" variant="accent" disabled={busy || plans.length === 0 || (availability != null && !availability.ok) || emailInvalid}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {busy ? "Creating…" : "Create business"}
          </Button>
          <Link href="/platform/businesses" className={buttonVariants({ variant: "outline" })}>
            Cancel
          </Link>
        </div>
      </form>
    </ConsoleSection>
  );
}
