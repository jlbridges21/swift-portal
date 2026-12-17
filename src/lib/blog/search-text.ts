/** Text helpers shared by the blog search API and the /blog page (highlighting, instant results). */

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['\u2019]s\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Light English stemmer: enough to match "pricing" with "price" and "drones" with "drone". */
export function stem(w: string): string {
  if (w.length <= 3 || /^\d+$/.test(w)) return w;
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3).replace(/(.)\1$/, "$1");
  if (w.endsWith("ed") && w.length > 4) return w.slice(0, -2).replace(/(.)\1$/, "$1");
  if (w.endsWith("es") && /(ches|shes|xes|sses)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) return w.slice(0, -1);
  if (w.endsWith("e") && w.length > 4) return w.slice(0, -1);
  return w;
}
