"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, Check, CheckCircle2, Download, Loader2, PenLine, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { PdfSheets } from "@/components/esign/pdf-sheets";
import { SignaturePad } from "@/components/esign/signature-pad";
import { fieldTypeLabel, formatSignDate, type SignField, type SignValues } from "@/lib/esign/shared";
import { cn } from "@/lib/utils";

export type SignDocumentProps = {
  token: string;
  status: "sent" | "completed" | "voided" | "processing";
  documentName: string;
  businessName: string;
  clientName: string;
  fields: SignField[];
  /** The sender's values, shown in place (their signature is already on the document). */
  ownerValues: SignValues;
  ownerDate: string | null;
};

/** The client's signing page: fill the highlighted fields, agree, finish. No account needed. */
export function SignDocument(props: SignDocumentProps) {
  const { token, documentName, businessName, fields, ownerValues, ownerDate } = props;
  const [status, setStatus] = useState(props.status);
  const [values, setValues] = useState<SignValues>({});
  const [pad, setPad] = useState<{ fieldId: string; kind: "signature" | "initials" } | null>(null);
  const [adopted, setAdopted] = useState<{ signature?: string; initials?: string }>({});
  const [finishOpen, setFinishOpen] = useState(false);
  const [name, setName] = useState(props.clientName);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [highlight, setHighlight] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => formatSignDate(new Date()), []);

  // Signed but the copy isn't made yet: ask the server to finish it (it waits out the request
  // that is still working on it), then show the signed copy.
  useEffect(() => {
    if (status !== "processing") return;
    let cancelled = false;
    let attempt = 0;
    const tick = async () => {
      attempt += 1;
      const res = await fetch(`/api/public/sign/${token}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).catch(() => null);
      const json = (await res?.json().catch(() => null)) as { status?: string } | null;
      if (cancelled) return;
      if (res?.ok && json?.status === "completed") setStatus("completed");
      else if (attempt < 8) timer = window.setTimeout(() => void tick(), 20_000);
    };
    let timer = window.setTimeout(() => void tick(), 8_000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [status, token]);

  const clientFields = useMemo(
    () => fields.filter((f) => f.signer === "client").sort((a, b) => a.page - b.page || a.y - b.y || a.x - b.x),
    [fields]
  );
  const todo = clientFields.filter((f) => f.type !== "date");
  const required = todo.filter((f) => f.required);
  const doneRequired = required.filter((f) => values[f.id]).length;
  const allDone = doneRequired === required.length;
  const pdfUrl = `/api/public/sign/${token}/pdf`;

  function goToNext() {
    const next = required.find((f) => !values[f.id]) ?? todo.find((f) => !values[f.id]);
    if (!next) {
      setFinishOpen(true);
      return;
    }
    const el = scrollRef.current?.querySelector<HTMLElement>(`[data-field="${next.id}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlight(next.id);
    window.setTimeout(() => setHighlight((h) => (h === next.id ? null : h)), 1600);
  }

  function activate(f: SignField) {
    if (f.signer !== "client") return;
    if (f.type === "signature" || f.type === "initials") {
      const existing = adopted[f.type];
      if (existing && !values[f.id]) {
        setValues((v) => ({ ...v, [f.id]: existing }));
        return;
      }
      setPad({ fieldId: f.id, kind: f.type });
      return;
    }
    if (f.type === "checkbox") setValues((v) => ({ ...v, [f.id]: v[f.id] === true ? false : true }));
  }

  async function finish() {
    setSubmitting(true);
    try {
      const res = await fetch(`/api/public/sign/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values, signer_name: name.trim(), consent }),
      });
      const json = (await res.json().catch(() => null)) as { error?: string; status?: string; field_id?: string } | null;
      if (!res.ok) {
        if (json?.field_id) setHighlight(json.field_id);
        throw new Error(json?.error || "Something went wrong. Please try again.");
      }
      setFinishOpen(false);
      setStatus(json?.status === "processing" ? "processing" : "completed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "voided") {
    return (
      <Shell businessName={businessName} documentName={documentName}>
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <p className="text-base font-semibold text-heading">This signature request was cancelled</p>
          <p className="mt-2 text-sm text-muted">Please reach out to {businessName} if you think this is a mistake.</p>
        </div>
      </Shell>
    );
  }

  if (status === "completed" || status === "processing") {
    return (
      <Shell businessName={businessName} documentName={documentName}>
        <div className="mx-auto mb-6 max-w-3xl rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold text-emerald-900">
                {status === "processing" ? "Signed. Your copy is being prepared." : "All signed. Thank you!"}
              </p>
              <p className="mt-1 text-sm text-emerald-900/80">
                {businessName} has your signature. A copy is on its way to your email.
              </p>
              {status === "completed" ? (
                <a
                  href={`${pdfUrl}?download=1`}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <Download className="h-4 w-4" /> Download signed copy
                </a>
              ) : null}
            </div>
          </div>
        </div>
        {status === "completed" ? (
          <div className="mx-auto max-w-3xl">
            <PdfSheets url={pdfUrl} label={documentName} />
          </div>
        ) : null}
      </Shell>
    );
  }

  function renderField(f: SignField) {
    const isClient = f.signer === "client";
    const value = f.type === "date" ? (isClient ? today : ownerDate) : isClient ? values[f.id] : ownerValues[f.id];
    const empty = !value;
    const common = cn(
      "absolute flex items-center justify-center rounded-[3px] text-[11px] font-medium leading-none",
      isClient && empty && "border-2 border-dashed border-amber-500 bg-amber-300/25 text-amber-900",
      isClient && !empty && "border border-emerald-500/60 bg-emerald-50/40",
      !isClient && "pointer-events-none",
      highlight === f.id && "animate-pulse ring-4 ring-amber-400/70"
    );
    const style = { left: `${f.x * 100}%`, top: `${f.y * 100}%`, width: `${f.w * 100}%`, height: `${f.h * 100}%` };

    if (isClient && (f.type === "name" || f.type === "text")) {
      return (
        <div key={f.id} data-field={f.id} className={common} style={style}>
          <input
            aria-label={f.type === "name" ? "Full name" : f.label || "Text"}
            value={typeof values[f.id] === "string" ? (values[f.id] as string) : ""}
            placeholder={f.type === "name" ? "Full name" : f.label || "Type here"}
            onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value.slice(0, 200) }))}
            onFocus={() => {
              if (f.type === "name" && !values[f.id] && name.trim()) setValues((v) => ({ ...v, [f.id]: name.trim() }));
            }}
            className="h-full w-full bg-transparent px-1 text-slate-900 placeholder:text-amber-800/70 focus:outline-none"
            style={{ fontSize: `max(9px, min(14px, ${f.h * 62}cqh))` }}
          />
        </div>
      );
    }

    return (
      <button
        key={f.id}
        type="button"
        data-field={f.id}
        className={common}
        style={style}
        tabIndex={isClient ? 0 : -1}
        aria-label={isClient ? `${fieldTypeLabel(f.type)}${f.required ? " (required)" : ""}` : undefined}
        onClick={() => activate(f)}
      >
        {typeof value === "string" && value.startsWith("data:image/") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-contain" />
        ) : f.type === "checkbox" ? (
          value === true ? <Check className="h-[85%] w-[85%] text-slate-900" /> : null
        ) : typeof value === "string" ? (
          <span className="w-full truncate px-1 text-left text-slate-900" style={{ fontSize: `max(7px, min(14px, ${f.h * 62}cqh))` }}>
            {value}
          </span>
        ) : (
          <span className="flex items-center gap-1 truncate px-1">
            {f.type === "signature" || f.type === "initials" ? <PenLine className="h-3 w-3 shrink-0" /> : null}
            <span className="truncate">{f.type === "signature" ? "Sign here" : fieldTypeLabel(f.type)}</span>
          </span>
        )}
      </button>
    );
  }

  return (
    <Shell businessName={businessName} documentName={documentName}>
      {/* Sticky progress bar */}
      <div className="sticky top-0 z-20 -mx-3 mb-4 border-b border-border bg-card/95 px-3 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-heading">
              {allDone ? "Ready to finish" : `${required.length - doneRequired} ${required.length - doneRequired === 1 ? "field" : "fields"} left`}
            </p>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${required.length ? (doneRequired / required.length) * 100 : 100}%` }}
              />
            </div>
          </div>
          {allDone ? (
            <Button variant="accent" onClick={() => setFinishOpen(true)}>
              <Check className="h-4 w-4" /> Finish
            </Button>
          ) : (
            <Button variant="accent" onClick={goToNext}>
              <ArrowDown className="h-4 w-4" /> Next field
            </Button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="mx-auto max-w-3xl">
        <PdfSheets url={pdfUrl} label={documentName} renderOverlay={(page) => fields.filter((f) => f.page === page).map(renderField)} />
      </div>

      <div className="mx-auto mt-6 flex max-w-3xl justify-center">
        <Button variant="accent" size="lg" onClick={() => (allDone ? setFinishOpen(true) : goToNext())}>
          {allDone ? "Finish signing" : "Go to next field"}
        </Button>
      </div>

      <SignaturePad
        open={pad !== null}
        kind={pad?.kind ?? "signature"}
        defaultName={name}
        onClose={() => setPad(null)}
        onAdopt={(png, typed) => {
          if (!pad) return;
          const kind = pad.kind;
          setAdopted((a) => ({ ...a, [kind]: png }));
          if (typed && kind === "signature" && !name.trim()) setName(typed);
          setValues((v) => ({ ...v, [pad.fieldId]: png }));
          setPad(null);
        }}
      />

      <Modal
        open={finishOpen}
        onClose={() => !submitting && setFinishOpen(false)}
        title="Finish signing"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" disabled={submitting} onClick={() => setFinishOpen(false)}>
              Back
            </Button>
            <Button variant="accent" disabled={submitting || !consent || !name.trim()} onClick={() => void finish()}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Sign document
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <label className="block space-y-1">
            <span className="text-sm font-medium text-heading">Your full name</span>
            <Input value={name} onChange={(e) => setName(e.target.value.slice(0, 120))} autoComplete="name" />
          </label>
          <label className="flex items-start gap-3 rounded-lg border border-border bg-background p-3 text-sm text-heading">
            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>
              I agree to sign this document electronically, and that my electronic signature is as valid as my handwritten
              signature.
            </span>
          </label>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <ShieldCheck className="h-3.5 w-3.5" /> The time, your IP address and this document&apos;s fingerprint are recorded on a
            signature certificate.
          </p>
        </div>
      </Modal>
    </Shell>
  );
}

function Shell({ businessName, documentName, children }: { businessName: string; documentName: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-slate-100 surface-dark:bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium uppercase tracking-wide text-muted">{businessName}</p>
            <h1 className="truncate text-lg font-semibold text-heading">{documentName}</h1>
          </div>
        </div>
      </header>
      <main className="px-3 py-5 sm:px-4">{children}</main>
    </div>
  );
}
