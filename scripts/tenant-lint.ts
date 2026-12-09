/**
 * Static tenant-isolation linter. Run: npm run tenant-lint
 *
 * Fails (exit 1) on:
 *   1. createServiceClient() / service-role createClient outside the allowlist
 *   2. .from('<business-owned table>') with no business_id filter and not via
 *      createTenantServiceClient. SHARED_REFERENCE_TABLES (zip_codes) are
 *      platform reference data with no business_id and are allowed.
 *   3. module-scope let/var in src/lib not on the allowlist
 *   4. Swift / Jackson / phone literals outside documented fallbacks
 *   5. getAppSettings() called without a businessId argument
 *   6. `?? LEGACY_DEFAULT_BUSINESS_ID` in src/ (authenticated fail-open)
 *   7. `?? "http://localhost` / `|| "http://localhost` outside the
 *      deployment-origin allowlist
 *
 * Known blind spots (static analysis cannot see these):
 *   - Dynamic table names: .from(variable) / .from(`${x}`)
 *   - business_id applied in a helper the call site does not show
 *   - Filters via .or / .in / .filter / RPC / .match({ business_id })
 *   - Query builder split across variables (const q = db.from(); q.eq(...))
 *   - createTenantServiceClient stored under a name other than `db`
 *   - Module-scope `const cache = new Map` (process-wide; must be keyed by
 *     businessId — host-resolution, app-settings, stripe, email, business-services)
 *   - host-resolution.ts uses @supabase/supabase-js + SERVICE_ROLE_KEY directly
 *     (caught by rule 1 via the service-role key pattern)
 *   - Cookie RLS without an extra .eq("business_id") if the chain continues
 *     on another line beyond LOOKAHEAD_LINES
 *   - String literals built at runtime ("Swift" + " Aerial Media")
 *   - SQL in supabase/ is not scanned (use tenant-sql-audit.sql)
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

/**
 * Platform reference data shared by every tenant. These tables must not grow a
 * business_id. zip_codes holds US Census ZCTA centroids for travel fees.
 */
const SHARED_REFERENCE_TABLES = new Set(["zip_codes"]);

const BUSINESS_OWNED_TABLES = new Set([
  "activity_logs",
  "asset_reviews",
  "business_integrations",
  "business_services",
  "business_settings",
  "client_message_reads",
  "client_messages",
  "client_notification_claims",
  "client_notes",
  "clients",
  "communications",
  "email_events",
  "google_calendar_connections",
  "leads",
  "library_folder_items",
  "library_folders",
  "media_asset_events",
  "media_asset_tags",
  "media_assets",
  "media_downloads",
  "media_folders",
  "media_shares",
  "notifications",
  "payments",
  "project_clients",
  "project_services",
  "project_message_reads",
  "project_messages",
  "project_quotes",
  "project_shares",
  "project_staff",
  "projects",
  "properties",
  "revisions",
  "shoot_proposals",
  "tours",
  "project_3d_models",
  "video_review_comments",
  "video_review_notification_batches",
  "video_review_notification_sends",
  "video_review_versions",
  "video_reviews",
  "video_public_shares",
  "video_public_share_daily",
  "media_asset_versions",
  "media_edit_drafts",
  "photo_edit_sessions",
  "marketing_kits",
  "marketing_kit_purchases",
  "marketing_brand_profiles",
  "client_photo_favorites",
  "w9_sends",
  "w9_send_files",
  "web_push_subscriptions",
]);

