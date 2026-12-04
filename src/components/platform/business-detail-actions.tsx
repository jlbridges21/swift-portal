"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ExternalLink, Eye, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ActionMenu, type ActionMenuAnchor, type ActionMenuItem } from "@/components/ui/action-menu";
import {
  ENFORCED_ENTITLEMENTS,
  FUTURE_ENTITLEMENTS,
  ENTITLEMENT_LABELS,
  formatPlanPrice,
  type PlanRow,
} from "@/lib/plan-catalog";
import { SUBSCRIPTION_STATUSES, getSubscriptionState } from "@/lib/subscription";
import { SWIFT_COMP_PROTECTED_BUSINESS_ID, SWIFT_COMP_REVOKE_CONFIRM } from "@/lib/platform-session";
import { subscriptionLabel } from "@/lib/platform-labels";
import { consoleDate, consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { ConsoleSection } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";

/**
 * Client pieces of the business detail page (/platform/businesses/[id]): header actions with
 * in-app confirmations, and one card per job (plan, subscription, free access, emails, admins,
 * identity). Every card calls the same platform API routes as before.
 */

export type DetailBusiness = {
  id: string;
  name: string;
  slug: string;
  custom_domain: string | null;
  plan: string;
  status: string;
  deleted_at: string | null;
  subscription_status: string;
  trial_ends_at: string | null;
  comped_until: string | null;
  comped_reason: string | null;
  lifecycle_emails_suppressed?: boolean | null;
  billing_email?: string | null;
};

type Admin = {
  id: string;
  email: string;
  full_name: string | null;
  emailConfirmed?: boolean;
  emailConfirmedAt?: string | null;
  lastSignInAt?: string | null;
  mustChangePassword?: boolean;
};

const MANUAL_STATUSES = SUBSCRIPTION_STATUSES.filter((s) => s !== "comped");
const SELECT_CLASS = "mt-1 flex h-11 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading";

type PostResult = {
  error?: string;
  redirect?: string;
  inviteSent?: boolean;
  inviteError?: string | null;
  alreadyExists?: boolean;
  attachedExisting?: boolean;
};

/** Business lifecycle routes still answer with /platform?notice=…; the list now lives at /platform/businesses. */
function consoleRedirect(path: string): string {
  return path.startsWith("/platform?") ? path.replace("/platform?", "/platform/businesses?") : path;
}

function usePlatformRequest() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function send(path: string, init: { method?: "POST" | "PATCH"; body?: unknown } = {}): Promise<(PostResult & Record<string, unknown>) | null> {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(path, {
        method: init.method ?? "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: init.body ? JSON.stringify(init.body) : "{}",
      });
      const data = (await res.json().catch(() => ({}))) as PostResult & Record<string, unknown>;
      if (!res.ok) throw new Error(data.error || "That didn't work. Try again.");
      if (data.redirect) {
        router.push(consoleRedirect(data.redirect));
        router.refresh();
        return data;
      }
      if (typeof data.inviteSent === "boolean") {
        if (data.inviteSent) {
          setNotice(
            data.attachedExisting
              ? data.alreadyExists && !data.inviteError
                ? "Their existing account was added as an admin. They can sign in with their current password."
                : "Their existing account was added as an admin and the email was sent."
              : data.alreadyExists
                ? "Invite sent again. They already had an account."
                : "Invite sent."
          );
        } else {
          setError(data.inviteError || "Saved, but the invite email didn't send. Use Resend invite.");
        }
      }
      router.refresh();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
      return null;
    } finally {
      setBusy(false);
    }
  }

  return { busy, error, notice, setError, setNotice, send };
}

