-- v163: portal invite / activation activity types (Dec 14 feedback, item 17)
--
-- activity_logs.activity_type is the Postgres enum `activity_type`. The portal invite code
-- logs these values, but they were never added to the enum, so every insert failed
-- (logProjectActivity swallows the error) and the Clients page kept showing "Not Invited"
-- after an invite was emailed. Reads that filter on them errored too.
--
-- Additive and idempotent. Run each statement on its own if your SQL runner wraps the
-- script in a transaction (ALTER TYPE ... ADD VALUE can't be used in the same transaction
-- that adds it, but nothing here uses the new values).
--
-- Until this is applied the app falls back to email_events (email_type
-- 'client_portal_invite', event 'sent') to show "Invited".

ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'portal_invite_sent';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'portal_activated';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_added_to_project';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_portal_password_reset';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_portal_temp_password';
