-- v150: lifecycle email automation (sequences, enrollments, step events, milestones,
-- email preferences), the customer referral program, and 90-day data retention for
-- businesses that stopped paying.
--
-- Sequences are defined in code; these tables hold runtime state only. Every sequence
-- starts paused, so applying this sends nothing.
-- RLS is enabled with no policies on every new table (service role only).
-- Additive only.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS business_data_retention, platform_flags, lifecycle_subject_state, lifecycle_step_events, lifecycle_enrollments, lifecycle_step_overrides,
--     lifecycle_sequences, lifecycle_milestones, email_preferences, referral_rewards;
--   ALTER TABLE businesses DROP COLUMN IF EXISTS referral_code, DROP COLUMN IF EXISTS referred_by_business_id;

CREATE TABLE IF NOT EXISTS lifecycle_sequences (
  key TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'paused' CHECK (status IN ('paused', 'active')),
  -- Subjects whose trigger happened before this moment are only enrolled by hand ("Enroll existing").
  activated_at TIMESTAMPTZ,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE lifecycle_sequences ENABLE ROW LEVEL SECURITY;

-- Copy edits made in the console, layered over the code's defaults.
CREATE TABLE IF NOT EXISTS lifecycle_step_overrides (
  sequence_key TEXT NOT NULL,
  step_key TEXT NOT NULL,
  subject TEXT,
  preheader TEXT,
  body TEXT,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (sequence_key, step_key)
);
ALTER TABLE lifecycle_step_overrides ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS lifecycle_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sequence_key TEXT NOT NULL,
  subject_type TEXT NOT NULL CHECK (subject_type IN ('business', 'partner')),
  subject_id UUID NOT NULL,
  -- Repeating sequences (dunning, card expiry) enroll once per cycle; others use ''.
  cycle_key TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'goal', 'completed', 'exited')),
  current_step TEXT,
  next_run_at TIMESTAMPTZ,
  -- Step key we are waiting on (waitFor / wait), for the canvas counts.
  waiting_since TIMESTAMPTZ,
  context JSONB NOT NULL DEFAULT '{}'::jsonb,
  entered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ,
  exit_reason TEXT,
  enrolled_by TEXT NOT NULL DEFAULT 'trigger' CHECK (enrolled_by IN ('trigger', 'manual')),
  UNIQUE (sequence_key, subject_id, cycle_key)
);
CREATE INDEX IF NOT EXISTS lifecycle_enrollments_due_idx
  ON lifecycle_enrollments (next_run_at) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS lifecycle_enrollments_step_idx
  ON lifecycle_enrollments (sequence_key, current_step) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS lifecycle_enrollments_subject_idx
  ON lifecycle_enrollments (subject_id, entered_at DESC);
ALTER TABLE lifecycle_enrollments ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS lifecycle_step_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  enrollment_id UUID REFERENCES lifecycle_enrollments(id) ON DELETE CASCADE,
  sequence_key TEXT NOT NULL,
  step_key TEXT NOT NULL,
  subject_id UUID NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('entered', 'sent', 'skipped', 'waiting', 'branched', 'clicked', 'goal', 'completed', 'exited', 'failed')),
  detail JSONB NOT NULL DEFAULT '{}'::jsonb,
  resend_email_id TEXT,
  recipient TEXT,
  subject_line TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS lifecycle_step_events_seq_idx
  ON lifecycle_step_events (sequence_key, step_key, created_at DESC);
CREATE INDEX IF NOT EXISTS lifecycle_step_events_subject_idx
  ON lifecycle_step_events (subject_id, created_at DESC);
CREATE INDEX IF NOT EXISTS lifecycle_step_events_resend_idx
  ON lifecycle_step_events (resend_email_id) WHERE resend_email_id IS NOT NULL;
ALTER TABLE lifecycle_step_events ENABLE ROW LEVEL SECURITY;

