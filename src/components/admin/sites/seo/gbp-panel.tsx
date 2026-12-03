"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ExternalLink, MapPinned, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CHECKLIST_ITEMS, WIZARD_STEPS, type ChecklistKey } from "@/lib/google-business-profile/wizard";
import type { GbpView } from "@/lib/google-seo/types";
import { displayUrl, fmtDate, Section, StatusPill } from "@/components/admin/sites/seo/ui";
import { GbpWizard } from "@/components/admin/sites/seo/gbp-wizard";
import { patchProfile, ReviewLinkTools } from "@/components/admin/sites/seo/review-tools";
import { cn } from "@/lib/utils";

/** What ShootPortal itself knows for each checklist item (never claims to see the live profile). */
function shootPortalNote(key: ChecklistKey, gbp: GbpView): { text: string; ok: boolean } | null {
  const p = gbp.prepared;
  switch (key) {
    case "phone":
      return p.phone ? { text: "Ready in ShootPortal", ok: true } : { text: "No phone number in ShootPortal yet", ok: false };
    case "website":
      return p.website ? { text: `Use ${displayUrl(p.website)}`, ok: true } : { text: "Publish your website first", ok: false };
    case "description":
      return { text: gbp.wizard.description !== null ? "Your edited description is saved" : "Suggested description ready", ok: true };
    case "primaryCategory":
      return gbp.wizard.primaryCategory || p.categories.primary ? { text: `Suggested: ${gbp.wizard.primaryCategory || p.categories.primary?.name}`, ok: true } : null;
    case "serviceAreas":
      return p.areas.length ? { text: `${Math.min(20, (gbp.wizard.areaSlugs ?? p.suggestedAreaSlugs).length)} areas prepared`, ok: true } : { text: "No Service Areas on your website yet", ok: false };
    case "logo":
      return p.logoUrl ? { text: "Logo ready to upload", ok: true } : { text: "No logo in ShootPortal yet", ok: false };
    case "photos":
      return p.media.length ? { text: `${p.media.length} public portfolio photos ready`, ok: true } : { text: "No public portfolio photos yet", ok: false };
    case "services":
      return p.services.length ? { text: `${p.services.length} services ready`, ok: true } : null;
    case "verified":
      return gbp.verificationConfirmedAt ? { text: `Confirmed by you ${fmtDate(gbp.verificationConfirmedAt)}`, ok: true } : null;
    default:
      return null;
  }
}

/** Honest manual-setup status: reviewing guide steps is not the same as a linked or verified profile. */
export function manualStateLabel(gbp: GbpView): string {
  if (gbp.profileUrl) return "Profile link saved by you";
  if (gbp.setupConfirmedAt) return "You confirmed setup on Google";
  const n = gbp.wizard.completed.length;
  if (n >= 8) return "Guide reviewed — save your profile link to finish";
  if (n > 0 || gbp.wizard.businessType) return `Guide in progress · step ${gbp.wizard.step + 1} of 8`;
  return "Step-by-step help for creating or optimizing a profile on Google";
}

