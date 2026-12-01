/**
 * Per-project automated email switches (projects.email_overrides, migration v143).
 * A project override wins over the business-wide switch in Settings → Automated Emails;
 * no override = follow the business. Missing column = no overrides (graceful).
 */
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import {
  MESSAGE_TEMPLATE_DEFINITIONS,
  isMessageTemplateEnabled,
  type MessageTemplateKey,
  type WorkflowSettings,
} from "@/lib/workflow-settings";

export type ProjectEmailOverrides = Partial<Record<MessageTemplateKey, boolean>>;

const KEYS = new Set<string>(MESSAGE_TEMPLATE_DEFINITIONS.map((t) => t.key));

export function parseProjectEmailOverrides(raw: unknown): ProjectEmailOverrides {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: ProjectEmailOverrides = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (KEYS.has(key) && typeof value === "boolean") out[key as MessageTemplateKey] = value;
  }
  return out;
}

export function isMissingEmailOverridesColumn(error: { message?: string; code?: string } | null | undefined): boolean {
  return Boolean(error && (error.code === "42703" || error.code === "PGRST204" || /email_overrides/.test(error.message ?? "")));
}

/** { overrides, available } — available=false until migration v143 is applied. */
export async function loadProjectEmailOverrides(
  businessId: string,
  projectId: string
): Promise<{ overrides: ProjectEmailOverrides; available: boolean }> {
  try {
    const db = await createTenantServiceClient(businessId);
    const { data, error } = await db.from("projects").select("email_overrides").eq("id", projectId).maybeSingle();
    if (error) return { overrides: {}, available: !isMissingEmailOverridesColumn(error) };
    return { overrides: parseProjectEmailOverrides((data as { email_overrides?: unknown } | null)?.email_overrides), available: true };
  } catch {
    return { overrides: {}, available: false };
  }
}

/** Effective on/off for one automated email on one project. */
export function isProjectEmailEnabled(
  workflow: Pick<WorkflowSettings, "messages"> | null | undefined,
  overrides: ProjectEmailOverrides,
  key: MessageTemplateKey | null | undefined
): boolean {
  if (!key) return true;
  const override = overrides[key];
  if (typeof override === "boolean") return override;
  return isMessageTemplateEnabled(workflow, key);
}
