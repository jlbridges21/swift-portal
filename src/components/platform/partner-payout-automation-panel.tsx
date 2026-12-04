"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PartnerPayoutAutomationSettings } from "@/lib/partner-payout-automation";
import { PARTNER_PAYOUT_SCHEDULE_LABEL } from "@/lib/partner-payout-constants";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { DataTable, money, type TableColumn, type TableRow } from "@/components/platform/console/data-table";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { consoleDateTime } from "@/lib/platform-time";
import { plural } from "@/lib/platform-labels";
import { ownerSkipReason } from "@/components/platform/partner-owner-copy";

type Props = {
  initial: PartnerPayoutAutomationSettings;
  deployMode: "test" | "live";
};

type RunItem = {
  partnerId: string;
  partnerName: string;
  outcome: "paid" | "skipped" | "failed" | "dry_run_would_pay";
  skipReason?: string;
  amountCents?: number;
  details?: Record<string, unknown>;
};

type RunResponse = {
  status: string;
  dryRun: boolean;
  executeTransfers: boolean;
  blockedReason?: string;
  killSwitchTriggered?: boolean;
  insufficientPlatformBalance?: boolean;
  totalPaid: number;
  totalSkipped: number;
  totalFailed: number;
  totalAmountCents: number;
  periodKey: string;
  errorSummary?: string;
  partners: RunItem[];
  error?: string;
  code?: string;
};

type PreviewResponse = {
  minimumCents?: number;
  platformBalanceAvailableCents?: number;
  partners?: Array<{ partnerId: string; partnerName: string; brandName: string | null }>;
};

type RunSummary = {
  id: string;
  period_key: string;
  stripe_mode: string;
  dry_run: boolean;
  execute_transfers: boolean;
  status: string;
  total_paid: number;
  total_skipped: number;
  total_failed: number;
  total_amount_cents: number;
  started_at: string;
  error_summary: string | null;
};

type DryRun = {
  at: number;
  periodKey: string;
  wouldPay: Array<{ partnerId: string; name: string; amountCents: number }>;
  skipped: Array<{ partnerId: string; name: string; reason: string; amountCents: number | null }>;
  totalCents: number;
  balanceCents: number | null;
};

/** A dry run older than this must be repeated before sending. */
const DRY_RUN_MAX_AGE_MS = 30 * 60 * 1000;

const dollarsTyped = (cents: number) => (cents / 100).toFixed(2);

