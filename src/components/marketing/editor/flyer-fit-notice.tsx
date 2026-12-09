"use client";

/**
 * Flyer "text doesn't fit" UI: the banner above the flyer preview, the short flyer
 * description dialog, the confirm step before downloading a flyer that will be cut off, and
 * the small warning dot on layout thumbnails. Every number comes from getFlyerTextFit()
 * (lib/marketing/flyer-fit.ts), the same math the flyer templates render with.
 */
import { useMemo, useState } from "react";
import { AlertTriangle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useSetters } from "@/components/marketing/editor/panels";
import type { KitApi } from "@/components/marketing/editor/use-kit";
import { FLYER_LAYOUTS, MAX_FLYER_DESCRIPTION, type FlyerLayout } from "@/lib/marketing/model";
import { flyerTextLength, getFlyerTextFit, type FlyerFitInput, type FlyerTextFit } from "@/lib/marketing/flyer-fit";

export function layoutLabel(layout: FlyerLayout): string {
  return FLYER_LAYOUTS.find((l) => l.key === layout)?.label ?? "this";
}

/** Short description of what doesn't fit (thumbnail tooltips, picker labels). */
export function fitProblem(fit: FlyerTextFit | undefined): string | null {
  if (!fit) return null;
  if (!fit.descriptionFits) return "Description will be cut off on this layout";
  if (fit.highlightsShown < fit.highlightsTotal) return `Shows ${fit.highlightsShown} of ${fit.highlightsTotal} highlights`;
  return null;
}

/** Small amber dot marking a layout whose text doesn't fit. */
export function FitWarningDot({ label, className }: { label: string; className?: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn("flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-white ring-2 ring-white surface-dark:ring-card", className)}
    >
      <AlertTriangle className="h-2.5 w-2.5" aria-hidden />
    </span>
  );
}

function descriptionMessage(fit: FlyerTextFit): string {
  if (fit.descriptionBudget === 0) return "This flyer layout has no room for the description, so it is left off.";
  return `Your description is too long for this flyer (${fit.descriptionLength} / ${fit.descriptionBudget} characters). It will be cut off.`;
}