function Feedback({ error, notice }: { error: string | null; notice: string | null }) {
  if (!error && !notice) return null;
  return (
    <p role={error ? "alert" : "status"} className={`rounded-lg border px-3 py-2 text-sm ${error ? "border-red-200 bg-red-50 text-red-800" : "border-teal-200 bg-teal-50 text-teal-900"}`}>
      {error ?? notice}
    </p>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Header actions                                                                                */
/* -------------------------------------------------------------------------------------------- */

type Pending = "suspend" | "reactivate" | "soft_delete" | "restore" | "hard_delete" | "revoke_comp" | null;

export function BusinessHeaderActions({
  business,
  portalUrl,
  isProtected,
  isComped,
}: {
  business: DetailBusiness;
  portalUrl: string;
  isProtected: boolean;
  isComped: boolean;
}) {
  const { busy, error, send } = usePlatformRequest();
  const [menu, setMenu] = useState<ActionMenuAnchor | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const deleted = Boolean(business.deleted_at);
  const suspended = business.status === "suspended";

  const items: ActionMenuItem[] = [
    suspended
      ? { id: "reactivate", label: "Reactivate", description: "Let them sign in again", onSelect: () => setPending("reactivate"), disabled: deleted }
      : { id: "suspend", label: "Suspend", description: "Sign everyone out; keep data", onSelect: () => setPending("suspend"), disabled: deleted },
    ...(deleted
      ? [{ id: "restore", label: "Restore", description: "Undo the delete", onSelect: () => setPending("restore"), disabled: isProtected }]
      : [
          {
            id: "soft_delete",
            label: "Delete",
            description: isProtected ? "Protected business" : "Block sign-in; keep data",
            onSelect: () => setPending("soft_delete"),
            disabled: isProtected,
          },
        ]),
    ...(isComped ? [{ id: "revoke_comp", label: "End free access", description: "They start paying or trialing", onSelect: () => setPending("revoke_comp") }] : []),
    { type: "separator", id: "sep" },
    {
      id: "hard_delete",
      label: "Permanently delete…",
      description: isProtected ? "Protected business" : "Erase everything; can't be undone",
      destructive: true,
      disabled: isProtected,
      onSelect: () => setPending("hard_delete"),
    },
  ];

  const close = () => !busy && setPending(null);
  const run = async (path: string, body?: unknown) => {
    await send(path, { body });
    setPending(null);
  };

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="accent"
          disabled={busy || deleted}
          onClick={() => void send("/api/platform/impersonate", { body: { action: "start", businessId: business.id } })}
        >
          <Eye className="h-4 w-4" aria-hidden />
          View as this business
        </Button>
        <a href={portalUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-heading hover:bg-subtle">
          Open portal
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
        <Button
          ref={moreRef}
          type="button"
          variant="outline"
          aria-haspopup="menu"
          aria-expanded={menu != null}
          disabled={busy}
          onClick={() => moreRef.current && setMenu({ kind: "element", element: moreRef.current })}
        >
          More
          <MoreHorizontal className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      {error ? <p role="alert" className="max-w-sm text-sm text-red-700 sm:text-right">{error}</p> : null}

      <ActionMenu anchor={menu} onClose={() => setMenu(null)} items={items} title={business.name} />

      <ConfirmAction
        open={pending === "suspend"}
        onClose={close}
        busy={busy}
        title={`Suspend ${business.name}?`}
        consequences={[
          "Their admins, staff and clients are signed out and can't sign in.",
          "Their data is kept. You can reactivate them from this page.",
        ]}
        confirmLabel="Suspend"
        destructive
        onConfirm={() => void run(`/api/platform/businesses/${business.id}/suspend`)}
      />
      <ConfirmAction
        open={pending === "reactivate"}
        onClose={close}
        busy={busy}
        title={`Reactivate ${business.name}?`}
        consequences={["Their admins, staff and clients can sign in again."]}
        confirmLabel="Reactivate"
        onConfirm={() => void run(`/api/platform/businesses/${business.id}/reactivate`)}
      />
      <ConfirmAction
        open={pending === "soft_delete"}
        onClose={close}
        busy={busy}
        title={`Delete ${business.name}?`}
        consequences={[
          "Nobody at this business can sign in, and their portal stops working.",
          "All their data is kept. You can restore them from this page.",
        ]}
        confirmLabel="Delete"
        destructive
        onConfirm={() => void run(`/api/platform/businesses/${business.id}/delete`)}
      />
      <ConfirmAction
        open={pending === "restore"}
        onClose={close}
        busy={busy}
        title={`Restore ${business.name}?`}
        consequences={["Their admins and clients can sign in again.", "Their portal works again."]}
        confirmLabel="Restore"
        onConfirm={() => void run(`/api/platform/businesses/${business.id}/restore`)}
      />
      <ConfirmAction
        open={pending === "hard_delete"}
        onClose={close}
        busy={busy}
        title={`Permanently delete ${business.name}?`}
        description="This erases the business completely. Use Delete instead if you might need it again."
        consequences={[
          "Removes all clients, projects, invoices, messages and other records.",
          "Deletes every admin, staff and client sign-in account.",
          "Deletes every stored photo, video and file.",
          "Deletes their Stripe customer.",
          "This can't be undone.",
        ]}
        typeToConfirm={business.slug}
        confirmLabel="Permanently delete"
        destructive
        // The route still checks for the literal "DELETE"; the slug is what the person types.
        onConfirm={() => void run(`/api/platform/businesses/${business.id}/hard-delete`, { confirm: "DELETE" })}
      />
      <RevokeCompDialog business={business} open={pending === "revoke_comp"} onClose={() => setPending(null)} />
    </div>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Free access (comp)                                                                            */
/* -------------------------------------------------------------------------------------------- */

function RevokeCompDialog({ business, open, onClose }: { business: DetailBusiness; open: boolean; onClose: () => void }) {
  const { busy, error, send } = usePlatformRequest();
  const [nextStatus, setNextStatus] = useState<"canceled" | "trialing">("canceled");
  const [trialEndsAt, setTrialEndsAt] = useState("");
  const isSwiftComp = business.id === SWIFT_COMP_PROTECTED_BUSINESS_ID;

  return (
    <ConfirmAction
      open={open}
      onClose={() => !busy && onClose()}
      busy={busy}
      title={`End free access for ${business.name}?`}
      confirmLabel="End free access"
      destructive
      typeToConfirm={isSwiftComp ? SWIFT_COMP_REVOKE_CONFIRM : undefined}
      consequences={
        nextStatus === "canceled"
          ? ["They lose access to the app until they subscribe.", "Their data is kept."]
          : ["They move to a trial and must subscribe before it ends.", "Their data is kept."]
      }
      description={
        <div className="space-y-3">
          {isSwiftComp ? <p className="text-amber-800">This is the platform owner&apos;s business.</p> : null}
          <div>
            <Label htmlFor="revokeNext">After free access ends</Label>
            <select id="revokeNext" value={nextStatus} onChange={(e) => setNextStatus(e.target.value as "canceled" | "trialing")} className={SELECT_CLASS}>
              <option value="canceled">Ask them to subscribe now</option>
              <option value="trialing">Give them a trial</option>
            </select>
          </div>
          {nextStatus === "trialing" ? (
            <div>
              <Label htmlFor="revokeTrialEndsAt">Trial ends</Label>
              <Input id="revokeTrialEndsAt" type="datetime-local" value={trialEndsAt} onChange={(e) => setTrialEndsAt(e.target.value)} className="mt-1" />
            </div>
          ) : null}
          {error ? <p className="text-red-700">{error}</p> : null}
        </div>
      }
      onConfirm={() =>
        void (async () => {
          const ok = await send(`/api/platform/businesses/${business.id}/comp`, {
            body: {
              action: "revoke",
              nextStatus,
              trialEndsAt: nextStatus === "trialing" ? trialEndsAt.trim() || null : null,
              confirm: isSwiftComp ? SWIFT_COMP_REVOKE_CONFIRM : undefined,
            },
          });
          if (ok) onClose();
        })()
      }
    />
  );
}

export function BusinessCompCard({ business }: { business: DetailBusiness }) {
  const { busy, error, notice, send } = usePlatformRequest();
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [duration, setDuration] = useState<"permanent" | "until">("permanent");
  const sub = getSubscriptionState(business);

  return (
    <ConsoleSection
      id="comp"
      title="Free access"
      description="They keep their plan's features and are never billed."
    >
      <div className="space-y-4">
        <Feedback error={error} notice={notice} />
        {sub.isComped ? (
          <>
            <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted">Ends</dt>
                <dd className="font-medium text-heading">
                  {business.comped_until == null
                    ? "Free access, no end date"
                    : `${consoleDate(business.comped_until)}${sub.daysLeftInComp != null ? ` (in ${sub.daysLeftInComp} days)` : ""}`}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Reason</dt>
                <dd className="font-medium text-heading">{business.comped_reason || "—"}</dd>
              </div>
            </dl>
            <Button type="button" variant="outline" onClick={() => setRevokeOpen(true)} disabled={busy}>
              End free access
            </Button>
            <RevokeCompDialog business={business} open={revokeOpen} onClose={() => setRevokeOpen(false)} />
          </>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const untilRaw = String(form.get("compedUntil") ?? "").trim();
              void send(`/api/platform/businesses/${business.id}/comp`, {
                body: { action: "grant", reason: form.get("reason"), compedUntil: duration === "permanent" ? null : untilRaw || null },
              });
            }}
          >
            <div>
              <Label htmlFor="compReason">Reason</Label>
              <Input id="compReason" name="reason" required placeholder="Beta tester, founding partner…" className="mt-1" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="compDuration">How long</Label>
                <select id="compDuration" value={duration} onChange={(e) => setDuration(e.target.value as "permanent" | "until")} className={SELECT_CLASS}>
                  <option value="permanent">No end date</option>
                  <option value="until">Until a date</option>
                </select>
              </div>
              {duration === "until" ? (
                <div>
                  <Label htmlFor="compedUntil">Ends</Label>
                  <Input id="compedUntil" name="compedUntil" type="datetime-local" required className="mt-1" />
                </div>
              ) : null}
            </div>
            <Button type="submit" disabled={busy}>
              Give free access
            </Button>
          </form>
        )}
      </div>
    </ConsoleSection>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Subscription and plan                                                                         */
/* -------------------------------------------------------------------------------------------- */

export function BusinessSubscriptionCard({ business }: { business: DetailBusiness }) {
  const { busy, error, notice, send, setNotice } = usePlatformRequest();
  const sub = getSubscriptionState(business);
  const shown = sub.isComped ? subscriptionLabel("comped") : sub.requiresPayment && sub.status === "trialing" ? subscriptionLabel("trial_expired") : subscriptionLabel(sub.status);
  const trialDefault = business.trial_ends_at ? new Date(business.trial_ends_at).toISOString().slice(0, 16) : "";

  return (
    <ConsoleSection title="Subscription" description="Normally set by Stripe. Change it here only to fix a problem or for testing.">
      <div className="space-y-4">
        <Feedback error={error} notice={notice} />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <ConsoleBadge tone={shown.tone}>{shown.label}</ConsoleBadge>
          {sub.daysLeftInTrial != null && !sub.requiresPayment ? <span className="text-muted">Trial ends in {sub.daysLeftInTrial} days</span> : null}
          {sub.requiresPayment ? <span className="text-amber-800">They can&apos;t use the app until they pay.</span> : null}
          {business.trial_ends_at ? <span className="text-muted">Trial end: {consoleDateTime(business.trial_ends_at)}</span> : null}
        </div>
        {sub.isComped ? (
          <p className="text-sm text-muted">This business has free access. End it first to change the subscription.</p>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const trialRaw = String(form.get("trialEndsAt") ?? "").trim();
              void send(`/api/platform/businesses/${business.id}`, {
                method: "PATCH",
                body: { subscriptionStatus: form.get("subscriptionStatus"), trialEndsAt: trialRaw === "" ? null : trialRaw },
              }).then((ok) => ok && setNotice("Subscription saved."));
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="subscriptionStatus">Status</Label>
                <select
                  id="subscriptionStatus"
                  name="subscriptionStatus"
                  defaultValue={business.subscription_status === "comped" ? "active" : business.subscription_status}
                  className={SELECT_CLASS}
                >
                  {MANUAL_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {subscriptionLabel(status).label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="trialEndsAt">Trial ends (UTC)</Label>
                <Input id="trialEndsAt" name="trialEndsAt" type="datetime-local" defaultValue={trialDefault} className="mt-1" />
                <p className="mt-1 text-xs text-muted">Leave empty for no trial end date.</p>
              </div>
            </div>
            <Button type="submit" disabled={busy}>
              Save subscription
            </Button>
          </form>
        )}
      </div>
    </ConsoleSection>
  );
}

export function BusinessPlanCard({ business, plans, currentPlan }: { business: DetailBusiness; plans: PlanRow[]; currentPlan: PlanRow | null }) {
  const { busy, error, notice, send, setNotice } = usePlatformRequest();
  const limits = (currentPlan?.limits ?? {}) as { admin_seats?: number | null; storage_gb?: number | null; projects_per_month?: number | null };

  return (
    <ConsoleSection title="Plan" description="Which features this business gets.">
      <div className="space-y-4">
        <Feedback error={error} notice={notice} />
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void send(`/api/platform/businesses/${business.id}`, { method: "PATCH", body: { plan: form.get("plan") } }).then(
              (ok) => ok && setNotice("Plan saved.")
            );
          }}
        >
          <div className="min-w-0 flex-1 sm:max-w-sm">
            <Label htmlFor="plan">Plan</Label>
            <select id="plan" name="plan" defaultValue={business.plan} className={SELECT_CLASS}>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.key}>
                  {plan.name} · {formatPlanPrice(plan.price_monthly_cents)}/mo
                  {!plan.is_active ? " (retired)" : ""}
                </option>
              ))}
              {!plans.some((p) => p.key === business.plan) && <option value={business.plan}>{business.plan} (current)</option>}
            </select>
          </div>
          <Button type="submit" disabled={busy}>
            Change plan
          </Button>
        </form>

        {currentPlan ? (
          <div className="space-y-2 text-sm">
            {!currentPlan.is_active ? (
              <p className="text-amber-800">This plan is retired, so none of its features are switched on. Move them to a current plan.</p>
            ) : null}
            <div className="flex flex-wrap gap-1.5">
              {ENFORCED_ENTITLEMENTS.map((key) => (
                <ConsoleBadge key={key} tone={currentPlan.entitlements?.[key] === true ? "good" : "neutral"}>
                  {ENTITLEMENT_LABELS[key]}
                  {currentPlan.entitlements?.[key] === true ? "" : ": off"}
                </ConsoleBadge>
              ))}
              {FUTURE_ENTITLEMENTS.map((key) =>
                currentPlan.entitlements?.[key] === true ? (
                  <ConsoleBadge key={key} tone="info" title="Included in the plan but not switched on in the app yet">
                    {ENTITLEMENT_LABELS[key]}: coming soon
                  </ConsoleBadge>
                ) : null
              )}
            </div>
            <p className="text-muted">
              {limits.admin_seats == null ? "Unlimited seats" : `${limits.admin_seats} seats`} · {limits.storage_gb ?? "—"} GB storage ·{" "}
              {limits.projects_per_month == null ? "unlimited projects" : `${limits.projects_per_month} projects a month`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-amber-800">Plan &ldquo;{business.plan}&rdquo; doesn&apos;t exist, so no features are switched on. Pick a plan above.</p>
        )}
      </div>
    </ConsoleSection>
  );
}

export function BusinessLifecycleEmailsCard({ business }: { business: DetailBusiness }) {
  const { busy, error, notice, send } = usePlatformRequest();
  const suppressed = Boolean(business.lifecycle_emails_suppressed);
  return (
    <ConsoleSection title="Trial and billing emails" description="Emails ShootPortal sends this business about its trial and billing. Businesses with free access never get them.">
      <div className="space-y-3 text-sm">
        <Feedback error={error} notice={notice} />
        <p className="text-muted">
          Sent to{" "}
          {business.billing_email?.trim() ? <span className="font-medium text-heading">{business.billing_email}</span> : "all of their admins (no billing email set)"}.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <ConsoleBadge tone={suppressed ? "warn" : "good"}>{suppressed ? "Turned off" : "On"}</ConsoleBadge>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => void send(`/api/platform/businesses/${business.id}/lifecycle-emails`, { body: { suppressed: !suppressed } })}
          >
            {suppressed ? "Turn on" : "Turn off"}
          </Button>
        </div>
      </div>
    </ConsoleSection>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Admins                                                                                        */
/* -------------------------------------------------------------------------------------------- */

export function BusinessAdminsCard({ business, admins, now }: { business: DetailBusiness; admins: Admin[]; now: number }) {
  const { busy, error, notice, send, setNotice } = usePlatformRequest();
  const [tempPasswordOnce, setTempPasswordOnce] = useState<{ email: string; password: string } | null>(null);
  const [tempFor, setTempFor] = useState<Admin | null>(null);

  return (
    <ConsoleSection title="Admins" description="People who run this business in ShootPortal.">
      <div className="space-y-4">
        <Feedback error={error} notice={notice} />
        {tempPasswordOnce ? (
          <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-3 text-sm text-amber-950">
            <p className="font-medium">Temporary password for {tempPasswordOnce.email}</p>
            <p className="mt-1 break-all font-mono text-base">{tempPasswordOnce.password}</p>
            <p className="mt-2 text-xs">Shown only once. Copy it now and give it to them directly. They&apos;ll choose a new one when they sign in.</p>
            <Button type="button" size="sm" variant="outline" className="mt-2" onClick={() => setTempPasswordOnce(null)}>
              Done
            </Button>
          </div>
        ) : null}

        <ul className="space-y-3 text-sm">
          {admins.length === 0 ? <li className="text-muted">No admins yet. Invite one below so someone can sign in.</li> : null}
          {admins.map((admin) => (
            <li key={admin.id} className="space-y-2 rounded-lg border border-border px-3 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="min-w-0 break-all font-medium text-heading">
                  {admin.full_name || "Admin"} <span className="font-normal text-muted">· {admin.email}</span>
                </span>
                {admin.emailConfirmed === false ? <ConsoleBadge tone="warn">Email not confirmed</ConsoleBadge> : null}
                {admin.mustChangePassword ? <ConsoleBadge tone="warn">Must change password</ConsoleBadge> : null}
              </div>
              <p className="text-xs text-muted">
                {admin.lastSignInAt ? (
                  <span title={consoleDateTime(admin.lastSignInAt)}>Last signed in {consoleRelative(admin.lastSignInAt, now)}</span>
                ) : (
                  "Never signed in"
                )}
                {admin.emailConfirmedAt ? ` · email confirmed ${consoleDate(admin.emailConfirmedAt)}` : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() =>
                    void send(`/api/platform/businesses/${business.id}/admins/${admin.id}/recovery`, { body: { action: "send_reset" } }).then(
                      (ok) => ok && setNotice(`Password reset email sent to ${admin.email}.`)
                    )
                  }
                >
                  Send password reset
                </Button>
                <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setTempFor(admin)}>
                  Set temporary password
                </Button>
                {admin.emailConfirmed === false ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    onClick={() => void send(`/api/platform/businesses/${business.id}/invite`, { body: { email: admin.email, fullName: admin.full_name, resend: true } })}
                  >
                    Resend invite
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        <form
          className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            const formEl = event.currentTarget;
            const form = new FormData(formEl);
            void send(`/api/platform/businesses/${business.id}/invite`, { body: { email: form.get("email"), fullName: form.get("fullName") } });
            formEl.reset();
          }}
        >
          <div>
            <Label htmlFor="inviteEmail">Invite an admin</Label>
            <Input id="inviteEmail" name="email" type="email" required placeholder="name@studio.com" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="inviteName">Name (optional)</Label>
            <Input id="inviteName" name="fullName" className="mt-1" />
          </div>
          <Button type="submit" disabled={busy}>
            Send invite
          </Button>
        </form>
      </div>

      <ConfirmAction
        open={tempFor != null}
        onClose={() => !busy && setTempFor(null)}
        busy={busy}
        title={`Set a temporary password for ${tempFor?.email ?? ""}?`}
        description="Use this only when they can't get email."
        consequences={[
          "Their current password stops working.",
          "We create the password; it's shown to you once.",
          "They must choose a new password when they sign in.",
        ]}
        typeToConfirm="SET TEMP PASSWORD"
        confirmLabel="Set temporary password"
        destructive
        onConfirm={() =>
          void (async () => {
            const admin = tempFor;
            if (!admin) return;
            const data = await send(`/api/platform/businesses/${business.id}/admins/${admin.id}/recovery`, {
              body: { action: "set_temp_password", confirm: "SET TEMP PASSWORD" },
            });
            setTempFor(null);
            if (data && typeof data.temporaryPassword === "string") {
              setTempPasswordOnce({ email: admin.email, password: data.temporaryPassword });
              setNotice("Temporary password set. It's shown once above.");
            }
          })()
        }
      />
    </ConsoleSection>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Settings tab                                                                                  */
/* -------------------------------------------------------------------------------------------- */

export function BusinessIdentityCard({ business }: { business: DetailBusiness }) {
  const { busy, error, notice, send, setNotice } = usePlatformRequest();
  return (
    <ConsoleSection title="Name and address" description="Changing the address breaks old portal links that use it.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          void send(`/api/platform/businesses/${business.id}`, { method: "PATCH", body: { name: form.get("name"), slug: form.get("slug") } }).then(
            (ok) => ok && setNotice("Saved.")
          );
        }}
      >
        <Feedback error={error} notice={notice} />
        <div>
          <Label htmlFor="name">Business name</Label>
          <Input id="name" name="name" defaultValue={business.name} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="slug">ShootPortal address</Label>
          <Input id="slug" name="slug" defaultValue={business.slug} required className="mt-1" />
          <p className="mt-1 text-xs text-muted">Used as {"{address}"}.shootportal.app. The custom domain is on the Domain tab.</p>
        </div>
        <Button type="submit" disabled={busy}>
          Save
        </Button>
      </form>
    </ConsoleSection>
  );
}

export function BusinessSettingsJson({ settingsJson }: { settingsJson: string }) {
  const [open, setOpen] = useState(false);
  return (
    <ConsoleSection title="All settings" description="Everything this business has saved, read-only.">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        {open ? "Hide settings" : "Show settings"}
      </button>
      {open ? <pre className="mt-3 max-h-[480px] overflow-auto rounded-lg bg-subtle p-4 text-xs">{settingsJson}</pre> : null}
    </ConsoleSection>
  );
}
