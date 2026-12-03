"use client";

import { useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Check, ExternalLink, Home, MapPin, RotateCcw, Store, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSurfacePortalTarget } from "@/components/brand/brand-provider";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { descriptionWarnings, GBP_DESCRIPTION_MAX, GBP_SERVICE_AREAS_MAX } from "@/lib/google-business-profile/recommendations";
import { GBP_LINKS, WIZARD_STEPS, type BusinessType, type WizardState } from "@/lib/google-business-profile/wizard";
import type { GbpView } from "@/lib/google-seo/types";
import { CopyButton, displayUrl, Notice } from "@/components/admin/sites/seo/ui";
import { patchProfile } from "@/components/admin/sites/seo/review-tools";

function Field({ label, value, note }: { label: string; value: string; note?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border py-2.5 last:border-0">
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className={cn("mt-0.5 break-words text-sm", value ? "font-medium text-heading" : "italic text-muted")}>{value || "Not set in ShootPortal"}</p>
        {note ? <p className="mt-0.5 text-xs text-muted">{note}</p> : null}
      </div>
      {value ? <CopyButton text={value} /> : null}
    </div>
  );
}

const TYPES: { key: BusinessType; title: string; body: string; icon: typeof Home }[] = [
  { key: "service_area", title: "I travel to my clients", body: "Most photographers, videographers and drone pilots. You’ll hide your address on Google and list the areas you serve.", icon: MapPin },
  { key: "hybrid", title: "Both — clients visit me and I travel", body: "You have a staffed studio or office clients visit during set hours, and you also travel to clients.", icon: Store },
  { key: "storefront", title: "Clients come to my location", body: "A staffed studio or office customers visit during your hours.", icon: Home },
];

