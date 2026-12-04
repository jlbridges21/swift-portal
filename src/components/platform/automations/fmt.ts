/** Number and rate formatting shared by the automation pages (pure). */
export const n = (v: number) => v.toLocaleString("en-US");

/** 0.123 → "12%", 0.051 → "5.1%", null → "—". */
export function pct(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return "—";
  const p = v * 100;
  return `${p > 0 && p < 10 ? p.toFixed(1) : Math.round(p)}%`;
}

/** num / den as a percentage, "—" when den is 0. */
export const ratio = (num: number, den: number) => (den ? pct(num / den) : "—");

export const plural = (count: number, one: string, many = `${one}s`) => `${n(count)} ${count === 1 ? one : many}`;
