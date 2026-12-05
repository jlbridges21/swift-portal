/**
 * Condition and goal checks against a LifecycleContext. Pure and synchronous.
 */
import type { LifecycleContext } from "@/lib/lifecycle/context";
import type { ConditionKey, GoalKey } from "@/lib/lifecycle/types";

/**
 * Answer a condition step's yes/no question. Flags computed by buildBusinessContext /
 * buildPartnerContext win; the fallbacks keep hand-built contexts (tests, previews) sensible.
 */
export function evaluateCondition(test: ConditionKey, ctx: LifecycleContext): boolean {
  const flag = ctx.flags[test];
  if (typeof flag === "boolean") return flag;
  const meta = ctx.meta;
  switch (test) {
    case "has_project":
      return ctx.setup.project || ctx.stats.projects > 0;
    case "has_branding":
      return ctx.setup.branding;
    case "has_delivery":
      return ctx.setup.delivery || ctx.stats.deliveries > 0;
    case "has_booking_page":
      return ctx.setup.booking;
    case "has_payments":
      return ctx.setup.payments;
    case "website_edited":
      return Boolean(meta?.features.website);
    case "has_team":
      return Boolean(meta?.features.team);
    case "is_paying":
      return Boolean(meta?.isPaying);
    case "features_lt_3":
      return (meta?.featureCount ?? 0) < 3;
    case "is_monthly":
      return meta?.interval === "monthly";
    case "is_annual":
      return meta?.interval === "annual";
    case "payment_recovered":
      return meta?.subscriptionStatus === "active";
    case "partner_has_clicks":
      return (meta?.partner?.clicks ?? 0) > 0;
    case "partner_has_trials":
      return (meta?.partner?.trials ?? 0) > 0;
    case "data_purged":
      return Boolean(meta?.retention?.purged);
    case "retention_exempt":
      return Boolean(meta?.retention?.exempt);
    case "nps_detractor":
      return false;
    case "on_trial":
      return meta?.subscriptionStatus === "trialing" && !meta?.isPaying && Boolean(ctx.dates.trialEndsAt && new Date(ctx.dates.trialEndsAt).getTime() > Date.now());
    case "can_reopen":
      return meta?.retention?.reason === "trial_expired" && !ctx.flags.trial_reopened && !meta?.isPaying;
    default:
      return false;
  }
}

/** Has the subject reached a sequence goal / waitFor event? */
export function evaluateGoal(goal: GoalKey, ctx: LifecycleContext): boolean {
  const meta = ctx.meta;
  switch (goal) {
    case "first_delivery":
      return ctx.setup.delivery || ctx.stats.deliveries > 0 || Boolean(ctx.dates.firstDeliveryAt);
    case "paid":
      return Boolean(meta?.isPaying);
    case "reactivated":
      // Expired trial reopened (trialing again) or paid.
      return Boolean(meta?.isPaying) || Boolean(ctx.flags.trial_reopened && meta?.subscriptionStatus === "trialing");
    case "payment_recovered":
      return meta?.subscriptionStatus === "active";
    case "cancel_reverted":
      return meta?.subscriptionStatus === "active" && !meta.cancelAtPeriodEnd;
    case "features_3":
      return (meta?.featureCount ?? 0) >= 3;
    case "partner_first_trial":
      return (meta?.partner?.trials ?? 0) > 0 || Boolean(ctx.flags.partner_has_trials);
    default:
      return false;
  }
}
