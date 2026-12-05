/**
 * Dated campaigns (SequenceDefinition.schedule). A window edge is either a fixed ISO instant or a
 * point of the price schedule ("price_campaign_start", "price_change"), so moving the price change
 * date in /platform/plans moves the campaign with it.
 */
import type { PriceSchedule } from "@/lib/pricing-schedule";
import type { ScheduleEdge, SequenceDefinition } from "@/lib/lifecycle/types";

function edgeMs(edge: ScheduleEdge, s: PriceSchedule): number {
  if (edge === "price_change") return new Date(s.effectiveAt).getTime();
  if (edge === "price_campaign_start") return new Date(s.campaignStartsAt).getTime();
  return new Date(edge).getTime();
}

/** The campaign window in ms, or null for an always-on sequence. */
export function sequenceWindow(seq: SequenceDefinition, s: PriceSchedule): { startsAt: number; endsAt: number } | null {
  if (!seq.schedule) return null;
  return { startsAt: edgeMs(seq.schedule.startsAt, s), endsAt: edgeMs(seq.schedule.endsAt, s) };
}
