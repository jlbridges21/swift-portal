-- v144 — Partner invites that don't expire in 24h + referral link click tracking.
--
-- 1. partners.invite_* columns: ShootPortal-owned invite token (sha256 hash only, 30-day
--    expiry, single use). Replaces Supabase's invite OTP link for partner-only accounts,
--    which expires within 24 hours. The app falls back to the old Supabase invite link
--    when these columns are missing, so this is safe to apply at any time.
-- 2. partner_link_clicks: one row per (deduped) visit to a partner's referral link or
--    landing page, so partners can see clicks and a click → signup conversion rate.
--
-- Additive only. Safe to re-run.

-- ── 1. Invite token ─────────────────────────────────────────────────────────

ALTER TABLE partners ADD COLUMN IF NOT EXISTS invite_token_hash TEXT;
ALTER TABLE partners ADD COLUMN IF NOT EXISTS invite_expires_at TIMESTAMPTZ;
ALTER TABLE partners ADD COLUMN IF NOT EXISTS invite_sent_at TIMESTAMPTZ;
ALTER TABLE partners ADD COLUMN IF NOT EXISTS invite_accepted_at TIMESTAMPTZ;

COMMENT ON COLUMN partners.invite_token_hash IS
  'sha256 hex of the single-use partner invite token (raw token only ever lives in the email). NULL once accepted.';
COMMENT ON COLUMN partners.invite_expires_at IS 'Invite link expiry (30 days after sending).';
COMMENT ON COLUMN partners.invite_sent_at IS 'Last time a partner invite / setup email was sent.';
COMMENT ON COLUMN partners.invite_accepted_at IS 'When the partner created their password from the invite.';

CREATE UNIQUE INDEX IF NOT EXISTS idx_partners_invite_token_hash
  ON partners (invite_token_hash)
  WHERE invite_token_hash IS NOT NULL;

-- ── 2. Link clicks ──────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS partner_link_clicks (
  id BIGSERIAL PRIMARY KEY,
  partner_id UUID NOT NULL REFERENCES partners (id) ON DELETE CASCADE,
  source TEXT NOT NULL CHECK (source IN ('link', 'landing_page')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE partner_link_clicks IS
  'PLATFORM-SCOPED: deduped visits to a partner referral link (?ref=) or landing page. No visitor PII stored.';

CREATE INDEX IF NOT EXISTS idx_partner_link_clicks_partner_created
  ON partner_link_clicks (partner_id, created_at DESC);

ALTER TABLE partner_link_clicks ENABLE ROW LEVEL SECURITY;
-- No policies: only the service role reads / writes (middleware + partner dashboard loaders).
REVOKE ALL ON partner_link_clicks FROM anon, authenticated;
GRANT SELECT, INSERT, DELETE ON partner_link_clicks TO service_role;
GRANT USAGE, SELECT ON SEQUENCE partner_link_clicks_id_seq TO service_role;

-- One round trip from middleware: resolve an ACTIVE partner by referral code and log a click.
CREATE OR REPLACE FUNCTION record_partner_link_click(p_code TEXT, p_source TEXT)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  INSERT INTO partner_link_clicks (partner_id, source)
  SELECT p.id, CASE WHEN p_source = 'landing_page' THEN 'landing_page' ELSE 'link' END
  FROM partners p
  WHERE lower(p.referral_code) = lower(p_code)
    AND p.status = 'active'
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION record_partner_link_click(TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION record_partner_link_click(TEXT, TEXT) TO service_role;
