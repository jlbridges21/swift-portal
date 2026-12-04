import { humanize } from "@/lib/platform-labels";

/**
 * Plain words for platform audit actions. `label` is for pickers and table cells; `sentence` reads
 * as a line in an activity feed, with {business} replaced by the business name (or dropped).
 */
const ACTIONS: Record<string, { label: string; sentence: string }> = {
  "business.create": { label: "Business created", sentence: "Created {business}" },
  "business.update": { label: "Business details changed", sentence: "Changed details of {business}" },
  "business.suspend": { label: "Business suspended", sentence: "Suspended {business}" },
  "business.reactivate": { label: "Business reactivated", sentence: "Reactivated {business}" },
  "business.soft_delete": { label: "Business deleted (kept data)", sentence: "Deleted {business} (data kept)" },
  "business.restore": { label: "Business restored", sentence: "Restored {business}" },
  "business.hard_delete": { label: "Business permanently deleted", sentence: "Permanently deleted {business}" },
  "business.data_purge": { label: "Client data deleted (90-day retention)", sentence: "Deleted the client data, projects and media of {business} (90-day retention)" },
  "business.retention_exempt": { label: "Data retention exemption changed", sentence: "Changed the data retention exemption of {business}" },
  "business.plan_change": { label: "Plan changed", sentence: "Changed the plan of {business}" },
  "business.subscription_change": { label: "Subscription changed", sentence: "Changed the subscription of {business}" },
  "business.comp_grant": { label: "Free access given", sentence: "Gave free access to {business}" },
  "business.comp_revoke": { label: "Free access ended", sentence: "Ended free access for {business}" },
  "admin.invite": { label: "Admin invited", sentence: "Invited an admin to {business}" },
  "admin.invite_resend": { label: "Admin invite re-sent", sentence: "Re-sent an admin invite for {business}" },
  "admin.password_reset_email": { label: "Password reset sent", sentence: "Sent a password reset for {business}" },
  "admin.temp_password_set": { label: "Temporary password set", sentence: "Set a temporary password for {business}" },
  "admin.demoted_to_staff": { label: "Admin changed to staff", sentence: "Changed an admin to staff at {business}" },
  "impersonation.start": { label: "Started viewing as", sentence: "Started viewing as {business}" },
  "impersonation.stop": { label: "Stopped viewing as", sentence: "Stopped viewing as {business}" },
  "impersonation.allow_writes": { label: "Allowed changes while viewing as", sentence: "Allowed changes while viewing as {business}" },
  "impersonation.request": { label: "Viewed as (page view)", sentence: "Viewed as {business}" },
  "plan.create": { label: "Plan created", sentence: "Created a plan" },
  "plan.update": { label: "Plan edited", sentence: "Edited a plan" },
  "plan.activate": { label: "Plan turned on", sentence: "Turned on a plan" },
  "plan.deactivate": { label: "Plan turned off", sentence: "Turned off a plan" },
  "plan.reorder": { label: "Plans reordered", sentence: "Reordered plans" },
  "partner.create": { label: "Partner added", sentence: "Added a partner" },
  "partner.update": { label: "Partner edited", sentence: "Edited a partner" },
  "partner.delete": { label: "Partner removed", sentence: "Removed a partner" },
  "partner.invite": { label: "Partner invited", sentence: "Invited a partner" },
  "partner.invite_send": { label: "Partner invite sent", sentence: "Sent a partner invite" },
  "partner.invite_accept": { label: "Partner invite accepted", sentence: "A partner accepted an invite" },
  "partner.application_approve": { label: "Partner application approved", sentence: "Approved a partner application" },
  "partner.application_decline": { label: "Partner application declined", sentence: "Declined a partner application" },
  "partner.payout": { label: "Partner paid", sentence: "Paid a partner" },
  "partner.payout_run": { label: "Partner payout run", sentence: "Ran partner payouts" },
  "partner.payout_run.insufficient_balance": { label: "Payout run short of funds", sentence: "Partner payouts stopped: not enough balance" },
  "partner.payout_automation_settings": { label: "Payout automation changed", sentence: "Changed partner payout automation" },
  "partner.adjustment": { label: "Partner balance adjusted", sentence: "Adjusted a partner balance" },
  "partner.landing_upsert": { label: "Partner page saved", sentence: "Saved a partner page" },
  "partner.landing_content_update": { label: "Partner page edited", sentence: "Edited a partner page" },
  "partner.landing_slug_change": { label: "Partner page address changed", sentence: "Changed a partner page address" },
  "partner.landing_active": { label: "Partner page turned on/off", sentence: "Turned a partner page on or off" },
  "partner.landing_photo_clear": { label: "Partner page photo removed", sentence: "Removed a partner page photo" },
  "partner.referral_remove": { label: "Referral removed", sentence: "Removed the partner referral from {business}" },
  "partner.referral_remove_stripe_retry": { label: "Referral removal retried", sentence: "Retried removing the referral discount for {business}" },
  "partner.commission_eligibility": { label: "Commission eligibility changed", sentence: "Changed commission eligibility for {business}" },
  "partner.referral_cookie_clear": { label: "Referral cleared from browser", sentence: "Cleared a partner referral from this browser" },
  "signup.admin_demo_start": { label: "Demo sign-up started", sentence: "Started a demo sign-up" },
  "signup.admin_demo_bypass": { label: "Demo sign-up (no referral)", sentence: "Created {business} as a demo sign-up" },
  "lifecycle_email.send": { label: "Lifecycle email sent", sentence: "Sent a lifecycle email to {business}" },
  "lifecycle_email.test_send": { label: "Lifecycle test email sent", sentence: "Sent a lifecycle test email" },
  "lifecycle_email.template_update": { label: "Lifecycle email edited", sentence: "Edited a lifecycle email" },
  "lifecycle_email.suppress": { label: "Lifecycle emails turned on/off", sentence: "Changed lifecycle emails for {business}" },
  "economics.assumptions_updated": { label: "Cost assumptions changed", sentence: "Changed cost assumptions" },
  "seo.opportunity.reviewed": { label: "SEO idea reviewed", sentence: "Reviewed an SEO idea" },
  "seo.opportunity.dismissed": { label: "SEO idea dismissed", sentence: "Dismissed an SEO idea" },
  "seo.opportunity.reopened": { label: "SEO idea reopened", sentence: "Reopened an SEO idea" },
  "seo.index_snapshot": { label: "Search index snapshot", sentence: "Took a search index snapshot" },
  "staff.updated": { label: "Staff edited", sentence: "Edited staff at {business}" },
  "staff.invite_sent": { label: "Staff invited", sentence: "Invited staff to {business}" },
  "staff.invite_attached": { label: "Staff account attached", sentence: "Attached a staff account to {business}" },
  "staff.password_reset_sent": { label: "Staff password reset sent", sentence: "Sent a staff password reset for {business}" },
  "staff.promoted_to_admin": { label: "Staff made admin", sentence: "Made a staff member admin at {business}" },
  "staff.project_assigned": { label: "Staff assigned to project", sentence: "Assigned staff to a project at {business}" },
  "staff.project_unassigned": { label: "Staff removed from project", sentence: "Removed staff from a project at {business}" },
};

