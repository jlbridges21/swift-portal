-- ShootPortal V143 — Project email controls
--
--   projects.email_overrides  per-project automated email switches
--   held_client_emails        automated emails waiting for the business to confirm (preview +
--                             "Send email" / "Don't send") when the business's own action
--                             triggered them
--
-- projects.email_overrides: { "<automated email key>": true | false } for this project only.
-- A key that is absent follows the business-wide switch in Settings → Automated Emails.
-- Example: { "deliverables_ready": false } stops the "Deliverables ready" email for one project.
--
-- Additive only. Without it, the project card says to apply this migration, every project
-- follows the business-wide switches, and automated emails send right away (today's behaviour).
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   ALTER TABLE projects DROP COLUMN IF EXISTS email_overrides;
--   DROP TABLE IF EXISTS held_client_emails;

ALTER TABLE projects ADD COLUMN IF NOT EXISTS email_overrides JSONB;

CREATE TABLE IF NOT EXISTS held_client_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  created_by UUID NOT NULL,
  email_label TEXT,
  recipient TEXT NOT NULL,
  subject TEXT NOT NULL,
  html TEXT NOT NULL,
  -- Everything needed to send it later (title, body, button, analytics, attachments as base64).
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'held' CHECK (status IN ('held', 'sent', 'discarded', 'failed')),
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS held_client_emails_pending_idx
  ON held_client_emails (business_id, created_by, status, created_at DESC);
ALTER TABLE held_client_emails ENABLE ROW LEVEL SECURITY;
