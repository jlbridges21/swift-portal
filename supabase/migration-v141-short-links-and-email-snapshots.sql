-- ShootPortal V141 — Short client links + sent-email snapshots
--
--   client_access_short_links  short code → sealed one-click client token, so client
--                              emails carry portal.example.com/auth/client/k7Pq2xZm9A
--                              instead of a 600-character token URL.
--   email_snapshots            the exact subject + HTML handed to Resend for each email,
--                              so Project activity can show "Preview email" 1:1.
--
-- RLS is enabled with no policies (service role only).
-- Additive only. Without it, emails keep the long link and "Preview email" falls back to
-- Resend's copy of the message (kept for a limited time by Resend).
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS client_access_short_links, email_snapshots;

CREATE TABLE IF NOT EXISTS client_access_short_links (
  code TEXT PRIMARY KEY,
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  token TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS client_access_short_links_business_idx
  ON client_access_short_links (business_id, created_at DESC);
ALTER TABLE client_access_short_links ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS email_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  resend_email_id TEXT,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  recipient TEXT,
  from_header TEXT,
  subject TEXT NOT NULL,
  html TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS email_snapshots_resend_idx
  ON email_snapshots (business_id, resend_email_id);
CREATE INDEX IF NOT EXISTS email_snapshots_project_idx
  ON email_snapshots (project_id, created_at DESC);
ALTER TABLE email_snapshots ENABLE ROW LEVEL SECURITY;