export function GbpWizard({ gbp, open, startStep, onClose, onChanged }: { gbp: GbpView; open: boolean; startStep: number; onClose: () => void; onChanged: () => void }) {
  const portal = useSurfacePortalTarget();
  const p = gbp.prepared;
  const [state, setState] = useState<WizardState>(() => ({ ...gbp.wizard, step: startStep }));
  const [saving, setSaving] = useState(false);
  const [profileUrl, setProfileUrl] = useState(gbp.profileUrl ?? "");
  const [reviewUrl, setReviewUrl] = useState(gbp.reviewUrl ?? "");
  const [errors, setErrors] = useState<{ profileUrl?: string; reviewUrl?: string }>({});
  const [setupDone, setSetupDone] = useState(Boolean(gbp.setupConfirmedAt));
  const [verifiedDone, setVerifiedDone] = useState(Boolean(gbp.verificationConfirmedAt));

  const description = state.description ?? p.generatedDescription;
  const areaSlugs = state.areaSlugs ?? p.suggestedAreaSlugs;
  const step = WIZARD_STEPS[state.step]!;
  const primary = state.primaryCategory || p.categories.primary?.name || "";
  const secondary = state.secondaryCategories.length || state.primaryCategory ? state.secondaryCategories : p.categories.secondary.map((c) => c.name);
  const warnings = useMemo(() => descriptionWarnings(description), [description]);

  if (!open || !portal) return null;

  const persist = async (next: WizardState, extra: Record<string, unknown> = {}) => {
    setSaving(true);
    const r = await patchProfile({ wizard: next, ...extra });
    setSaving(false);
    if (!r.ok) toast.error(r.error ?? "Couldn’t save your progress.");
    return r.ok;
  };

  const go = async (to: number) => {
    const completed = to > state.step && !state.completed.includes(step.key) ? [...state.completed, step.key] : state.completed;
    const next: WizardState = {
      ...state,
      step: Math.max(0, Math.min(WIZARD_STEPS.length - 1, to)),
      completed,
      primaryCategory: primary,
      secondaryCategories: secondary,
    };
    setState(next);
    await persist(next, step.key === "google" ? { setupConfirmed: setupDone, verificationConfirmed: verifiedDone } : {});
  };

  const finish = async () => {
    setErrors({});
    const r = await patchProfile({
      profileUrl: profileUrl.trim() || null,
      reviewUrl: reviewUrl.trim() || null,
      setupConfirmed: setupDone,
      verificationConfirmed: verifiedDone,
      wizard: { ...state, completed: [...new Set([...state.completed, "links"])], primaryCategory: primary, secondaryCategories: secondary },
    });
    if (!r.ok) {
      if (r.field === "profileUrl" || r.field === "reviewUrl") setErrors({ [r.field]: r.error });
      else toast.error(r.error ?? "Couldn’t save.");
      return;
    }
    toast.success("Business Profile details saved");
    onChanged();
    onClose();
  };

  const copyAll = [
    `Business name: ${p.name}`,
    primary ? `Primary category: ${primary}` : "",
    secondary.length ? `Additional categories: ${secondary.join(", ")}` : "",
    p.phone ? `Phone: ${p.phone}` : "",
    p.website ? `Website: ${p.website}/` : "",
    state.businessType !== "service_area" && p.address ? `Address: ${[p.address.line1, p.address.line2, p.address.city, p.address.state, p.address.postalCode].filter(Boolean).join(", ")}` : "",
    `Description: ${description}`,
    areaSlugs.length ? `Service areas: ${areaSlugs.map((s) => p.areas.find((a) => a.slug === s)).filter(Boolean).map((a) => `${a!.city}, ${a!.stateAbbr}`).join("; ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const content = (() => {
    switch (step.key) {
      case "eligibility":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted">Google Business Profiles are for businesses that meet customers in person — at your location or theirs. How do you work with clients?</p>
            <div className="grid gap-2">
              {TYPES.map((t) => {
                const active = state.businessType === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setState({ ...state, businessType: t.key })}
                    aria-pressed={active}
                    className={cn("flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors", active ? "border-accent bg-accent-subtle ring-1 ring-accent/30" : "border-border hover:bg-subtle")}
                  >
                    <t.icon className={cn("mt-0.5 h-5 w-5 shrink-0", active ? "text-accent" : "text-muted")} aria-hidden />
                    <span>
                      <span className="block text-sm font-semibold text-heading">{t.title}</span>
                      <span className="mt-0.5 block text-sm text-muted">{t.body}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-lg bg-subtle p-3 text-xs text-muted">
              <p className="font-semibold text-heading">Google’s rules, in short</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>Working from home? Choose “I travel to my clients” and hide your address — don’t list a home address customers can’t visit.</li>
                <li>No virtual offices, PO boxes, or separate profiles for each city you serve.</li>
                <li>One profile per business. If one already exists, claim it instead of creating another.</li>
                <li>Online-only businesses aren’t eligible.</li>
              </ul>
              <a href={GBP_LINKS.guidelines} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block font-medium text-accent hover:underline">Read Google’s guidelines</a>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={state.hasExistingProfile === true} onChange={(e) => setState({ ...state, hasExistingProfile: e.target.checked })} className="h-4 w-4 rounded border-border" />
              I already have a Google Business Profile
            </label>
          </div>
        );
      case "info":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted">Enter these in Google exactly as shown. They come from your ShootPortal settings.</p>
            <div className="rounded-xl border border-border px-4">
              <Field label="Business name" value={p.name} note="Your real-world business name — no extra keywords or city names." />
              <Field label="Phone" value={p.phone} />
              <Field label="Website" value={p.website ? `${p.website}/` : ""} note={p.website ? "Your current website address." : "Publish your Business Website to get an address for Google."} />
              {state.businessType === "service_area" ? (
                <div className="py-2.5 text-xs text-muted">
                  <p className="text-xs text-muted">Address</p>
                  <p className="mt-0.5">Google may ask for your address to verify you, but as a service-area business you’ll choose not to show it publicly.</p>
                </div>
              ) : (
                <Field
                  label="Address customers visit"
                  value={p.address ? [p.address.line1, p.address.line2, `${p.address.city}, ${p.address.state} ${p.address.postalCode}`].filter((x) => x.trim()).join(", ") : ""}
                  note="Only enter a staffed location customers can visit during your hours."
                />
              )}
              <Field label="Business hours" value="" note="ShootPortal doesn’t store public business hours — add the hours you answer calls or take bookings." />
            </div>
            <div className="flex justify-end">
              <CopyButton text={copyAll} label="Copy all business info" copiedLabel="Business info copied" />
            </div>
          </div>
        );
      case "categories":
        return (
          <div className="space-y-4">
            <Notice tone="muted">Suggested from your services. Google’s category list changes and varies by country — choose the closest match in Google’s own picker.</Notice>
            <div>
              <p className="text-sm font-semibold text-heading">Primary category</p>
              <p className="text-xs text-muted">Your main service — the one most clients hire you for.</p>
              <div className="mt-2 flex items-center gap-2">
                <Input value={primary} onChange={(e) => setState({ ...state, primaryCategory: e.target.value })} placeholder="e.g. Photographer" maxLength={80} />
                <CopyButton text={primary} />
              </div>
              {p.categories.primary ? <p className="mt-1 text-xs text-muted">Why: {p.categories.primary.why}</p> : null}
            </div>
            <div>
              <p className="text-sm font-semibold text-heading">Additional categories</p>
              <p className="text-xs text-muted">Only add ones for services you genuinely offer.</p>
              <div className="mt-2 space-y-1.5">
                {p.categories.secondary.length === 0 ? <p className="text-sm text-muted">No additional categories suggested — that’s fine.</p> : null}
                {p.categories.secondary.map((c) => {
                  const on = secondary.includes(c.name);
                  return (
                    <label key={c.name} className="flex items-start gap-2.5 rounded-lg border border-border px-3 py-2">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-4 w-4 rounded border-border"
                        checked={on}
                        onChange={() => setState({ ...state, primaryCategory: primary, secondaryCategories: on ? secondary.filter((x) => x !== c.name) : [...secondary, c.name] })}
                      />
                      <span className="text-sm">
                        <span className="font-medium text-heading">{c.name}</span>
                        <span className="block text-xs text-muted">{c.why}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {secondary.length ? (
                <div className="mt-2 flex justify-end">
                  <CopyButton text={secondary.join(", ")} label="Copy additional categories" />
                </div>
              ) : null}
            </div>
          </div>
        );
      case "description":
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted">Written from your real services and service areas. Edit it to sound like you — Google allows up to 750 characters, no links or promotions.</p>
            <Textarea rows={7} value={description} maxLength={1000} onChange={(e) => setState({ ...state, description: e.target.value })} aria-describedby="gbp-desc-count" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span id="gbp-desc-count" className={cn("text-xs tabular-nums", description.length > GBP_DESCRIPTION_MAX ? "font-semibold text-red-600" : "text-muted")}>
                {description.length} / {GBP_DESCRIPTION_MAX}
              </span>
              <div className="flex gap-2">
                {state.description !== null ? (
                  <Button size="sm" variant="ghost" onClick={() => setState({ ...state, description: null })}>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Restore suggestion
                  </Button>
                ) : null}
                <CopyButton text={description} label="Copy description" />
              </div>
            </div>
            {warnings.length ? (
              <ul className="space-y-1 text-xs text-amber-700">
                {warnings.map((w) => (
                  <li key={w}>• {w}</li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      case "areas": {
        const selected = new Set(areaSlugs);
        const toggle = (slug: string) => {
          const next = new Set(selected);
          if (next.has(slug)) next.delete(slug);
          else if (next.size < GBP_SERVICE_AREAS_MAX) next.add(slug);
          else return toast.message(`Google allows up to ${GBP_SERVICE_AREAS_MAX} service areas.`);
          setState({ ...state, areaSlugs: p.areas.map((a) => a.slug).filter((s) => next.has(s)) });
        };
        const list = p.areas.filter((a) => selected.has(a.slug)).map((a) => `${a.city}, ${a.stateAbbr}`);
        return (
          <div className="space-y-3">
            <p className="text-sm text-muted">
              Google allows up to {GBP_SERVICE_AREAS_MAX} service areas, generally within about 2 hours of where you’re based. These are separate from your website’s Service Area pages — your website keeps all of them.
            </p>
            {p.areas.length === 0 ? (
              <Notice tone="muted">You haven’t added Service Areas to your website yet. In Google, type the cities or counties you serve.</Notice>
            ) : (
              <>
                <p className="text-xs text-muted">
                  Pre-selected by {p.areaBasis}. {selected.size} of {GBP_SERVICE_AREAS_MAX} selected.
                </p>
                <div className="grid max-h-64 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                  {p.areas.map((a) => (
                    <label key={a.slug} className={cn("flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm", selected.has(a.slug) ? "border-accent/40 bg-accent-subtle" : "border-border")}>
                      <span className="flex items-center gap-2">
                        <input type="checkbox" className="h-4 w-4 rounded border-border" checked={selected.has(a.slug)} onChange={() => toggle(a.slug)} />
                        {a.city}, {a.stateAbbr}
                      </span>
                      {a.localProjects ? <span className="text-xs text-muted">{a.localProjects} local</span> : null}
                    </label>
                  ))}
                </div>
                <div className="flex justify-end">
                  <CopyButton text={list.join("\n")} label="Copy service areas" disabled={!list.length} />
                </div>
              </>
            )}
          </div>
        );
      }
      case "media":
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted">Profiles with real photos look more trustworthy. Upload these in Google’s Photos section — only your public portfolio is shown here.</p>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
              <div className="flex min-w-0 items-center gap-3">
                {p.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logoUrl} alt="" className="h-10 w-10 rounded object-contain" />
                ) : null}
                <p className="text-sm font-medium text-heading">{p.logoUrl ? "Your logo" : "No logo uploaded in ShootPortal"}</p>
              </div>
              {p.logoUrl ? (
                <a href={p.logoUrl} target="_blank" rel="noopener noreferrer" download className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent-subtle">
                  Open <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
            {p.media.length ? (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {p.media.map((m) => (
                  <a key={m.imageUrl} href={m.imageUrl} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden rounded-lg border border-border bg-subtle" title={`Open ${m.title}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.imageUrl} alt={m.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
                  </a>
                ))}
              </div>
            ) : (
              <Notice tone="muted">No public portfolio projects yet — publish a few delivered projects to your website’s portfolio to have photos ready.</Notice>
            )}
            {p.services.length ? (
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-heading">Services to list on Google</p>
                  <CopyButton text={p.services.map((s) => `${s.name}${s.priceLabel ? ` — ${s.priceLabel}` : ""}${s.description ? `\n${s.description}` : ""}`).join("\n\n")} label="Copy services" />
                </div>
                <ul className="mt-2 divide-y divide-border rounded-lg border border-border">
                  {p.services.map((s) => (
                    <li key={s.name} className="px-3 py-2 text-sm">
                      <span className="font-medium text-heading">{s.name}</span>
                      {s.priceLabel ? <span className="ml-2 text-xs text-muted">{s.priceLabel}</span> : null}
                    </li>
                  ))}
                </ul>
                <p className="mt-1 text-xs text-muted">Prices are only shown where your website already shows them.</p>
              </div>
            ) : null}
          </div>
        );
      case "google":
        return (
          <div className="space-y-4">
            <ol className="space-y-2 text-sm">
              {[
                "Sign in to the Google account you want to manage the profile with.",
                state.hasExistingProfile ? "Open your existing profile (or search for your business and claim it)." : "Create your profile — if Google finds an existing one, claim it instead.",
                "Enter your business info, categories and description from the earlier steps.",
                state.businessType === "service_area" ? "Choose that you serve customers at their locations, hide your address, and add your service areas." : "Add your address and, if you also travel, your service areas.",
                "Add your logo, a cover photo and a few portfolio photos.",
                "Complete Google’s verification. Google chooses the method (for example a video, phone or email) and may ask for more information.",
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-xs font-semibold text-accent">{i + 1}</span>
                  <span className="pt-0.5 text-foreground">{t}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-2">
              <a href={state.hasExistingProfile ? GBP_LINKS.manage : GBP_LINKS.create} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground hover:bg-accent-hover">
                {state.hasExistingProfile ? "Open Google Business Profile" : "Create profile on Google"} <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <a href={GBP_LINKS.verify} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium hover:bg-accent-subtle">
                About verification <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
            <div className="space-y-2 rounded-lg border border-border p-3">
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border" checked={setupDone} onChange={(e) => setSetupDone(e.target.checked)} />
                <span>I’ve finished setting up my profile on Google</span>
              </label>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border" checked={verifiedDone} onChange={(e) => setVerifiedDone(e.target.checked)} />
                <span>Google has verified my profile</span>
              </label>
              <p className="text-xs text-muted">ShootPortal can’t see your Google profile — these are shown as “confirmed by you”.</p>
            </div>
          </div>
        );
      case "links":
        return (
          <div className="space-y-4">
            <div>
              <label htmlFor="wiz-profile" className="text-sm font-semibold text-heading">Your Google Business Profile or Maps link</label>
              <p className="text-xs text-muted">Search for your business on Google Maps, click Share, and copy the link.</p>
              <Input id="wiz-profile" className="mt-2" value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} placeholder="https://maps.app.goo.gl/…" inputMode="url" aria-invalid={Boolean(errors.profileUrl)} />
              {errors.profileUrl ? <p className="mt-1 text-sm text-red-600">{errors.profileUrl}</p> : null}
            </div>
            <div>
              <label htmlFor="wiz-review" className="text-sm font-semibold text-heading">Your Google review link</label>
              <p className="text-xs text-muted">On a computer, open your profile on Google → Read reviews → Get more reviews → copy the link.</p>
              <Input id="wiz-review" className="mt-2" value={reviewUrl} onChange={(e) => setReviewUrl(e.target.value)} placeholder="https://g.page/r/…/review" inputMode="url" aria-invalid={Boolean(errors.reviewUrl)} />
              {errors.reviewUrl ? <p className="mt-1 text-sm text-red-600">{errors.reviewUrl}</p> : null}
            </div>
            <p className="text-xs text-muted">Saving a link doesn’t confirm ownership or Google verification — it just keeps it handy here. Both are optional.</p>
          </div>
        );
    }
  })();

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 safe-area-x sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="gbp-wizard-title">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-card shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted">
              Google Business Profile · Step {state.step + 1} of {WIZARD_STEPS.length}
            </p>
            <h2 id="gbp-wizard-title" className="text-lg font-semibold text-heading">{step.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-subtle hover:text-heading" aria-label="Close (progress is saved)">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Setup steps" className="flex gap-1 overflow-x-auto border-b border-border px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {WIZARD_STEPS.map((s, i) => {
            const done = state.completed.includes(s.key);
            const current = i === state.step;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => void go(i)}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  current ? "bg-accent text-accent-foreground" : done ? "bg-accent-subtle text-accent" : "text-muted hover:bg-subtle"
                )}
              >
                {done && !current ? <Check className="h-3 w-3" aria-hidden /> : <span className="tabular-nums">{i + 1}</span>}
                {s.title}
              </button>
            );
          })}
        </nav>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{content}</div>
        <div className="flex items-center justify-between gap-2 border-t border-border px-5 py-3 safe-area-bottom">
          <Button variant="ghost" disabled={state.step === 0 || saving} onClick={() => void go(state.step - 1)}>
            Back
          </Button>
          <div className="flex items-center gap-2">
            {saving ? <span className="text-xs text-muted">Saving…</span> : null}
            {state.step < WIZARD_STEPS.length - 1 ? (
              <Button variant="accent" disabled={saving || (step.key === "eligibility" && !state.businessType)} onClick={() => void go(state.step + 1)}>
                Continue
              </Button>
            ) : (
              <Button variant="accent" disabled={saving} onClick={() => void finish()}>
                Save and finish
              </Button>
            )}
          </div>
        </div>
        {p.website ? <p className="sr-only">Website {displayUrl(p.website)}</p> : null}
      </div>
    </div>,
    portal
  );
}