/** createServiceClient() / SERVICE_ROLE_KEY — each file is justified in SERVICE-ROLE-MIGRATION.md */
const SERVICE_ROLE_ALLOWLIST = new Set([
  // Cron backfill of existing videos into streaming (item 16): cross-tenant scan of
  // published-website + client-visible videos; each send is a conditional update by media id.
  "src/lib/video-stream/backfill.ts",
  // Marketing analytics (docs/ANALYTICS.md): platform-only analytics_* tables,
  // super-admin reports, signup attribution, billing history. See SERVICE-ROLE-MIGRATION.md.
  "src/lib/analytics/supabase-store.ts",
  "src/lib/analytics/attribution.ts",
  "src/lib/analytics/lifecycle.ts",
  "src/lib/analytics/report-data.ts",
  "src/app/api/cron/analytics-retention/route.ts",
  // Signup paths / trial conversion (docs/SIGNUP-CONVERSION.md): platform-only v107 tables keyed
  // by business_id, super-admin conversion report, one-time deferred-trial start (own business).
  "src/lib/billing-journey.ts",
  "src/lib/analytics/conversions.ts",
  "src/app/api/billing/start-trial/route.ts",
  // SEO Growth Engine: super-admin-only reads/writes of platform_audit_log (seo.* actions).
  "src/lib/seo-growth/store.ts",
  // Interface rollout (v121): platform-wide platform_ui_rollout row, per-user user_ui_preferences
  // keyed by the signed-in user id, and super-admin adoption counts over business profiles.
  "src/lib/ui-rollout-server.ts",
  "src/lib/supabase/server.ts",
  "src/lib/supabase/tenant-service.ts",
  "src/lib/tenant.ts",
  "src/lib/auth.ts",
  "src/lib/app-settings.ts",
  "src/lib/host-resolution.ts",
  "src/lib/portal-url.ts",
  "src/lib/auth-session-handoff.ts",
  "src/lib/auth-return-to.ts",
  "src/lib/oauth-allowlist-audit.ts",
  "src/lib/capabilities.ts",
  "src/lib/stripe-webhook-events.ts",
  "src/lib/stripe-payments.ts",
  "src/lib/stripe-payment-reconcile.ts",
  "src/lib/stripe-connect.ts",
  "src/lib/stripe-billing.ts",
  "src/lib/workflow.ts",
  "src/lib/business-services.ts",
  "src/lib/resolve-landing-page.ts",
  "src/lib/onboarding-server.ts",
  "src/lib/message-templates.ts",
  "src/lib/preliminary-estimates.ts",
  "src/lib/status-automation.ts",
  "src/lib/notifications.ts",
  "src/app/api/cron/workflow-reminders/route.ts",
  "src/app/api/cron/video-review-notifications/route.ts",
  "src/lib/asset-review-comments.ts",
  "src/app/api/cron/platform-lifecycle/route.ts",
  "src/app/api/cron/google-calendar/route.ts",
  "src/app/api/cron/partner-payouts/route.ts",
  "src/app/api/platform/partner-payouts/settings/route.ts",
  "src/app/api/platform/partner-payouts/preview/route.ts",
  "src/app/api/platform/partner-payouts/runs/route.ts",
  "src/lib/cron-auth.ts",
  "src/lib/platform-email.ts",
  "src/lib/platform-lifecycle.ts",
  "src/app/api/platform/lifecycle-emails/route.ts",
  "src/app/api/platform/lifecycle-emails/[id]/route.ts",
  "src/app/api/platform/businesses/[id]/lifecycle-emails/route.ts",
  "src/app/api/platform/businesses/[id]/restore/route.ts",
  "src/app/platform/lifecycle-emails/page.tsx",
  "src/app/api/request/route.ts",
  "src/app/api/resend/webhook/route.ts",
  "src/app/api/admin/email/domain/route.ts",
  "src/lib/platform-audit.ts",
  "src/lib/platform-onboard.ts",
  "src/lib/platform-business-bulk.ts",
  "src/lib/custom-domain.ts",
  "src/lib/platform-dashboard.ts",
  // Platform Economics (docs/PLATFORM-ECONOMICS.md): cross-tenant storage/egress/revenue
  // aggregates for super admins, and best-effort egress metering RPC.
  "src/lib/platform-economics.ts",
  "src/lib/egress-metering.ts",
  "src/lib/setup-checklist.ts",
  "src/lib/platform-revenue.ts",
  "src/app/api/platform/revenue/subscriptions/route.ts",
  "src/app/api/platform/revenue/client-payments/route.ts",
  "src/app/platform/revenue/subscriptions/page.tsx",
  "src/app/platform/revenue/client-payments/page.tsx",
  "src/lib/sync-plan-stripe-prices.ts",
  "src/lib/plan-subscriber-prices.ts",
  "src/lib/business-protection.ts",
  "src/lib/entitlements.ts",
  "src/lib/platform-plans.ts",
  "src/lib/partners.ts",
  "src/lib/partner-lifecycle-email.ts",
  "src/lib/partner-referral.ts",
  "src/lib/partner-promo.ts",
  "src/lib/partner-commissions.ts",
  // Super-admin partner referral removal + commission eligibility (platform-scoped partner tables).
  "src/lib/partner-referral-admin.ts",
  // Re-checks profiles.role = super_admin for the demo-signup referral bypass.
  "src/lib/admin-demo-signup.ts",
  "src/lib/partner-dashboard.ts",
  "src/lib/partner-payouts.ts",
  "src/lib/partner-payout-automation.ts",
  "src/lib/partner-payout-run.ts",
  "src/lib/partner-payout-email.ts",
  "src/lib/partner-stripe-connect.ts",
  "src/lib/partner-program.ts",
  "src/lib/partner-program-marketing.ts",
  "src/lib/partner-entry.ts",
  "src/lib/partner-referral-discount.ts",
  "src/lib/sync-referral-discount-stripe-coupons.ts",
  "src/lib/partner-landing.ts",
  "src/lib/platform-comp.ts",
  "src/lib/platform-email.ts",
  "src/lib/platform-lifecycle.ts",
  "src/lib/auth-resend-link.ts",
  "src/lib/platform-admin-recovery.ts",
  "src/lib/client-portal-recovery.ts",
  "src/app/api/cron/platform-lifecycle/route.ts",
  "src/app/api/cron/google-calendar/route.ts",
  "src/app/api/cron/partner-payouts/route.ts",
  "src/app/api/platform/partner-payouts/settings/route.ts",
  "src/app/api/platform/partner-payouts/preview/route.ts",
  "src/app/api/platform/partner-payouts/runs/route.ts",
  "src/app/api/platform/lifecycle-emails/route.ts",
  "src/app/api/platform/lifecycle-emails/[id]/route.ts",
  "src/app/api/platform/businesses/[id]/lifecycle-emails/route.ts",
  "src/app/platform/lifecycle-emails/page.tsx",
  "src/app/api/platform/impersonate/route.ts",
  "src/app/api/platform/plans/[id]/route.ts",
  "src/app/api/signup/route.ts",
  "src/app/api/signup/availability/route.ts",
  "src/lib/auth-login-resolve.ts",
  "src/lib/project-access.ts",
  "src/lib/project-shares.ts",
  "src/lib/project-share-access.ts",
  "src/lib/staff.ts",
  "src/lib/staff-access.ts",
  "src/lib/project-link-access.ts",
  "src/lib/w9-template.ts",
  "src/lib/w9-link.ts",
  "src/app/api/cron/w9-purge/route.ts",
  "src/lib/load-public-project-view.ts",
  "src/app/api/projects/[id]/shares/route.ts",
  "src/app/api/projects/[id]/shares/[shareId]/route.ts",
  "src/app/api/auth/finish-setup/route.ts",
  "src/app/auth/callback/route.ts",
]);

