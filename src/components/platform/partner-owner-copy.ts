/**
 * Owner-voice words for the partner pages of the Platform Console. The partner portal has its own
 * copy written to the partner ("Your payout account…"); these say the same things to the owner.
 * Pure functions, safe on server and client.
 */

import type { ConsoleTone } from "@/lib/platform-labels";
import { humanize } from "@/lib/platform-labels";

export function usd(cents: number): string {
  const v = cents / 100;
  return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Why a partner won't be paid on this run, said to the owner. */
export function ownerSkipReason(reason: string | undefined | null, opts?: { minimumCents?: number; requirementsSummary?: string | null }): string {
  switch (reason) {
    case "partner_not_active":
      return "Partner is suspended.";
    case "partner_not_found":
      return "Partner not found.";
    case "commission_ineligible":
      return "Demo partner: commissions are turned off.";
    case "connect_not_linked":
      return "No payout account connected yet.";
    case "connect_payouts_disabled":
      return "Stripe has paused payouts on their account.";
    case "connect_requirements_due":
      return opts?.requirementsSummary ? `Stripe needs more info: ${opts.requirementsSummary}` : "Stripe needs more info from the partner.";
    case "connect_not_ready":
      return "Payout account isn't ready yet.";
    case "mode_mismatch":
      return "Payout account was set up in the other Stripe mode; the partner must reconnect.";
    case "below_minimum_threshold":
      return opts?.minimumCents != null ? `Owed amount is under the ${usd(opts.minimumCents)} minimum.` : "Owed amount is under the minimum.";
    case "negative_balance":
      return "Refunds exceed new earnings; the balance is negative.";
    case "zero_payable":
      return "Nothing owed yet.";
    case "already_paid_this_period":
      return "Already paid this month.";
    case "insufficient_platform_balance":
      return "Not enough available in your Stripe balance.";
    case "kill_switch":
      return "Stopped by the emergency stop.";
    default:
      return reason ? humanize(reason) : "—";
  }
}

export type PayoutAccountState = "connected" | "needs_info" | "missing";

/** Stripe Connect status → the three states the owner cares about. */
export function payoutAccountState(status: string | null | undefined): PayoutAccountState {
  if (status === "ready") return "connected";
  if (!status || status === "not_connected") return "missing";
  return "needs_info";
}

export function payoutAccountLabel(state: PayoutAccountState): { label: string; tone: ConsoleTone } {
  if (state === "connected") return { label: "Connected", tone: "good" };
  if (state === "needs_info") return { label: "Needs info", tone: "warn" };
  return { label: "Not connected", tone: "neutral" };
}

/** One sentence about the partner's payout account, for the owner. */
export function payoutAccountSentence(status: string | null | undefined, partnerName: string): string {
  switch (status) {
    case "ready":
      return `${partnerName} can receive payouts. Money goes to the bank account they added in Stripe.`;
    case "pending":
      return `${partnerName} started Stripe setup but Stripe hasn't finished verifying them.`;
    case "action_required":
      return `Stripe needs more information from ${partnerName} before payouts can go out. They finish this from their partner portal.`;
    case "restricted":
      return `Stripe has restricted ${partnerName}'s account until verification is done.`;
    case "disabled":
      return `${partnerName}'s payout account is disabled. They need to reconnect from their partner portal.`;
    default:
      return `${partnerName} hasn't connected a payout account. They do this from their partner portal; you can't set it up for them.`;
  }
}

export function taxStatusLabel(status: "complete" | "action_required" | "pending" | "unavailable"): { label: string; tone: ConsoleTone } {
  switch (status) {
    case "complete":
      return { label: "On file with Stripe", tone: "good" };
    case "action_required":
      return { label: "Stripe needs tax info", tone: "warn" };
    case "pending":
      return { label: "Pending in Stripe", tone: "info" };
    default:
      return { label: "Not available", tone: "neutral" };
  }
}

export function partnerStatusLabel(status: string | null | undefined): { label: string; tone: ConsoleTone } {
  if (status === "active") return { label: "Active", tone: "good" };
  if (status === "suspended") return { label: "Suspended", tone: "bad" };
  return { label: humanize(status), tone: "neutral" };
}

/** Ledger row status → words. */
export function commissionStatusLabel(status: string): { label: string; tone: ConsoleTone } {
  switch (status) {
    case "pending":
      return { label: "On hold", tone: "info" };
    case "payable":
      return { label: "Owed", tone: "warn" };
    case "paid":
      return { label: "Paid", tone: "good" };
    case "reversal":
      return { label: "Refund reversal", tone: "bad" };
    case "adjustment":
      return { label: "Adjustment", tone: "accent" };
    default:
      return { label: humanize(status), tone: "neutral" };
  }
}

type Meta = Record<string, unknown> | null | undefined;
const num = (m: Meta, k: string): number | null => (m && typeof m[k] === "number" ? (m[k] as number) : null);
const str = (m: Meta, k: string): string | null => (m && typeof m[k] === "string" && m[k] ? (m[k] as string) : null);

/** Audit event → a readable sentence (details stay in a collapsible underneath). */
export function partnerActivitySentence(action: string, metadata: Meta): string {
  const amount = num(metadata, "amountCents") ?? num(metadata, "totalAmountCents");
  switch (action) {
    case "partner.create":
      return "Partner account created";
    case "partner.update": {
      const patch = metadata && typeof metadata.patch === "object" && metadata.patch ? Object.keys(metadata.patch as object) : [];
      return patch.length ? `Settings changed: ${patch.map((k) => humanize(k).toLowerCase()).join(", ")}` : "Settings changed";
    }
    case "partner.delete":
      return "Partner deleted";
    case "partner.application_approve":
      return "Application approved";
    case "partner.application_decline":
      return "Application declined";
    case "partner.invite":
    case "partner.invite_send":
      return metadata && metadata.sent === false ? "Invite email could not be sent" : `Invite sent${str(metadata, "email") ? ` to ${str(metadata, "email")}` : ""}`;
    case "partner.invite_accept":
      return "Partner accepted the invite and set up their login";
    case "partner.commission_eligibility":
      return metadata?.after === false ? "Commissions turned off for this partner" : "Commissions turned on for this partner";
    case "partner.payout":
      return amount != null ? `Payout of ${usd(amount)} recorded` : "Payout recorded";
    case "partner.adjustment":
      return amount != null ? (amount < 0 ? `Debit adjustment of ${usd(Math.abs(amount))} added` : `Credit adjustment of ${usd(amount)} added`) : "Adjustment added";
    case "partner.payout_run":
      return amount != null ? `Payout run sent ${usd(amount)}` : "Included in a payout run";
    case "partner.payout_run.insufficient_balance":
      return "Payout skipped: not enough in the Stripe balance";
    case "partner.payout_automation_settings":
      return "Automatic payout settings changed";
    case "partner.landing_upsert":
      return "Landing page created";
    case "partner.landing_content_update":
      return "Landing page text updated";
    case "partner.landing_photo_clear":
      return "Landing page photo removed";
    case "partner.landing_slug_change":
      return str(metadata, "to") ? `Landing page address changed to /${str(metadata, "to")}` : "Landing page address changed";
    case "partner.landing_active":
      return metadata?.isActive === false ? "Landing page turned off" : "Landing page turned on";
    case "partner.referral_remove":
      return "Referral removed";
    case "partner.referral_remove_stripe_retry":
      return "Retried removing the referral discount in Stripe";
    case "partner.referral_cookie_clear":
      return "Referral cookie cleared";
    default:
      return humanize(action.replace(/^partner\./, "").replace(/\./g, " "));
  }
}

/** Flatten audit metadata into label/value pairs for the details collapsible. */
export function activityDetails(metadata: Meta): Array<{ label: string; value: string }> {
  if (!metadata) return [];
  const out: Array<{ label: string; value: string }> = [];
  for (const [k, v] of Object.entries(metadata)) {
    if (v == null || v === "") continue;
    let value: string;
    if (typeof v === "number" && /cents$/i.test(k)) value = usd(v);
    else if (typeof v === "boolean") value = v ? "Yes" : "No";
    else if (typeof v === "object") value = JSON.stringify(v);
    else value = String(v);
    out.push({ label: humanize(k.replace(/Cents$/, "").replace(/([a-z])([A-Z])/g, "$1 $2")), value });
  }
  return out;
}
