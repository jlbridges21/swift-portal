"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Form controls for the free tools. Follows Vercel's Web Interface Guidelines: labelled
 * inputs, decimal inputmode, paste allowed, inline error text, visible focus, 44px targets.
 */

const FIELD =
  "w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] tabular-nums text-[#0F172A] shadow-[0_1px_0_rgba(15,23,42,0.02)] outline-none transition-[border-color,box-shadow] placeholder:text-[#94A3B8] focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12";

export function Fieldset({ legend, hint, children, className }: { legend: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <fieldset className={cn("min-w-0 border-t border-[#E2E8F0] pt-6 first:border-t-0 first:pt-0", className)}>
      <legend className="float-left w-full text-base font-semibold text-[#0F172A]">{legend}</legend>
      {hint ? <p className="clear-both pt-1 text-sm leading-relaxed text-[#64748B]">{hint}</p> : null}
      <div className="clear-both grid gap-4 pt-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** "$0–$10,000", "0–90%", "0–500 hours", or "0–100,000". */
function formatRange(min: number, max: number, prefix?: string, suffix?: string): string {
  const n = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (prefix) return `${prefix}${n(min)}–${prefix}${n(max)}`;
  if (suffix === "%") return `${n(min)}–${n(max)}%`;
  if (suffix) return `${n(min)}–${n(max)} ${suffix}`;
  return `${n(min)}–${n(max)}`;
}

/** "$10,000", "90%", "500 hours". */
function formatValue(v: number, prefix?: string, suffix?: string): string {
  const n = v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (prefix) return `${prefix}${n}`;
  if (suffix === "%") return `${n}%`;
  return suffix ? `${n} ${suffix}` : n;
}

/** Text the visitor is still typing ("", "-", ".") that isn't a number yet. */
const IN_PROGRESS = /^\s*-?\.?\s*$/;
const parseNumber = (raw: string) => Number(raw.replace(/[$,%\s]/g, ""));
const clampField = (n: number, min: number, max: number, integer?: boolean) => Math.min(max, Math.max(min, integer ? Math.round(n) : n));

/**
 * Numeric input that keeps the user's in-progress text (e.g. "1." or "") while typing. The
 * allowed range is always shown under the field. A number outside it is clamped straight away
 * and a note says which number is being used; when the field loses focus the text is replaced
 * with that number, so what's on screen is always what the tool uses.
 */
export function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max = 1_000_000,
  integer,
  hint,
  wide,
  name,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  /** Whole numbers only (days, counts). */
  integer?: boolean;
  hint?: ReactNode;
  wide?: boolean;
  name?: string;
}) {
  const id = useId();
  const [text, setText] = useState(String(value));
  const [note, setNote] = useState<{ error: boolean; text: string } | null>(null);
  const range = formatRange(min, max, prefix, suffix);

  const clamp = (n: number) => clampField(n, min, max, integer);

  // Sync when the value changes from outside (reset, preset, saved draft). Text that already
  // maps to the value (e.g. "1,000" for 1000) is left alone so typing isn't interrupted.
  useEffect(() => {
    setText((t) => {
      const n = parseNumber(t);
      return t.trim() !== "" && Number.isFinite(n) && clampField(n, min, max, integer) === value ? t : String(value);
    });
  }, [value, min, max, integer]);

  function onType(raw: string) {
    setText(raw);
    if (IN_PROGRESS.test(raw)) {
      // Empty means the lowest allowed value; "-" or "." waits for the next keystroke.
      setNote(null);
      if (raw.trim() === "") onChange(clamp(0));
      return;
    }
    const n = parseNumber(raw);
    if (!Number.isFinite(n)) {
      setNote({ error: true, text: `Enter a number, like 2 or 2.5. Still using ${formatValue(value, prefix, suffix)}.` });
      return;
    }
    const used = clamp(n);
    if (used !== n) {
      const why = n < min ? "the lowest allowed" : n > max ? "the highest allowed" : "rounded to a whole number";
      setNote({ error: false, text: `Using ${formatValue(used, prefix, suffix)} (${why}). Range: ${range}.` });
    } else {
      setNote(null);
    }
    onChange(used);
  }

  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")}>
      <label htmlFor={id} className="block text-sm font-medium text-[#334155]">
        {label}
      </label>
      <div className="relative mt-1.5">
        {prefix ? <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#64748B]">{prefix}</span> : null}
        <input
          id={id}
          name={name ?? id}
          aria-label={label}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={text}
          onChange={(e) => onType(e.target.value)}
          onBlur={() => {
            // Show exactly the number the tool is using.
            setText(String(value));
            setNote(null);
          }}
          aria-invalid={note?.error ? true : undefined}
          aria-describedby={`${id}-desc`}
          className={cn(
            FIELD,
            prefix && "pl-7",
            suffix && "pr-14",
            note?.error && "border-rose-300 focus-visible:border-rose-400 focus-visible:ring-rose-500/15",
            note && !note.error && "border-amber-300 focus-visible:border-amber-400 focus-visible:ring-amber-500/15"
          )}
        />
        {suffix ? <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#64748B]">{suffix}</span> : null}
      </div>
      <p
        id={`${id}-desc`}
        className={cn("mt-1.5 text-xs leading-relaxed", note ? (note.error ? "text-rose-600" : "text-amber-700") : "text-[#64748B]")}
        aria-live={note ? "polite" : undefined}
      >
        {note ? (
          note.text
        ) : (
          <>
            {hint ? <>{hint} </> : null}
            <span className="whitespace-nowrap">Range: {range}.</span>
          </>
        )}
      </p>
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete = "off",
  wide,
  multiline,
  maxLength = 200,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "url" | "date";
  autoComplete?: string;
  wide?: boolean;
  multiline?: boolean;
  maxLength?: number;
}) {
  const id = useId();
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")}>
      <label htmlFor={id} className="block text-sm font-medium text-[#334155]">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className={cn(FIELD, "mt-1.5 resize-y leading-relaxed")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          spellCheck={type === "email" || type === "url" ? false : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(FIELD, "mt-1.5")}
        />
      )}
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  wide,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  wide?: boolean;
}) {
  const id = useId();
  return (
    <div className={cn("min-w-0", wide && "sm:col-span-2")} role="radiogroup" aria-labelledby={id}>
      <p id={id} className="text-sm font-medium text-[#334155]">
        {label}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "min-h-10 flex-1 touch-manipulation whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-[background-color,color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
              value === o.value ? "bg-white text-[#0F172A] shadow-sm ring-1 ring-[#E2E8F0]" : "text-[#64748B] hover:text-[#0F172A]"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: ReactNode }) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3">
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span className="h-6 w-10 rounded-full bg-[#CBD5E1] transition-colors peer-checked:bg-[#4F46E5] peer-focus-visible:ring-2 peer-focus-visible:ring-[#4F46E5] peer-focus-visible:ring-offset-2" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-[#0F172A]">{label}</span>
        {description ? <span className="mt-0.5 block text-xs leading-relaxed text-[#64748B]">{description}</span> : null}
      </span>
    </label>
  );
}
