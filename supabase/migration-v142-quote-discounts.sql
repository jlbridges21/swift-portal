-- ShootPortal V142 — Discounts on estimates / proposals
--
-- Adds the whole-estimate discount to project_quotes. Per-line discounts need no
-- migration: they live inside the existing line_items JSON as
--   { "description": …, "amount_cents": 25000, "discount": { "type": "percent", "value": 20 } }
--
-- project_quotes.discount  {"type": "percent", "value": 0–100} or {"type": "fixed", "value": <cents>}
--                          NULL = no whole-estimate discount (every existing quote).
--
-- total_cents keeps meaning "what the client pays": it is stored after both kinds of
-- discount, so deposits, approval invoices, payment links and Stripe checkout are unchanged.
--
-- Additive only, no backfill. Until this runs, the app saves quotes without the
-- whole-estimate discount (per-line discounts still work) and reads every quote as
-- having none.
--
-- HOW TO RUN: Supabase SQL Editor → paste → Run. Re-runnable.
-- Rollback:
--   ALTER TABLE project_quotes DROP CONSTRAINT IF EXISTS project_quotes_discount_check;
--   ALTER TABLE project_quotes DROP COLUMN IF EXISTS discount;

ALTER TABLE project_quotes
  ADD COLUMN IF NOT EXISTS discount jsonb;

ALTER TABLE project_quotes
  DROP CONSTRAINT IF EXISTS project_quotes_discount_check;

ALTER TABLE project_quotes
  ADD CONSTRAINT project_quotes_discount_check
  CHECK (
    discount IS NULL
    OR (
      jsonb_typeof(discount) = 'object'
      AND discount->>'type' IN ('percent', 'fixed')
      AND jsonb_typeof(discount->'value') = 'number'
      AND (discount->>'value')::numeric >= 0
      AND ((discount->>'type') = 'fixed' OR (discount->>'value')::numeric <= 100)
    )
  );

COMMENT ON COLUMN project_quotes.discount IS
  'Whole-estimate discount: {"type":"percent","value":0-100} or {"type":"fixed","value":<cents>}. NULL = none. total_cents is already after it (and after per-line discounts in line_items).';
