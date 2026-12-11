-- ShootPortal V158 — Itemized invoices and invoice drafts
--
--   payments.line_items   the invoice's line items ([{ description, amount_cents, discount? }]),
--                         same shape as project_quotes.line_items. NULL on older invoices
--                         (one amount + description).
--   payments.discount     whole-invoice discount ({ type: "percent" | "fixed", value }), or NULL.
--   payments.notes        note to the client shown with the invoice, or NULL.
--   invoice_drafts        invoices the business saved but hasn't sent. Kept apart from payments
--                         on purpose: nothing that reads payments (client portal, totals,
--                         reminders, Stripe reconciliation) can ever see an unsent draft.
--                         Sending a draft creates the payments row and deletes the draft.
--
-- Additive only. Without it: invoices still send (itemized in Stripe, but the breakdown isn't
-- stored), and "Save as draft" says this migration needs to be applied.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   ALTER TABLE payments DROP COLUMN IF EXISTS line_items;
--   ALTER TABLE payments DROP COLUMN IF EXISTS discount;
--   ALTER TABLE payments DROP COLUMN IF EXISTS notes;
--   DROP TABLE IF EXISTS invoice_drafts;

ALTER TABLE payments ADD COLUMN IF NOT EXISTS line_items JSONB;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS discount JSONB;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS notes TEXT;

CREATE TABLE IF NOT EXISTS invoice_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  quote_id UUID REFERENCES project_quotes(id) ON DELETE SET NULL,
  title TEXT NOT NULL DEFAULT '',
  -- Shown under the amount in Stripe checkout.
  product_description TEXT,
  line_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  discount JSONB,
  due_date DATE,
  notes TEXT,
  created_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS invoice_drafts_project_idx ON invoice_drafts (business_id, project_id, updated_at DESC);
-- Server-only (service role through the API). No client or staff policies: RLS on, nothing granted.
ALTER TABLE invoice_drafts ENABLE ROW LEVEL SECURITY;