/**
 * Global-then-attribute lookups, email uniqueness across tenants, or
 * tenant-wrapper files that use db.from (auto-filtered).
 */
const FROM_UNSCOPED_ALLOWLIST = new Set([
  // Cron backfill of existing videos into streaming (item 16): cross-tenant scan of
  // published-website + client-visible videos; each send is a conditional update by media id.
  "src/lib/video-stream/backfill.ts",
  // Cron: cross-tenant lookup of which businesses have due batches (business_id only); the flush
  // itself runs per tenant through createTenantServiceClient.
  "src/app/api/cron/video-review-notifications/route.ts",
  // Cron: cross-tenant read of review comments still waiting for their batched email; each
  // project's send (claim + notify) runs per tenant through createTenantServiceClient.
  "src/lib/asset-review-comments.ts",
  // Interface rollout (v121): platform/user-scoped tables + super-admin adoption counts.
  "src/lib/ui-rollout-server.ts",
  // Super-admin analytics: cross-tenant first-project dates (business_id, created_at only).
  "src/lib/analytics/report-data.ts",
  "src/lib/supabase/tenant-service.ts",
  "src/lib/stripe-payments.ts",
  "src/lib/stripe-payment-reconcile.ts",
  "src/lib/stripe-connect.ts",
  "src/lib/partner-stripe-connect.ts",
  "src/lib/stripe-billing.ts",
  "src/lib/stripe-webhook-events.ts",
  "src/app/api/resend/webhook/route.ts",
  "src/app/api/request/route.ts",
  "src/lib/auth.ts",
  "src/lib/auth-login-resolve.ts",
  "src/lib/capabilities.ts",
  "src/lib/tenant.ts",
  "src/lib/app-settings.ts",
  "src/lib/host-resolution.ts",
  "src/lib/portal-url.ts",
  "src/lib/auth-resend-link.ts",
  "src/lib/platform-admin-recovery.ts",
  "src/lib/client-portal-recovery.ts",
  "src/lib/business-services.ts",
  "src/lib/notifications.ts",
  "src/lib/workflow.ts",
  "src/lib/status-automation.ts",
  "src/lib/preliminary-estimates.ts",
  "src/lib/message-templates.ts",
  "src/app/api/cron/workflow-reminders/route.ts",
  "src/lib/cron-auth.ts",
  "src/app/api/admin/email/domain/route.ts",
  "src/lib/client-portal-link.ts",
  "src/lib/project-access.ts",
  "src/lib/project-shares.ts",
  "src/lib/project-share-access.ts",
  "src/lib/staff.ts",
  "src/lib/project-link-access.ts",
  "src/lib/w9-link.ts",
  "src/app/api/cron/w9-purge/route.ts",
  "src/lib/load-public-project-view.ts",
  "src/lib/project-zip-download.ts",
  "src/lib/video-review-media.ts",
  "src/lib/video-reviews.ts",
  // Photo Editor: every helper takes a TenantServiceClient (`db`), whose from() is business-scoped.
  "src/lib/photo-editor/server.ts",
  // Studio: helpers take a TenantServiceClient (`db`) and routes use `ctx.db` from
  // studioRouteContext (createTenantServiceClient), so every from() is business-scoped.
  "src/lib/studio/server.ts",
  "src/lib/studio/property-info.ts",
  "src/app/api/admin/studio/exports/complete/route.ts",
  "src/app/api/admin/studio/media/[assetId]/source/route.ts",
  "src/app/api/admin/studio/projects/route.ts",
  "src/app/api/admin/studio/shootportal-projects/route.ts",
  "src/lib/platform-audit.ts",
  "src/lib/platform-onboard.ts",
  "src/lib/custom-domain.ts",
  "src/lib/platform-dashboard.ts",
  // Platform Economics (docs/PLATFORM-ECONOMICS.md): cross-tenant storage/egress/revenue
  // aggregates for super admins, and best-effort egress metering RPC.
  "src/lib/platform-economics.ts",
  "src/lib/egress-metering.ts",
  "src/lib/setup-checklist.ts",
  "src/lib/platform-revenue.ts",
  "src/app/api/platform/revenue/subscriptions/route.ts",
  "src/app/api/platform/revenue/client-payments/route.ts",
  "src/app/platform/revenue/subscriptions/page.tsx",
  "src/app/platform/revenue/client-payments/page.tsx",
  "src/lib/sync-plan-stripe-prices.ts",
  "src/lib/entitlements.ts",
  "src/lib/platform-plans.ts",
  "src/lib/partners.ts",
  "src/lib/platform-comp.ts",
  "src/lib/platform-email.ts",
  "src/lib/platform-lifecycle.ts",
  "src/app/api/cron/platform-lifecycle/route.ts",
  "src/app/api/cron/google-calendar/route.ts",
  "src/app/api/cron/partner-payouts/route.ts",
  "src/app/api/platform/partner-payouts/settings/route.ts",
  "src/app/api/platform/partner-payouts/preview/route.ts",
  "src/app/api/platform/partner-payouts/runs/route.ts",
  "src/app/api/platform/lifecycle-emails/route.ts",
  "src/app/api/platform/lifecycle-emails/[id]/route.ts",
  "src/app/api/platform/businesses/[id]/lifecycle-emails/route.ts",
  "src/app/platform/lifecycle-emails/page.tsx",
  "src/app/api/platform/impersonate/route.ts",
  "src/app/api/platform/plans/[id]/route.ts",
  "src/app/api/signup/route.ts",
  "src/app/api/signup/availability/route.ts",
  "src/app/api/auth/finish-setup/route.ts",
  "src/app/auth/callback/route.ts",
]);

