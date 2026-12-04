-- v149: exact copies of emails ShootPortal sends as itself (trial, billing, partner emails).
--
--   platform_email_snapshots   the exact subject + HTML handed to Resend by sendPlatformEmail,
--                              so /platform → Sent emails can show "Preview email" 1:1.
--
-- Sign-in link emails are never saved (they carry a login token).
-- RLS is enabled with no policies (service role only).
-- Additive only. Without it, previews fall back to Resend's own copy (about 30 days),
-- then to a rebuild from the current template.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Then (optional) keep the copies Resend still has:
--   npx tsx scripts/backfill-platform-email-snapshots.ts
-- Rollback:
--   DROP TABLE IF EXISTS platform_email_snapshots;

CREATE TABLE IF NOT EXISTS platform_email_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resend_email_id TEXT,
  recipient TEXT,
  from_header TEXT,
  subject TEXT NOT NULL,
  html TEXT NOT NULL,
  email_type TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Plain (not partial) so upserts can target it; NULLs never collide.
CREATE UNIQUE INDEX IF NOT EXISTS platform_email_snapshots_resend_idx
  ON platform_email_snapshots (resend_email_id);
CREATE INDEX IF NOT EXISTS platform_email_snapshots_recipient_idx
  ON platform_email_snapshots (recipient, created_at DESC);
ALTER TABLE platform_email_snapshots ENABLE ROW LEVEL SECURITY;