/** Amber notices above the flyer preview. Renders nothing when everything fits. */
export function FlyerFitBanner({
  fit,
  canEdit,
  onEditDescription,
  onReorderHighlights,
}: {
  fit: FlyerTextFit;
  canEdit: boolean;
  onEditDescription: () => void;
  onReorderHighlights: () => void;
}) {
  const hiddenHighlights = fit.highlightsShown < fit.highlightsTotal;
  if (fit.descriptionFits && !hiddenHighlights) return null;
  return (
    <div className="shrink-0 space-y-1.5 border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 sm:px-4" role="status">
      {!fit.descriptionFits ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="flex min-w-0 flex-1 items-start gap-1.5">
            <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{descriptionMessage(fit)}</span>
          </p>
          {canEdit ? (
            <Button type="button" size="sm" variant="outline" className="h-8 border-amber-300 bg-white text-xs text-amber-900 hover:bg-amber-100" onClick={onEditDescription}>
              Write a shorter flyer description
            </Button>
          ) : null}
        </div>
      ) : null}
      {hiddenHighlights ? (
        <p className="flex items-start gap-1.5">
          <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            Showing {fit.highlightsShown} of {fit.highlightsTotal} highlights.{" "}
            {canEdit ? (
              <button type="button" className="font-semibold underline underline-offset-2" onClick={onReorderHighlights}>
                Drag to reorder highlights
              </button>
            ) : (
              "Reorder highlights"
            )}{" "}
            to choose which ones appear.
          </span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Write (or clear) the short flyer description. The counter compares against the budget of
 * the selected layout, and lists the other layouts so it's clear which ones it fits.
 */
export function FlyerDescriptionDialog({ open, onClose, kit, input }: { open: boolean; onClose: () => void; kit: KitApi; input: FlyerFitInput | null }) {
  if (!open || !input) return null;
  return <DescriptionDialogBody onClose={onClose} kit={kit} input={input} />;
}

function DescriptionDialogBody({ onClose, kit, input }: { onClose: () => void; kit: KitApi; input: FlyerFitInput }) {
  const { set, reset } = useSetters(kit);
  const property = kit.content.property;
  const hasShort = Boolean(property.flyerDescription?.trim());
  const [draft, setDraft] = useState(() => (property.flyerDescription?.trim() || property.description).slice(0, MAX_FLYER_DESCRIPTION));
  const fits = useMemo(() => {
    const withDraft: FlyerFitInput = { ...input, view: { ...input.view, property: { ...input.view.property, flyerDescription: draft } } };
    return FLYER_LAYOUTS.map((l) => getFlyerTextFit(withDraft, l.key));
  }, [input, draft]);
  const layout = (input.flyer ?? { layout: "grid" as FlyerLayout }).layout;
  const current = fits.find((f) => f.layout === layout)!;
  const length = flyerTextLength(draft);
  const over = current.descriptionBudget > 0 && length > current.descriptionBudget;
  const save = () => {
    const text = draft.trim();
    if (!text) reset("property", "flyerDescription");
    else set("property", { flyerDescription: text });
    onClose();
  };
  const useFull = () => {
    reset("property", "flyerDescription");
    onClose();
  };
  return (
    <Modal
      open
      onClose={onClose}
      title="Flyer description"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          {hasShort ? (
            <Button type="button" variant="ghost" size="sm" onClick={useFull}>
              Use the full description
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" variant="accent" onClick={save}>
              Save
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-muted">Flyers have limited space. This shorter version is only used on flyers. Your property website keeps the full description.</p>
        <Textarea
          rows={8}
          value={draft}
          maxLength={MAX_FLYER_DESCRIPTION}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Flyer description"
          aria-describedby="flyer-desc-counter"
          autoFocus
        />
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <span id="flyer-desc-counter" className={cn("font-semibold tabular-nums", over ? "text-red-600" : "text-emerald-700")} aria-live="polite">
            {length} / {current.descriptionBudget}
            <span className="ml-1 font-normal text-muted">characters fit the {layoutLabel(layout)} layout</span>
          </span>
          <span className="flex flex-wrap gap-x-3 text-[11px] text-muted">
            {fits
              .filter((f) => f.layout !== layout)
              .map((f) => (
                <span key={f.layout} className="inline-flex items-center gap-1">
                  {length <= f.descriptionBudget ? <Check className="h-3 w-3 text-emerald-600" aria-hidden /> : <AlertTriangle className="h-3 w-3 text-amber-600" aria-hidden />}
                  {layoutLabel(f.layout)}: {f.descriptionBudget}
                </span>
              ))}
          </span>
        </div>
        <p className="text-[11px] text-muted">Tip: paste your description into ChatGPT and ask for {current.descriptionBudget} characters or fewer.</p>
      </div>
    </Modal>
  );
}

/** Confirm step before downloading a flyer whose description will be cut off. */
export function FlyerDownloadConfirm({
  fit,
  open,
  onClose,
  onEdit,
  onDownload,
}: {
  fit: FlyerTextFit | null;
  open: boolean;
  onClose: () => void;
  /** null = viewer can't edit (only "Download anyway"). */
  onEdit: (() => void) | null;
  onDownload: () => void;
}) {
  if (!fit) return null;
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Description will be cut off."
      footer={
        <div className="flex justify-end gap-2">
          {onEdit ? (
            <Button type="button" variant="outline" onClick={onEdit}>
              Edit
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button type="button" variant="accent" onClick={onDownload}>
            Download anyway
          </Button>
        </div>
      }
    >
      <p className="text-sm text-muted">
        {fit.descriptionBudget > 0
          ? `The ${layoutLabel(fit.layout)} layout has room for ${fit.descriptionBudget} characters and the description has ${fit.descriptionLength}, so the end will be replaced with "…".`
          : `The ${layoutLabel(fit.layout)} layout has no room for the description, so it is left off.`}
        {onEdit ? " You can write a shorter version just for flyers." : ""}
      </p>
    </Modal>
  );
}