const MODULE_LET_ALLOWLIST = new Set<string>([]);

const BRAND_LITERAL_ALLOWLIST = new Set([
  "src/lib/site-metadata.ts",
  "src/app/globals.css",
  "src/lib/brand-color.ts",
  // Platform blog author byline (founder bio); only rendered on /blog marketing pages.
  "src/lib/blog/authors.ts",
]);

const LOCALHOST_FALLBACK_ALLOWLIST = new Set([
  "src/lib/portal-url.ts",
]);

const LOOKAHEAD_LINES = 12;

const SWIFT_LITERALS: { re: RegExp; label: string }[] = [
  { re: /Swift Aerial Media/, label: '"Swift Aerial Media"' },
  { re: /swiftaerialmedia\.com/, label: '"swiftaerialmedia.com"' },
  { re: /Jackson Bridges/, label: '"Jackson Bridges"' },
  { re: /6626871259/, label: "phone 6626871259" },
  { re: /2515017464/, label: "phone 2515017464" },
  { re: /662[-.\s]?687[-.\s]?1259/, label: "phone 662-687-1259" },
  { re: /251[-.\s]?501[-.\s]?7464/, label: "phone 251-501-7464" },
];

type Finding = { file: string; line: number; rule: string; detail: string };

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|js|jsx|css)$/.test(name)) out.push(full);
  }
  return out;
}

