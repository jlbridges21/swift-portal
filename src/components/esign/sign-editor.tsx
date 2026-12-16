"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Calendar,
  Check,
  CheckSquare,
  Copy,
  Loader2,
  PenLine,
  Send,
  Signature,
  Trash2,
  Type,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PdfSheets } from "@/components/esign/pdf-sheets";
import { useSurfacePortalTarget } from "@/components/brand/brand-provider";
import { SignaturePad } from "@/components/esign/signature-pad";
import {
  SIGN_FIELD_TYPES,
  fieldTypeLabel,
  formatSignDate,
  hasClientFields,
  missingRequired,
  newFieldId,
  type SignField,
  type SignFieldType,
  type SignRequestRow,
  type SignRequestSummary,
  type SignValues,
  type SignerRole,
} from "@/lib/esign/shared";
import type { MediaAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

const FIELD_ICONS: Record<SignFieldType, LucideIcon> = {
  signature: Signature,
  initials: PenLine,
  date: Calendar,
  name: User,
  text: Type,
  checkbox: CheckSquare,
};

/** Client fields are the accent color, the business's own are amber, so it's clear at a glance. */
const SIGNER_STYLE: Record<SignerRole, { box: string; chip: string; dot: string }> = {
  client: {
    box: "border-indigo-500 bg-indigo-500/10 text-indigo-700",
    chip: "bg-indigo-600 text-white",
    dot: "bg-indigo-500",
  },
  owner: {
    box: "border-amber-500 bg-amber-400/15 text-amber-800",
    chip: "bg-amber-500 text-white",
    dot: "bg-amber-500",
  },
};

type DragState =
  | { kind: "move"; id: string; startX: number; startY: number; orig: SignField; pageEl: HTMLElement }
  | { kind: "resize"; id: string; startX: number; startY: number; orig: SignField; pageEl: HTMLElement };

type PaletteDrag = { type: SignFieldType; x: number; y: number; startX: number; startY: number; moved: boolean };

export function SignEditor({
  asset,
  ownerName: ownerNameProp,
  onClose,
  onChanged,
  onSignedAsset,
}: {
  asset: MediaAsset;
  /** Defaults to the name on the request (the signed-in user who opened it). */
  ownerName?: string;
  onClose: () => void;
  /** The request changed (saved, sent, finished, cancelled). */
  onChanged: (summary: SignRequestSummary | null) => void;
  onSignedAsset: (asset: MediaAsset) => void;
}) {
  const [row, setRow] = useState<SignRequestRow | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const ownerName = ownerNameProp || row?.owner_name || "";
  const [fields, setFields] = useState<SignField[]>([]);
  const [values, setValues] = useState<SignValues>({});
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [message, setMessage] = useState("");
  const [signer, setSigner] = useState<SignerRole>("client");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pad, setPad] = useState<{ fieldId: string; kind: "signature" | "initials" } | null>(null);
  const [busy, setBusy] = useState<null | "save" | "send" | "finish">(null);
  const [step, setStep] = useState<"edit" | "send" | "sent">("edit");
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [sentEmailError, setSentEmailError] = useState<string | null>(null);
  const [paletteDrag, setPaletteDrag] = useState<PaletteDrag | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dirtyRef = useRef(false);
  const portalTarget = useSurfacePortalTarget();

  const documentName = asset.title || asset.file_name;
  const selected = fields.find((f) => f.id === selectedId) ?? null;
  const today = useMemo(() => formatSignDate(new Date()), []);

  // Open (or create) the draft for this PDF.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const res = await fetch("/api/signatures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ media_asset_id: asset.id }),
      }).catch(() => null);
      const json = (await res?.json().catch(() => null)) as { request?: SignRequestRow; error?: string } | null;
      if (cancelled) return;
      if (!res?.ok || !json?.request) {
        setLoadError(json?.error || "The signing editor couldn't open. Please try again.");
        return;
      }
      const r = json.request;
      setRow(r);
      setFields(r.fields ?? []);
      setValues(r.field_values ?? {});
      setClientName(r.client_name ?? "");
      setClientEmail(r.client_email ?? "");
      setMessage(r.message ?? "");
      if (r.status === "sent") setStep("sent");
    })();
    return () => {
      cancelled = true;
    };
  }, [asset.id]);

  // Escape closes (unless a dialog on top handles it).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pad) void close();
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId && step === "edit") {
        const target = e.target as HTMLElement | null;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
        e.preventDefault();
        removeField(selectedId);
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pad, selectedId, step]);

  const patch = useCallback(
    async (action: "save" | "send" | "finish") => {
      if (!row) return null;
      const res = await fetch(`/api/signatures/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action,
          fields,
          owner_values: values,
          client_name: clientName,
          client_email: clientEmail,
          message,
          page_count: pageCount || undefined,
        }),
      }).catch(() => null);
      const json = (await res?.json().catch(() => null)) as
        | {
            request?: SignRequestRow;
            summary?: SignRequestSummary;
            error?: string;
            field_id?: string;
            signUrl?: string;
            emailSent?: boolean;
            emailError?: string | null;
            signedAsset?: MediaAsset;
          }
        | null;
      if (!res?.ok) {
        if (json?.field_id) setSelectedId(json.field_id);
        throw new Error(json?.error || "Something went wrong. Please try again.");
      }
      dirtyRef.current = false;
      if (json?.request) setRow(json.request);
      return json;
    },
    [row, fields, values, clientName, clientEmail, message, pageCount]
  );

  // Autosave the draft shortly after changes.
  useEffect(() => {
    if (!row || row.status !== "draft" || step !== "edit") return;
    if (!dirtyRef.current) return;
    const t = window.setTimeout(() => {
      void patch("save").catch(() => {});
    }, 1500);
    return () => window.clearTimeout(t);
  }, [fields, values, clientName, clientEmail, message, row, step, patch]);

  const markDirty = () => {
    dirtyRef.current = true;
  };

  async function close() {
    if (row?.status === "draft" && dirtyRef.current) {
      try {
        const json = await patch("save");
        onChanged(json?.summary ?? null);
      } catch {
        // Closing never blocks on a failed autosave.
      }
    } else if (row) {
      onChanged(null);
    }
    onClose();
  }

  // ---------------------------------------------------------------------------
  // Fields
  // ---------------------------------------------------------------------------

  function updateField(id: string, change: Partial<SignField>) {
    markDirty();
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...change } : f)));
  }

  function removeField(id: string) {
    markDirty();
    setFields((prev) => prev.filter((f) => f.id !== id));
    setValues((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setSelectedId((cur) => (cur === id ? null : cur));
  }

  function addField(type: SignFieldType, page: number, cx?: number, cy?: number) {
    const def = SIGN_FIELD_TYPES.find((t) => t.type === type)!;
    const x = Math.min(1 - def.w, Math.max(0, (cx ?? 0.5) - def.w / 2));
    const y = Math.min(1 - def.h, Math.max(0, (cy ?? 0.5) - def.h / 2));
    const field: SignField = {
      id: newFieldId(),
      type,
      signer,
      page,
      x,
      y,
      w: def.w,
      h: def.h,
      required: type !== "checkbox",
      ...(type === "text" ? { label: "Text" } : {}),
    };
    markDirty();
    setFields((prev) => [...prev, field]);
    setSelectedId(field.id);
    // The business's own fields: fill what we can right away.
    if (signer === "owner") {
      if (type === "name" && ownerName) setValues((v) => ({ ...v, [field.id]: ownerName }));
      if (type === "signature" || type === "initials") {
        const existing = fields.find((f) => f.signer === "owner" && f.type === type && typeof values[f.id] === "string");
        if (existing) setValues((v) => ({ ...v, [field.id]: values[existing.id] as string }));
        else setPad({ fieldId: field.id, kind: type });
      }
    }
  }

  /** The page in the middle of the viewport (where a tapped field lands). */
  function visiblePage(): number {
    const scroller = scrollRef.current;
    if (!scroller) return 1;
    const mid = scroller.getBoundingClientRect().top + scroller.clientHeight / 2;
    const pages = Array.from(scroller.querySelectorAll<HTMLElement>("[data-page]"));
    for (const el of pages) {
      const r = el.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= mid) return Number(el.dataset.page);
    }
    return Number(pages[0]?.dataset.page ?? 1);
  }

  function centerOf(page: number): { cx: number; cy: number } {
    const scroller = scrollRef.current;
    const el = scroller?.querySelector<HTMLElement>(`[data-page="${page}"]`);
    if (!scroller || !el) return { cx: 0.5, cy: 0.4 };
    const r = el.getBoundingClientRect();
    const s = scroller.getBoundingClientRect();
    const mid = s.top + scroller.clientHeight / 2;
    return { cx: 0.5, cy: Math.min(0.9, Math.max(0.1, (mid - r.top) / r.height)) };
  }

  // Palette drag (pointer events work for mouse, pen and touch).
  useEffect(() => {
    if (!paletteDrag) return;
    const onMove = (e: PointerEvent) => {
      setPaletteDrag((d) =>
        d ? { ...d, x: e.clientX, y: e.clientY, moved: d.moved || Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 6 } : d
      );
    };
    const onUp = (e: PointerEvent) => {
      const d = paletteDrag;
      setPaletteDrag(null);
      if (!d) return;
      const moved = d.moved || Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 6;
      if (!moved) {
        const page = visiblePage();
        const { cx, cy } = centerOf(page);
        addField(d.type, page, cx, cy);
        return;
      }
      const target = document.elementsFromPoint(e.clientX, e.clientY).find((el) => (el as HTMLElement).dataset?.page) as
        | HTMLElement
        | undefined;
      if (!target) return;
      const r = target.getBoundingClientRect();
      addField(d.type, Number(target.dataset.page), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paletteDrag?.type]);

  // Move / resize a placed field.
  function startDrag(e: React.PointerEvent, field: SignField, kind: "move" | "resize") {
    if (step !== "edit") return;
    e.stopPropagation();
    const pageEl = (e.currentTarget as HTMLElement).closest<HTMLElement>("[data-page]");
    if (!pageEl) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { kind, id: field.id, startX: e.clientX, startY: e.clientY, orig: field, pageEl };
    setSelectedId(field.id);
  }

  function onDragMove(e: React.PointerEvent) {
    const d = dragRef.current;
    if (!d) return;
    const r = d.pageEl.getBoundingClientRect();
    const dx = (e.clientX - d.startX) / r.width;
    const dy = (e.clientY - d.startY) / r.height;
    if (Math.abs(dx) + Math.abs(dy) > 0.001) markDirty();
    if (d.kind === "move") {
      updateField(d.id, {
        x: Math.min(1 - d.orig.w, Math.max(0, d.orig.x + dx)),
        y: Math.min(1 - d.orig.h, Math.max(0, d.orig.y + dy)),
      });
    } else {
      const minW = d.orig.type === "checkbox" ? 0.015 : 0.05;
      const minH = d.orig.type === "checkbox" ? 0.011 : 0.018;
      updateField(d.id, {
        w: Math.min(1 - d.orig.x, Math.max(minW, d.orig.w + dx)),
        h: Math.min(1 - d.orig.y, Math.max(minH, d.orig.h + dy)),
      });
    }
  }

  function endDrag() {
    dragRef.current = null;
  }

  // ---------------------------------------------------------------------------
  // Owner values
  // ---------------------------------------------------------------------------

  function openOwnerField(field: SignField) {
    if (field.signer !== "owner" || step !== "edit") return;
    if (field.type === "signature" || field.type === "initials") setPad({ fieldId: field.id, kind: field.type });
    if (field.type === "checkbox") {
      markDirty();
      setValues((v) => ({ ...v, [field.id]: v[field.id] === true ? false : true }));
    }
  }

  function adoptSignature(dataUrl: string) {
    if (!pad) return;
    const kind = pad.kind;
    markDirty();
    // One adopted signature (or initials) fills every one of the business's fields of that kind.
    setValues((v) => {
      const next = { ...v, [pad.fieldId]: dataUrl };
      for (const f of fields) if (f.signer === "owner" && f.type === kind) next[f.id] = dataUrl;
      return next;
    });
    setPad(null);
  }

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  const clientFields = hasClientFields(fields);
  const ownerMissing = missingRequired(fields, values, "owner");

  function ensureOwnerDone(): boolean {
    const first = ownerMissing[0];
    if (!first) return true;
    setSelectedId(first.id);
    scrollRef.current?.querySelector(`[data-field="${first.id}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
    if (first.type === "signature" || first.type === "initials") setPad({ fieldId: first.id, kind: first.type });
    else toast.message(`Fill in your ${fieldTypeLabel(first.type).toLowerCase()} field first.`);
    return false;
  }

  async function onPrimary() {
    if (fields.length === 0) {
      toast.message("Drag a field onto the document first.");
      return;
    }
    if (!ensureOwnerDone()) return;
    if (!clientFields) {
      setBusy("finish");
      try {
        const json = await patch("finish");
        if (json?.signedAsset) onSignedAsset(json.signedAsset);
        onChanged(json?.summary ?? null);
        toast.success("Signed. The signed PDF was added to Files.");
        onClose();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Couldn't finish signing.");
      } finally {
        setBusy(null);
      }
      return;
    }
    setStep("send");
  }

  async function send() {
    setBusy("send");
    try {
      const json = await patch("send");
      onChanged(json?.summary ?? null);
      setSentUrl(json?.signUrl ?? null);
      setSentEmailError(json?.emailSent === false ? json?.emailError || "The email couldn't be sent." : null);
      setStep("sent");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't send.");
    } finally {
      setBusy(null);
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  function renderField(f: SignField) {
    const style = SIGNER_STYLE[f.signer];
    const Icon = FIELD_ICONS[f.type];
    const value = f.type === "date" && f.signer === "owner" ? today : values[f.id];
    const isSel = selectedId === f.id && step === "edit";
    return (
      <div
        key={f.id}
        data-field={f.id}
        role="button"
        tabIndex={0}
        aria-label={`${f.signer === "owner" ? "Your" : "Client"} ${fieldTypeLabel(f.type).toLowerCase()} field`}
        className={cn(
          "group absolute flex select-none items-center justify-center overflow-visible rounded-[3px] border-2 border-dashed text-[11px] font-medium leading-none",
          step === "edit" ? "cursor-move touch-none" : "cursor-default",
          style.box,
          value ? "border-solid bg-white/70" : "",
          isSel && "ring-2 ring-offset-1 ring-slate-900/70"
        )}
        style={{ left: `${f.x * 100}%`, top: `${f.y * 100}%`, width: `${f.w * 100}%`, height: `${f.h * 100}%` }}
        onPointerDown={(e) => startDrag(e, f, "move")}
        onPointerMove={onDragMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => openOwnerField(f)}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedId(f.id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") openOwnerField(f);
        }}
      >
        {typeof value === "string" && value.startsWith("data:image/") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="pointer-events-none h-full w-full object-contain" draggable={false} />
        ) : f.type === "checkbox" ? (
          value === true ? <Check className="h-[80%] w-[80%] text-slate-900" /> : null
        ) : typeof value === "string" && value ? (
          <span className="pointer-events-none w-full truncate px-1 text-left text-slate-900" style={{ fontSize: `max(7px, min(14px, ${f.h * 62}cqh))` }}>
            {value}
          </span>
        ) : (
          <span className="pointer-events-none flex min-w-0 items-center gap-1 truncate px-1">
            <Icon className="h-3 w-3 shrink-0" />
            <span className="truncate">{f.type === "text" && f.label ? f.label : fieldTypeLabel(f.type)}</span>
          </span>
        )}
        {/* Who fills it */}
        <span
          className={cn(
            "pointer-events-none absolute -top-[18px] left-[-2px] whitespace-nowrap rounded-t px-1.5 py-[2px] text-[9px] font-semibold uppercase tracking-wide",
            style.chip,
            !isSel && "opacity-0 group-hover:opacity-100"
          )}
        >
          {f.signer === "owner" ? "You" : "Client"}
          {f.signer === "owner" && (f.type === "signature" || f.type === "initials") && !value ? " · double-click to sign" : ""}
        </span>
        {isSel ? (
          <>
            <button
              type="button"
              aria-label="Remove field"
              className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white shadow"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                removeField(f.id);
              }}
            >
              <X className="h-3 w-3" />
            </button>
            <span
              aria-hidden
              className="absolute -bottom-1.5 -right-1.5 h-3 w-3 cursor-se-resize touch-none rounded-sm border-2 border-white bg-slate-900"
              onPointerDown={(e) => startDrag(e, f, "resize")}
              onPointerMove={onDragMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            />
          </>
        ) : null}
      </div>
    );
  }

  const palette = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Who fills it in?</p>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-background p-1">
          {(["client", "owner"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSigner(s)}
              aria-pressed={signer === s}
              className={cn(
                "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-md text-sm font-medium",
                signer === s ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", SIGNER_STYLE[s].dot)} />
              {s === "client" ? "Client" : "Me"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Fields</p>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {SIGN_FIELD_TYPES.map(({ type, label }) => {
            const Icon = FIELD_ICONS[type];
            return (
              <button
                key={type}
                type="button"
                className={cn(
                  "flex min-h-11 touch-none items-center gap-2.5 rounded-lg border bg-card px-3 text-left text-sm font-medium text-heading shadow-sm transition hover:-translate-y-px hover:shadow",
                  signer === "client" ? "border-indigo-200 hover:border-indigo-400" : "border-amber-200 hover:border-amber-400"
                )}
                onPointerDown={(e) => {
                  e.preventDefault();
                  setPaletteDrag({ type, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, moved: false });
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    const page = visiblePage();
                    const { cx, cy } = centerOf(page);
                    addField(type, page, cx, cy);
                  }
                }}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                    signer === "client" ? "bg-indigo-50 text-indigo-600" : "bg-amber-50 text-amber-600"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted">Drag a field onto the page, or tap it to drop it in view.</p>
      </div>

      {selected ? (
        <div className="space-y-3 rounded-xl border border-border bg-background p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-heading">{fieldTypeLabel(selected.type)}</p>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
              onClick={() => removeField(selected.id)}
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-card p-1">
            {(["client", "owner"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={selected.signer === s}
                onClick={() => {
                  updateField(selected.id, { signer: s });
                  if (s === "owner" && selected.type === "name" && ownerName && !values[selected.id]) {
                    setValues((v) => ({ ...v, [selected.id]: ownerName }));
                  }
                  if (s === "client") setValues((v) => {
                    const next = { ...v };
                    delete next[selected.id];
                    return next;
                  });
                }}
                className={cn(
                  "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md text-xs font-medium",
                  selected.signer === s ? "bg-background text-heading shadow-sm" : "text-muted hover:text-heading"
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", SIGNER_STYLE[s].dot)} />
                {s === "client" ? "Client fills" : "I fill"}
              </button>
            ))}
          </div>

          {selected.type === "text" ? (
            <label className="block space-y-1">
              <span className="text-xs font-medium text-muted">Placeholder</span>
              <Input
                value={selected.label ?? ""}
                onChange={(e) => updateField(selected.id, { label: e.target.value.slice(0, 60) })}
                placeholder="e.g. Address"
                className="h-9"
              />
            </label>
          ) : null}

          {selected.type === "text" || selected.type === "checkbox" ? (
            <label className="flex items-center gap-2 text-sm text-heading">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--color-accent)]"
                checked={selected.required}
                onChange={(e) => updateField(selected.id, { required: e.target.checked })}
              />
              Required
            </label>
          ) : null}

          {selected.signer === "owner" ? (
            selected.type === "signature" || selected.type === "initials" ? (
              <Button variant="outline" size="sm" className="w-full" onClick={() => setPad({ fieldId: selected.id, kind: selected.type as "signature" | "initials" })}>
                <PenLine className="h-4 w-4" /> {values[selected.id] ? "Change" : "Add"} my {selected.type}
              </Button>
            ) : selected.type === "name" || selected.type === "text" ? (
              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted">Your answer</span>
                <Input
                  value={typeof values[selected.id] === "string" ? (values[selected.id] as string) : ""}
                  onChange={(e) => {
                    markDirty();
                    setValues((v) => ({ ...v, [selected.id]: e.target.value.slice(0, 200) }));
                  }}
                  className="h-9"
                />
              </label>
            ) : selected.type === "checkbox" ? (
              <label className="flex items-center gap-2 text-sm text-heading">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={values[selected.id] === true}
                  onChange={(e) => {
                    markDirty();
                    setValues((v) => ({ ...v, [selected.id]: e.target.checked }));
                  }}
                />
                Checked
              </label>
            ) : (
              <p className="text-xs text-muted">Fills in with today&apos;s date when you send.</p>
            )
          ) : (
            <p className="text-xs text-muted">
              {selected.type === "date" ? "Fills in with the date your client signs." : "Your client fills this in."}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );

  const ownerFieldCount = fields.filter((f) => f.signer === "owner").length;
  const clientFieldCount = fields.length - ownerFieldCount;
  const sendMode = clientFields || fields.length === 0;
  const primaryLabel = sendMode ? "Next: send to client" : "Finish & save signed PDF";

  const overlay = (
    <div className="fixed inset-0 z-[120] flex flex-col bg-slate-100 surface-dark:bg-background" role="dialog" aria-modal="true" aria-label="Prepare for signature">
      {/* Header */}
      <header className="flex shrink-0 items-center gap-3 border-b border-border bg-card px-4 py-3 sm:px-5">
        <span className="hidden h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent sm:flex">
          <Signature className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-heading sm:text-base">
            {step === "sent" ? "Out for signature" : "Prepare for signature"}
          </p>
          <p className="truncate text-xs text-muted">{documentName}</p>
        </div>
        {step === "edit" && row ? (
          <div className="hidden items-center gap-3 text-xs text-muted md:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-500" /> Client · {clientFieldCount}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> You · {ownerFieldCount}
            </span>
          </div>
        ) : null}
        {step === "edit" && row ? (
          <Button variant="accent" disabled={busy !== null || fields.length === 0} onClick={() => void onPrimary()}>
            {busy === "finish" ? <Loader2 className="h-4 w-4 animate-spin" /> : sendMode ? <Send className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            <span className="hidden sm:inline">{primaryLabel}</span>
            <span className="sm:hidden">{sendMode ? "Next" : "Finish"}</span>
          </Button>
        ) : null}
        <Button variant="ghost" size="icon" aria-label="Close" onClick={() => void close()}>
          <X className="h-5 w-5" />
        </Button>
      </header>

      {loadError ? (
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-sm">
            <p className="text-sm text-heading">{loadError}</p>
            <Button className="mt-4" variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      ) : !row ? (
        <div className="flex flex-1 items-center justify-center text-sm text-muted">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Opening…
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          {step === "edit" ? (
            <aside className="max-h-[38dvh] shrink-0 overflow-y-auto border-b border-border bg-card p-4 lg:max-h-none lg:w-72 lg:border-b-0 lg:border-r">
              {palette}
            </aside>
          ) : null}

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto" onClick={() => setSelectedId(null)}>
            <div className="mx-auto w-full max-w-3xl px-3 py-5 sm:px-6">
              <PdfSheets
                url={`/api/media/download/${asset.id}?file=1&inline=1`}
                label={documentName}
                onLoaded={setPageCount}
                renderOverlay={(page) => fields.filter((f) => f.page === page).map(renderField)}
              />
            </div>
          </div>

          {step === "send" || step === "sent" ? (
            <aside className="shrink-0 overflow-y-auto border-t border-border bg-card p-5 lg:w-96 lg:border-l lg:border-t-0">
              {step === "send" ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-base font-semibold text-heading">Send to your client</p>
                    <p className="mt-1 text-sm text-muted">They get an email with a link to sign. No account or password needed.</p>
                  </div>
                  <label className="block space-y-1">
                    <span className="text-sm font-medium text-heading">Client name</span>
                    <Input value={clientName} onChange={(e) => { markDirty(); setClientName(e.target.value); }} />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-sm font-medium text-heading">Client email</span>
                    <Input type="email" value={clientEmail} onChange={(e) => { markDirty(); setClientEmail(e.target.value); }} />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-sm font-medium text-heading">
                      Note <span className="font-normal text-muted">(optional)</span>
                    </span>
                    <Textarea
                      rows={3}
                      value={message}
                      onChange={(e) => { markDirty(); setMessage(e.target.value.slice(0, 1000)); }}
                      placeholder="Anything they should know before signing"
                    />
                  </label>
                  {ownerFieldCount > 0 ? (
                    <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
                      Your {ownerFieldCount === 1 ? "field is" : `${ownerFieldCount} fields are`} signed as of today when you send.
                    </p>
                  ) : null}
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setStep("edit")} disabled={busy !== null}>
                      Back
                    </Button>
                    <Button
                      variant="accent"
                      className="flex-1"
                      disabled={busy !== null || !clientName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())}
                      onClick={() => void send()}
                    >
                      {busy === "send" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send for signature
                    </Button>
                  </div>
                </div>
              ) : (
                <SentPanel
                  row={row}
                  url={sentUrl}
                  emailError={sentEmailError}
                  onDone={onClose}
                  onChanged={(summary) => {
                    onChanged(summary);
                    if (summary?.status === "voided") onClose();
                  }}
                />
              )}
            </aside>
          ) : null}
        </div>
      )}

      {paletteDrag?.moved ? (
        <div
          className={cn(
            "pointer-events-none fixed z-[130] -translate-x-1/2 -translate-y-1/2 rounded-md border-2 border-dashed px-3 py-1.5 text-xs font-semibold shadow-lg",
            SIGNER_STYLE[signer].box,
            "bg-white"
          )}
          style={{ left: paletteDrag.x, top: paletteDrag.y }}
        >
          {fieldTypeLabel(paletteDrag.type)}
        </div>
      ) : null}

      <SignaturePad
        open={pad !== null}
        kind={pad?.kind ?? "signature"}
        defaultName={ownerName}
        onClose={() => setPad(null)}
        onAdopt={(png) => adoptSignature(png)}
      />
    </div>
  );

  return portalTarget ? createPortal(overlay, portalTarget) : null;
}

function SentPanel({
  row,
  url,
  emailError,
  onDone,
  onChanged,
}: {
  row: SignRequestRow;
  url: string | null;
  emailError: string | null;
  onDone: () => void;
  onChanged: (summary: SignRequestSummary | null) => void;
}) {
  const [link, setLink] = useState<string | null>(url);
  const [busy, setBusy] = useState<null | "resend" | "void">(null);
  useEffect(() => {
    if (link) return;
    void fetch(`/api/signatures/${row.id}`, { credentials: "include" })
      .then((r) => r.json())
      .then((j: { summary?: SignRequestSummary }) => setLink(j.summary?.signUrl ?? null))
      .catch(() => {});
  }, [row.id, link]);

  async function act(action: "resend" | "void") {
    setBusy(action);
    try {
      const res = await fetch(`/api/signatures/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ action }),
      });
      const json = (await res.json().catch(() => null)) as { summary?: SignRequestSummary; error?: string } | null;
      if (!res.ok) throw new Error(json?.error || "Something went wrong.");
      toast.success(action === "resend" ? "Reminder sent." : "Signature request cancelled.");
      onChanged(json?.summary ?? null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Send className="h-5 w-5" />
        </span>
        <div>
          <p className="text-base font-semibold text-heading">Sent to {row.client_name || "your client"}</p>
          <p className="mt-0.5 text-sm text-muted">{row.client_email}</p>
        </div>
      </div>
      {emailError ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          The email didn&apos;t go out ({emailError}). Copy the link below and send it yourself.
        </p>
      ) : (
        <p className="text-sm text-muted">
          You&apos;ll get a notification when it&apos;s signed. The signed PDF, with a signature certificate, is saved to this
          project&apos;s Files and emailed to you both.
        </p>
      )}
      {row.client_viewed_at ? (
        <p className="text-xs text-muted">Opened {new Date(row.client_viewed_at).toLocaleString()}</p>
      ) : null}
      {link ? (
        <div className="flex gap-2">
          <Input readOnly value={link} className="h-9 text-xs" onFocus={(e) => e.currentTarget.select()} />
          <Button
            variant="outline"
            size="sm"
            className="h-9"
            onClick={() => {
              void navigator.clipboard.writeText(link).then(() => toast.success("Signing link copied"));
            }}
          >
            <Copy className="h-4 w-4" /> Copy
          </Button>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button variant="accent" onClick={onDone}>
          Done
        </Button>
        <Button variant="outline" disabled={busy !== null} onClick={() => void act("resend")}>
          {busy === "resend" ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Send reminder
        </Button>
        <Button variant="ghost" className="text-red-600" disabled={busy !== null} onClick={() => void act("void")}>
          Cancel request
        </Button>
      </div>
    </div>
  );
}
