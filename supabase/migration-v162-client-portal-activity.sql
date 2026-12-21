-- v162: client portal activity + proposal delete activity types (Dec 14 feedback, items 9 and 10)
--
-- activity_logs.activity_type is the Postgres enum `activity_type`. New values used by:
--   client_portal_login      a client signed in to the portal (logged on the client, merged
--                            into each of their projects' Recent Activity)
--   client_portal_viewed     a client opened a project in the portal (one row per hour)
--   client_portal_downloaded a client downloaded deliverables (ZIPs each; single files one row per hour)
--   quote_deleted            a proposal was deleted from Estimates & Proposals
--
-- Also adds activity types the app already logs that were never added to the enum, so their
-- inserts have been failing silently (found while building item 17, see v163 for the portal
-- invite ones): asset_unapproved, client_link_opened, clients_imported, marketing_cart_removed,
-- project_delivery_sent, project_services_updated, quote_restored, quote_revised.
--
-- Additive and idempotent. Run each statement on its own if your SQL runner wraps the script
-- in a transaction (nothing here uses the new values in the same transaction).
--
-- Until this is applied those inserts fail quietly (logProjectActivity swallows the error):
-- the portal and proposal delete keep working, the activity rows just aren't recorded.

ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_portal_login';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_portal_viewed';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_portal_downloaded';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'quote_deleted';

ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'asset_unapproved';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'client_link_opened';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'clients_imported';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'marketing_cart_removed';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'project_delivery_sent';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'project_services_updated';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'quote_restored';
ALTER TYPE activity_type ADD VALUE IF NOT EXISTS 'quote_revised';
