-- ShootPortal V145 — Imported payment history
--
-- Lets a business upload a CSV of payments it took before ShootPortal (a Stripe
-- "Payments" export, or any spreadsheet with a date and an amount column) so the
-- Command Center revenue chart and totals include them.
--
-- Imported payments are not tied to a project or an invoice. They count toward
-- "Payments received" on the day they were paid (refunds subtracted), and toward
-- nothing else: not Invoices issued, project counts, Awaiting Payment, or partner
-- revenue.
--
--   imported_payment_batches  one row per uploaded file (for "undo this import")
--   imported_payments         one row per payment; (business_id, source, external_id)
--                             is unique so re-uploading the same file adds nothing twice
--
-- RLS is enabled with no policies (service role only), like the team pay tables.
-- Additive only. Without it, Settings → Payments says to apply this migration and
-- the dashboard ignores imported payments.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   DROP TABLE IF EXISTS imported_payments, imported_payment_batches;

CREATE TABLE IF NOT EXISTS imported_payment_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'csv',
  row_count INTEGER NOT NULL DEFAULT 0,
  total_cents BIGINT NOT NULL DEFAULT 0,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS imported_payment_batches_business
  ON imported_payment_batches (business_id, created_at DESC);

CREATE TABLE IF NOT EXISTS imported_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  batch_id UUID REFERENCES imported_payment_batches(id) ON DELETE CASCADE,
  -- 'stripe' when the file is a Stripe export, else 'csv'.
  source TEXT NOT NULL DEFAULT 'csv',
  -- Stripe charge / payment id, or a hash of date + amount + customer + description.
  external_id TEXT NOT NULL,
  paid_at TIMESTAMPTZ NOT NULL,
  -- Cents in the business currency. amount is gross; refunded_amount is subtracted.
  amount BIGINT NOT NULL CHECK (amount >= 0),
  refunded_amount BIGINT NOT NULL DEFAULT 0 CHECK (refunded_amount >= 0),
  refunded_at TIMESTAMPTZ,
  currency TEXT NOT NULL DEFAULT 'usd',
  customer_name TEXT,
  customer_email TEXT,
  description TEXT,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (business_id, source, external_id)
);
CREATE INDEX IF NOT EXISTS imported_payments_business_paid
  ON imported_payments (business_id, paid_at);
CREATE INDEX IF NOT EXISTS imported_payments_batch
  ON imported_payments (batch_id);

ALTER TABLE imported_payment_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE imported_payments ENABLE ROW LEVEL SECURITY;