export function GbpPanel({ gbp, openWizardAt, onWizardOpened, embedded = false }: { gbp: GbpView; openWizardAt?: number | null; onWizardOpened?: () => void; embedded?: boolean }) {
  const router = useRouter();
  const [wizardStep, setWizardStep] = useState<number | null>(null);
  const [checklist, setChecklist] = useState(gbp.wizard.checklist);
  const [editingProfile, setEditingProfile] = useState(false);
  const effectiveWizard = openWizardAt ?? wizardStep;

  const started = gbp.wizard.completed.length > 0 || gbp.wizard.businessType !== null;
  const finished = gbp.wizard.completed.includes("links") || Boolean(gbp.setupConfirmedAt);
  const doneCount = CHECKLIST_ITEMS.filter((c) => checklist[c.key]).length;

  const status = { tone: gbp.profileUrl ? ("good" as const) : started || gbp.setupConfirmedAt ? ("info" as const) : ("muted" as const), label: manualStateLabel(gbp) };

  const toggle = async (key: ChecklistKey) => {
    const next = { ...checklist, [key]: !checklist[key] };
    setChecklist(next);
    const r = await patchProfile({ wizard: { ...gbp.wizard, checklist: next } });
    if (!r.ok) {
      setChecklist(checklist);
      toast.error(r.error ?? "Couldn’t save.");
    }
  };

  const openWizard = (step: number) => setWizardStep(step);
  const closeWizard = () => {
    setWizardStep(null);
    onWizardOpened?.();
    router.refresh();
  };

  return (
    <div className="space-y-5">
      <Section
        id="business-profile"
        title="Google Business Profile"
        description="Help local customers find you on Google Search and Google Maps."
        actions={<StatusPill tone={status.tone}>{status.label}</StatusPill>}
      >
        {!gbp.profileUrl && !started ? (
          <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div className="flex gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent sm:flex">
                <MapPinned className="h-6 w-6" aria-hidden />
              </div>
              <p className="text-sm text-foreground">
                We’ll prepare your business information from ShootPortal and guide you through setting up your free profile on Google — about 15 minutes, plus Google’s own verification.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
              <Button variant="accent" onClick={() => openWizard(0)}>Set up Google Business Profile</Button>
              <Button variant="outline" onClick={() => openWizard(WIZARD_STEPS.length - 1)}>Link an existing profile</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {gbp.profileUrl && !editingProfile ? (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-subtle/50 px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Your profile (linked by you — not checked with Google)</p>
                  <p className="truncate text-sm font-medium text-heading" title={gbp.profileUrl}>{displayUrl(gbp.profileUrl)}</p>
                </div>
                <a href={gbp.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium hover:bg-accent-subtle">
                  View profile <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
                <button type="button" onClick={() => openWizard(WIZARD_STEPS.length - 1)} className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs text-muted hover:text-heading">
                  <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    setEditingProfile(true);
                    const r = await patchProfile({ profileUrl: null });
                    setEditingProfile(false);
                    if (r.ok) {
                      toast.success("Profile link removed");
                      router.refresh();
                    } else toast.error(r.error ?? "Couldn’t remove.");
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs text-muted hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove
                </button>
              </div>
            ) : null}
            <div className="flex flex-wrap gap-2">
              {!finished ? <Button variant="accent" size="sm" onClick={() => openWizard(gbp.wizard.step)}>Continue setup</Button> : null}
              <Button variant="outline" size="sm" onClick={() => openWizard(0)}>{finished ? "Review setup steps" : "Start over from step 1"}</Button>
              {!gbp.profileUrl ? <Button variant="outline" size="sm" onClick={() => openWizard(WIZARD_STEPS.length - 1)}>Save profile link</Button> : null}
              <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium hover:bg-accent-subtle">
                Manage on Google <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        )}
      </Section>

      <Section id="gbp-checklist" title="Profile optimization checklist" description={`${doneCount} of ${CHECKLIST_ITEMS.length} confirmed by you. ShootPortal can’t see your Google profile, so you tick these off.`}>
        <ul className="divide-y divide-border">
          {CHECKLIST_ITEMS.map((c) => {
            const note = shootPortalNote(c.key, gbp);
            const on = Boolean(checklist[c.key]);
            return (
              <li key={c.key} className="flex items-start gap-3 py-2.5">
                <input id={`gbp-check-${c.key}`} type="checkbox" checked={on} onChange={() => void toggle(c.key)} className="mt-0.5 h-4 w-4 shrink-0 rounded border-border" />
                <label htmlFor={`gbp-check-${c.key}`} className="min-w-0 flex-1 cursor-pointer">
                  <span className={cn("block text-sm", on ? "text-muted line-through decoration-muted/50" : "font-medium text-heading")}>{c.label}</span>
                  {!on ? <span className="block text-xs text-muted">{c.hint}</span> : null}
                </label>
                {note ? <span className={cn("hidden shrink-0 text-xs sm:block", note.ok ? "text-emerald-700 surface-dark:text-emerald-400" : "text-amber-700")}>{note.text}</span> : null}
              </li>
            );
          })}
        </ul>
      </Section>

      {!embedded ? (
        <Section id="reviews" title="Collect more reviews" description="Make it easy for clients to share their honest feedback.">
          <ReviewLinkTools reviewUrl={gbp.reviewUrl} businessName={gbp.prepared.name} onSaved={() => router.refresh()} />
        </Section>
      ) : null}

      {effectiveWizard !== null && effectiveWizard !== undefined ? (
        <GbpWizard gbp={gbp} open startStep={effectiveWizard} onClose={closeWizard} onChanged={() => router.refresh()} />
      ) : null}
    </div>
  );
}