function rel(file: string): string {
  return relative(ROOT, file).replaceAll("\\", "/");
}

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function lineOf(source: string, index: number): number {
  return source.slice(0, index).split("\n").length;
}

function isTenantFromCall(prefix: string, fileSource: string): boolean {
  if (!fileSource.includes("createTenantServiceClient")) return false;
  const trimmed = prefix.trimEnd();
  if (trimmed.endsWith(".raw") || /(^|[^.\w])raw$/.test(trimmed)) return false;
  if (trimmed.endsWith("storage")) return true;
  const ident = trimmed.match(/(\w+)$/)?.[1];
  if (!ident || ident === "supabase" || ident === "raw") return false;
  return ident === "db" || ident === "service" || ident === "tenantDb";
}

function chainHasBusinessId(lines: string[]): boolean {
  const block = lines.join("\n");
  return (
    /\.eq\(\s*["']business_id["']/.test(block) ||
    /\.match\(\s*\{[^}]*business_id/.test(block) ||
    /business_id\s*:/.test(block)
  );
}

function lintFile(abs: string): Finding[] {
  const file = rel(abs);
  const source = readFileSync(abs, "utf8");
  const lines = source.split("\n");
  const findings: Finding[] = [];

  if (file.startsWith("src/")) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.includes("createServiceClient(") && !line.trim().startsWith("//")) {
        if (!SERVICE_ROLE_ALLOWLIST.has(file)) {
          findings.push({
            file,
            line: i + 1,
            rule: "1",
            detail: "createServiceClient() is not on the service-role allowlist",
          });
        }
      }
      if (
        /SUPABASE_SERVICE_ROLE_KEY/.test(line) &&
        !line.trim().startsWith("//") &&
        !SERVICE_ROLE_ALLOWLIST.has(file)
      ) {
        findings.push({
          file,
          line: i + 1,
          rule: "1",
          detail: "SUPABASE_SERVICE_ROLE_KEY used outside the service-role allowlist",
        });
      }
    }
  }

  if (file.startsWith("src/")) {
    const fromRe = /\.from\(\s*(["'])([a-z_]+)\1\s*\)/g;
    let m: RegExpExecArray | null;
    while ((m = fromRe.exec(source))) {
      const table = m[2];
      if (SHARED_REFERENCE_TABLES.has(table)) continue;
      if (!BUSINESS_OWNED_TABLES.has(table)) continue;
      const lineNo = lineOf(source, m.index);
      const lineText = lines[lineNo - 1] ?? "";
      if (lineText.includes("storage.from") || /\bstorage\s*$/.test(source.slice(Math.max(0, m.index - 40), m.index))) {
        continue;
      }
      if (FROM_UNSCOPED_ALLOWLIST.has(file)) continue;

      const prefix = source.slice(Math.max(0, m.index - 80), m.index);
      if (isTenantFromCall(prefix, source)) continue;

      const lookahead = lines.slice(lineNo - 1, lineNo - 1 + LOOKAHEAD_LINES);
      if (chainHasBusinessId(lookahead)) continue;

      findings.push({
        file,
        line: lineNo,
        rule: "2",
        detail: `.from("${table}") has no visible business_id filter and is not createTenantServiceClient`,
      });
    }
  }

  if (file.startsWith("src/lib/") && file.endsWith(".ts")) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^export\s+(let|var)\s/.test(line) || /^(let|var)\s/.test(line)) {
        if (!MODULE_LET_ALLOWLIST.has(file)) {
          findings.push({
            file,
            line: i + 1,
            rule: "3",
            detail: `module-scope ${line.trim().slice(0, 60)} — not on the let/var allowlist`,
          });
        }
      }
    }
  }

  if (file.startsWith("src/") && !BRAND_LITERAL_ALLOWLIST.has(file)) {
    const scanned = stripComments(source);
    for (const { re, label } of SWIFT_LITERALS) {
      if (re.test(scanned)) {
        const idx = source.search(re);
        findings.push({
          file,
          line: idx >= 0 ? lineOf(source, idx) : 1,
          rule: "4",
          detail: `forbidden brand literal ${label}`,
        });
      }
    }
  }

  if (file.startsWith("src/")) {
    const callRe = /getAppSettings\s*\(/g;
    let cm: RegExpExecArray | null;
    while ((cm = callRe.exec(source))) {
      const after = source.slice(cm.index + cm[0].length, cm.index + cm[0].length + 80);
      const args = after.split(")")[0] ?? "";
      if (!args.trim()) {
        findings.push({
          file,
          line: lineOf(source, cm.index),
          rule: "5",
          detail: "getAppSettings() called without a businessId",
        });
      }
    }
  }

  if (file.startsWith("src/")) {
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) continue;
      if (/\?\?\s*LEGACY_DEFAULT_BUSINESS_ID/.test(lines[i])) {
        findings.push({
          file,
          line: i + 1,
          rule: "6",
          detail: "`?? LEGACY_DEFAULT_BUSINESS_ID` is forbidden on authenticated paths",
        });
      }
    }
  }

  if (file.startsWith("src/") && !LOCALHOST_FALLBACK_ALLOWLIST.has(file)) {
    for (let i = 0; i < lines.length; i++) {
      if (/\?\?\s*["']http:\/\/localhost/.test(lines[i]) || /\|\|\s*["']http:\/\/localhost/.test(lines[i])) {
        findings.push({
          file,
          line: i + 1,
          rule: "7",
          detail: "localhost origin fallback is not on the deployment-origin allowlist",
        });
      }
    }
  }

  // Rule 8: never email or embed GET-consumable Supabase verify URLs (prefetch / scanners).
  // Use properties.hashed_token → /auth/confirm?token_hash=… instead of action_link.
  // Also ban inviteUserByEmail — it sends Supabase's default invite with action_link.
  if (file.startsWith("src/")) {
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (
        trimmed.startsWith("//") ||
        trimmed.startsWith("*") ||
        trimmed.startsWith("/*") ||
        trimmed.startsWith("*/")
      ) {
        continue;
      }
      if (/\baction_link\b/.test(lines[i])) {
        findings.push({
          file,
          line: i + 1,
          rule: "8",
          detail:
            "action_link is GET-consumable (/auth/v1/verify). Use properties.hashed_token + /auth/confirm",
        });
      }
      if (/\/auth\/v1\/verify/.test(lines[i])) {
        findings.push({
          file,
          line: i + 1,
          rule: "8",
          detail:
            "Hand-built /auth/v1/verify URLs are GET-consumable. Use /auth/confirm?token_hash=…",
        });
      }
      if (/\binviteUserByEmail\b/.test(lines[i])) {
        findings.push({
          file,
          line: i + 1,
          rule: "8",
          detail:
            "inviteUserByEmail sends Supabase's default invite with a GET-consumable action_link. Use generateLink({ type: \"invite\" }) + hashed_token → /auth/confirm + branded email",
        });
      }
    }
  }

  // Rule 9: three money flows must never mix.
  // A = platform bills businesses (stripe_customer_id)
  // B = businesses bill clients (business_integrations.stripe_account_id / getStripeForBusiness)
  // C = platform pays partners (partners.stripe_connect_account_id / partner-stripe-connect)
  findings.push(...lintMoneyFlowSeparation(file, source, lines));

  return findings;
}

