/**
 * CSV export helpers (pure). Cells that a spreadsheet would treat as a formula (= + - @, tab, CR)
 * are prefixed with a single quote (OWASP CSV-injection guidance); everything is quoted.
 */
import type { Metrics } from "@/lib/google-seo/metrics";

export function csvCell(v: unknown): string {
  let s = v == null ? "" : typeof v === "number" ? (Number.isFinite(v) ? String(v) : "") : String(v);
  if (/^[=+\-@\t\r]/.test(s) && !(typeof v === "number")) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export function toCsv(header: string[], rows: unknown[][], preamble: string[] = []): string {
  const lines = [...preamble.map((p) => csvCell(p)), header.map(csvCell).join(","), ...rows.map((r) => r.map(csvCell).join(","))];
  return `﻿${lines.join("\r\n")}\r\n`;
}

export function metricCells(m: Metrics | null): (number | string)[] {
  if (!m) return ["", "", "", ""];
  return [m.clicks, m.impressions, m.ctr == null ? "" : Number((m.ctr * 100).toFixed(2)), m.position == null ? "" : Number(m.position.toFixed(1))];
}

export const METRIC_HEADERS = ["Clicks", "Impressions", "CTR (%)", "Average position"];
export const PREV_METRIC_HEADERS = ["Previous clicks", "Previous impressions", "Previous CTR (%)", "Previous average position"];

export function csvFilename(kind: string, start: string, end: string): string {
  return `search-${kind}-${start}-to-${end}.csv`.replace(/[^a-z0-9._-]/gi, "-");
}