export function PartnerPayoutAutomationPanel({ initial, deployMode }: Props) {
  const [settings, setSettings] = useState(initial);
  const [enabled, setEnabled] = useState(initial.automated_payouts_enabled);
  const [dryRunDefault, setDryRunDefault] = useState(initial.automated_payouts_dry_run);
  const [killSwitch, setKillSwitch] = useState(initial.automated_payouts_kill_switch);
  const [testTransfers, setTestTransfers] = useState(initial.automated_payouts_test_transfers_enabled);
  const [liveTransfers, setLiveTransfers] = useState(initial.automated_payouts_live_transfers_enabled);
  const [minimumDollars, setMinimumDollars] = useState(String((initial.automated_payouts_minimum_cents / 100).toFixed(0)));
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState<"dry" | "send" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dryRun, setDryRun] = useState<DryRun | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [runs, setRuns] = useState<RunSummary[]>([]);

  const loadRuns = useCallback(async () => {
    const res = await fetch("/api/platform/partner-payouts/runs?limit=20");
    const data = await res.json();
    if (res.ok) setRuns(data.runs ?? []);
  }, []);

  useEffect(() => {
    loadRuns().catch(() => undefined);
  }, [loadRuns]);

  const transfersAllowed = deployMode === "live" ? settings.automated_payouts_live_transfers_enabled : settings.automated_payouts_test_transfers_enabled;
  const stopped = settings.automated_payouts_kill_switch;

  async function saveSettings() {
    const minCents = Math.round(Number(minimumDollars) * 100);
    if (!Number.isFinite(minCents) || minCents < 0) {
      setError("Minimum payout must be $0 or more.");
      return;
    }
    setSaving(true);
    setNotice(null);
    setError(null);
    try {
      const body: Record<string, unknown> = {
        automated_payouts_enabled: enabled,
        automated_payouts_dry_run: dryRunDefault,
        automated_payouts_kill_switch: killSwitch,
        automated_payouts_minimum_cents: minCents,
      };
      if (deployMode === "test") body.automated_payouts_test_transfers_enabled = testTransfers;
      else body.automated_payouts_live_transfers_enabled = liveTransfers;
      const res = await fetch("/api/platform/partner-payouts/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setSettings(data.settings);
      // Eligibility depends on the minimum; make the owner look again before sending.
      setDryRun(null);
      setNotice("Payout settings saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function runDry() {
    setRunning("dry");
    setNotice(null);
    setError(null);
    try {
      const [runRes, previewRes] = await Promise.all([
        fetch("/api/platform/partner-payouts/runs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dryRun: true, skipAutomationGate: true }),
        }),
        fetch("/api/platform/partner-payouts/preview").catch(() => null),
      ]);
      const data = (await runRes.json()) as RunResponse;
      if (!runRes.ok) throw new Error(data.error || "Dry run failed");
      const preview = previewRes && previewRes.ok ? ((await previewRes.json()) as PreviewResponse) : null;
      const brandById = new Map((preview?.partners ?? []).map((p) => [p.partnerId, p.brandName || p.partnerName]));
      const nameOf = (i: RunItem) => brandById.get(i.partnerId) || i.partnerName;
      const minimumCents = preview?.minimumCents ?? settings.automated_payouts_minimum_cents;

      const wouldPay = data.partners
        .filter((p) => p.outcome === "dry_run_would_pay" && (p.amountCents ?? 0) > 0)
        .map((p) => ({ partnerId: p.partnerId, name: nameOf(p), amountCents: p.amountCents ?? 0 }));
      const skipped = data.partners
        .filter((p) => p.outcome !== "dry_run_would_pay")
        .map((p) => ({
          partnerId: p.partnerId,
          name: nameOf(p),
          reason: ownerSkipReason(p.skipReason, {
            minimumCents,
            requirementsSummary: p.details?.requirementsSummary != null ? String(p.details.requirementsSummary) : null,
          }),
          amountCents: typeof p.details?.openNetCents === "number" ? (p.details.openNetCents as number) : null,
        }));
      const totalCents = wouldPay.reduce((s, p) => s + p.amountCents, 0);
      setDryRun({
        at: Date.now(),
        periodKey: data.periodKey,
        wouldPay,
        skipped,
        totalCents,
        balanceCents: typeof preview?.platformBalanceAvailableCents === "number" ? preview.platformBalanceAvailableCents : null,
      });
      setNotice(
        data.killSwitchTriggered
          ? "Dry run stopped early because the emergency stop is on."
          : wouldPay.length
            ? `Dry run done: ${money(totalCents)} would go to ${plural(wouldPay.length, "partner")}. Nothing was sent.`
            : "Dry run done: nobody is ready to be paid right now. Nothing was sent."
      );
      await loadRuns();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Dry run failed");
    } finally {
      setRunning(null);
    }
  }

  function openSend() {
    if (!dryRun) return;
    if (Date.now() - dryRun.at > DRY_RUN_MAX_AGE_MS) {
      setDryRun(null);
      setError("That dry run is more than 30 minutes old. Run a new one before sending.");
      return;
    }
    setConfirmOpen(true);
  }

  async function sendPayouts() {
    if (!dryRun) return;
    setRunning("send");
    setNotice(null);
    setError(null);
    try {
      const res = await fetch("/api/platform/partner-payouts/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dryRun: false,
          executeTransfers: true,
          skipAutomationGate: true,
          periodKey: dryRun.periodKey || undefined,
          expectedTotalCents: dryRun.totalCents,
        }),
      });
      const data = (await res.json()) as RunResponse;
      setConfirmOpen(false);
      // Whatever happened, the reviewed numbers are now out of date.
      setDryRun(null);
      if (!res.ok) throw new Error(data.error || "Sending failed");
      if (!data.executeTransfers) {
        setError("Real transfers are turned off, so this only ran as a dry run. Nothing was sent.");
      } else {
        const parts = [`${money(data.totalAmountCents)} sent to ${plural(data.totalPaid, "partner")}`];
        if (data.totalSkipped) parts.push(`${data.totalSkipped} skipped`);
        if (data.totalFailed) parts.push(`${data.totalFailed} failed`);
        const msg = parts.join(", ") + ".";
        if (data.totalFailed || data.insufficientPlatformBalance || data.killSwitchTriggered) {
          setError(
            msg +
              (data.insufficientPlatformBalance ? " Your Stripe balance ran short for some partners." : "") +
              (data.killSwitchTriggered ? " The emergency stop halted the run." : "")
          );
        } else {
          setNotice(msg);
        }
      }
      await loadRuns();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sending failed");
    } finally {
      setRunning(null);
    }
  }

  const sendBlockedReason = !dryRun
    ? "Do a dry run first."
    : dryRun.totalCents <= 0
      ? "Nobody is owed money on this run."
      : stopped
        ? "The emergency stop is on. Turn it off in the settings below first."
        : !transfersAllowed
          ? `Real transfers are turned off${deployMode === "test" ? " for test mode" : ""}. Turn them on in the settings below first.`
          : null;

  const balanceShort = dryRun && dryRun.balanceCents != null && dryRun.balanceCents < dryRun.totalCents;

  const runColumns: TableColumn[] = [
    { key: "started", header: "Started", type: "datetime" },
    { key: "period", header: "Month" },
    { key: "kind", header: "Type", type: "badge" },
    { key: "status", header: "Result", type: "badge" },
    { key: "paid", header: "Paid", type: "number" },
    { key: "skipped", header: "Skipped", type: "number" },
    { key: "failed", header: "Failed", type: "number" },
    { key: "total", header: "Amount sent", type: "money" },
    { key: "note", header: "Problem", defaultHidden: true },
  ];
  const runRows: TableRow[] = runs.map((r) => ({
    _id: r.id,
    started: r.started_at,
    period: r.period_key,
    kind: r.dry_run || !r.execute_transfers ? { label: "Dry run", tone: "neutral" } : { label: "Real transfers", tone: "accent" },
    status:
      r.status === "completed"
        ? { label: "Done", tone: "good" }
        : r.status === "failed"
          ? { label: "Failed", tone: "bad" }
          : r.status === "aborted"
            ? { label: "Stopped", tone: "warn" }
            : { label: r.status === "skipped" ? "Skipped" : "Running", tone: "neutral" },
    paid: r.total_paid,
    skipped: r.total_skipped,
    failed: r.total_failed,
    total: r.total_amount_cents,
    note: r.error_summary,
  }));

  return (
    <div className="space-y-6">
      {notice ? (
        <p className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900" role="status">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {notice}
        </p>
      ) : null}
      {error ? (
        <p className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}

      <ConsoleSection
        title="Pay partners now"
        description="Step 1 checks who is owed and how much without moving money. Step 2 sends exactly what step 1 showed."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Step 1</p>
            <p className="mt-1 text-sm text-heading">Dry run: see who would be paid. Nothing is sent.</p>
            <Button type="button" variant="outline" onClick={() => void runDry()} disabled={running !== null} className="mt-3 min-h-11 w-full sm:w-auto">
              {running === "dry" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              {dryRun ? "Run dry run again" : "Run dry run"}
            </Button>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Step 2</p>
            <p className="mt-1 text-sm text-heading">
              {dryRun && dryRun.totalCents > 0
                ? `Send ${money(dryRun.totalCents)} to ${plural(dryRun.wouldPay.length, "partner")} through Stripe.`
                : "Send real Stripe transfers for the dry run above."}
            </p>
            <Button
              type="button"
              variant="destructive"
              onClick={openSend}
              disabled={running !== null || sendBlockedReason !== null}
              className="mt-3 min-h-11 w-full sm:w-auto"
              aria-describedby="send-blocked-reason"
            >
              {running === "send" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              Send payouts…
            </Button>
            {sendBlockedReason ? (
              <p id="send-blocked-reason" className="mt-2 text-xs text-muted">
                {sendBlockedReason}
              </p>
            ) : null}
          </div>
        </div>

        {dryRun ? (
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span>
                Dry run at <strong>{consoleDateTime(dryRun.at)}</strong>
              </span>
              <span>
                Would send <strong className="tabular-nums">{money(dryRun.totalCents)}</strong>
              </span>
              <span>
                Stripe balance available:{" "}
                <strong className="tabular-nums">{dryRun.balanceCents == null ? "unknown" : money(dryRun.balanceCents)}</strong>
              </span>
            </div>
            {balanceShort ? (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                Your available Stripe balance is less than the total. Partners after the money runs out will be skipped and retried next run.
              </p>
            ) : null}
            {dryRun.wouldPay.length ? (
              <ul className="divide-y divide-border rounded-lg border border-border">
                {dryRun.wouldPay.map((p) => (
                  <li key={p.partnerId} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
                    <Link href={`/platform/partners/${p.partnerId}/payouts`} className="min-w-0 truncate font-medium text-heading hover:text-accent hover:underline">
                      {p.name}
                    </Link>
                    <span className="tabular-nums">{money(p.amountCents)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyLine>Nobody would be paid on this run.</EmptyLine>
            )}
            {dryRun.skipped.length ? (
              <details className="rounded-lg border border-border">
                <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-heading">
                  Not paid this run ({dryRun.skipped.length})
                </summary>
                <ul className="divide-y divide-border border-t border-border">
                  {dryRun.skipped.map((p) => (
                    <li key={p.partnerId} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3 py-2 text-sm">
                      <Link href={`/platform/partners/${p.partnerId}`} className="min-w-0 truncate text-heading hover:text-accent hover:underline">
                        {p.name}
                      </Link>
                      <span className="text-xs text-muted">
                        {p.amountCents ? `${money(p.amountCents)} · ` : ""}
                        {p.reason}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>
        ) : null}
      </ConsoleSection>

      <ConfirmAction
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => void sendPayouts()}
        busy={running === "send"}
        destructive
        title={dryRun ? `Send ${money(dryRun.totalCents)} to ${plural(dryRun.wouldPay.length, "partner")}` : "Send payouts"}
        confirmLabel={dryRun ? `Send ${money(dryRun.totalCents)}` : "Send"}
        typeToConfirm={dryRun ? dollarsTyped(dryRun.totalCents) : undefined}
        description={
          dryRun ? (
            <div className="space-y-2">
              <ul className="max-h-56 divide-y divide-border overflow-y-auto rounded-lg border border-border">
                {dryRun.wouldPay.map((p) => (
                  <li key={p.partnerId} className="flex items-center justify-between gap-3 px-3 py-1.5">
                    <span className="min-w-0 truncate">{p.name}</span>
                    <span className="tabular-nums">{money(p.amountCents)}</span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-3 bg-subtle px-3 py-1.5 font-semibold">
                  <span>Total</span>
                  <span className="tabular-nums">{money(dryRun.totalCents)}</span>
                </li>
              </ul>
              <p>
                Stripe balance available: <strong>{dryRun.balanceCents == null ? "unknown" : money(dryRun.balanceCents)}</strong>
                {balanceShort ? <span className="text-amber-800"> (less than the total)</span> : null}
              </p>
            </div>
          ) : null
        }
        consequences={[
          "Real Stripe transfers go to each partner's payout account. This can't be undone from ShootPortal.",
          "If anyone's amount changed since the dry run, nothing is sent and you'll be asked to run it again.",
          "Partners get the payout email if it's turned on in Lifecycle emails.",
        ]}
      />

      <ConsoleSection title="Recent runs" description="Dry runs and real payout runs, newest first.">
        {runs.length ? (
          <DataTable id="partner-payout-runs" columns={runColumns} rows={runRows} pageSize={10} searchable={false} exportName="partner-payout-runs" />
        ) : (
          <EmptyLine>No payout runs yet.</EmptyLine>
        )}
      </ConsoleSection>

      <ConsoleSection
        title="Automatic payouts"
        description={`When on, partners who are owed at least the minimum are paid ${PARTNER_PAYOUT_SCHEDULE_LABEL}.`}
        actions={<ConsoleBadge tone={deployMode === "live" ? "good" : "warn"}>{deployMode === "live" ? "Stripe live mode" : "Stripe test mode"}</ConsoleBadge>}
      >
        <div className="space-y-4">
          <SettingToggle
            checked={enabled}
            onChange={setEnabled}
            title="Pay automatically each month"
            help={`Runs ${PARTNER_PAYOUT_SCHEDULE_LABEL}. When off, nothing happens on that day; you can still pay from this page or a partner's page.`}
          />
          <SettingToggle
            checked={dryRunDefault}
            onChange={setDryRunDefault}
            title="Practice mode"
            help="Monthly runs only calculate who would be paid; no money moves. Sending from this page still works."
          />
          {deployMode === "test" ? (
            <SettingToggle
              checked={testTransfers}
              onChange={setTestTransfers}
              title="Allow test transfers"
              help="Lets payouts move Stripe test money. Never touches real money and doesn't turn on real transfers."
            />
          ) : (
            <SettingToggle
              checked={liveTransfers}
              onChange={setLiveTransfers}
              title="Allow real transfers"
              help="Lets payouts send real money to partner bank accounts. Leave off until you're ready."
            />
          )}
          <SettingToggle
            checked={killSwitch}
            onChange={setKillSwitch}
            danger
            title="Emergency stop"
            help="Stops a run that's in progress before the next partner is paid, and blocks new runs. Takes effect when you save."
          />
          <div className="space-y-1.5 sm:max-w-xs">
            <Label htmlFor="payout-minimum">Minimum payout ($)</Label>
            <Input id="payout-minimum" type="number" min={0} step={1} value={minimumDollars} onChange={(e) => setMinimumDollars(e.target.value)} className="min-h-11" />
            <p className="text-xs text-muted">Partners owed less than this wait for the next run. Doesn&apos;t apply when you record a payout you made yourself.</p>
          </div>
          <Button type="button" onClick={() => void saveSettings()} disabled={saving} className="min-h-11">
            {saving ? "Saving…" : "Save payout settings"}
          </Button>
        </div>
      </ConsoleSection>
    </div>
  );
}

function SettingToggle({
  checked,
  onChange,
  title,
  help,
  danger,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  help: string;
  danger?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className={`mt-0.5 h-4 w-4 ${danger ? "accent-red-600" : "accent-[#4F46E5]"}`} />
      <span className="min-w-0">
        <span className={`font-medium ${danger ? "text-red-700" : "text-heading"}`}>{title}</span>
        <span className="mt-0.5 block text-xs text-muted">{help}</span>
      </span>
    </label>
  );
}