/** Partner payout / Connect Express (FLOW C) — must never touch business charging accounts. */
const FLOW_C_PARTNER_PAYOUT_FILES = [
  "src/lib/partner-stripe-connect.ts",
  "src/lib/partner-payouts.ts",
  "src/lib/partner-payout-automation.ts",
  "src/lib/partner-payout-run.ts",
  "src/lib/partner-payout-email.ts",
  "src/app/api/cron/partner-payouts/route.ts",
  "src/app/api/platform/partner-payouts/settings/route.ts",
  "src/app/api/platform/partner-payouts/preview/route.ts",
  "src/app/api/platform/partner-payouts/runs/route.ts",
  "src/app/api/partner/stripe/connect/route.ts",
  "src/app/api/partner/stripe/connect/callback/route.ts",
  "src/app/api/partner/stripe/connect/refresh/route.ts",
  "src/app/api/stripe/webhook/partner-connect/route.ts",
  "src/app/partner/(dashboard)/payout-details/page.tsx",
  "src/app/partner/(dashboard)/payouts/page.tsx",
  "src/components/partner/partner-connect-onboard-button.tsx",
];

/** Business → client Connect charges (FLOW B) — must never touch partner payout accounts. */
const FLOW_B_BUSINESS_CHARGE_FILES = [
  "src/lib/stripe-connect.ts",
  "src/lib/stripe-payment-reconcile.ts",
  "src/app/api/cron/payment-reconciliation/route.ts",
  "src/app/api/projects/[id]/payments/reconcile/route.ts",
  "src/app/api/stripe/connect/route.ts",
  "src/app/api/stripe/connect/callback/route.ts",
  "src/app/api/stripe/connect/refresh/route.ts",
  "src/lib/stripe-payments.ts",
];

