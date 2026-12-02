"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const HEX_RE = /^#([0-9A-Fa-f]{6})$/;

export function isValidHexColor(value: string): boolean {
  return HEX_RE.test(value.trim());
}

export function normalizeHexColor(value: string, fallback: string): string {
  const trimmed = value.trim();
  if (HEX_RE.test(trimmed)) return trimmed.toUpperCase();
  if (/^[0-9A-Fa-f]{6}$/.test(trimmed)) return `#${trimmed.toUpperCase()}`;
  return fallback;
}

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  fallback?: string;
  onChange: (value: string) => void;
  className?: string;
  warning?: string;
  description?: string;
}

export function ColorField({
  id,
  label,
  value,
  fallback = "#3B82F6",
  onChange,
  className,
  warning,
  description,
}: ColorFieldProps) {
  const normalized = isValidHexColor(value) ? value : fallback;
  const invalid = value.trim().length > 0 && !isValidHexColor(value);

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-3">
        {/* One swatch: the native picker sits invisibly on top, so no browser-drawn white frame. */}
        <label
          className="relative h-10 w-10 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-border shadow-inner focus-within:ring-2 focus-within:ring-accent"
          style={{ backgroundColor: normalized }}
          title={`Pick ${label.toLowerCase()}`}
        >
          <input
            type="color"
            id={`${id}-picker`}
            value={normalized}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label={`${label} picker`}
          />
        </label>
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (!isValidHexColor(value)) onChange(normalizeHexColor(value, fallback));
          }}
          placeholder="#3B82F6"
          className={cn("font-mono text-sm", invalid && "border-amber-400")}
          spellCheck={false}
        />
      </div>
      {description ? <p className="text-xs text-muted">{description}</p> : null}
      {invalid && <p className="text-xs text-amber-700 surface-dark:text-amber-300">Enter a valid hex color like #3B82F6</p>}
      {warning && !invalid && (
        <p className="rounded-md border border-amber-200 bg-amber-50 px-2 py-1.5 text-xs text-amber-800 surface-dark:border-amber-500/30 surface-dark:bg-amber-500/10 surface-dark:text-amber-200">
          {warning}
        </p>
      )}
    </div>
  );
}
