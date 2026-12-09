/**
 * What the 90-day purge deletes and what it keeps. Pure data (scripts/verify-retention-policy.ts
 * checks that every table hardDeleteBusiness knows about is classified here).
 *
 * Rule of thumb: the business's clients, their projects and everything uploaded for them go. The
 * account itself (business row, logins, branding, settings, integrations) and every ledger and log
 * ShootPortal needs for billing, partners, email history and audit stays, so the owner can come
 * back to an empty account.
 */

/**
 * Deleted by `business_id`, in this order (children before parents). Many would go anyway by
 * ON DELETE CASCADE from projects / clients / media_assets; listing them makes the summary count
 * honest and keeps the order safe when a FK is RESTRICT.
 */
export const PURGE_DELETE_TABLES: { table: string; why: string }[] = [
  // Video review and public video links: client-facing, point at media.
  { table: "video_review_notification_sends", why: "Video review emails to clients" },
  { table: "video_review_notification_batches", why: "Video review emails to clients" },
  { table: "video_review_comments", why: "Client comments on videos" },
  { table: "video_reviews", why: "Client video reviews" },
  { table: "video_review_versions", why: "Video versions (RESTRICT FK to media_assets, so before media)" },
  { table: "video_public_share_daily", why: "Public video link stats" },
  { table: "video_public_shares", why: "Public video links" },
  // Media and everything hanging off it.
  { table: "gbp_media_publications", why: "Photo publish queue to Google; the photos are being deleted" },
  { table: "client_photo_favorites", why: "Client favorites" },
  { table: "library_folder_items", why: "Media library folder contents" },
  { table: "library_folders", why: "Media library folders" },
  { table: "media_shares", why: "Shared media links" },
  { table: "media_asset_events", why: "Media history" },
  { table: "media_asset_tags", why: "Media tags" },
  { table: "media_downloads", why: "Client download log" },
  { table: "media_asset_versions", why: "Edited photo versions" },
  { table: "media_edit_drafts", why: "Photo editor drafts" },
  { table: "photo_edit_sessions", why: "Photo editor sessions" },
  { table: "media_assets", why: "Photos, videos and files" },
  { table: "media_folders", why: "Project media folders" },
  // Project collaboration, messages and client email history.
  { table: "project_shares", why: "Project share links" },
  { table: "project_staff", why: "Team assignments on projects" },
  { table: "project_services", why: "Services on projects" },
  { table: "project_message_reads", why: "Project chat" },
  { table: "project_messages", why: "Project chat" },
  { table: "client_message_reactions", why: "Client chat reactions" },
  { table: "client_message_reads", why: "Client chat" },
  { table: "client_messages", why: "Client chat" },
  { table: "client_notification_claims", why: "Client notification dedupe" },
  { table: "held_client_emails", why: "Client emails waiting for approval (full HTML, client addresses)" },
  { table: "email_snapshots", why: "Copies of emails sent to clients" },
  { table: "notifications", why: "In-app notifications about projects and clients" },
  { table: "email_events", why: "The business's emails to its clients (client addresses); not ShootPortal's own mail log" },
  { table: "communications", why: "Client communications log" },
  { table: "activity_logs", why: "In-app activity feed about projects, clients and leads (not the platform audit log)" },
  { table: "client_notes", why: "Notes about clients" },
  { table: "asset_reviews", why: "Client proofing" },
  { table: "revisions", why: "Client revision requests" },
  // Marketing kits made for clients' listings.
  { table: "marketing_kit_purchases", why: "Marketing kits bought for projects" },
  { table: "marketing_kits", why: "Marketing kits for projects" },
  { table: "marketing_brand_profiles", why: "Per-client (agent) brand profiles" },
  // Shoots (every row is a client's shoot).
  { table: "staff_shoot_reminders", why: "Shoot reminders (cascade from shoot_proposals)" },
  { table: "outlook_calendar_events", why: "Outlook copies of shoots (cascade from shoot_proposals)" },
  { table: "team_pay_shoot_edits", why: "Per-shoot pay corrections (cascade from shoot_proposals)" },
  { table: "booking_holds", why: "Booking holds for projects" },
  { table: "shoot_proposals", why: "Scheduled shoots" },
  // Client documents and the business's client payments.
  { table: "w9_send_files", why: "W-9s sent to clients (encrypted)" },
  { table: "w9_sends", why: "W-9s sent to clients" },
  { table: "payment_receipts", why: "Client payment receipts" },
  { table: "payments", why: "Client payments (cascade from projects and clients)" },
  { table: "project_quotes", why: "Client quotes" },
  { table: "imported_payments", why: "Imported past client payments (client names)" },
  { table: "imported_payment_batches", why: "Imported payment files" },
  // Core client records.
  { table: "project_clients", why: "Project to client links" },
  { table: "tours", why: "Virtual tours" },
  { table: "project_3d_models", why: "3D models" },
  { table: "projects", why: "Projects" },
  { table: "properties", why: "Client property addresses" },
  { table: "leads", why: "Booking requests and leads" },
  { table: "client_access_short_links", why: "Client portal short links" },
  { table: "clients", why: "Clients" },
  { table: "route_cache", why: "Drive-time cache between client addresses" },
];

