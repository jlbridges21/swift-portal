/**
 * Save Resend's copies of past platform emails into platform_email_snapshots (migration v149)
 * before Resend's retention (about 30 days) drops them. Run once after applying v149.
 *
 *   npx tsx scripts/backfill-platform-email-snapshots.ts            # dry run: counts only
 *   npx tsx scripts/backfill-platform-email-snapshots.ts --apply    # saves the copies
 *
 * Reads both send logs, skips rows already saved, and never saves partner invite emails
 * (they carry an account setup link). Paced under Resend's 2 requests/second limit.
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Resend } from "resend";

function loadEnv() {
  for (const line of readFileSync(resolve(".env.local"), "utf8").split("\n")) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (!process.env[m[1].trim()]) process.env[m[1].trim()] = v;
  }
}

async function main() {
  loadEnv();
  const apply = process.argv.includes("--apply");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const resend = new Resend(process.env.RESEND_API_KEY!);

  const probe = await db.from("platform_email_snapshots").select("id", { head: true, count: "exact" });
  if (probe.error) throw new Error(`platform_email_snapshots is missing. Apply supabase/migration-v149 first. (${probe.error.message})`);

  type Send = { template_key: string; is_test: boolean; recipient: string; resend_message_id: string | null; created_at: string };
  const [biz, partner, saved] = await Promise.all([
    db.from("platform_email_sends").select("template_key, is_test, recipient, resend_message_id, created_at").not("resend_message_id", "is", null),
    db.from("partner_email_sends").select("template_key, is_test, recipient, resend_message_id, created_at").not("resend_message_id", "is", null),
    db.from("platform_email_snapshots").select("resend_email_id").not("resend_email_id", "is", null),
  ]);
  const have = new Set((saved.data ?? []).map((r) => r.resend_email_id as string));
  const cutoff = Date.now() - 35 * 86_400_000;
  const todo = ([...(biz.data ?? []), ...(partner.data ?? [])] as Send[]).filter(
    (r) =>
      r.resend_message_id &&
      !have.has(r.resend_message_id) &&
      r.template_key.split(":")[0] !== "partner_approved_invite" &&
      new Date(r.created_at).getTime() >= cutoff
  );
  console.log(`${todo.length} sends from the last 35 days without a saved copy.${apply ? "" : " Dry run: pass --apply to save."}`);
  if (!apply) return;

  let ok = 0;
  let gone = 0;
  for (const r of todo) {
    const { data } = await resend.emails.get(r.resend_message_id!);
    const identity = data?.tags?.find((t) => t.name === "email_identity")?.value;
    if (data?.html && identity === "platform") {
      const { error } = await db.from("platform_email_snapshots").upsert(
        {
          resend_email_id: r.resend_message_id,
          recipient: data.to?.join(", ") ?? r.recipient,
          from_header: data.from ?? null,
          subject: data.subject,
          html: data.html,
          email_type: r.is_test ? "platform_lifecycle_test" : "platform_lifecycle",
          created_at: data.created_at ?? r.created_at,
        },
        { onConflict: "resend_email_id", ignoreDuplicates: true }
      );
      if (error) console.warn("save failed:", error.message);
      else ok++;
    } else {
      gone++;
    }
    await new Promise((res) => setTimeout(res, 600));
  }
  console.log(`Saved ${ok}. Resend no longer had ${gone}.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
