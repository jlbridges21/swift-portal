import { subscriptionLabel, type ConsoleTone } from "@/lib/platform-labels";

/** Fields every business row in the console carries. */
export type SegmentInput = {
  status: string;
  deleted_at: string | null;
  subscription_status: string;
  requiresPayment: boolean;
  isComped: boolean;
  is_protected: boolean;
  created_via: string;
};

export type BusinessSegment = "paying" | "trialing" | "trial_expired" | "internal" | "inactive" | "other";

/** Internal or demo: comped, protected (our own) or created as a demo. */
export function isInternalBusiness(b: SegmentInput): boolean {
  return b.isComped || b.is_protected || b.created_via === "demo";
}

/** One bucket per business, used by Home counts and the Businesses filter chips. */
export function businessSegment(b: SegmentInput): BusinessSegment {
  if (b.deleted_at || b.status !== "active") return "inactive";
  if (isInternalBusiness(b)) return "internal";
  const s = b.subscription_status;
  if (s === "active") return "paying";
  if (s === "trialing" && !b.requiresPayment) return "trialing";
  if (s === "trial_expired" || (s === "trialing" && b.requiresPayment)) return "trial_expired";
  return "other";
}

/** What the subscription column shows: an expired trial reads "Trial expired", a comp "Free access". */
export function subscriptionDisplay(b: { subscription_status: string; requiresPayment: boolean; isComped: boolean }): {
  label: string;
  tone: ConsoleTone;
} {
  if (b.isComped) return subscriptionLabel("comped");
  if (b.subscription_status === "trialing" && b.requiresPayment) return subscriptionLabel("trial_expired");
  if (b.subscription_status === "comped" && b.requiresPayment) return { label: "Free access ended", tone: "warn" };
  return subscriptionLabel(b.subscription_status);
}
