import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { getAppSettings } from "@/lib/app-settings";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { isMessageTemplateEnabled, type MessageTemplateKey } from "@/lib/workflow-settings";
import { groupAutomatedEmails, automatedEmailWhenSent } from "@/components/admin/settings-tabs/automated-emails-meta";
import {
  isMissingEmailOverridesColumn,
  loadProjectEmailOverrides,
  parseProjectEmailOverrides,
} from "@/lib/project-email-settings";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function gate(id: string) {
  const profile = await requireAdmin({ area: "projects" });
  const tenant = await getTenantContext();
  if (!tenant) return { error: missingTenantResponse(profile.role) } as const;
  const { canAccessProject } = await import("@/lib/project-access");
  if (!(await canAccessProject(profile, id))) {
    return { error: NextResponse.json({ error: "Not found" }, { status: 404 }) } as const;
  }
  return { businessId: tenant.businessId } as const;
}

function authError(err: unknown) {
  const message = err instanceof Error ? err.message : "";
  if (message === "Forbidden") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function payload(businessId: string, projectId: string) {
  const [settings, { overrides, available }] = await Promise.all([
    getAppSettings(businessId),
    loadProjectEmailOverrides(businessId, projectId),
  ]);
  return {
    available,
    groups: groupAutomatedEmails().map((g) => ({
      id: g.id,
      title: g.title,
      emails: g.templates.map((t) => {
        const businessEnabled = isMessageTemplateEnabled(settings.workflow, t.key);
        const override = overrides[t.key];
        return {
          key: t.key,
          label: t.label,
          when: automatedEmailWhenSent(t),
          businessEnabled,
          enabled: typeof override === "boolean" ? override : businessEnabled,
          custom: typeof override === "boolean" && override !== businessEnabled,
        };
      }),
    })),
  };
}

/** GET: this project's automated emails, grouped, with the business default for each. */
export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const g = await gate(id);
    if ("error" in g) return g.error;
    return NextResponse.json(await payload(g.businessId, id), { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    return authError(err);
  }
}

/** PUT { key, enabled }: switch one automated email on/off for this project only. */
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const g = await gate(id);
    if ("error" in g) return g.error;
    const body = (await request.json().catch(() => null)) as { key?: unknown; enabled?: unknown } | null;
    const key = typeof body?.key === "string" ? (body.key as MessageTemplateKey) : null;
    if (!key || typeof body?.enabled !== "boolean") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    const settings = await getAppSettings(g.businessId);
    const { overrides, available } = await loadProjectEmailOverrides(g.businessId, id);
    if (!available) {
      return NextResponse.json(
        { error: "Per-project email settings need a database update (migration v143). Ask your admin to apply it." },
        { status: 503 }
      );
    }
    const next = { ...overrides, [key]: body.enabled };
    // Matching the business default again = no override (keeps following Settings).
    if (body.enabled === isMessageTemplateEnabled(settings.workflow, key)) delete next[key];
    const clean = parseProjectEmailOverrides(next);
    const db = await createTenantServiceClient(g.businessId);
    const { error } = await db
      .from("projects")
      .update({ email_overrides: Object.keys(clean).length ? clean : null })
      .eq("id", id);
    if (error) {
      if (isMissingEmailOverridesColumn(error)) {
        return NextResponse.json({ error: "Per-project email settings need migration v143." }, { status: 503 });
      }
      return NextResponse.json({ error: "Couldn't save." }, { status: 500 });
    }
    return NextResponse.json(await payload(g.businessId, id));
  } catch (err) {
    return authError(err);
  }
}
