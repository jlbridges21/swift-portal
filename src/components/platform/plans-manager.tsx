"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Pencil, Power } from "lucide-react";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { plural } from "@/lib/platform-labels";
import { consoleDateTime } from "@/lib/platform-time";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ENFORCED_ENTITLEMENTS,
  FUTURE_ENTITLEMENTS,
  INCLUDED_CAPABILITIES,
  ENTITLEMENT_LABELS,
  formatPlanPrice,
  type EntitlementKey,
  type PlanRow,
} from "@/lib/plan-catalog";
import type { PlanSubscriberPriceBreakdown } from "@/lib/plan-subscriber-prices";

function emptyEntitlements(): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const key of [...ENFORCED_ENTITLEMENTS, ...FUTURE_ENTITLEMENTS]) out[key] = false;
  return out;
}

type SaveRemapPayload = {
  stripeRemapMessage?: string | null;
  stripeRemapOk?: boolean | null;
  stripeRemapMonthlyPriceId?: string | null;
  stripeRemapAnnualPriceId?: string | null;
  stripeRemapMode?: string | null;
};

export function PlansManager({
  initialPlans,
  subscriberBreakdowns,
}: {
  initialPlans: PlanRow[];
  subscriberBreakdowns: Record<string, PlanSubscriberPriceBreakdown>;
}) {
  const router = useRouter();
  const [plans, setPlans] = useState(initialPlans);
  const [breakdowns, setBreakdowns] = useState(subscriberBreakdowns);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [priceChangeAck, setPriceChangeAck] = useState(false);
  const [confirmToggle, setConfirmToggle] = useState<PlanRow | null>(null);
  const [successIds, setSuccessIds] = useState<string | null>(null);

  const editing = useMemo(
    () => (editingId && editingId !== "new" ? plans.find((p) => p.id === editingId) ?? null : null),
    [editingId, plans]
  );

  async function refresh() {
    const res = await fetch("/api/platform/plans", { credentials: "include" });
    const data = (await res.json()) as {
      plans?: PlanRow[];
      breakdowns?: Record<string, PlanSubscriberPriceBreakdown>;
      error?: string;
    };
    if (!res.ok) throw new Error(data.error || "Failed to reload plans");
    setPlans(data.plans ?? []);
    if (data.breakdowns) setBreakdowns(data.breakdowns);
    router.refresh();
  }

  async function savePlan(form: HTMLFormElement, id: string | "new") {
    setBusy(true);
    setError(null);
    setSuccessNotice(null);
    setSuccessIds(null);
    const fd = new FormData(form);
    const entitlements: Record<string, boolean> = emptyEntitlements();
    for (const key of [...ENFORCED_ENTITLEMENTS, ...FUTURE_ENTITLEMENTS]) {
      entitlements[key] = fd.get(`ent_${key}`) === "on";
    }
    const nextMonthly = fd.get("price_monthly")
      ? Math.round(Number(fd.get("price_monthly")) * 100)
      : null;
    const nextAnnual = fd.get("price_annual")
      ? Math.round(Number(fd.get("price_annual")) * 100)
      : null;

    if (id !== "new") {
      const existing = plans.find((p) => p.id === id);
      const priceChanged =
        !!existing &&
        (nextMonthly !== existing.price_monthly_cents || nextAnnual !== existing.price_annual_cents);
      if (priceChanged && !priceChangeAck) {
        setError(
          "Acknowledge the price-change warning before saving. New catalog prices apply to new subscribers only."
        );
        setBusy(false);
        return;
      }
    }

    const body: Record<string, unknown> = {
      name: String(fd.get("name") ?? ""),
      description: String(fd.get("description") ?? ""),
      price_monthly_cents: nextMonthly,
      price_annual_cents: nextAnnual,
      trial_days: Number(fd.get("trial_days") ?? 14),
      display_order: Number(fd.get("display_order") ?? 100),
      is_active: fd.get("is_active") === "on",
      is_public: fd.get("is_public") === "on",
      entitlements,
      limits: {
        admin_seats: (() => {
          const raw = String(fd.get("admin_seats") ?? "").trim();
          if (!raw) return null; // blank = unlimited
          const n = Number(raw);
          return Number.isFinite(n) ? n : null;
        })(),
        storage_gb: Number(fd.get("storage_gb") ?? 0),
        projects_per_month: fd.get("projects_per_month")
          ? Number(fd.get("projects_per_month"))
          : null,
      },
    };
    if (id === "new") {
      body.key = String(fd.get("key") ?? "");
    }
    try {
      const res = await fetch(id === "new" ? "/api/platform/plans" : `/api/platform/plans/${id}`, {
        method: id === "new" ? "POST" : "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { error?: string } & SaveRemapPayload;
      if (!res.ok) throw new Error(data.error || "Save failed");

      if (data.stripeRemapOk === false) {
        setError(
          data.stripeRemapMessage ||
            "Catalog saved, but Stripe Price remap failed. Fix before relying on Checkout."
        );
      } else if (data.stripeRemapMessage) {
        const ids = [
          data.stripeRemapMonthlyPriceId ? `monthly ${data.stripeRemapMonthlyPriceId}` : null,
          data.stripeRemapAnnualPriceId ? `annual ${data.stripeRemapAnnualPriceId}` : null,
        ]
          .filter(Boolean)
          .join(" · ");
        setSuccessNotice(data.stripeRemapMessage);
        setSuccessIds(ids || null);
      } else {
        setSuccessNotice("Plan saved.");
      }

      setEditingId(null);
      setPriceChangeAck(false);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function toggleActive(plan: PlanRow) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/platform/plans/${plan.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: !plan.is_active }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Update failed");
      await refresh();
      setSuccessNotice(`${plan.name} is now ${plan.is_active ? "inactive" : "active"}.`);
      setSuccessIds(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusy(false);
      setConfirmToggle(null);
    }
  }

  async function move(plan: PlanRow, dir: -1 | 1) {
    const idx = plans.findIndex((p) => p.id === plan.id);
    const swap = idx + dir;
    if (idx < 0 || swap < 0 || swap >= plans.length) return;
    const next = [...plans];
    const tmp = next[idx];
    next[idx] = next[swap];
    next[swap] = tmp;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/platform/plans/reorder", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: next.map((p) => p.id) }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Reorder failed");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reorder failed");
    } finally {
      setBusy(false);
    }
  }

  function EntitlementFields({ plan }: { plan: PlanRow | null }) {
    const values = {
      ...emptyEntitlements(),
      ...((plan?.entitlements as Record<string, boolean> | undefined) ?? {}),
    };
    return (
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium text-heading">Live entitlements (enforced)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {ENFORCED_ENTITLEMENTS.map((key) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name={`ent_${key}`} defaultChecked={values[key] === true} />
                {ENTITLEMENT_LABELS[key]}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-heading">
            Future entitlements{" "}
            <Badge variant="warning">not yet enforced</Badge>
          </p>
          <p className="mb-2 text-xs text-muted">
            Do not sell these as live features until product enforcement ships.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {FUTURE_ENTITLEMENTS.map((key) => (
              <label key={key} className="flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" name={`ent_${key}`} defaultChecked={values[key] === true} />
                {ENTITLEMENT_LABELS[key as EntitlementKey]}
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            Included on every plan (not gated):{" "}
            {INCLUDED_CAPABILITIES.map((key) => ENTITLEMENT_LABELS[key]).join(", ")}.
          </p>
        </div>
      </div>
    );
  }

  function PlanForm({ plan, mode }: { plan: PlanRow | null; mode: "new" | "edit" }) {
    const limits = (plan?.limits ?? {}) as Record<string, number | null>;
    return (
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          void savePlan(event.currentTarget, mode === "new" ? "new" : plan!.id);
        }}
      >
        {mode === "new" && (
          <div>
            <Label htmlFor="key">Key</Label>
            <Input id="key" name="key" required placeholder="studio" className="mt-1" />
          </div>
        )}
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required defaultValue={plan?.name ?? ""} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            name="description"
            defaultValue={plan?.description ?? ""}
            className="mt-1"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label htmlFor="price_monthly">Monthly ($)</Label>
            <Input
              id="price_monthly"
              name="price_monthly"
              type="number"
              step="0.01"
              defaultValue={
                plan?.price_monthly_cents != null ? plan.price_monthly_cents / 100 : ""
              }
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="price_annual">Annual monthly equiv ($)</Label>
            <Input
              id="price_annual"
              name="price_annual"
              type="number"
              step="0.01"
              defaultValue={plan?.price_annual_cents != null ? plan.price_annual_cents / 100 : ""}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="trial_days">Trial days (new signups only)</Label>
            <Input
              id="trial_days"
              name="trial_days"
              type="number"
              min={0}
              max={365}
              required
              defaultValue={plan?.trial_days ?? 14}
              className="mt-1"
            />
            <p className="mt-1 text-xs text-muted">
              Applies to new signups on this plan. 0 = no trial (paywall immediately). Does not
              change businesses already on a trial.
            </p>
          </div>
          <div>
            <Label htmlFor="display_order">Display order</Label>
            <Input
              id="display_order"
              name="display_order"
              type="number"
              defaultValue={plan?.display_order ?? 100}
              className="mt-1"
            />
          </div>
        </div>

        {mode === "edit" ? (
          <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            <p className="font-semibold">Changing the listed price</p>
            <p className="mt-1">
              Stripe Prices are immutable. Saving a new catalog amount creates a new Stripe Price
              and remaps Checkout for <strong>new</strong> subscribers only. Existing subscribers
              stay on their current Price until they change plans — their bill does not move with
              this edit.
            </p>
            <label className="mt-3 flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1"
                checked={priceChangeAck}
                onChange={(e) => setPriceChangeAck(e.target.checked)}
              />
              <span>
                I understand this applies to new subscribers only; existing subscribers keep their
                current price.
              </span>
            </label>
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="admin_seats">Admin seats (blank = unlimited)</Label>
            <Input
              id="admin_seats"
              name="admin_seats"
              type="number"
              min={0}
              defaultValue={
                limits.admin_seats == null ? "" : String(limits.admin_seats)
              }
              placeholder="Unlimited"
              className="mt-1"
            />
            <p className="mt-1 text-xs text-muted">
              Seat enforcement stays wired — leave blank to disable the cap without removing the
              mechanism.
            </p>
          </div>
          <div>
            <Label htmlFor="storage_gb">Storage (GB)</Label>
            <Input
              id="storage_gb"
              name="storage_gb"
              type="number"
              defaultValue={limits.storage_gb ?? 25}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="projects_per_month">Projects / month (blank = unlimited)</Label>
            <Input
              id="projects_per_month"
              name="projects_per_month"
              type="number"
              defaultValue={limits.projects_per_month ?? ""}
              className="mt-1"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_active" defaultChecked={plan?.is_active !== false} />
            Active
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_public" defaultChecked={plan?.is_public !== false} />
            Public
          </label>
        </div>
        <EntitlementFields plan={plan} />
        <div className="flex gap-2">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving…" : mode === "new" ? "Create plan" : "Save plan"}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => {
              setEditingId(null);
              setPriceChangeAck(false);
            }}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  function SubscriberGap({ planKey }: { planKey: string }) {
    const b = breakdowns[planKey];
    if (!b || planKey === "founding") return null;
    const onCurrent = b.onCurrentMonthly + b.onCurrentAnnual;
    return (
      <div className="rounded-lg border border-border bg-slate-50 px-3 py-2 text-sm">
        <p className="font-medium text-heading">Subscribers vs listed price{b.mode === "test" ? " (test mode)" : ""}</p>
        <p className="mt-1 text-muted">
          On the current price: <span className="font-medium text-heading">{onCurrent}</span>
          {" · "}
          On an older price:{" "}
          <span
            className={
              b.onLegacyPrice > 0 ? "font-semibold text-amber-800" : "font-medium text-heading"
            }
          >
            {b.onLegacyPrice}
          </span>
          {b.unresolved > 0 ? ` · could not check ${b.unresolved}` : ""}
        </p>
        {b.onLegacyPrice > 0 ? (
          <p className="mt-1 text-xs text-amber-900">
            Some subscribers pay an older price until they change plans.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950"
        >
          {error}
        </div>
      )}
      {successNotice && (
        <div role="status" className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          {successNotice}
          {successIds ? (
            <details className="mt-1 text-xs">
              <summary className="cursor-pointer">Stripe details</summary>
              <p className="mt-1 break-all font-mono">{successIds}</p>
            </details>
          ) : null}
        </div>
      )}

      <div className="flex justify-end">
        <Button type="button" disabled={busy} onClick={() => setEditingId("new")}>
          New plan
        </Button>
      </div>

      {editingId === "new" && (
        <Card>
          <CardHeader>
            <CardTitle>Create plan</CardTitle>
          </CardHeader>
          <CardContent>
            <PlanForm plan={null} mode="new" />
          </CardContent>
        </Card>
      )}

      {plans.map((plan, index) => {
        const limits = (plan.limits ?? {}) as { admin_seats?: number | null; storage_gb?: number | null; projects_per_month?: number | null };
        const b = breakdowns[plan.key];
        return (
          <Card key={plan.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
              <div className="min-w-0 flex-1">
                <CardTitle className="flex flex-wrap items-center gap-2">
                  {plan.name}
                  {plan.key === "studio" && <Badge variant="success">Recommended</Badge>}
                  {!plan.is_active && <Badge variant="warning">Inactive</Badge>}
                  {plan.is_active && !plan.is_public && <Badge variant="default">Hidden from pricing</Badge>}
                </CardTitle>
                <p className="mt-1 text-sm text-muted">
                  {formatPlanPrice(plan.price_monthly_cents)}/mo
                  {plan.price_annual_cents != null && <> · {formatPlanPrice(plan.price_annual_cents)}/mo billed yearly</>}
                  {" · "}
                  {plan.trial_days > 0 ? `${plan.trial_days}-day trial` : "no trial"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy || index === 0}
                  onClick={() => void move(plan, -1)}
                  aria-label={`Move ${plan.name} up`}
                  title="Move up"
                  className="px-2 sm:px-3"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden />
                  <span className="ml-1 hidden md:inline">Move up</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy || index === plans.length - 1}
                  onClick={() => void move(plan, 1)}
                  aria-label={`Move ${plan.name} down`}
                  title="Move down"
                  className="px-2 sm:px-3"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden />
                  <span className="ml-1 hidden md:inline">Move down</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={editingId === plan.id ? "default" : "outline"}
                  disabled={busy}
                  aria-label={`Edit ${plan.name}`}
                  aria-expanded={editingId === plan.id}
                  className="px-2 sm:px-3"
                  onClick={() => {
                    setEditingId(editingId === plan.id ? null : plan.id);
                    setPriceChangeAck(false);
                  }}
                >
                  <Pencil className="h-4 w-4" aria-hidden />
                  <span className="ml-1 hidden sm:inline">Edit</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  aria-label={`${plan.is_active ? "Deactivate" : "Activate"} ${plan.name}`}
                  className="px-2 sm:px-3"
                  onClick={() => setConfirmToggle(plan)}
                >
                  <Power className="h-4 w-4" aria-hidden />
                  <span className="ml-1 hidden sm:inline">{plan.is_active ? "Deactivate" : "Activate"}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {plan.description && <p className="text-muted">{plan.description}</p>}
              {plan.stripe_price_sync_ok === false ? (
                <div role="alert" className="rounded-lg border border-red-400 bg-red-50 px-3 py-2 text-sm text-red-950">
                  <p className="font-semibold">Stripe price update failed</p>
                  <p className="mt-1">{plan.stripe_price_sync_message || "The listed price and the Stripe price disagree. Fix before new checkouts."}</p>
                  {plan.stripe_price_sync_at ? <p className="mt-1 text-xs text-red-800">Last attempt {consoleDateTime(plan.stripe_price_sync_at)}</p> : null}
                </div>
              ) : null}
              <SubscriberGap planKey={plan.key} />
              <div className="flex flex-wrap gap-2">
                {ENFORCED_ENTITLEMENTS.map((key) =>
                  plan.entitlements?.[key] === true ? (
                    <Badge key={key} variant="success">
                      {ENTITLEMENT_LABELS[key]}
                    </Badge>
                  ) : null
                )}
                {FUTURE_ENTITLEMENTS.map((key) =>
                  plan.entitlements?.[key] === true ? (
                    <Badge key={key} variant="warning">
                      {ENTITLEMENT_LABELS[key]} · not yet enforced
                    </Badge>
                  ) : null
                )}
              </div>
              <p className="text-muted">
                Limits: {limits.admin_seats == null ? "Unlimited seats" : plural(limits.admin_seats, "seat")} · {limits.storage_gb ?? "—"} GB storage ·{" "}
                {limits.projects_per_month == null ? "unlimited projects" : plural(limits.projects_per_month, "project")}/mo
              </p>
              <details className="rounded-lg border border-border px-3 py-2 text-xs text-muted">
                <summary className="cursor-pointer font-medium text-heading">Stripe details</summary>
                <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)]">
                  <dt>Plan key</dt>
                  <dd className="break-all font-mono">{plan.key}</dd>
                  {plan.stripe_product_id ? (
                    <>
                      <dt>Product</dt>
                      <dd className="break-all font-mono">{plan.stripe_product_id}</dd>
                    </>
                  ) : null}
                  {plan.stripe_price_monthly_id || b?.currentMonthlyPriceId ? (
                    <>
                      <dt>Monthly price</dt>
                      <dd className="break-all font-mono">{plan.stripe_price_monthly_id ?? b?.currentMonthlyPriceId}</dd>
                    </>
                  ) : null}
                  {plan.stripe_price_annual_id || b?.currentAnnualPriceId ? (
                    <>
                      <dt>Annual price</dt>
                      <dd className="break-all font-mono">{plan.stripe_price_annual_id ?? b?.currentAnnualPriceId}</dd>
                    </>
                  ) : null}
                  {plan.stripe_price_sync_mode ? (
                    <>
                      <dt>Mode</dt>
                      <dd>{plan.stripe_price_sync_mode}</dd>
                    </>
                  ) : null}
                </dl>
              </details>
              {editing?.id === plan.id && <PlanForm plan={plan} mode="edit" />}
            </CardContent>
          </Card>
        );
      })}

      <ConfirmAction
        open={Boolean(confirmToggle)}
        onClose={() => setConfirmToggle(null)}
        onConfirm={() => confirmToggle && void toggleActive(confirmToggle)}
        busy={busy}
        destructive={Boolean(confirmToggle?.is_active)}
        title={confirmToggle ? `${confirmToggle.is_active ? "Deactivate" : "Activate"} ${confirmToggle.name}?` : ""}
        confirmLabel={confirmToggle?.is_active ? "Deactivate plan" : "Activate plan"}
        consequences={
          confirmToggle
            ? confirmToggle.is_active
              ? [
                  `New checkouts and sign-ups can no longer choose ${confirmToggle.name}.`,
                  `Businesses already on ${confirmToggle.name} lose its plan features (for example custom branding) until it is active again.`,
                  "Their Stripe subscriptions are not changed or canceled, so they keep being billed.",
                ]
              : [
                  `${confirmToggle.name} can be chosen at checkout again${confirmToggle.is_public ? " and appears on pricing" : " (it stays hidden from public pricing)"}.`,
                  `Businesses already on ${confirmToggle.name} get its plan features back.`,
                ]
            : []
        }
      />
    </div>
  );
}