/** Kept by the purge. Anything here is never deleted, even when a FK points at a deleted table. */
export const PURGE_KEEP_TABLES: { table: string; why: string }[] = [
  // The account, so the owner can come back.
  { table: "businesses", why: "The business row (name, slug, billing fields)" },
  { table: "profiles", why: "Admin and staff logins (client portal logins are removed separately)" },
  { table: "business_settings", why: "Branding and settings" },
  { table: "business_services", why: "Service catalog and prices (settings)" },
  { table: "business_integrations", why: "Stripe Connect and other connections" },
  { table: "default_project_documents", why: "Default documents for new projects (settings; files kept too)" },
  { table: "google_calendar_connections", why: "Calendar connection (settings)" },
  { table: "google_calendar_connections_v2", why: "Calendar connection (settings)" },
  { table: "outlook_calendar_connections", why: "Calendar connection (settings)" },
  { table: "team_google_calendar_connections", why: "Team calendar connections (settings)" },
  { table: "team_scheduling_profiles", why: "Team scheduling settings" },
  { table: "calendar_events", why: "The owner's own calendar blocks, not client records" },
  { table: "web_push_subscriptions", why: "Admins' devices for notifications" },
  { table: "academy_certificates", why: "Academy progress" },
  { table: "academy_lesson_progress", why: "Academy progress" },
  // Website and SEO settings.
  { table: "google_business_profiles", why: "Google Business Profile settings" },
  { table: "gbp_connections", why: "Google Business Profile connection" },
  { table: "gbp_cache", why: "Google Business Profile cache" },
  { table: "gbp_change_log", why: "Google Business Profile change log" },
  { table: "search_console_connections", why: "Search Console connection" },
  { table: "search_console_inspections", why: "Search Console history" },
  { table: "search_console_reports", why: "Search Console history" },
  { table: "google_site_verifications", why: "Site verification" },
  { table: "website_discovery_keys", why: "Search discovery settings" },
  { table: "website_discovery_log", why: "Search discovery history" },
  { table: "website_discovery_sites", why: "Search discovery settings" },
  { table: "website_discovery_urls", why: "Search discovery history" },
  // Billing and payment ledgers (ShootPortal's own billing).
  { table: "platform_subscription_payments", why: "Subscription invoices (ledger)" },
  { table: "billing_conversion_events", why: "Billing history" },
  { table: "business_billing_journey", why: "Billing state" },
  { table: "business_lifecycle_events", why: "Cancel / failed payment history (the retention clock reads it)" },
  { table: "processed_stripe_events", why: "Stripe webhook dedupe" },
  { table: "trial_modal_events", why: "Trial analytics" },
  { table: "business_attribution", why: "Signup attribution" },
  { table: "business_storage_snapshots", why: "Usage history (economics)" },
  { table: "business_egress_daily", why: "Usage history (economics)" },
  // Team pay ledgers (statements were approved and paid).
  { table: "team_pay_settings", why: "Team pay settings" },
  { table: "team_pay_plans", why: "Team pay plans" },
  { table: "team_pay_members", why: "Team pay members" },
  { table: "team_pay_statements", why: "Team pay statements (payment ledger)" },
  { table: "team_pay_requests", why: "Team pay requests (payment ledger)" },
  { table: "team_pay_adjustments", why: "Team pay adjustments (payment ledger)" },
  // Partner and referral ledgers.
  { table: "partner_referrals", why: "Partner attribution (commission ledger)" },
  { table: "partner_commissions", why: "Partner commissions (ledger)" },
  { table: "partner_referral_attribution_events", why: "Partner attribution history" },
  { table: "partner_referral_removals", why: "Partner attribution history" },
  { table: "referral_rewards", why: "Customer referral rewards" },
  // Lifecycle, email and audit logs.
  { table: "platform_email_sends", why: "ShootPortal's emails to the business" },
  { table: "platform_email_snapshots", why: "Copies of ShootPortal's emails" },
  { table: "lifecycle_enrollments", why: "Automation state" },
  { table: "lifecycle_step_events", why: "Automation log (notice history)" },
  { table: "lifecycle_milestones", why: "Lifecycle milestones" },
  { table: "lifecycle_subject_state", why: "Lifecycle state" },
  { table: "email_preferences", why: "Email preferences" },
  { table: "business_data_retention", why: "This policy's own state" },
  { table: "platform_audit_log", why: "Audit log" },
];

/**
 * Storage. Media buckets are wiped under `{businessId}/`; logos and branding images stay.
 * project-documents keeps `{businessId}/default-documents/` (settings, see default_project_documents).
 */
export const PURGE_STORAGE: { bucket: string; action: "wipe" | "keep"; keepPrefixes?: string[]; why: string }[] = [
  { bucket: "project-media", action: "wipe", why: "Photos, videos, edits, marketing kits and the media library" },
  { bucket: "project-documents", action: "wipe", keepPrefixes: ["default-documents"], why: "Project documents and proposal PDFs; default documents are settings and stay" },
  { bucket: "business-logos", action: "keep", why: "Logos and branding / website images" },
  { bucket: "avatars", action: "keep", why: "Admin and staff profile photos" },
];

export const PURGE_DELETE_SET = new Set(PURGE_DELETE_TABLES.map((t) => t.table));
export const PURGE_KEEP_SET = new Set(PURGE_KEEP_TABLES.map((t) => t.table));
