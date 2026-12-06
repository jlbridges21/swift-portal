-- v151: Support inbox for the super admin (/platform/inbox).
--
--   support_messages   what ShootPortal users send from the ? (help) menu in the app:
--                      feature ideas, problems and questions. Read/unread + archive.
--   platform_notes     the super admin's own notes, plus messages saved as notes.
--
-- RLS is enabled with no policies (service role only); all access goes through
-- /api/support/messages (any signed-in business user, insert only) and /api/platform/inbox
-- (super admins only).
-- Additive only. Until it runs, the ? menu shows "Email support" instead of the message box
-- and /platform/inbox explains that this migration is needed.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS support_messages;
--   DROP TABLE IF EXISTS platform_notes;

CREATE TABLE IF NOT EXISTS support_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kind TEXT NOT NULL CHECK (kind IN ('feature', 'problem', 'question')),
  body TEXT NOT NULL CHECK (char_length(body) BETWEEN 1 AND 5000),
  -- Who sent it (copied at send time so the inbox still reads right if a profile changes).
  profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  business_id UUID REFERENCES businesses(id) ON DELETE SET NULL,
  sender_name TEXT,
  sender_email TEXT,
  sender_role TEXT,
  business_name TEXT,
  -- Where they were in the app when they wrote it.
  page_path TEXT,
  user_agent TEXT,
  read_at TIMESTAMPTZ,
  archived_at TIMESTAMPTZ,
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS support_messages_created_idx ON support_messages (created_at DESC);
-- Sidebar badge: count of unread, not archived.
CREATE INDEX IF NOT EXISTS support_messages_unread_idx
  ON support_messages (created_at DESC) WHERE read_at IS NULL AND archived_at IS NULL;
CREATE INDEX IF NOT EXISTS support_messages_profile_idx ON support_messages (profile_id, created_at DESC);
ALTER TABLE support_messages ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS platform_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  body TEXT NOT NULL CHECK (char_length(body) BETWEEN 1 AND 20000),
  pinned BOOLEAN NOT NULL DEFAULT false,
  -- Set when the note was made from a user's message ("Save as note").
  source_message_id UUID REFERENCES support_messages(id) ON DELETE SET NULL,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS platform_notes_order_idx ON platform_notes (pinned DESC, updated_at DESC);
ALTER TABLE platform_notes ENABLE ROW LEVEL SECURITY;
