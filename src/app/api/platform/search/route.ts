import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { createServiceClient } from "@/lib/supabase/server";

/**
 * Read-only index for the console's Cmd-K search: every business (name, address, domain, admin
 * emails, status) and partner (name, brand, email, code). Three small queries, no per-row counts.
 * Super admins only. The client fetches it once per palette session.
 */
export async function GET() {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const raw = await createServiceClient();

  const [biz, admins, partners] = await Promise.all([
    raw.from("businesses").select("id, name, slug, custom_domain, subscription_status, status, deleted_at").order("created_at", { ascending: false }),
    raw.from("profiles").select("business_id, email").eq("role", "admin").not("business_id", "is", null),
    raw.from("partners").select("id, name, brand_name, email, referral_code, status").order("created_at", { ascending: false }),
  ]);
  if (biz.error) return NextResponse.json({ error: biz.error.message }, { status: 500 });

  const emailsByBusiness = new Map<string, string[]>();
  for (const a of admins.data ?? []) {
    if (!a.business_id || !a.email) continue;
    const list = emailsByBusiness.get(a.business_id) ?? [];
    list.push(a.email);
    emailsByBusiness.set(a.business_id, list);
  }

  return NextResponse.json(
    {
      businesses: (biz.data ?? []).map((b) => ({
        id: b.id,
        name: b.name,
        slug: b.slug,
        domain: b.custom_domain,
        subscription: b.subscription_status,
        status: b.deleted_at ? "deleted" : b.status,
        emails: emailsByBusiness.get(b.id) ?? [],
      })),
      partners: (partners.data ?? []).map((p) => ({
        id: p.id,
        name: p.brand_name || p.name,
        person: p.name,
        email: p.email,
        code: p.referral_code,
        status: p.status,
      })),
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
