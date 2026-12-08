import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";

/**
 * GET — ShootPortal projects for Studio pickers (associate an edit, export destination,
 * media browser grouping). Staff only see projects in their scope; trashed projects are
 * left out. Query: q (search name/address).
 */
export async function GET(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";
  if (ctx.viewer.visibleProjects !== "all" && ctx.viewer.visibleProjects.length === 0) {
    return NextResponse.json({ projects: [] });
  }
  let query = ctx.db
    .from("projects")
    .select("id, project_name, property_address, status, shoot_date, created_at, client_id")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(300);
  if (ctx.viewer.visibleProjects !== "all") query = query.in("id", ctx.viewer.visibleProjects);
  if (q) {
    const safe = q.replace(/[%_,()]/g, " ");
    query = query.or(`project_name.ilike.%${safe}%,property_address.ilike.%${safe}%`);
  }
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: "Could not load projects." }, { status: 500 });
  const rows = (data ?? []) as Array<{
    id: string;
    project_name: string | null;
    property_address: string | null;
    status: string | null;
    shoot_date: string | null;
    created_at: string;
    client_id: string | null;
  }>;
  const clientIds = [...new Set(rows.map((r) => r.client_id).filter((v): v is string => !!v))];
  const clients = new Map<string, string>();
  if (clientIds.length) {
    const { data: cs } = await ctx.db.from("clients").select("id, name, full_name, company").in("id", clientIds);
    for (const c of (cs ?? []) as Array<{ id: string; name: string | null; full_name: string | null; company: string | null }>) {
      clients.set(c.id, c.full_name || c.name || c.company || "Client");
    }
  }
  return NextResponse.json({
    projects: rows.map((r) => ({
      id: r.id,
      name: r.project_name || r.property_address || "Untitled project",
      address: r.property_address,
      status: r.status,
      shootDate: r.shoot_date,
      createdAt: r.created_at,
      clientId: r.client_id,
      clientName: r.client_id ? clients.get(r.client_id) ?? null : null,
    })),
  });
}
