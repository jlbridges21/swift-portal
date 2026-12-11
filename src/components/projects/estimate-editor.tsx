"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { Eye, EyeOff, ListPlus, Plus, Tag, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CurrencyInput } from "@/components/ui/currency-input";
import { EstimatePdfPreview } from "@/components/projects/estimate-pdf-preview";
import type { EstimatePdfInput } from "@/lib/estimate-pdf";
import { SECTION_HEADING_PREFIX } from "@/lib/estimate-sections";
import type { QuoteDiscount, QuoteLineItem } from "@/lib/types";
import type { DepositMode } from "@/lib/workflow-settings";
import { clampQuoteDiscount, computeQuoteTotals, discountOffCents, discountLabel } from "@/lib/quote-discounts";
import { DiscountBadge, DiscountedPrice } from "@/components/projects/quote-discount-display";
import { cn, formatCurrency } from "@/lib/utils";

export type EstimateFormState = {
  title: string;
  description: string;
  notes: string;
  expires_at: string;
  line_items: QuoteLineItem[];
  /** Whole-estimate discount. A zero value is kept while the control is open; the server drops it. */
  discount: QuoteDiscount | null;
  deposit_mode: DepositMode;
  deposit_percent: number;
  deposit_amount_cents: number;
};

/** Integer-cent total after discounts (the server recomputes it with the same computeQuoteTotals). */
export function estimateFormTotalCents(items: QuoteLineItem[], discount?: QuoteDiscount | null): number {
  return computeQuoteTotals(items, discount).totalCents;
}

/** Line items as the quotes API takes them: integer prices, a discount only when the line has one. */
export function estimateFormLineItemsPayload(items: QuoteLineItem[]): QuoteLineItem[] {
  return items.map((item) => ({
    description: item.description,
    amount_cents: Math.round(Number(item.amount_cents) || 0),
    ...(item.discount ? { discount: clampQuoteDiscount(item.discount) } : {}),
  }));
}

/**
 * The one estimate editor. Preliminary estimates and official proposals both
 * render this: editable details on the left, the live PDF preview on the right
 * (same builder as the generated PDF, debounced inside EstimatePdfPreview).
 * Callers own saving: `actions` decides what Save does, so a preliminary
 * estimate stays preliminary and an official proposal keeps its send flow.
 */
export function EstimateEditor({
  heading,
  badge,
  intro,
  form,
  setForm,
  extraFields,
  paymentTerms,
  previewInput,
  logoUrl,
  actions,
  titlePlaceholder = "Aerial Media Package",
}: {
  heading: string;
  badge?: ReactNode;
  /** One line under the heading (what saving does). */
  intro?: ReactNode;
  form: EstimateFormState;
  setForm: (update: (current: EstimateFormState) => EstimateFormState) => void;
  /** Rendered between deliverables and line items (manual travel miles). */
  extraFields?: ReactNode;
  paymentTerms: string | null;
  previewInput: EstimatePdfInput;
  logoUrl: string;
  actions: ReactNode;
  titlePlaceholder?: string;
}) {
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const uid = useId();
  function addServiceSection() {
    setForm((f) => {
      const base = f.description.trimEnd();
      return { ...f, description: `${base}${base ? "\n\n" : ""}${SECTION_HEADING_PREFIX}Service name\n• Deliverable` };
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.95fr)] lg:items-start">
      <div className="min-w-0 space-y-5 rounded-2xl bg-slate-50/60 p-4 ring-1 ring-black/[0.04] surface-dark:bg-subtle/60 sm:p-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-heading">{heading}</p>
            {badge}
          </div>
          {intro ? <p className="text-xs leading-relaxed text-muted">{intro}</p> : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${uid}-title`}>Title</Label>
          <Input
            id={`${uid}-title`}
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder={titlePlaceholder}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-end justify-between gap-2">
            <Label htmlFor={`${uid}-description`}>Description &amp; included deliverables</Label>
            <Button type="button" variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={addServiceSection}>
              <ListPlus className="h-3.5 w-3.5" /> Add service section
            </Button>
          </div>
          <Textarea
            id={`${uid}-description`}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            rows={10}
            aria-describedby={`${uid}-description-help`}
            placeholder={"Optional intro paragraph\n\nIncludes\n• Deliverable one\n• Deliverable two"}
            className="font-[inherit] leading-relaxed"
          />
          <p id={`${uid}-description-help`} className="text-xs leading-relaxed text-muted">
            Start a line with <code className="rounded bg-white px-1 surface-dark:bg-card">## </code> to begin a service
            heading; lines starting with • are listed as deliverables under it.
          </p>
        </div>

        {extraFields}

        <PricingLinesEditor
          lineItems={form.line_items}
          discount={form.discount}
          onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
        />

        {paymentTerms ? <p className="text-sm leading-relaxed text-slate-600 surface-dark:text-foreground">{paymentTerms}</p> : null}

        <DepositControls form={form} setForm={setForm} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`${uid}-expires`}>Expiration date</Label>
            <Input
              id={`${uid}-expires`}
              type="date"
              value={form.expires_at}
              onChange={(e) => setForm((f) => ({ ...f, expires_at: e.target.value }))}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${uid}-notes`}>Notes</Label>
          <Textarea
            id={`${uid}-notes`}
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            rows={4}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {actions}
          <Button
            type="button"
            variant="outline"
            className="lg:hidden"
            aria-expanded={showMobilePreview}
            aria-controls={`${uid}-preview`}
            onClick={() => setShowMobilePreview((open) => !open)}
          >
            {showMobilePreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showMobilePreview ? "Hide preview" : "Preview PDF"}
          </Button>
        </div>
      </div>
      <div id={`${uid}-preview`} className={showMobilePreview ? "min-w-0" : "hidden min-w-0 lg:sticky lg:top-4 lg:block"}>
        <EstimatePdfPreview input={previewInput} logoUrl={logoUrl} />
      </div>
    </div>
  );
}

