"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

/**
 * In-app confirmation for console actions (replaces window.confirm / window.prompt).
 *
 * `consequences` lists exactly what will change. `typeToConfirm` (e.g. the business's address or a
 * payout total) must be typed before the button enables: use it for deletes and money movement.
 */
export function ConfirmAction({
  open,
  onClose,
  onConfirm,
  title,
  description,
  consequences,
  confirmLabel,
  destructive = false,
  typeToConfirm,
  busy = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: ReactNode;
  consequences?: ReactNode[];
  confirmLabel: string;
  destructive?: boolean;
  typeToConfirm?: string;
  busy?: boolean;
}) {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    if (open) setTyped("");
  }, [open]);
  const ready = !typeToConfirm || typed.trim() === typeToConfirm;

  return (
    <Modal
      open={open}
      onClose={busy ? () => {} : onClose}
      title={title}
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onClose} disabled={busy} className="min-h-11 sm:min-h-10">
            Cancel
          </Button>
          <Button variant={destructive ? "destructive" : "accent"} onClick={() => ready && onConfirm()} disabled={busy || !ready} className="min-h-11 sm:min-h-10">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="space-y-3 text-sm text-foreground">
        {description ? <div>{description}</div> : null}
        {consequences?.length ? (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {consequences.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        ) : null}
        {typeToConfirm ? (
          <label className="block space-y-1.5 pt-1">
            <span className="text-sm">
              Type <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13px] text-heading">{typeToConfirm}</code> to confirm
            </span>
            <input
              autoFocus
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="h-10 w-full rounded-lg border border-border bg-card px-3 font-mono text-sm text-heading focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </label>
        ) : null}
      </div>
    </Modal>
  );
}