function lintMoneyFlowSeparation(
  file: string,
  source: string,
  lines: string[]
): Finding[] {
  const findings: Finding[] = [];

  if (FLOW_C_PARTNER_PAYOUT_FILES.includes(file)) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("*")) continue;
      if (
        /getStripeForBusiness\b/.test(line) ||
        /loadIntegrationByStripeAccount\b/.test(line) ||
        /ensureStripeConnectAccount\b/.test(line) ||
        /from\(["']business_integrations["']\)/.test(line) ||
        /\.eq\(\s*["']stripe_account_id["']/.test(line)
      ) {
        // Comments documenting the forbid are OK; only live code fails.
        if (/\/\/.*(?:never|must not|FLOW B|do not)/i.test(line) && !/getStripeForBusiness\s*\(/.test(line)) {
          continue;
        }
        findings.push({
          file,
          line: i + 1,
          rule: "9",
          detail:
            "FLOW C (partner payouts) must not reference business charging Connect (FLOW B)",
        });
      }
    }
  }

  if (FLOW_B_BUSINESS_CHARGE_FILES.includes(file)) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("*")) continue;
      if (
        /loadPartnerConnectByPartnerId\b/.test(line) ||
        /loadPartnerByStripeConnectAccountId\b/.test(line) ||
        /ensurePartnerStripeConnectAccount\b/.test(line) ||
        /createPartnerStripeAccountLink\b/.test(line) ||
        /from\(["']partners["']\)/.test(line) ||
        /stripe_connect_account_id/.test(line)
      ) {
        if (/\/\/.*(?:never|must not|FLOW C|do not)/i.test(line)) continue;
        findings.push({
          file,
          line: i + 1,
          rule: "9",
          detail:
            "FLOW B (business→client charges) must not reference partner Connect (FLOW C)",
        });
      }
    }
  }

  // Cross-import guard: partner payout libs must not import stripe-connect charge helpers
  // (account id helpers like connectEventAccountId are shared — allowlisted by name).
  if (
    FLOW_C_PARTNER_PAYOUT_FILES.includes(file) &&
    /from\s+["']@\/lib\/stripe-connect["']/.test(source)
  ) {
    const allowedImports = [
      "connectEventAccountId",
      "type Stripe",
    ];
    const importBlock = source.match(
      /import\s*\{([^}]+)\}\s*from\s*["']@\/lib\/stripe-connect["']/
    );
    if (importBlock) {
      const names = importBlock[1]
        .split(",")
        .map((s) => s.trim().replace(/^type\s+/, ""))
        .filter(Boolean);
      for (const name of names) {
        if (
          !allowedImports.includes(name) &&
          !allowedImports.includes(`type ${name}`)
        ) {
          const lineNo = lineOf(source, source.indexOf(importBlock[0]));
          findings.push({
            file,
            line: lineNo,
            rule: "9",
            detail: `FLOW C must not import charge helper "${name}" from stripe-connect`,
          });
        }
      }
    }
  }

  return findings;
}

function main() {
  if (!existsSync(SRC)) {
    console.error("src/ not found");
    process.exit(1);
  }

  const files = walk(SRC);
  const findings = files.flatMap(lintFile);

  // Partner payout cron in vercel.json must match PARTNER_PAYOUT_CRON_SCHEDULE
  // (schedule label is derived from that constant).
  try {
    const vercelPath = join(ROOT, "vercel.json");
    const constantsPath = join(ROOT, "src/lib/partner-payout-constants.ts");
    if (existsSync(vercelPath) && existsSync(constantsPath)) {
      const vercel = JSON.parse(readFileSync(vercelPath, "utf8")) as {
        crons?: { path?: string; schedule?: string }[];
      };
      const constantsSrc = readFileSync(constantsPath, "utf8");
      const constMatch = constantsSrc.match(
        /export const PARTNER_PAYOUT_CRON_SCHEDULE\s*=\s*"([^"]+)"/
      );
      const expected = constMatch?.[1];
      const cron = (vercel.crons ?? []).find((c) => c.path === "/api/cron/partner-payouts");
      if (expected && cron?.schedule && cron.schedule !== expected) {
        findings.push({
          file: "vercel.json",
          line: 1,
          rule: "partner-payout-cron",
          detail: `partner-payouts cron "${cron.schedule}" must match PARTNER_PAYOUT_CRON_SCHEDULE "${expected}"`,
        });
      } else if (expected && !cron?.schedule) {
        findings.push({
          file: "vercel.json",
          line: 1,
          rule: "partner-payout-cron",
          detail: `missing /api/cron/partner-payouts cron; expected schedule "${expected}"`,
        });
      }
    }
  } catch (err) {
    findings.push({
      file: "vercel.json",
      line: 1,
      rule: "partner-payout-cron",
      detail: `failed to verify partner payout cron: ${err instanceof Error ? err.message : String(err)}`,
    });
  }

  if (findings.length) {
    console.error(`tenant-lint: ${findings.length} finding(s)\n`);
    for (const f of findings) {
      console.error(`  [${f.rule}] ${f.file}:${f.line}  ${f.detail}`);
    }
    process.exit(1);
  }

  console.log(`tenant-lint: ok (${files.length} files)`);
}

main();
