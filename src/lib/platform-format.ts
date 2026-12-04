/**
 * Number and label formatting for the console. Plain functions (no "use client"), so server pages
 * and client components can both call them. Client-only modules must not export helpers that
 * server code calls: Next.js turns those into client references and the server call throws.
 */

/** Cents → "$1,234.00" ("-$5.00" for negatives). */
export function money(cents: number): string {
  if (!Number.isFinite(cents)) return "—";
  const v = cents / 100;
  return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Bytes → "1.2 GB". */
export function bytes(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
  const v = n / 1024 ** i;
  return `${v >= 10 || i === 0 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2026-03-01" → { label: "Mar", title: "Mar 2026" } */
export function monthLabels(month: string): { label: string; title: string } {
  const [y, m] = month.split("-");
  const name = MONTHS[Number(m) - 1] ?? month;
  return { label: name, title: `${name} ${y}` };
}

/** "2026-03-07" → { label: "3/7", title: "Mar 7, 2026" } (no time-zone conversion: it is already a day key). */
export function dayLabels(day: string): { label: string; title: string } {
  const [y, m, d] = day.split("-");
  return {
    label: `${Number(m)}/${Number(d)}`,
    title: `${MONTHS[Number(m) - 1] ?? m} ${Number(d)}, ${y}`,
  };
}
