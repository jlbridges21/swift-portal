-- ShootPortal V159 — Document signatures (e-sign PDFs from a project's Files)
--
--   document_signature_requests   one signing request per PDF send. The business places fields
--                                 on a project PDF (signature, initials, date, name, text,
--                                 checkbox), fills its own fields, and sends the client a
--                                 login-free signing link. When every field is done the server
--                                 stamps the values into the PDF, adds a signature certificate
--                                 page, and saves the result as a new project document.
--
--   fields   [{ id, type, signer: "client" | "owner", page, x, y, w, h, required, label }]
--            Positions are fractions (0–1) of the page as displayed (top-left origin).
--   field_values { [fieldId]: string | boolean }  PNG data URLs for signature/initials, text otherwise.
--   events   audit trail [{ at, action, actor, email, ip, user_agent }] used for the certificate.
--
-- Additive only. Without it the Sign button says this migration needs to be applied; nothing
-- else in the app changes.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS document_signature_requests;

CREATE TABLE IF NOT EXISTS document_signature_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  signed_media_asset_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  -- draft → sent → completed; voided when the business cancels it.
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'completed', 'voided')),
  title TEXT NOT NULL DEFAULT '',
  fields JSONB NOT NULL DEFAULT '[]'::jsonb,
  field_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  events JSONB NOT NULL DEFAULT '[]'::jsonb,
  message TEXT,
  owner_name TEXT,
  owner_email TEXT,
  owner_signed_at TIMESTAMPTZ,
  client_name TEXT,
  client_email TEXT,
  client_viewed_at TIMESTAMPTZ,
  client_signed_at TIMESTAMPTZ,
  source_sha256 TEXT,
  signed_sha256 TEXT,
  sent_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS document_signature_requests_project_idx
  ON document_signature_requests (business_id, project_id, created_at DESC);
CREATE INDEX IF NOT EXISTS document_signature_requests_asset_idx
  ON document_signature_requests (media_asset_id);

-- Server-only (service role through the API). No client or staff policies: RLS on, nothing granted.
ALTER TABLE document_signature_requests ENABLE ROW LEVEL SECURITY;