-- One row per business per milestone (first time it happened). Feeds the console metrics.
CREATE TABLE IF NOT EXISTS lifecycle_milestones (
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('trial_started', 'first_delivery', 'first_paid', 'trial_expired', 'won_back', 'switched_to_annual', 'canceled', 'trial_extended', 'trial_reopened', 'referred_signup', 'access_ended', 'data_purged')),
  occurred_at TIMESTAMPTZ NOT NULL,
  source TEXT NOT NULL DEFAULT 'engine',
  detail JSONB NOT NULL DEFAULT '{}'::jsonb,
  PRIMARY KEY (business_id, kind)
);
CREATE INDEX IF NOT EXISTS lifecycle_milestones_kind_idx ON lifecycle_milestones (kind, occurred_at DESC);
ALTER TABLE lifecycle_milestones ENABLE ROW LEVEL SECURITY;

-- Last seen billing state per business, so the engine can spot transitions (monthly → annual,
-- trialing → paying) between runs.
CREATE TABLE IF NOT EXISTS lifecycle_subject_state (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  last_status TEXT,
  last_interval TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE lifecycle_subject_state ENABLE ROW LEVEL SECURITY;

-- Marketing email preferences per address. Billing/account mail ignores these.
CREATE TABLE IF NOT EXISTS email_preferences (
  email TEXT PRIMARY KEY CHECK (email = lower(email)),
  tips BOOLEAN NOT NULL DEFAULT true,
  offers BOOLEAN NOT NULL DEFAULT true,
  unsubscribed_at TIMESTAMPTZ,
  -- Answers from one-click links (C2 reason, NPS score).
  leave_reason TEXT CHECK (leave_reason IN ('price', 'time', 'feature', 'switch')),
  nps_score SMALLINT CHECK (nps_score BETWEEN 0 AND 10),
  nps_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE email_preferences ENABLE ROW LEVEL SECURITY;

-- Customer referral program: give $25, get a free month.
ALTER TABLE businesses ADD COLUMN IF NOT EXISTS referral_code TEXT;
ALTER TABLE businesses ADD COLUMN IF NOT EXISTS referred_by_business_id UUID REFERENCES businesses(id) ON DELETE SET NULL;
CREATE UNIQUE INDEX IF NOT EXISTS businesses_referral_code_idx ON businesses (lower(referral_code)) WHERE referral_code IS NOT NULL;

CREATE TABLE IF NOT EXISTS referral_rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  referred_business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  -- signed_up → paid (referred business paid; referrer earns a free month) → applied (credit given in Stripe)
  status TEXT NOT NULL DEFAULT 'signed_up' CHECK (status IN ('signed_up', 'paid', 'applied', 'void')),
  source TEXT NOT NULL DEFAULT 'link' CHECK (source IN ('link', 'gallery')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at TIMESTAMPTZ,
  applied_at TIMESTAMPTZ,
  UNIQUE (referred_business_id)
);
CREATE INDEX IF NOT EXISTS referral_rewards_referrer_idx ON referral_rewards (referrer_business_id, created_at DESC);
ALTER TABLE referral_rewards ENABLE ROW LEVEL SECURITY;

-- 90-day data retention. When a business stops having access (trial ended unpaid, subscription
-- ended, or unpaid), its client data, projects and media are purged 90 days later. The account,
-- login, business name and branding stay, so the owner can come back.
-- deletion_due_at is never earlier than 30 days after the first deletion notice was sent.
CREATE TABLE IF NOT EXISTS business_data_retention (
  business_id UUID PRIMARY KEY REFERENCES businesses(id) ON DELETE CASCADE,
  reason TEXT CHECK (reason IN ('trial_expired', 'canceled', 'unpaid')),
  access_ended_at TIMESTAMPTZ,
  deletion_due_at TIMESTAMPTZ,
  first_notice_at TIMESTAMPTZ,
  final_notice_at TIMESTAMPTZ,
  -- Kept forever by a super admin (e.g. a friend, a test account, a dispute).
  exempt BOOLEAN NOT NULL DEFAULT false,
  exempt_note TEXT,
  purged_at TIMESTAMPTZ,
  purge_summary JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS business_data_retention_due_idx
  ON business_data_retention (deletion_due_at) WHERE purged_at IS NULL AND exempt = false;
ALTER TABLE business_data_retention ENABLE ROW LEVEL SECURITY;

-- Platform-wide switches set from the console (e.g. retention_auto_delete). Off unless set.
CREATE TABLE IF NOT EXISTS platform_flags (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT 'null'::jsonb,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE platform_flags ENABLE ROW LEVEL SECURITY;
