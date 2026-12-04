/**
 * Business milestones for the console metrics (lifecycle_milestones). One row per business per kind:
 * the first time it happened. Writes are best-effort and never throw (a missing v150 table is fine).
 */
import { createServiceClient } from "@/lib/supabase/server";
import type { MilestoneKind } from "@/lib/lifecycle/types";

export async function recordMilestone(input: {
  businessId: string;
  kind: MilestoneKind;
  occurredAt?: Date | string;
  source?: string;
  detail?: Record<string, unknown>;
}): Promise<boolean> {
  try {
    const db = await createServiceClient();
    const occurred = input.occurredAt ? new Date(input.occurredAt).toISOString() : new Date().toISOString();
    const { error } = await db.from("lifecycle_milestones").upsert(
      {
        business_id: input.businessId,
        kind: input.kind,
        occurred_at: occurred,
        source: input.source ?? "engine",
        detail: input.detail ?? {},
      },
      { onConflict: "business_id,kind", ignoreDuplicates: true }
    );
    if (error && error.code !== "42P01" && error.code !== "PGRST205") {
      console.warn("[lifecycle] milestone save failed:", input.kind, error.message);
      return false;
    }
    return !error;
  } catch (err) {
    console.warn("[lifecycle] milestone save failed:", err instanceof Error ? err.message : err);
    return false;
  }
}

export async function hasMilestone(businessId: string, kind: MilestoneKind): Promise<boolean> {
  try {
    const db = await createServiceClient();
    const { data } = await db.from("lifecycle_milestones").select("kind").eq("business_id", businessId).eq("kind", kind).maybeSingle();
    return Boolean(data);
  } catch {
    return false;
  }
}