/**
 * Line items, whole-total discount and the total: shared by the estimate editor and the
 * invoice editor so both price things the same way.
 */
export function PricingLinesEditor({
  lineItems,
  discount,
  onChange,
  discountNoun = "estimate",
}: {
  lineItems: QuoteLineItem[];
  discount: QuoteDiscount | null;
  onChange: (patch: { line_items?: QuoteLineItem[]; discount?: QuoteDiscount | null }) => void;
  /** "estimate" or "invoice", for the discount controls' labels. */
  discountNoun?: string;
}) {
  const totals = computeQuoteTotals(lineItems, discount);
  const totalCents = totals.totalCents;
  function updateLineItem(index: number, patch: Partial<QuoteLineItem>) {
    onChange({ line_items: lineItems.map((item, i) => (i === index ? { ...item, ...patch } : item)) });
  }
  return (
    <>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-heading">Line items</legend>
          <ul className="space-y-2">
            {lineItems.map((item, i) => (
              <li key={`line-${i}`} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Input
                    aria-label={`Line item ${i + 1} name`}
                    placeholder="Item name"
                    value={item.description}
                    onChange={(e) => updateLineItem(i, { description: e.target.value })}
                    className="min-w-0 flex-1"
                  />
                  <CurrencyInput
                    aria-label={`Line item ${i + 1} price`}
                    valueCents={item.amount_cents}
                    onChangeCents={(cents) => updateLineItem(i, { amount_cents: Math.round(cents) })}
                    className="w-28 sm:w-32"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 shrink-0 px-0"
                    disabled={lineItems.length <= 1}
                    aria-label={`Remove line item ${i + 1}`}
                    onClick={() => onChange({ line_items: lineItems.filter((_, j) => j !== i) })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <LineDiscountControl
                  index={i}
                  item={item}
                  onChange={(discount) => updateLineItem(i, { discount })}
                />
              </li>
            ))}
          </ul>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange({ line_items: [...lineItems, { description: "", amount_cents: 0 }] })}
          >
            <Plus className="h-4 w-4" /> Add Line Item
          </Button>
        </fieldset>

        <EstimateDiscountControls
          discount={discount}
          onChange={(next) => onChange({ discount: next })}
          subtotalCents={totals.subtotalCents}
          noun={discountNoun}
        />

        <div className="space-y-1.5 border-t border-border pt-3">
          {totals.quoteDiscount && totals.quoteDiscountLabel ? (
            <>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <p className="text-muted">Subtotal</p>
                <p className="tabular-nums text-foreground">{formatCurrency(totals.subtotalCents)}</p>
              </div>
              <div className="flex items-center justify-between gap-3 text-sm">
                <p className="flex items-center gap-2 text-muted">
                  Discount <DiscountBadge label={totals.quoteDiscountLabel} />
                </p>
                <p className="tabular-nums font-medium text-emerald-700 surface-dark:text-emerald-300">
                  −{formatCurrency(totals.quoteDiscountCents)}
                </p>
              </div>
            </>
          ) : null}
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-medium text-heading">Total</p>
            <p className="text-lg font-semibold tabular-nums text-heading" aria-live="polite">
              {/* With an estimate discount the Subtotal / Discount rows already explain the total. */}
              <DiscountedPrice
                originalCents={totals.quoteDiscount ? totalCents : totals.lineOriginalCents}
                netCents={totalCents}
              />
            </p>
          </div>
        </div>
    </>
  );
}