export const VIEWED_AS_ACTION = "impersonation.request";

/** Known actions for the Action filter, sorted by label. */
export const AUDIT_ACTION_OPTIONS = Object.entries(ACTIONS)
  .map(([value, a]) => ({ value, label: a.label }))
  .sort((a, b) => a.label.localeCompare(b.label));

function fallbackLabel(action: string): string {
  return humanize(action.replace(/\./g, " "));
}

export function auditActionLabel(action: string): string {
  return ACTIONS[action]?.label ?? fallbackLabel(action);
}

export function auditSentence(action: string, businessName: string | null): string {
  const a = ACTIONS[action];
  if (!a) return businessName ? `${fallbackLabel(action)} · ${businessName}` : fallbackLabel(action);
  if (!a.sentence.includes("{business}")) return a.sentence;
  return a.sentence.replace("{business}", businessName || "a business");
}

/** A short readable line from audit metadata, e.g. "plan: studio → pro · reason: Beta tester". */
export function auditMetaSummary(meta: unknown, max = 3): string {
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) return "";
  const parts: string[] = [];
  for (const [key, value] of Object.entries(meta as Record<string, unknown>)) {
    if (parts.length >= max) break;
    if (value == null || value === "") continue;
    if (/(_id|Id)$/.test(key) || key === "id") continue;
    let text: string;
    if (typeof value === "object") {
      const v = value as Record<string, unknown>;
      if ("from" in v || "to" in v) text = `${short(v.from)} → ${short(v.to)}`;
      else if ("before" in v || "after" in v) text = `${short(v.before)} → ${short(v.after)}`;
      else continue;
    } else {
      text = short(value);
    }
    parts.push(`${humanize(key).toLowerCase()}: ${text}`);
  }
  return parts.join(" · ");
}

function short(v: unknown): string {
  if (v == null) return "none";
  const s = typeof v === "object" ? JSON.stringify(v) : String(v);
  return s.length > 40 ? `${s.slice(0, 39)}…` : s;
}

export type AuditGroup<T> = { first: T; count: number; latestAt: string; earliestAt: string };

/** Collapse consecutive events with the same action and business into one line with a count. */
export function groupAuditEvents<T extends { action: string; target_business_id: string | null; created_at: string; actor_email?: string | null }>(
  rows: T[]
): AuditGroup<T>[] {
  const groups: AuditGroup<T>[] = [];
  for (const row of rows) {
    const last = groups[groups.length - 1];
    if (
      last &&
      last.first.action === row.action &&
      last.first.target_business_id === row.target_business_id &&
      (last.first.actor_email ?? null) === (row.actor_email ?? null)
    ) {
      last.count += 1;
      last.earliestAt = row.created_at;
    } else {
      groups.push({ first: row, count: 1, latestAt: row.created_at, earliestAt: row.created_at });
    }
  }
  return groups;
}
