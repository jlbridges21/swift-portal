"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ExternalLink, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyField, CustomDomainSettingsCard } from "@/components/admin/custom-domain-settings-card";
import type { CustomDomainPublicState } from "@/lib/custom-domain";
import type { ConsoleTone } from "@/lib/platform-labels";
import { consoleRelative } from "@/lib/platform-time";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConsoleSection } from "@/components/platform/console/page-header";

function domainStatus(s: CustomDomainPublicState): { label: string; tone: ConsoleTone; detail: string } {
  if (!s.domain) return { label: "Not connected", tone: "neutral", detail: `Clients use ${s.fallbackSubdomain}.` };
  if (s.status === "connected" && s.misconfigured !== true) return { label: "Connected", tone: "good", detail: `Live at ${s.domain} with HTTPS.` };
  if (s.status === "error" || s.misconfigured === true)
    return { label: "Needs attention", tone: "bad", detail: s.error || "DNS doesn't point at ShootPortal yet." };
  if (s.status === "manual") return { label: "Waiting on us", tone: "warn", detail: s.error || "DNS is ready; registration needs finishing by hand." };
  if (s.status === "verifying") return { label: "Checking DNS", tone: "warn", detail: s.error || "DNS is updating. This can take a few hours." };
  return { label: "Waiting for DNS", tone: "warn", detail: s.error || "The customer still needs to add the record below." };
}

/**
 * Compact custom-domain status for the console: status, the DNS record to add and a Check button.
 * The full customer-facing setup (connect, remove, registrar guides) sits behind a toggle.
 */
export function BusinessDomainPanel({ businessId, initialState, now }: { businessId: string; initialState: CustomDomainPublicState; now: number }) {
  const router = useRouter();
  const [state, setState] = useState(initialState);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(!initialState.domain);
  useEffect(() => setState(initialState), [initialState]);
  const apiBase = `/api/platform/businesses/${businessId}/custom-domain`;
  const status = domainStatus(state);
  const records = state.dnsRecords ?? [];

  async function check() {
    setChecking(true);
    setError(null);
    try {
      const res = await fetch(apiBase, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "check" }),
      });
      const data = (await res.json().catch(() => ({}))) as { state?: CustomDomainPublicState; error?: string };
      if (res.status === 429) throw new Error("Checked a moment ago. Wait a minute and try again.");
      if (!res.ok || !data.state) throw new Error(data.error || "Couldn't check the domain.");
      setState(data.state);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't check the domain.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="space-y-4">
      <ConsoleSection
        title="Custom domain"
        actions={
          state.domain ? (
            <Button type="button" variant="outline" size="sm" onClick={() => void check()} disabled={checking}>
              {checking ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <RefreshCw className="h-4 w-4" aria-hidden />}
              Check now
            </Button>
          ) : null
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <ConsoleBadge tone={status.tone}>{status.label}</ConsoleBadge>
            {state.domain ? (
              <a href={`https://${state.domain}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 break-all font-medium text-heading hover:text-accent hover:underline">
                {state.domain}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
              </a>
            ) : null}
            {state.lastCheckedAt ? <span className="text-xs text-muted">Checked {consoleRelative(state.lastCheckedAt, Math.max(now, new Date(state.lastCheckedAt).getTime()))}</span> : null}
          </div>
          <p className="text-sm text-muted">{status.detail}</p>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}

          {state.domain && records.length > 0 && state.status !== "connected" ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">DNS {records.length === 1 ? "record" : "records"} to add</p>
              {records.map((r, i) => (
                <div key={`${r.type}-${r.host}-${i}`} className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-[5rem_1fr_2fr]">
                  <CopyField label="Type" value={r.type} />
                  <CopyField label="Name" value={r.host} />
                  <CopyField label="Value" value={r.value} />
                </div>
              ))}
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            aria-expanded={showGuide}
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${showGuide ? "rotate-180" : ""}`} aria-hidden />
            {state.domain ? (showGuide ? "Hide customer instructions" : "Show customer instructions") : showGuide ? "Hide setup" : "Connect a domain"}
          </button>
        </div>
      </ConsoleSection>

      {showGuide ? (
        <div>
          <p className="mb-2 text-sm text-muted">This is what the business sees in its own settings. You can connect, check or remove the domain here for them.</p>
          <CustomDomainSettingsCard entitled initialState={state} apiBase={apiBase} />
        </div>
      ) : null}
    </div>
  );
}