function DepositControls({
  form,
  setForm,
}: {
  form: EstimateFormState;
  setForm: (update: (current: EstimateFormState) => EstimateFormState) => void;
}) {
  const name = useId();
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-heading">Payment due on approval</legend>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={form.deposit_mode === "none"}
          onChange={() => setForm((f) => ({ ...f, deposit_mode: "none" }))}
        />
        Full project total
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={form.deposit_mode === "percent"}
          onChange={() => setForm((f) => ({ ...f, deposit_mode: "percent" }))}
        />
        Percent of the quote
      </label>
      {form.deposit_mode === "percent" && (
        <div className="space-y-1 pl-6">
          <Label htmlFor={`${name}-percent`}>Deposit percent (1–99)</Label>
          <Input
            id={`${name}-percent`}
            type="number"
            min={1}
            max={99}
            value={form.deposit_percent}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!e.target.value || !Number.isFinite(n)) return;
              if (n < 1 || n > 99) return;
              setForm((f) => ({ ...f, deposit_percent: Math.round(n) }));
            }}
            className="w-28"
          />
        </div>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={form.deposit_mode === "amount"}
          onChange={() => setForm((f) => ({ ...f, deposit_mode: "amount" }))}
        />
        Fixed amount
      </label>
      {form.deposit_mode === "amount" && (
        <div className="pl-6">
          <CurrencyInput
            valueCents={form.deposit_amount_cents}
            onChangeCents={(cents) => setForm((f) => ({ ...f, deposit_amount_cents: cents }))}
            className="w-32"
          />
        </div>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={form.deposit_mode === "later"}
          onChange={() => setForm((f) => ({ ...f, deposit_mode: "later" }))}
        />
        Nothing yet — invoice later
      </label>
    </fieldset>
  );
}

/** Percent text box (0–100, up to 2 decimals) that keeps what's typed, like CurrencyInput. */
function PercentInput({
  value,
  onChange,
  className,
  "aria-label": ariaLabel,
  id,
}: {
  value: number;
  onChange: (value: number) => void;
  className?: string;
  "aria-label"?: string;
  id?: string;
}) {
  const [display, setDisplay] = useState(() => (value ? String(value) : ""));
  useEffect(() => {
    if ((Number(display) || 0) !== value) setDisplay(value ? String(value) : "");
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={cn("relative", className)}>
      <Input
        id={id}
        type="text"
        inputMode="decimal"
        aria-label={ariaLabel}
        placeholder="0"
        value={display}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^0-9.]/g, "");
          const n = Number(raw);
          if (raw && (!Number.isFinite(n) || n > 100)) return;
          setDisplay(raw);
          onChange(clampQuoteDiscount({ type: "percent", value: n || 0 }).value);
        }}
        className="pr-7"
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted">%</span>
    </div>
  );
}

/** % / $ switch for a discount. Switching keeps nothing: 20% and $20 mean different things. */
function DiscountTypeToggle({
  type,
  onChange,
  label,
}: {
  type: QuoteDiscount["type"];
  onChange: (type: QuoteDiscount["type"]) => void;
  label: string;
}) {
  const options: { value: QuoteDiscount["type"]; text: string; name: string }[] = [
    { value: "percent", text: "%", name: "Percent" },
    { value: "fixed", text: "$", name: "Fixed amount" },
  ];
  return (
    <div role="group" aria-label={label} className="inline-flex shrink-0 rounded-lg bg-white p-0.5 ring-1 ring-border surface-dark:bg-card">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={type === option.value}
          aria-label={option.name}
          onClick={() => type !== option.value && onChange(option.value)}
          className={cn(
            "h-8 w-8 rounded-md text-sm font-semibold transition-colors",
            type === option.value ? "bg-accent text-white" : "text-muted hover:text-heading"
          )}
        >
          {option.text}
        </button>
      ))}
    </div>
  );
}

