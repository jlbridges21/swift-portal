import QRCode from "qrcode";

/**
 * Google review link + QR helpers (/tools/google-review-qr-code-generator). Pure functions.
 *
 * Sources, checked December 16, 2026:
 * - Google Business Profile Help, "Create a Google link or QR code to request reviews":
 *   Business Profile → Read Reviews → Get more reviews → Copy. This is the only review-link
 *   route Google documents, so it is the recommended path.
 * - Google Maps URLs (developers.google.com/maps/documentation/urls/get-started): the documented
 *   search URL with query + query_place_id opens the place in Google Maps.
 * - search.google.com/local/writereview?placeid= is widely used but we found no Google page that
 *   documents it, so the tool labels it as undocumented and asks people to test it first.
 */

export const GBP_REVIEW_LINK_HELP = "https://support.google.com/business/answer/16816815?hl=en";
export const GBP_REVIEW_TIPS = "https://support.google.com/business/answer/7035772?hl=en";
export const MAPS_CONTENT_POLICY = "https://support.google.com/contributionpolicy/answer/7400114?hl=en";
export const PLACE_ID_FINDER = "https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder";
export const PLACE_ID_DOCS = "https://developers.google.com/maps/documentation/places/web-service/place-id";
export const MAPS_URLS_DOCS = "https://developers.google.com/maps/documentation/urls/get-started";

const GOOGLE_HOSTS = ["g.page", "google.com", "goo.gl", "g.co", "maps.app.goo.gl"];

export type LinkCheck = { ok: true; url: string; note: string | null } | { ok: false; error: string };

/** A pasted link from Business Profile ("Get more reviews" → Copy). Adds https:// when missing. */
export function checkPastedLink(raw: string): LinkCheck {
  const text = raw.trim();
  if (!text) return { ok: false, error: "Paste the review link you copied from your Business Profile." };
  if (/\s/.test(text)) return { ok: false, error: "A link can't contain spaces. Paste just the link." };
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return { ok: false, error: "That doesn't look like a link. Paste the full address, starting with https://." };
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return { ok: false, error: "Use a web link that starts with https://." };
  if (url.protocol === "http:") url.protocol = "https:";
  const host = url.hostname.toLowerCase();
  const google = GOOGLE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  return { ok: true, url: url.toString(), note: google ? null : "This isn't a Google address. The QR code works with any link, but check it's the one you mean before you print it." };
}

/** Place IDs are opaque strings of letters, digits, "_" and "-". Most start with "ChIJ". */
export function checkPlaceId(raw: string): { ok: true; id: string; note: string | null } | { ok: false; error: string } {
  const id = raw.trim().replace(/^place_id:/i, "");
  if (!id) return { ok: false, error: "Paste your Place ID from Google's Place ID Finder." };
  if (!/^[A-Za-z0-9_-]{10,400}$/.test(id)) return { ok: false, error: "A Place ID only has letters, numbers, - and _. Copy it again from the Place ID Finder." };
  return { ok: true, id, note: id.startsWith("ChIJ") ? null : "Most business Place IDs start with ChIJ. Double-check you copied the whole ID." };
}

/** Documented Google Maps URL that opens the business listing (where "Write a review" is). */
export function mapsListingUrl(placeId: string, businessName: string): string {
  const query = businessName.trim() || "business";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}&query_place_id=${encodeURIComponent(placeId)}`;
}

/** Widely used, not documented by Google: opens the review box directly. Test before printing. */
export function writeReviewUrl(placeId: string): string {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
}

/** Message to send with the link. Asks for an honest review, never a positive one. */
export function askMessage(businessName: string, url: string): string {
  const who = businessName.trim() || "us";
  return `Thanks for working with ${who}. If you have a minute, would you leave an honest review on Google? It helps other agents and homeowners find us. ${url}`;
}

const escapeXml = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c] as string);

export type QrMatrix = { size: number; dark: (row: number, col: number) => boolean };

export function qrMatrix(text: string): QrMatrix {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const { size } = qr.modules;
  return { size, dark: (r, c) => qr.modules.get(r, c) === 1 };
}

/** Layout shared by the SVG and the PNG so both look the same. Units are QR modules. */
export function qrLayout(m: QrMatrix, label: string) {
  const quiet = 4;
  const side = m.size + quiet * 2;
  const labelH = label.trim() ? Math.max(6, Math.round(side * 0.16)) : 0;
  return { quiet, width: side, height: side + labelH, labelH, fontSize: Math.max(2.6, side * 0.065) };
}

/** Black-on-white SVG with an optional label underneath. */
export function qrSvg(text: string, label: string): string {
  const m = qrMatrix(text);
  const L = qrLayout(m, label);
  let d = "";
  for (let r = 0; r < m.size; r++) {
    for (let c = 0; c < m.size; c++) if (m.dark(r, c)) d += `M${c + L.quiet} ${r + L.quiet}h1v1h-1z`;
  }
  const labelEl = L.labelH
    ? `<text x="${L.width / 2}" y="${L.width + L.labelH * 0.35}" text-anchor="middle" dominant-baseline="middle" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="${L.fontSize.toFixed(2)}" fill="#000">${escapeXml(label.trim())}</text>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.width} ${L.height}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/>${labelEl}</svg>`;
}

/** Safe filename from the business name: "coastal-light-media-google-review-qr". */
export function qrFileName(businessName: string): string {
  const slug = businessName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `${slug || "google"}-review-qr`;
}
