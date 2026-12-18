/**
 * Remove the six known bot signups from December 2026. Dry run unless --execute.
 *
 *   npx tsx --env-file=.env.local scripts/cleanup-bot-signups.ts            # dry run: prints only
 *   npx tsx --env-file=.env.local scripts/cleanup-bot-signups.ts --execute  # deletes
 *
 * It can only touch the businesses named in BOT_ACCOUNTS. Each must match ALL of: exact name,
 * exact slug, created_via "signup", created between 2026-12-17 and 2026-12-19 UTC, never paid,
 * not protected, not comped. If any listed name matches zero or several businesses, or fails a
 * check, the script stops before deleting anything.
 *
 * With --execute, for each one: exits its active lifecycle enrollments (so no queued email goes
 * out, history kept), then hard-deletes it through hardDeleteBusiness (the same path as /platform
 * → Hard delete: storage, rows, auth users, audit log entry).
 */
import { createServiceClient } from "../src/lib/supabase/server";
import { hardDeleteBusiness } from "../src/lib/platform-onboard";

const BOT_ACCOUNTS: readonly { name: string; slug: string }[] = [
  { name: "Jiwpgjgj LLC", slug: "jiwpgjgj-llc" },
  { name: "Lrdqhbieh LLC", slug: "lrdqhbieh-llc" },
  { name: "Muzavvr LLC", slug: "muzavvr-llc" },
  { name: "Ghlvtgsxim LLC", slug: "ghlvtgsxim-llc" },
  { name: "Wcrfktrp LLC", slug: "wcrfktrp-llc" },
  { name: "Owhpnpztkj LLC", slug: "owhpnpztkj-llc" },
];
const CREATED_FROM = "2026-12-17T00:00:00Z";
const CREATED_TO = "2026-12-19T00:00:00Z";

const execute = process.argv.includes("--execute");

type Biz = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  created_via: string | null;
  status: string;
  subscription_status: string | null;
  comped_until: string | null;
  is_protected: boolean | null;
  owner_user_id: string | null;
};

function fail(msg: string): never {
  console.error(`\n✗ ${msg}\nNothing was deleted.`);
  process.exit(1);
}

async function main() {
  const db = await createServiceClient();
  console.log(execute ? "MODE: EXECUTE (will delete)\n" : "MODE: DRY RUN (nothing will change; add --execute to delete)\n");

  const { data, error } = await db
    .from("businesses")
    .select("id, name, slug, created_at, created_via, status, subscription_status, comped_until, is_protected, owner_user_id")
    .in("name", BOT_ACCOUNTS.map((b) => b.name));
  if (error) fail(`Could not read businesses: ${error.message}`);
  const rows = (data ?? []) as Biz[];

  const targets: Biz[] = [];
  for (const want of BOT_ACCOUNTS) {
    const hits = rows.filter((r) => r.name === want.name);
    if (hits.length === 0) {
      console.log(`· ${want.name}: not found (already removed?) — skipped`);
      continue;
    }
    if (hits.length > 1) fail(`${want.name}: ${hits.length} businesses have this exact name; refusing to guess.`);
    const b = hits[0];
    const problems: string[] = [];
    if (b.slug !== want.slug) problems.push(`slug is "${b.slug}", expected "${want.slug}"`);
    if (b.created_via !== "signup") problems.push(`created_via is "${b.created_via}"`);
    if (!(b.created_at >= CREATED_FROM && b.created_at < CREATED_TO)) problems.push(`created_at ${b.created_at} outside ${CREATED_FROM}..${CREATED_TO}`);
    if (b.is_protected) problems.push("is_protected");
    if (b.comped_until) problems.push("comped");
    if (b.subscription_status && !["trialing", "trial_expired", "incomplete", "canceled"].includes(b.subscription_status)) {
      problems.push(`subscription_status "${b.subscription_status}"`);
    }
    const { count: paid } = await db
      .from("platform_subscription_payments")
      .select("id", { count: "exact", head: true })
      .eq("business_id", b.id);
    if ((paid ?? 0) > 0) problems.push(`${paid} subscription payment(s)`);
    if (problems.length) fail(`${want.name} failed safety checks: ${problems.join("; ")}`);
    targets.push(b);
  }

  if (!targets.length) {
    console.log("\nNothing to do.");
    return;
  }

  for (const b of targets) {
    const [profiles, enrollments, sentEvents, verification, projects, clients] = await Promise.all([
      db.from("profiles").select("id, email, role").eq("business_id", b.id),
      db
        .from("lifecycle_enrollments")
        .select("id, sequence_key, status, current_step, next_run_at")
        .eq("subject_id", b.id)
        .eq("subject_type", "business"),
      db.from("lifecycle_step_events").select("id", { count: "exact", head: true }).eq("subject_id", b.id).eq("kind", "sent"),
      db.from("signup_email_verifications").select("email, verified_at").eq("business_id", b.id).maybeSingle(),
      db.from("projects").select("id", { count: "exact", head: true }).eq("business_id", b.id),
      db.from("clients").select("id", { count: "exact", head: true }).eq("business_id", b.id),
    ]);
    const active = (enrollments.data ?? []).filter((e) => e.status === "active");
    console.log(`\n■ ${b.name}  (${b.id})`);
    console.log(`  slug ${b.slug} · created ${b.created_at} via ${b.created_via} · ${b.status}/${b.subscription_status}`);
    for (const p of profiles.data ?? []) console.log(`  user  ${p.role}  ${p.email}  (${p.id})  → auth user deleted`);
    console.log(`  data  ${projects.count ?? 0} project(s), ${clients.count ?? 0} client(s)`);
    console.log(`  email ${sentEvents.count ?? 0} lifecycle email(s) already sent`);
    if (verification.data) console.log(`  verify row: ${verification.data.verified_at ? "verified" : "pending"}`);
    if (!active.length) console.log("  queue none");
    for (const e of active) {
      console.log(`  queue ${e.sequence_key} at step ${e.current_step ?? "-"}, next run ${e.next_run_at ?? "-"}  → exited`);
    }
  }

  if (!execute) {
    console.log(`\nDry run complete: ${targets.length} business(es) would be deleted. Re-run with --execute to delete them.`);
    return;
  }

  let ok = 0;
  for (const b of targets) {
    const { error: exitErr } = await db
      .from("lifecycle_enrollments")
      .update({ status: "exited", exit_reason: "bot_cleanup", next_run_at: null, finished_at: new Date().toISOString() })
      .eq("subject_id", b.id)
      .eq("subject_type", "business")
      .eq("status", "active");
    if (exitErr) console.warn(`  ! ${b.name}: could not exit enrollments: ${exitErr.message}`);
    try {
      const { orphans } = await hardDeleteBusiness(b.id, { id: null, email: "script:cleanup-bot-signups" });
      ok += 1;
      console.log(`✓ deleted ${b.name}${orphans.length ? ` (orphans: ${orphans.join(", ")})` : ""}`);
    } catch (err) {
      console.error(`✗ ${b.name}: ${err instanceof Error ? err.message : err}`);
    }
  }
  console.log(`\nDone: ${ok}/${targets.length} deleted.`);
  if (ok !== targets.length) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
