"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";
import { consoleDateTime } from "@/lib/platform-time";
import {
  ROLLOUT_STATUS_LABEL,
  effectivePhase,
  type RolloutConfig,
  type RolloutStatus,
} from "@/lib/ui-rollout";
import type { RolloutAnalytics, RolloutConfigState } from "@/lib/ui-rollout-server";

type ActionBody = { action: "activate" | "new_only" | "rollback" | "resume_optional" | "reset_classic" };

const PHASE_STYLE: Record<RolloutStatus, string> = {
  classic_only: "bg-slate-100 text-slate-700 ring-slate-200",
  optional: "bg-blue-50 text-blue-700 ring-blue-200",
  new_default: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  classic_rollback: "bg-amber-50 text-amber-800 ring-amber-200",
};

const PHASE_HELP: Record<RolloutStatus, string> = {
  classic_only:
    "Customers use Classic and see no announcement. Super-admins can preview New from the account menu while impersonating.",
  optional:
    "New is the default for every business user, including new sign-ups. Anyone can switch to Classic (and back) from the account menu; their choice is saved per user. No end date.",
  new_default:
    "Everyone uses New. The user-facing switch to Classic is hidden. Classic stays in the code for rollback.",
  classic_rollback: "Emergency rollback: everyone uses Classic, with no banners or switcher.",
};

const CONFIRM: Record<ActionBody["action"], { title: string; body: string; label: string; destructive?: boolean }> = {
  activate: {
    title: "Make New the default?",
    body: "Every business user moves to the New interface and can switch to Classic anytime from the account menu. There is no end date.",
    label: "Make New the default",
  },
  new_only: {
    title: "Switch everyone to New only?",
    body: "Classic preferences are overridden immediately and the user-facing switch to Classic disappears.",
    label: "Switch to New only",
  },
  rollback: {
    title: "Roll everyone back to Classic?",
    body: "All business users get the Classic interface on their next page load. Their saved preferences are kept for later.",
    label: "Roll back to Classic",
    destructive: true,
  },
  resume_optional: {
    title: "Make New the default with Classic available?",
    body: "Users get their saved choice again (New unless they picked Classic) and can switch from the account menu.",
    label: "Restore",
  },
  reset_classic: {
    title: "Reset to Classic Only?",
    body: "Customers see Classic with no banners until you make New the default again. Saved user choices are kept.",
    label: "Reset",
    destructive: true,
  },
};

/** One switch for the four states, in the order an owner moves through them. */
const STATES: RolloutStatus[] = ["classic_only", "optional", "new_default", "classic_rollback"];

/** Which API action moves from the current state to the chosen one. */
function actionFor(from: RolloutStatus, to: RolloutStatus): ActionBody["action"] | null {
  if (from === to) return null;
  if (to === "classic_only") return "reset_classic";
  if (to === "optional") return from === "classic_only" ? "activate" : "resume_optional";
  if (to === "new_default") return "new_only";
  return "rollback";
}