/** "Add discount" under a line item, opening a compact % / $ control with a remove button. */
function LineDiscountControl({
  index,
  item,
  onChange,
}: {
  index: number;
  item: QuoteLineItem;
  onChange: (discount: QuoteDiscount | null) => void;
}) {
  const discount = item.discount ?? null;
  if (!discount) {
    return (
      <button
        type="button"
        onClick={() => onChange({ type: "percent", value: 0 })}
        className="inline-flex items-center gap-1 rounded px-1 text-xs font-medium text-muted transition-colors hover:text-accent focus-visible:text-accent"
      >
        <Tag className="h-3 w-3" aria-hidden /> Add discount
      </button>
    );
  }
  const price = Math.round(Number(item.amount_cents) || 0);
  const off = discountOffCents(price, discount);
  const lineName = item.description.trim() || `line item ${index + 1}`;
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg bg-white/70 py-1 pl-2 pr-1 ring-1 ring-black/[0.04] surface-dark:bg-card/60">
      <Tag className="h-3.5 w-3.5 shrink-0 text-emerald-600 surface-dark:text-emerald-300" aria-hidden />
      <span className="text-xs font-medium text-heading">Discount</span>
      <DiscountTypeToggle
        type={discount.type}
        label={`Discount type for ${lineName}`}
        onChange={(type) => onChange({ type, value: 0 })}
      />
      {discount.type === "percent" ? (
        <PercentInput
          aria-label={`Percent off ${lineName}`}
          value={discount.value}
          onChange={(value) => onChange({ type: "percent", value })}
          className="w-20"
        />
      ) : (
        <CurrencyInput
          aria-label={`Amount off ${lineName}`}
          valueCents={discount.value}
          onChangeCents={(cents) => onChange({ type: "fixed", value: Math.max(0, Math.round(cents)) })}
          className="w-28"
        />
      )}
      {off > 0 ? (
        <span className="flex items-center gap-2 text-sm">
          <DiscountedPrice originalCents={price} netCents={price - off} className="font-medium text-heading" />
          <DiscountBadge label={discountLabel(discount, price, off)} />
        </span>
      ) : null}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="ml-auto h-8 w-8 shrink-0 px-0"
        aria-label={`Remove discount from ${lineName}`}
        onClick={() => onChange(null)}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

/** Whole-estimate discount, laid out like "Payment due on approval". */
function EstimateDiscountControls({
  discount,
  onChange,
  subtotalCents,
  noun = "estimate",
}: {
  discount: QuoteDiscount | null;
  onChange: (next: QuoteDiscount | null) => void;
  subtotalCents: number;
  noun?: string;
}) {
  const name = useId();
  const off = discountOffCents(subtotalCents, discount);
  const preview =
    discount && off > 0 ? (
      <span className="flex items-center gap-2 text-sm">
        <span className="tabular-nums text-emerald-700 surface-dark:text-emerald-300">−{formatCurrency(off)}</span>
        <DiscountBadge label={discountLabel(discount, subtotalCents, off, { asPercent: true })} />
      </span>
    ) : null;
  const setDiscount = onChange;
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-heading">Discount</legend>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={!discount}
          onChange={() => setDiscount(null)}
        />
        No discount
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={discount?.type === "percent"}
          onChange={() => setDiscount({ type: "percent", value: 0 })}
        />
        Percent off
      </label>
      {discount?.type === "percent" && (
        <div className="flex flex-wrap items-center gap-3 pl-6">
          <PercentInput
            aria-label={`Percent off the ${noun}`}
            value={discount.value}
            onChange={(value) => setDiscount({ type: "percent", value })}
            className="w-28"
          />
          {preview}
        </div>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          name={name}
          className="size-4 shrink-0 accent-accent"
          checked={discount?.type === "fixed"}
          onChange={() => setDiscount({ type: "fixed", value: 0 })}
        />
        Fixed amount off
      </label>
      {discount?.type === "fixed" && (
        <div className="flex flex-wrap items-center gap-3 pl-6">
          <CurrencyInput
            aria-label={`Amount off the ${noun}`}
            valueCents={discount.value}
            onChangeCents={(cents) => setDiscount({ type: "fixed", value: Math.max(0, Math.round(cents)) })}
            className="w-32"
          />
          {preview}
        </div>
      )}
      {discount?.type === "fixed" && discount.value > subtotalCents && subtotalCents > 0 ? (
        <p className="pl-6 text-xs text-muted">Capped at the subtotal, so the total never goes below $0.</p>
      ) : null}
    </fieldset>
  );
}