export function PlatformUiRollout({
  initialConfig,
  analytics,
  nowIso,
}: {
  initialConfig: RolloutConfigState;
  analytics: RolloutAnalytics | null;
  nowIso: string;
}) {
  const router = useRouter();
  const [config, setConfig] = useState<RolloutConfig>(initialConfig);
  const [pending, setPending] = useState<ActionBody | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nowMs = Date.parse(nowIso);
  const phase = effectivePhase(config, new Date(nowMs));

  async function run(body: ActionBody) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/platform/ui-rollout", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || "Could not update the rollout.");
      setConfig({ status: data.config.status, activatedAt: data.config.activatedAt, transitionAt: data.config.transitionAt });
      setPending(null);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (initialConfig.setupRequired) {
    return (
      <Card>
        <CardContent className="flex gap-3 p-5 text-sm">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden />
          <div>
            <p className="font-semibold text-heading">Setup required</p>
            <p className="mt-1 text-muted">
              Run <code className="rounded bg-subtle px-1">supabase/migration-v121-ui-rollout.sql</code> in the Supabase SQL
              editor. Until then every customer stays on Classic.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const confirm = pending ? CONFIRM[pending.action] : null;
  const confirmBody = confirm?.body;

  return (
    <div className="space-y-6">
      {error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <Card>
        <CardContent className="space-y-5 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Current status</p>
            <span className={cn("mt-1.5 inline-flex rounded-full px-3 py-1 text-sm font-semibold ring-1", PHASE_STYLE[phase])}>
              {ROLLOUT_STATUS_LABEL[phase]}
            </span>
            <p className="mt-2 max-w-xl text-sm text-muted">{PHASE_HELP[phase]}</p>
          </div>

          {config.activatedAt && phase !== "classic_only" ? (
            <div className="rounded-lg bg-subtle px-4 py-3 sm:max-w-sm">
              <p className="text-xs text-muted">New interface rolled out</p>
              <p className="mt-0.5 text-sm font-semibold text-heading">{consoleDateTime(config.activatedAt)} CT</p>
            </div>
          ) : null}

          <div className="border-t border-border pt-5">
            <p className="mb-2 text-sm font-medium text-heading">Change what customers see</p>
            <div role="radiogroup" aria-label="Interface for customers" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {STATES.map((st) => {
                const current = st === phase;
                const action = actionFor(phase, st);
                // "Emergency rollback" is only offered once New is live; "Classic only" is always reachable.
                const allowed = current || (action !== null && !(st === "classic_rollback" && phase === "classic_only"));
                return (
                  <button
                    key={st}
                    type="button"
                    role="radio"
                    aria-checked={current}
                    disabled={!allowed || busy}
                    onClick={() => action && setPending({ action })}
                    className={cn(
                      "rounded-lg border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                      current ? "border-accent bg-accent-subtle ring-1 ring-accent" : "border-border bg-card hover:border-accent/50"
                    )}
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold text-heading">
                      {ROLLOUT_STATUS_LABEL[st]}
                      {current ? <span className="text-[11px] font-medium uppercase tracking-wide text-accent">Current</span> : null}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">{PHASE_HELP[st]}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-muted">Every change asks for confirmation and is recorded in the audit log.</p>
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="rollout-adoption">
        <h2 id="rollout-adoption" className="mb-3 text-lg font-semibold text-heading">
          Adoption
        </h2>
        {analytics ? (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
              <Stat label="Using New now" value={analytics.preferNew} hint={`Everyone who hasn't picked Classic. ${analytics.explicitlyChoseNew} picked New themselves.`} />
              <Stat label="Using Classic now" value={analytics.preferClassic} hint="Picked Classic and still on it." />
              <Stat label="Have opened New" value={analytics.triedNew} hint="People who have used New at least once." />
              <Stat label="Switched to Classic at least once" value={analytics.switchedBack} hint="Includes people who later came back to New." />
              <Stat
                label="Eligible users who opened New"
                value={analytics.triedNewPct === null ? "—" : `${analytics.triedNewPct}%`}
                hint={`Of ${analytics.eligibleUsers} owners, admins and active staff.`}
              />
            </div>
            <p className="mt-2 text-xs text-muted">Counts come from saved choices, not page views.</p>
          </>
        ) : (
          <p className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
            Adoption numbers are not available.
          </p>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(pending)}
        onClose={() => (busy ? undefined : setPending(null))}
        onConfirm={() => pending && void run(pending)}
        title={confirm?.title ?? ""}
        confirmLabel={busy ? "Saving…" : (confirm?.label ?? "Confirm")}
        destructive={confirm?.destructive}
        busy={busy}
      >
        <p className="text-sm text-muted">{confirmBody}</p>
        {busy ? <Loader2 className="mt-2 h-4 w-4 animate-spin text-muted" aria-hidden /> : null}
      </ConfirmDialog>
    </div>
  );
}

function Stat({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-heading">{typeof value === "number" ? value.toLocaleString("en-US") : value}</p>
        {hint ? <p className="mt-0.5 text-[11px] text-muted">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}
