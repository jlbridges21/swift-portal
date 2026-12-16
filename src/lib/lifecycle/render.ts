/**
 * Lifecycle email rendering: the "designed" product email and the "letter" founder note.
 *
 * Email-client safe: table layout, inline styles, no external CSS beyond an optional web font
 * and one mobile media query. Design tokens follow docs/email-automation/PLAN.md ("New email
 * design system"): page #F6F7FB, white card with a #E6E8F0 border and 16 px radius, indigo
 * #4F46E5 accents, 600 px outer width.
 *
 * Every variable value is HTML-escaped. Markdown is parsed BEFORE variables are filled in, so a
 * value can never inject a link or formatting.
 */
import { getSiteUrl } from "@/lib/site-metadata";
import { formatMoney, type LifecycleContext } from "@/lib/lifecycle/context";
import { DEFAULT_PRICE_SCHEDULE, isLockInWindow, listPricesAt, priceFigures } from "@/lib/pricing-schedule";
import type { EmailBlock, EmailContent, EmailStep, LifecycleLinkKey, LifecycleVariable } from "@/lib/lifecycle/types";

// ── Tokens ───────────────────────────────────────────────────────────────────

export const EMAIL_TOKENS = {
  page: "#F6F7FB",
  card: "#FFFFFF",
  border: "#E6E8F0",
  heading: "#0B1020",
  body: "#3B4256",
  small: "#6B7280",
  accent: "#4F46E5",
  success: "#059669",
  offerFill: "#EEF2FF",
  offerBorder: "#A5B4FC",
  font: "Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
} as const;

const T = EMAIL_TOKENS;

// ── Escaping and variables ───────────────────────────────────────────────────

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const VARIABLE_FALLBACKS: Partial<Record<LifecycleVariable, string>> = {
  firstName: "there",
  businessName: "your studio",
  planName: "Studio",
  // A getter so it can never go stale: today's list price for new subscribers. Only used when a
  // context somehow has no price (every real and sample context sets the price variables).
  get price() {
    return priceFigures(listPricesAt(new Date(), DEFAULT_PRICE_SCHEDULE)).monthly;
  },
  partnerName: "there",
  // Only when the date is unknown; exempt businesses never get here (the engine skips them).
  deletionDate: "the 90-day deletion date",
};

/** Fill {{variable}} placeholders (raw text, not escaped). Unknown or empty values use a fallback or "". */
export function interpolate(text: string, vars: Partial<Record<string, string>>): string {
  return text.replace(/\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g, (_m, name: string) => {
    const v = (vars[name] ?? "").trim();
    if (v) return v;
    return VARIABLE_FALLBACKS[name as LifecycleVariable] ?? "";
  });
}

/**
 * {{variables}} in `text` that would render empty (no value and no fallback). The engine skips an
 * email whose subject has any, rather than sending "deliveries with ShootPortal" with a hole.
 */
export function emptyVariablesIn(text: string, vars: Partial<Record<string, string>>): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(/\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g)) {
    const name = m[1];
    if ((vars[name] ?? "").trim()) continue;
    if (VARIABLE_FALLBACKS[name as LifecycleVariable]) continue;
    if (!out.includes(name)) out.push(name);
  }
  return out;
}

/**
 * For one-line fields (subject, preheader, headline, button labels): with no first name, drop the
 * ", {{firstName}}" address instead of falling back to "there", so "Want 7 more days, there?"
 * reads "Want 7 more days?". Body copy keeps the "Hi there," fallback.
 */
export function dropEmptyNames(text: string, vars: Partial<Record<string, string>>): string {
  let out = text;
  for (const name of ["firstName", "partnerName"]) {
    if ((vars[name] ?? "").trim()) continue;
    out = out.replace(new RegExp(`,\\s*\\{\\{\\s*${name}\\s*\\}\\}`, "g"), "");
  }
  return out;
}

/** interpolate() for a one-line field, without a "there" fallback for a missing name. */
function line(text: string, vars: Record<string, string>): string {
  return tidy(interpolate(dropEmptyNames(text, vars), vars));
}

/** Tidy whitespace left by an empty variable ("Hi ," → "Hi,"). */
function tidy(s: string): string {
  return s.replace(/[ \t]+([,.;:!?])/g, "$1").replace(/[ \t]{2,}/g, " ").trim();
}

// ── Tiny markdown ────────────────────────────────────────────────────────────

type LinkResolver = (key: LifecycleLinkKey) => string;

type Inline =
  | { t: "text"; v: string }
  | { t: "bold"; v: string }
  | { t: "link"; text: string; href: string | null };

function parseInline(src: string, link: LinkResolver): Inline[] {
  const out: Inline[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ t: "text", v: src.slice(last, m.index) });
    if (m[1] != null) {
      const target = m[2];
      let href: string | null = null;
      if (target.startsWith("link:")) href = link(target.slice(5) as LifecycleLinkKey);
      else if (/^https?:\/\//i.test(target) || /^mailto:/i.test(target)) href = target;
      out.push({ t: "link", text: m[1], href });
    } else {
      out.push({ t: "bold", v: m[3] });
    }
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ t: "text", v: src.slice(last) });
  return out;
}

function inlineHtml(src: string, vars: Record<string, string>, link: LinkResolver): string {
  return parseInline(src, link)
    .map((p) => {
      if (p.t === "text") return escapeHtml(interpolate(p.v, vars));
      if (p.t === "bold") return `<strong style="color:${T.heading};font-weight:600;">${escapeHtml(interpolate(p.v, vars))}</strong>`;
      const text = escapeHtml(interpolate(p.text, vars));
      if (!p.href) return text;
      return `<a href="${escapeHtml(p.href)}" style="color:${T.accent};text-decoration:underline;">${text}</a>`;
    })
    .join("");
}

function inlineText(src: string, vars: Record<string, string>, link: LinkResolver): string {
  return parseInline(src, link)
    .map((p) => {
      if (p.t === "text" || p.t === "bold") return interpolate(p.v, vars);
      const text = interpolate(p.text, vars);
      return p.href ? `${text} (${p.href})` : text;
    })
    .join("");
}

type MdBlock = { kind: "p"; lines: string[] } | { kind: "ul"; items: string[] } | { kind: "img"; key: EmailImageKey; alt: string };

/**
 * Product screenshots an email can show, as a paragraph of its own: ![alt text](image:client-gallery).
 * JPEGs in public/email/screens, 1040 px wide (2x of the 520 px column), so they're crisp on phones
 * and work in Outlook (no WebP). Unknown keys render nothing.
 */
export const EMAIL_IMAGES = {
  "client-gallery": { w: 1040, h: 650 },
  "booking-page": { w: 1040, h: 650 },
  payments: { w: 1040, h: 650 },
  website: { w: 1040, h: 650 },
  "team-pay": { w: 1040, h: 650 },
  "folder-vs-gallery": { w: 1040, h: 585 },
  calendar: { w: 1040, h: 650 },
} as const;
export type EmailImageKey = keyof typeof EMAIL_IMAGES;

function isEmailImageKey(k: string): k is EmailImageKey {
  return Object.prototype.hasOwnProperty.call(EMAIL_IMAGES, k);
}

function parseBlocks(body: string): MdBlock[] {
  const blocks: MdBlock[] = [];
  for (const para of body.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const lines = para.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== "");
    const img = lines.length === 1 ? /^!\[([^\]]*)\]\(image:([a-z0-9-]+)\)$/.exec(lines[0].trim()) : null;
    if (img) {
      if (isEmailImageKey(img[2])) blocks.push({ kind: "img", key: img[2], alt: img[1] });
      continue;
    }
    let current: MdBlock | null = null;
    for (const line of lines) {
      const bullet = /^\s*[-*]\s+(.*)$/.exec(line);
      if (bullet) {
        if (!current || current.kind !== "ul") {
          current = { kind: "ul", items: [] };
          blocks.push(current);
        }
        current.items.push(bullet[1]);
      } else {
        if (!current || current.kind !== "p") {
          current = { kind: "p", lines: [] };
          blocks.push(current);
        }
        current.lines.push(line.trim());
      }
    }
  }
  return blocks;
}

const P_STYLE = `margin:0 0 16px 0;font-family:${T.font};font-size:16px;line-height:26px;color:${T.body};`;

/** Column width inside the designed card (600 - 2 x 40 padding - borders) and the letter (560). */
const IMG_WIDTH = 518;

function imageHtml(key: EmailImageKey, alt: string, vars: Record<string, string>): string {
  const { w, h } = EMAIL_IMAGES[key];
  const height = Math.round((IMG_WIDTH * h) / w);
  const altText = escapeHtml(interpolate(alt, vars));
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;"><tr><td style="border:1px solid ${T.border};border-radius:12px;overflow:hidden;line-height:0;font-size:0;"><img src="${escapeHtml(`${site()}/email/screens/${key}.jpg`)}" width="${IMG_WIDTH}" height="${height}" alt="${altText}" style="display:block;width:100%;max-width:${IMG_WIDTH}px;height:auto;border:0;border-radius:12px;"></td></tr></table>`;
}

export function markdownToHtml(body: string, vars: Record<string, string>, link: LinkResolver): string {
  return parseBlocks(body)
    .map((b) => {
      if (b.kind === "img") return imageHtml(b.key, b.alt, vars);
      if (b.kind === "p") {
        return `<p style="${P_STYLE}">${b.lines.map((l) => inlineHtml(l, vars, link)).join("<br>")}</p>`;
      }
      const items = b.items
        .map(
          (i) =>
            `<tr><td valign="top" style="width:20px;padding:0 0 10px 0;font-family:${T.font};font-size:16px;line-height:26px;color:${T.accent};">&#8226;</td><td style="padding:0 0 10px 0;font-family:${T.font};font-size:16px;line-height:26px;color:${T.body};">${inlineHtml(i, vars, link)}</td></tr>`
        )
        .join("");
      return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:0 0 16px 0;">${items}</table>`;
    })
    .join("\n");
}

export function markdownToText(body: string, vars: Record<string, string>, link: LinkResolver): string {
  return parseBlocks(body)
    .filter((b) => b.kind !== "img")
    .map((b) => (b.kind === "p" ? b.lines.map((l) => tidy(inlineText(l, vars, link))).join("\n") : b.kind === "ul" ? b.items.map((i) => `- ${tidy(inlineText(i, vars, link))}`).join("\n") : ""))
    .join("\n\n");
}

// ── Pieces ───────────────────────────────────────────────────────────────────

function site(): string {
  return getSiteUrl().replace(/\/$/, "");
}

export function headshotUrl(): string {
  return `${site()}/email/jackson-96.jpg`;
}

function iconUrl(): string {
  return `${site()}/icons/sp-app-icon.png`;
}

function mailingAddress(): string {
  return process.env.PLATFORM_MAILING_ADDRESS?.trim() ?? "";
}

function preheaderHtml(preheader: string): string {
  if (!preheader) return "";
  // Pad with zero-width spaces so clients don't pull body text into the preview line.
  const pad = "&#8203;&#847;&zwnj;&nbsp;".repeat(60);
  return `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:${T.page};">${escapeHtml(preheader)}${pad}</div>`;
}

function headHtml(title: string): string {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<meta name="x-apple-disable-message-reformatting">
<title>${escapeHtml(title)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><style>td,p,a,span,div,h1{font-family:Arial,Helvetica,sans-serif !important;}</style><![endif]-->
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
body { margin:0; padding:0; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
table { border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
img { border:0; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }
a { color:${T.accent}; }
a[x-apple-data-detectors] { color:inherit !important; text-decoration:none !important; }
@media only screen and (max-width:620px) {
  .sp-outer { width:100% !important; }
  .sp-card { padding:24px !important; }
  .sp-headline { font-size:22px !important; line-height:28px !important; }
  .sp-gutter { padding-left:12px !important; padding-right:12px !important; }
}
</style>
</head>`;
}

/**
 * Full-width indigo button, 48 px tall. Bulletproof: a VML roundrect for Outlook on Windows (which
 * ignores padding on links), a padded table cell plus a block link everywhere else, so the whole
 * button is clickable in Gmail, Apple Mail and Outlook alike. No "button not working?" duplicate
 * link: it doubled the link count and pushed the sign-off below the first mobile screen.
 */
export function buttonHtml(label: string, href: string): string {
  const l = escapeHtml(label);
  const h = escapeHtml(href);
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:8px 0 0 0;">
<tr><td align="center">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${h}" style="height:48px;v-text-anchor:middle;width:520px;" arcsize="25%" stroke="f" fillcolor="${T.accent}"><w:anchorlock/><center style="color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;">${l}</center></v:roundrect><![endif]-->
<!--[if !mso]><!-- --><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center" bgcolor="${T.accent}" style="background:${T.accent};border-radius:12px;">
<a href="${h}" target="_blank" style="display:block;padding:14px 20px;font-family:${T.font};font-size:16px;line-height:20px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:12px;text-align:center;">${l}</a>
</td></tr></table><!--<![endif]-->
</td></tr>
</table>`;
}

function smallLinkHtml(label: string, href: string, align: "left" | "center" = "center"): string {
  return `<p style="margin:14px 0 0 0;font-family:${T.font};font-size:15px;line-height:22px;text-align:${align};"><a href="${escapeHtml(href)}" style="color:${T.accent};text-decoration:underline;">${escapeHtml(label)}</a></p>`;
}

function signoffHtml(letter: boolean): string {
  const img = `<img src="${escapeHtml(headshotUrl())}" width="48" height="48" alt="Jackson, founder of ShootPortal" style="display:block;width:48px;height:48px;border-radius:24px;">`;
  const tagline = letter
    ? `<br><span style="font-size:13px;line-height:19px;color:${T.small};">Drone and real estate photographer on the Gulf Coast</span>`
    : "";
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:${letter ? "8px" : "28px"} 0 0 0;">
<tr>
<td valign="middle" style="padding:0 12px 0 0;width:48px;">${img}</td>
<td valign="middle" style="font-family:${T.font};font-size:15px;line-height:21px;color:${T.heading};"><strong style="font-weight:600;">Jackson</strong><br><span style="font-size:13px;line-height:19px;color:${T.small};">Founder, ShootPortal</span>${tagline}</td>
</tr>
</table>`;
}

function psHtml(ps: string, vars: Record<string, string>, link: LinkResolver): string {
  return `<p style="margin:20px 0 0 0;font-family:${T.font};font-size:15px;line-height:24px;color:${T.body};"><strong style="color:${T.heading};font-weight:600;">P.S.</strong> ${inlineHtml(ps, vars, link)}</p>`;
}

export type FooterInput = {
  /** Why they got it, one sentence. */
  reason: string;
  /** Marketing mail only: preferences + unsubscribe links. */
  preferencesUrl?: string | null;
  unsubscribeUrl?: string | null;
  /** Account notices: a line saying it is sent regardless of marketing preferences. */
  accountNote?: string | null;
};

function footerHtml(f: FooterInput, align: "left" | "center"): string {
  const s = `margin:0 0 6px 0;font-family:${T.font};font-size:12px;line-height:18px;color:${T.small};text-align:${align};`;
  const parts = [`<p style="${s}">${escapeHtml(f.reason)}</p>`];
  if (f.accountNote) parts.push(`<p style="${s}">${escapeHtml(f.accountNote)}</p>`);
  if (f.preferencesUrl || f.unsubscribeUrl) {
    const links = [
      f.preferencesUrl ? `<a href="${escapeHtml(f.preferencesUrl)}" style="color:${T.small};text-decoration:underline;">Email preferences</a>` : "",
      f.unsubscribeUrl ? `<a href="${escapeHtml(f.unsubscribeUrl)}" style="color:${T.small};text-decoration:underline;">Unsubscribe</a>` : "",
    ].filter(Boolean);
    parts.push(`<p style="${s}">${links.join(" &nbsp;&middot;&nbsp; ")}</p>`);
  }
  const addr = mailingAddress();
  if (addr) parts.push(`<p style="${s}">ShootPortal &middot; ${escapeHtml(addr)}</p>`);
  return parts.join("\n");
}

function footerText(f: FooterInput): string {
  const lines = [f.reason];
  if (f.accountNote) lines.push(f.accountNote);
  if (f.preferencesUrl) lines.push(`Email preferences: ${f.preferencesUrl}`);
  if (f.unsubscribeUrl) lines.push(`Unsubscribe: ${f.unsubscribeUrl}`);
  const addr = mailingAddress();
  if (addr) lines.push(`ShootPortal, ${addr}`);
  return lines.join("\n");
}

// ── Shells ───────────────────────────────────────────────────────────────────

export type DesignedShellInput = {
  title: string;
  preheader: string;
  eyebrow?: string | null;
  headline?: string | null;
  /** Already-safe HTML for the card body (paragraphs, blocks, buttons). */
  contentHtml: string;
  /** Founder sign-off with photo under the content. */
  signoff?: boolean;
  psHtml?: string;
  footer: FooterInput;
};

/** The designed product email: slim white header, white card, grey footer. */
export function renderDesignedShell(input: DesignedShellInput): string {
  const eyebrow = input.eyebrow
    ? `<p style="margin:0 0 10px 0;font-family:${T.font};font-size:12px;line-height:16px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${T.accent};">${escapeHtml(input.eyebrow)}</p>`
    : "";
  const headline = input.headline
    ? `<h1 class="sp-headline" style="margin:0 0 20px 0;font-family:${T.font};font-size:26px;line-height:32px;font-weight:700;color:${T.heading};">${escapeHtml(input.headline)}</h1>`
    : "";
  return `${headHtml(input.title)}
<body id="body" style="margin:0;padding:0;background:${T.page};">
${preheaderHtml(input.preheader)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${T.page}" style="background:${T.page};">
<tr><td align="center" class="sp-gutter" style="padding:16px 16px 32px 16px;">
<table role="presentation" class="sp-outer" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">
<tr><td style="padding:0 4px;height:56px;" height="56" valign="middle">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="middle" style="padding:0 10px 0 0;"><img src="${escapeHtml(iconUrl())}" width="28" height="28" alt="" style="display:block;width:28px;height:28px;border-radius:7px;"></td>
<td valign="middle" style="font-family:${T.font};font-size:17px;line-height:20px;font-weight:700;color:${T.heading};letter-spacing:-0.01em;">ShootPortal</td>
</tr></table>
</td></tr>
<tr><td class="sp-card" bgcolor="${T.card}" style="background:${T.card};border:1px solid ${T.border};border-radius:16px;padding:40px;">
${eyebrow}${headline}${input.contentHtml}
${input.signoff ? signoffHtml(false) : ""}${input.psHtml ?? ""}
</td></tr>
<tr><td style="padding:24px 8px 0 8px;">
${footerHtml(input.footer, "center")}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

/** The founder letter: plain left-aligned text on white, like a personal message. */
function renderLetterShell(input: { title: string; preheader: string; contentHtml: string; psHtml?: string; footer: FooterInput }): string {
  return `${headHtml(input.title)}
<body id="body" style="margin:0;padding:0;background:#FFFFFF;">
${preheaderHtml(input.preheader)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="background:#FFFFFF;">
<tr><td align="left" class="sp-gutter" style="padding:24px 20px 32px 20px;">
<table role="presentation" class="sp-outer" width="560" cellpadding="0" cellspacing="0" border="0" style="width:560px;max-width:560px;">
<tr><td style="font-family:${T.font};">
${input.contentHtml}
${signoffHtml(true)}${input.psHtml ?? ""}
</td></tr>
<tr><td style="padding:32px 0 0 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ${T.border};padding:16px 0 0 0;">
${footerHtml(input.footer, "left")}
</td></tr></table>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

// ── Blocks ───────────────────────────────────────────────────────────────────

const CELL_NUM = `font-family:${T.font};font-size:24px;line-height:30px;font-weight:700;color:${T.heading};`;
const CELL_LABEL = `font-family:${T.font};font-size:12px;line-height:16px;color:${T.small};`;
const BOX = `border:1px solid ${T.border};border-radius:12px;`;

function statCells(items: { value: string; label: string }[]): string {
  const width = Math.floor(100 / items.length);
  const cells = items
    .map(
      (i) =>
        `<td width="${width}%" valign="top" style="padding:14px 8px;text-align:center;${BOX}"><div style="${CELL_NUM}">${escapeHtml(i.value)}</div><div style="${CELL_LABEL}">${escapeHtml(i.label)}</div></td>`
    )
    .join(`<td width="8" style="width:8px;font-size:0;line-height:0;">&nbsp;</td>`);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;"><tr>${cells}</tr></table>`;
}

type OfferPrice = { now: string; per: string; was?: string };

function offerPriceText(price?: OfferPrice): string {
  return price ? `${price.now}${price.per}${price.was ? ` (normally ${price.was})` : ""}` : "";
}

/** Offer card: label, a big price with the old price struck through, detail lines and a small note. */
function offerCard(title: string, lines: string[], note: string, price?: OfferPrice): string {
  const priceHtml = price
    ? `<p style="margin:0 0 8px 0;font-family:${T.font};font-size:15px;line-height:22px;color:${T.body};"><span style="font-size:34px;line-height:40px;font-weight:700;color:${T.accent};letter-spacing:-0.02em;">${escapeHtml(price.now)}</span><span style="font-size:15px;font-weight:600;color:${T.heading};">${escapeHtml(price.per)}</span>${
        price.was ? ` &nbsp;<span style="font-size:15px;color:${T.small};text-decoration:line-through;">${escapeHtml(price.was)}</span>` : ""
      }</p>`
    : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;">
<tr><td bgcolor="${T.offerFill}" style="background:${T.offerFill};border:1.5px dashed ${T.offerBorder};border-radius:12px;padding:20px;">
<p style="margin:0 0 6px 0;font-family:${T.font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${T.accent};">${escapeHtml(title)}</p>
${priceHtml}
${lines.map((l) => `<p style="margin:0 0 6px 0;font-family:${T.font};font-size:15px;line-height:22px;color:${T.body};">${escapeHtml(l)}</p>`).join("")}
<p style="margin:8px 0 0 0;font-family:${T.font};font-size:13px;line-height:18px;color:${T.small};">${escapeHtml(note)}</p>
</td></tr></table>`;
}

function outlineButtons(items: { label: string; href: string }[]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;">${items
    .map(
      (i) =>
        `<tr><td style="padding:0 0 8px 0;"><a href="${escapeHtml(i.href)}" style="display:block;${BOX}border-color:#C7D2FE;padding:12px 16px;font-family:${T.font};font-size:15px;line-height:20px;font-weight:600;color:${T.accent};text-decoration:none;">${escapeHtml(i.label)}</a></td></tr>`
    )
    .join("")}</table>`;
}

type BlockOut = { html: string; text: string };

function pct(cur: number, prev: number): string {
  if (!prev) return cur ? "new" : "";
  const d = Math.round(((cur - prev) / prev) * 100);
  return d === 0 ? "same" : `${d > 0 ? "+" : ""}${d}%`;
}

export function renderBlock(block: EmailBlock, ctx: LifecycleContext, link: LinkResolver): BlockOut {
  const v = ctx.vars;
  const meta = ctx.meta;
  switch (block) {
    case "stats": {
      // A row of zeros reads as "you did nothing". Show it only when there's something to show.
      if (!ctx.stats.projects && !ctx.stats.deliveries && !ctx.stats.clients && !ctx.stats.bookingRequests) return { html: "", text: "" };
      const items = [
        { value: String(ctx.stats.projects), label: "Projects" },
        { value: String(ctx.stats.deliveries), label: "Deliveries" },
        { value: String(ctx.stats.clients), label: "Clients" },
        { value: String(ctx.stats.bookingRequests), label: "Booking requests" },
      ];
      return { html: statCells(items), text: items.map((i) => `${i.label}: ${i.value}`).join("\n") };
    }
    case "setup": {
      const steps = [
        { label: "Branding", done: ctx.setup.branding },
        { label: "First project", done: ctx.setup.project },
        { label: "First delivery", done: ctx.setup.delivery },
        { label: "Booking page", done: ctx.setup.booking },
        { label: "Payments", done: ctx.setup.payments },
      ];
      const done = steps.filter((s) => s.done).length;
      const bar = steps
        .map((s) => `<td width="20%" style="padding:0 2px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="6" bgcolor="${s.done ? T.success : T.border}" style="height:6px;line-height:6px;font-size:0;border-radius:3px;background:${s.done ? T.success : T.border};">&nbsp;</td></tr></table></td>`)
        .join("");
      const list = steps
        .map(
          (s) =>
            `<tr><td width="24" valign="top" style="padding:4px 0;font-family:${T.font};font-size:15px;line-height:20px;font-weight:700;color:${s.done ? T.success : "#C4C8D4"};">${s.done ? "&#10003;" : "&#9675;"}</td><td style="padding:4px 0;font-family:${T.font};font-size:15px;line-height:20px;color:${s.done ? T.small : T.heading};">${escapeHtml(s.label)}</td></tr>`
        )
        .join("");
      const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;"><tr><td style="${BOX}padding:16px 18px;">
<p style="margin:0 0 10px 0;font-family:${T.font};font-size:13px;line-height:18px;font-weight:600;color:${T.small};">Your setup: ${done} of 5 done</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px 0;"><tr>${bar}</tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${list}</table>
</td></tr></table>`;
      const text = [`Your setup: ${done} of 5 done`, ...steps.map((s) => `[${s.done ? "x" : " "}] ${s.label}`)].join("\n");
      return { html, text };
    }
    case "offerIntro": {
      if (meta?.partnerReferred) {
        const lines = ["Your partner discount is applied automatically when you subscribe."];
        const note = v.trialEndDate ? `Subscribe before ${v.trialEndDate} to keep everything live.` : "Subscribe anytime from Billing.";
        return { html: offerCard("Your partner discount is ready", lines, note), text: ["Your partner discount is ready", ...lines, note].join("\n") };
      }
      const title = "Trial price";
      const price: OfferPrice = { now: v.introPrice || fb(ctx).introMonthly, per: "/mo for 3 months", was: v.price || fb(ctx).monthly };
      const lines = [
        `Then ${v.price}/mo. Everything included, cancel anytime.`,
        `Or go annual: ${v.introAnnualPrice} for your first year (normally ${v.priceAnnual}).`,
        ...lockInLine(ctx),
      ];
      const note = `${v.trialEndDate ? `Ends with your trial on ${v.trialEndDate}. ` : ""}Applied automatically at checkout.`;
      return { html: offerCard(title, lines, note, price), text: [title, offerPriceText(price), ...lines, note].join("\n") };
    }
    case "offerComeback": {
      const title = "Comeback offer";
      const price: OfferPrice = { now: v.comebackPrice || fb(ctx).comebackFirstMonth, per: " for your first month", was: v.price || fb(ctx).monthly };
      const lines = [
        `Then ${v.price}/mo. Your login, branding and settings are still here, and anything not yet deleted comes back as you left it.`,
        ...lockInLine(ctx),
      ];
      const note = "Monthly plan. Applied automatically at checkout. Cancel anytime.";
      return { html: offerCard(title, lines, note, price), text: [title, offerPriceText(price), ...lines, note].join("\n") };
    }
    case "offerAnnual": {
      const title = "Annual plan";
      const price: OfferPrice = { now: v.priceAnnual || fb(ctx).annual, per: "/year", was: v.priceYearOfMonthly || fb(ctx).yearOfMonthly };
      const lines = [`That's ${v.priceAnnualMonthly} a month instead of ${v.price}, so you save ${v.annualSavings} a year.`, "Same plan, same features, one bill a year."];
      const note = "Switch from Billing whenever you like. Same account, nothing to set up again.";
      return { html: offerCard(title, lines, note, price), text: [title, offerPriceText(price), ...lines, note].join("\n") };
    }
    case "reasons": {
      const items = [
        { label: "The price", href: link("reason:price") },
        { label: "I didn't have time", href: link("reason:time") },
        { label: "It's missing something I need", href: link("reason:feature") },
        { label: "I went with something else", href: link("reason:switch") },
      ];
      return { html: outlineButtons(items), text: items.map((i) => `${i.label}: ${i.href}`).join("\n") };
    }
    case "nps": {
      const scores = Array.from({ length: 11 }, (_, i) => i);
      const cells = scores
        .map(
          (n) =>
            `<td width="9%" align="center" style="padding:0 2px;"><a href="${escapeHtml(link(`nps:${n}` as LifecycleLinkKey))}" style="display:block;${BOX}padding:9px 0;font-family:${T.font};font-size:15px;line-height:18px;font-weight:600;color:${T.accent};text-decoration:none;text-align:center;">${n}</a></td>`
        )
        .join("");
      const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 6px 0;border-collapse:separate;"><tr>${cells}</tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;"><tr><td style="${CELL_LABEL}">Not likely</td><td align="right" style="${CELL_LABEL}text-align:right;">Very likely</td></tr></table>`;
      const text = ["How likely are you to recommend ShootPortal? (0 = not likely, 10 = very likely)", ...scores.map((n) => `${n}: ${link(`nps:${n}` as LifecycleLinkKey)}`)].join("\n");
      return { html, text };
    }
    case "milestone": {
      const n = v.milestone || String(ctx.stats.deliveries);
      const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;"><tr><td align="center" bgcolor="${T.offerFill}" style="background:${T.offerFill};border-radius:16px;padding:28px 16px;">
<div style="font-family:${T.font};font-size:56px;line-height:60px;font-weight:700;color:${T.accent};">${escapeHtml(n)}</div>
<div style="margin-top:6px;font-family:${T.font};font-size:15px;line-height:20px;font-weight:600;color:${T.heading};">deliveries with ShootPortal</div>
<div style="margin-top:4px;font-family:${T.font};font-size:13px;line-height:18px;color:${T.success};">&#10003; ${escapeHtml(v.photoCount || "0")} photos delivered</div>
</td></tr></table>`;
      return { html, text: `${n} deliveries with ShootPortal (${v.photoCount || "0"} photos delivered)` };
    }
    case "report": {
      const r = meta?.report;
      const rowsData = r
        ? [
            { label: "Deliveries", cur: String(r.current.deliveries), chg: pct(r.current.deliveries, r.previous.deliveries) },
            { label: "New clients", cur: String(r.current.newClients), chg: pct(r.current.newClients, r.previous.newClients) },
            { label: "Payments collected", cur: formatMoney(r.current.paymentsCollectedCents) || "$0", chg: pct(r.current.paymentsCollectedCents, r.previous.paymentsCollectedCents) },
            { label: "Booking requests", cur: String(r.current.bookingRequests), chg: pct(r.current.bookingRequests, r.previous.bookingRequests) },
            { label: "New projects", cur: String(r.current.projects), chg: pct(r.current.projects, r.previous.projects) },
          ]
        : [
            { label: "Deliveries", cur: String(ctx.stats.deliveries), chg: "" },
            { label: "Clients", cur: String(ctx.stats.clients), chg: "" },
            { label: "Payments collected", cur: v.paymentsCollected || "$0", chg: "" },
            { label: "Booking requests", cur: String(ctx.stats.bookingRequests), chg: "" },
            { label: "Projects", cur: String(ctx.stats.projects), chg: "" },
          ];
      const heading = r ? r.current.label : "So far";
      const head = `<tr><td style="padding:10px 14px;${CELL_LABEL}font-weight:600;border-bottom:1px solid ${T.border};">${escapeHtml(heading)}</td><td align="right" style="padding:10px 14px;${CELL_LABEL}font-weight:600;border-bottom:1px solid ${T.border};text-align:right;">${r ? "vs month before" : ""}</td></tr>`;
      const body = rowsData
        .map(
          (x, i) =>
            `<tr><td style="padding:10px 14px;font-family:${T.font};font-size:15px;line-height:20px;color:${T.body};${i < rowsData.length - 1 ? `border-bottom:1px solid ${T.border};` : ""}">${escapeHtml(x.label)}</td><td align="right" style="padding:10px 14px;font-family:${T.font};font-size:15px;line-height:20px;text-align:right;${i < rowsData.length - 1 ? `border-bottom:1px solid ${T.border};` : ""}"><strong style="color:${T.heading};">${escapeHtml(x.cur)}</strong>${x.chg ? ` <span style="font-size:12px;color:${x.chg.startsWith("-") ? T.small : T.success};">${escapeHtml(x.chg)}</span>` : ""}</td></tr>`
        )
        .join("");
      const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;${BOX}">${head}${body}</table>`;
      const text = [heading, ...rowsData.map((x) => `${x.label}: ${x.cur}${x.chg ? ` (${x.chg})` : ""}`)].join("\n");
      return { html, text };
    }
    case "yearReview": {
      const items = [
        { value: String(ctx.stats.deliveries), label: "Deliveries" },
        { value: String(ctx.stats.clients), label: "Clients" },
        { value: v.paymentsCollected || "$0", label: "Collected" },
      ];
      return { html: statCells(items), text: ["Your year in numbers", ...items.map((i) => `${i.label}: ${i.value}`)].join("\n") };
    }
    case "featureCards": {
      const f = meta?.features ?? { delivery: ctx.setup.delivery, branding: ctx.setup.branding, booking: ctx.setup.booking, payments: ctx.setup.payments, website: false, team: false };
      const tools: { name: string; why: string; on: boolean; link: LifecycleLinkKey }[] = [
        { name: "Delivery", why: "Branded galleries your clients open in one tap", on: f.delivery, link: "newProject" },
        { name: "Branding", why: "Your logo and colors on everything a client sees", on: f.branding, link: "branding" },
        { name: "Booking", why: "Clients book and get a price without the back-and-forth", on: f.booking, link: "bookingPage" },
        { name: "Payments", why: "Clients pay, then the downloads unlock", on: f.payments, link: "payments" },
        { name: "Website", why: "Your site, town pages and service-area map", on: f.website, link: "website" },
        { name: "Team", why: "Assign shoots and track team pay", on: f.team, link: "team" },
      ];
      const rowsHtml = tools
        .map(
          (t, i) =>
            `<tr><td style="padding:12px 14px;${i < tools.length - 1 ? `border-bottom:1px solid ${T.border};` : ""}"><div style="font-family:${T.font};font-size:15px;line-height:20px;font-weight:600;color:${T.heading};">${escapeHtml(t.name)}</div><div style="font-family:${T.font};font-size:13px;line-height:18px;color:${T.small};">${escapeHtml(t.why)}</div></td><td align="right" valign="middle" style="padding:12px 14px;white-space:nowrap;${i < tools.length - 1 ? `border-bottom:1px solid ${T.border};` : ""}">${
              t.on
                ? `<span style="font-family:${T.font};font-size:13px;font-weight:600;color:${T.success};">&#10003; In use</span>`
                : `<a href="${escapeHtml(link(t.link))}" style="font-family:${T.font};font-size:13px;font-weight:600;color:${T.accent};text-decoration:underline;">Set it up</a>`
            }</td></tr>`
        )
        .join("");
      const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;${BOX}">${rowsHtml}</table>`;
      const text = tools.map((t) => `${t.on ? "[x]" : "[ ]"} ${t.name}: ${t.why}${t.on ? "" : ` (${link(t.link)})`}`).join("\n");
      return { html, text };
    }
    case "partnerStats": {
      const p = meta?.partner;
      const items = [
        { value: v.clicks || String(p?.clicks ?? 0), label: "Clicks" },
        { value: v.trials || String(p?.trials ?? 0), label: "Trials" },
        { value: String(p?.paying ?? 0), label: "Paying" },
        { value: v.earned || "$0", label: "Earned" },
      ];
      return { html: statCells(items), text: items.map((i) => `${i.label}: ${i.value}`).join("\n") };
    }
    case "offerBest": {
      // Used next to the priceLockIn card, which already says it: no lock-in line in the offer card.
      const quiet: LifecycleContext = { ...ctx };
      WITHOUT_LOCK_IN_LINE.add(quiet);
      return renderBlock(onLiveTrial(ctx) ? "offerIntro" : "offerComeback", quiet, link);
    }
    case "priceLockIn":
      return priceLockInBlock(ctx);
    case "deletionNotice":
      return deletionNoticeBlock(ctx, link);
    default:
      return { html: "", text: "" };
  }
}

/** Fallback figures from the context's price schedule, for a context missing its price variables. */
function fb(ctx: LifecycleContext) {
  return priceFigures(listPricesAt(new Date(), ctx.priceSchedule ?? DEFAULT_PRICE_SCHEDULE));
}

function onLiveTrial(ctx: LifecycleContext): boolean {
  return ctx.flags.on_trial ?? ctx.meta?.subscriptionStatus === "trialing";
}

/** While the old price can still be locked in, intro and comeback cards say so. Only for people who aren't paying. */
const WITHOUT_LOCK_IN_LINE = new WeakSet<LifecycleContext>();

function lockInLine(ctx: LifecycleContext): string[] {
  if (!isLockInWindow(new Date(), ctx.priceSchedule) || ctx.meta?.isPaying || WITHOUT_LOCK_IN_LINE.has(ctx)) return [];
  const v = ctx.vars;
  return [`Subscribe before ${v.priceChangeDate} and keep ${v.lockInPrice}/mo for as long as you stay subscribed. After that, new subscribers pay ${v.newPrice}/mo.`];
}

/**
 * "Lock in" card for the price-change campaign: two columns, the price you keep if you subscribe
 * before the change, and what new subscribers pay after it.
 */
function priceLockInBlock(ctx: LifecycleContext): BlockOut {
  const v = ctx.vars;
  const cell = `font-family:${T.font};`;
  const col = (label: string, priceText: string, sub: string, highlight: boolean) =>
    `<td width="50%" valign="top" style="padding:18px 16px;${highlight ? `background:${T.offerFill};border:2px solid ${T.accent};` : `background:#FFFFFF;border:1px solid ${T.border};`}border-radius:12px;">
<p style="margin:0 0 6px 0;${cell}font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${highlight ? T.accent : T.small};">${escapeHtml(label)}</p>
<p style="margin:0 0 4px 0;${cell}font-size:30px;line-height:36px;font-weight:700;color:${highlight ? T.heading : T.small};">${escapeHtml(priceText)}<span style="font-size:15px;font-weight:600;">/mo</span></p>
<p style="margin:0;${cell}font-size:13px;line-height:19px;color:${T.body};">${escapeHtml(sub)}</p>
</td>`;
  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;"><tr>
${col(`Before ${v.priceChangeDate}`, v.lockInPrice, `Locked in for as long as you stay subscribed (or ${priceFigures(ctx.priceSchedule.before).annual}/year).`, true)}
<td width="10" style="width:10px;font-size:0;line-height:0;">&nbsp;</td>
${col(`From ${v.priceChangeDate}`, v.newPrice, `What new subscribers pay (or ${v.newPriceAnnual}/year).`, false)}
</tr></table>`;
  const text = [
    `Before ${v.priceChangeDate}: ${v.lockInPrice}/mo, locked in for as long as you stay subscribed (or ${priceFigures(ctx.priceSchedule.before).annual}/year).`,
    `From ${v.priceChangeDate}: ${v.newPrice}/mo for new subscribers (or ${v.newPriceAnnual}/year).`,
  ].join("\n");
  return { html, text };
}

const DANGER = { border: "#F87171", fill: "#FEF2F2", heading: "#991B1B", text: "#7F1D1D" } as const;

/**
 * Data retention card (sequence H): a calm red-bordered box with the deletion date, the days
 * left, what gets deleted and the two ways to keep it. Billing-stream mail, so no unsubscribe.
 */
function deletionNoticeBlock(ctx: LifecycleContext, link: LinkResolver): BlockOut {
  const v = ctx.vars;
  const date = v.deletionDate || VARIABLE_FALLBACKS.deletionDate || "";
  const days = v.daysUntilDeletion;
  const daysLine = days ? (days === "0" ? "Scheduled for today" : days === "1" ? "1 day left" : `${days} days left`) : "";
  const n = (s: string, fallback: number) => Number((s || String(fallback)).replace(/,/g, "")) || 0;
  const counted = (count: number, shown: string, one: string, many: string) => `${shown || count} ${count === 1 ? one : many}`;
  const projects = n(v.projectCount, ctx.stats.projects);
  const photos = n(v.photoCount, ctx.stats.photos);
  const clients = n(v.clientCount, ctx.stats.clients);
  const items = [
    ...(projects ? [counted(projects, v.projectCount, "project", "projects")] : []),
    ...(photos ? [`${counted(photos, v.photoCount, "photo", "photos")}, plus videos and other uploads`] : []),
    ...(clients ? [`${counted(clients, v.clientCount, "client", "clients")} and their details`] : []),
    ...(v.storageSize && photos ? [`About ${v.storageSize} of storage`] : []),
  ];
  if (!items.length) items.push("Any client details, projects and uploads in your account");
  const canReopen = ctx.flags.can_reopen ?? (ctx.meta?.retention?.reason === "trial_expired" && !ctx.flags.trial_reopened);
  const ways: { label: string; note: string; href: string }[] = [
    { label: "Subscribe", note: "Everything stays exactly as it is.", href: link("checkoutComeback") },
    ...(canReopen ? [{ label: "Reopen free for 7 days", note: "Once, to download what you want to keep.", href: link("reopen") }] : []),
  ];
  const cell = `font-family:${T.font};`;
  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;border-collapse:separate;">
<tr><td bgcolor="${DANGER.fill}" style="background:${DANGER.fill};border:2px solid ${DANGER.border};border-radius:12px;padding:20px;">
<p style="margin:0 0 4px 0;${cell}font-size:13px;line-height:18px;font-weight:600;color:${DANGER.text};">Scheduled deletion</p>
<p style="margin:0 0 2px 0;${cell}font-size:22px;line-height:28px;font-weight:700;color:${DANGER.heading};">${escapeHtml(date)}</p>
${daysLine ? `<p style="margin:0 0 14px 0;${cell}font-size:14px;line-height:20px;font-weight:600;color:${DANGER.text};">${escapeHtml(daysLine)}</p>` : `<div style="height:12px;line-height:12px;font-size:0;">&nbsp;</div>`}
<p style="margin:0 0 6px 0;${cell}font-size:14px;line-height:20px;font-weight:600;color:${T.heading};">What gets deleted</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px 0;">${items
    .map(
      (i) =>
        `<tr><td width="18" valign="top" style="padding:0 0 4px 0;${cell}font-size:14px;line-height:20px;color:${DANGER.text};">&#8226;</td><td style="padding:0 0 4px 0;${cell}font-size:14px;line-height:20px;color:${T.body};">${escapeHtml(i)}</td></tr>`
    )
    .join("")}</table>
<p style="margin:0 0 6px 0;${cell}font-size:14px;line-height:20px;font-weight:600;color:${T.heading};">How to keep it</p>
${ways
  .map(
    (w) =>
      `<p style="margin:0 0 6px 0;${cell}font-size:14px;line-height:20px;color:${T.body};"><a href="${escapeHtml(w.href)}" style="color:${T.accent};font-weight:600;text-decoration:underline;">${escapeHtml(w.label)}</a>: ${escapeHtml(w.note)}</p>`
  )
  .join("")}
<p style="margin:8px 0 0 0;${cell}font-size:12px;line-height:18px;color:${T.small};">Your login, business name and branding stay either way. Deleted data can't be recovered.</p>
</td></tr></table>`;
  const text = [
    `Scheduled deletion: ${date}${daysLine ? ` (${daysLine.toLowerCase()})` : ""}`,
    "What gets deleted:",
    ...items.map((i) => `- ${i}`),
    "How to keep it:",
    ...ways.map((w) => `- ${w.label}: ${w.note} ${w.href}`),
    "Your login, business name and branding stay either way. Deleted data can't be recovered.",
  ].join("\n");
  return { html, text };
}

// ── Lifecycle email ──────────────────────────────────────────────────────────

export type RenderedLifecycleEmail = { subject: string; preheader: string; html: string; text: string };

function footerFor(step: EmailStep, ctx: LifecycleContext, footer?: { preferences: string; unsubscribe: string } | null): FooterInput {
  if (ctx.meta?.founderAlert) {
    return { reason: "An internal alert from ShootPortal Automations. Switch it off any time in /platform/automations, under Alerts to you." };
  }
  const who =
    ctx.audience === "partner"
      ? "You're getting this because you're a ShootPortal partner."
      : `You're getting this because ${ctx.vars.businessName ? ctx.vars.businessName : "your studio"} has a ShootPortal account.`;
  if (step.stream === "billing") {
    const about = step.code.startsWith("H") ? "about the data stored in your account" : "about your billing";
    return { reason: who, accountNote: `This is an account notice ${about}, so it's sent even if you've turned off tips and offers.` };
  }
  return { reason: who, preferencesUrl: footer?.preferences ?? null, unsubscribeUrl: footer?.unsubscribe ?? null };
}

export function renderLifecycleEmail(input: {
  step: EmailStep;
  content: EmailContent;
  ctx: LifecycleContext;
  link: (key: LifecycleLinkKey) => string;
  /** Preferences + unsubscribe URLs for the footer (marketing). Omitted: derived from `link`. */
  footer?: { preferences: string; unsubscribe: string } | null;
}): RenderedLifecycleEmail {
  const { step, content, ctx, link } = input;
  const vars = ctx.vars as Record<string, string>;
  const subject = line(content.subject, vars);
  const preheader = line(content.preheader, vars);
  const footerLinks = input.footer ?? (step.stream === "marketing" ? { preferences: `${site()}/email-preferences`, unsubscribe: link("stopEmails") } : null);
  const footer = footerFor(step, ctx, footerLinks);

  const bodyHtml = markdownToHtml(content.body, vars, link);
  const bodyText = markdownToText(content.body, vars, link);
  const blocks = (content.blocks ?? []).map((b) => renderBlock(b, ctx, link));
  const blocksHtml = blocks.map((b) => b.html).join("\n");
  const blocksText = blocks.map((b) => b.text).filter(Boolean).join("\n\n");
  const ps = content.ps ? psHtml(content.ps, vars, link) : "";
  const psText = content.ps ? `P.S. ${tidy(inlineText(content.ps, vars, link))}` : "";

  const ctaLabel = content.cta ? line(content.cta.label, vars) : "";
  const ctaHref = content.cta ? link(content.cta.link) : "";
  const secLabel = content.secondary ? line(content.secondary.label, vars) : "";
  const secHref = content.secondary ? link(content.secondary.link) : "";

  let html: string;
  const textParts: string[] = [];

  if (step.template === "letter") {
    const ctaPara = content.cta
      ? `<p style="${P_STYLE}"><a href="${escapeHtml(ctaHref)}" style="color:${T.accent};text-decoration:underline;font-weight:600;">${escapeHtml(ctaLabel)}</a>&nbsp;<span style="color:${T.accent};font-weight:600;">&rarr;</span></p>`
      : "";
    const secPara = content.secondary
      ? `<p style="${P_STYLE}"><a href="${escapeHtml(secHref)}" style="color:${T.accent};text-decoration:underline;">${escapeHtml(secLabel)}</a></p>`
      : "";
    html = renderLetterShell({
      title: subject,
      preheader,
      contentHtml: `${bodyHtml}\n${blocksHtml}\n${ctaPara}${secPara}`,
      psHtml: ps,
      footer,
    });
    textParts.push(bodyText);
    if (blocksText) textParts.push(blocksText);
    if (content.cta) textParts.push(`${ctaLabel}: ${ctaHref}`);
    if (content.secondary) textParts.push(`${secLabel}: ${secHref}`);
    textParts.push("Jackson\nFounder, ShootPortal\nDrone and real estate photographer on the Gulf Coast");
  } else {
    const cta = content.cta ? buttonHtml(ctaLabel, ctaHref) : "";
    const sec = content.secondary ? smallLinkHtml(secLabel, secHref) : "";
    html = renderDesignedShell({
      title: subject,
      preheader,
      eyebrow: content.eyebrow ? line(content.eyebrow, vars) : null,
      headline: content.headline ? line(content.headline, vars) : null,
      contentHtml: `${bodyHtml}\n${blocksHtml}\n${cta}${sec}`,
      signoff: !ctx.meta?.founderAlert,
      psHtml: ps,
      footer,
    });
    if (content.headline) textParts.push(line(content.headline, vars));
    textParts.push(bodyText);
    if (blocksText) textParts.push(blocksText);
    if (content.cta) textParts.push(`${ctaLabel}: ${ctaHref}`);
    if (content.secondary) textParts.push(`${secLabel}: ${secHref}`);
    if (!ctx.meta?.founderAlert) textParts.push("Jackson\nFounder, ShootPortal");
  }
  if (psText) textParts.push(psText);
  textParts.push(`--\n${footerText(footer)}`);

  return { subject, preheader, html, text: textParts.filter(Boolean).join("\n\n") };
}

// ── Plain platform notices (src/lib/platform-email.ts) ──────────────────────

function linkify(escaped: string): string {
  return escaped.replace(/https?:\/\/(?:(?!&quot;|&lt;|&gt;|&#39;)[^\s<])+/g, (match) => {
    const trailing = /[.,;:!?)]+$/.exec(match)?.[0] ?? "";
    const url = trailing ? match.slice(0, -trailing.length) : match;
    return `<a href="${url}" style="color:${T.accent};text-decoration:underline;word-break:break-all;">${url}</a>${trailing}`;
  });
}

/**
 * The designed shell for existing platform notices (trial, billing, partner, sign-in mail): plain
 * text body, optional button, small secondary note. No founder sign-off and no marketing links.
 */
/** A quoted message shown above the body, e.g. what the user wrote before our reply. */
export type PlatformNoticeQuote = { label: string; text: string };

const REPLY_P_STYLE = `margin:0 0 16px 0;font-family:${T.font};font-size:17px;line-height:27px;color:${T.heading};`;

function quoteHtml(q: PlatformNoticeQuote): string {
  const text = linkify(escapeHtml(q.text.trim())).replace(/\n/g, "<br>");
  return `<p style="margin:0 0 6px 0;font-family:${T.font};font-size:13px;line-height:18px;font-weight:600;color:${T.small};">${escapeHtml(q.label)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px 0;"><tr><td style="border-left:3px solid ${T.border};padding:2px 0 2px 12px;font-family:${T.font};font-size:13px;line-height:20px;color:${T.small};">${text}</td></tr></table>`;
}

export function renderPlatformNoticeHtml(input: {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryInfo?: string;
  preheader?: string;
  footerReason?: string;
  /** Shown first, in small print, above the body. */
  quote?: PlatformNoticeQuote;
  /** Small label right above the body (e.g. "ShootPortal reply:"); also sets the body a touch larger. */
  bodyLabel?: string;
}): string {
  const pStyle = input.bodyLabel ? REPLY_P_STYLE : P_STYLE;
  const paragraphs = input.body
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="${pStyle}">${linkify(escapeHtml(p)).replace(/\n/g, "<br>")}</p>`)
    .join("\n");
  const quote = input.quote?.text.trim() ? quoteHtml(input.quote) : "";
  const bodyLabel = input.bodyLabel
    ? `<p style="margin:0 0 8px 0;font-family:${T.font};font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${T.accent};">${escapeHtml(input.bodyLabel)}</p>`
    : "";
  const cta = input.ctaLabel && input.ctaUrl ? buttonHtml(input.ctaLabel, input.ctaUrl) : "";
  const secondary = input.secondaryInfo
    ? `<p style="margin:20px 0 0 0;font-family:${T.font};font-size:13px;line-height:20px;color:${T.small};">${linkify(escapeHtml(input.secondaryInfo)).replace(/\n/g, "<br>")}</p>`
    : "";
  const firstLine = input.body.split("\n").find((l) => l.trim())?.trim() ?? "";
  return renderDesignedShell({
    title: input.title,
    preheader: input.preheader ?? (firstLine.length > 90 ? `${firstLine.slice(0, 87).trimEnd()}...` : firstLine),
    headline: input.title,
    contentHtml: `${quote}${bodyLabel}${paragraphs}\n${cta}${secondary}`,
    signoff: false,
    footer: { reason: input.footerReason ?? "You received this email because you have a ShootPortal account." },
  });
}

export function renderPlatformNoticeText(input: {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryInfo?: string;
  footerReason?: string;
  quote?: PlatformNoticeQuote;
  bodyLabel?: string;
}): string {
  const parts = [input.title];
  if (input.quote?.text.trim()) {
    parts.push(`${input.quote.label}\n${input.quote.text.trim().split("\n").map((l) => `> ${l}`).join("\n")}`);
  }
  parts.push(input.bodyLabel ? `${input.bodyLabel}\n${input.body.trim()}` : input.body.trim());
  if (input.ctaLabel && input.ctaUrl) parts.push(`${input.ctaLabel}: ${input.ctaUrl}`);
  if (input.secondaryInfo) parts.push(input.secondaryInfo);
  parts.push(`--\n${footerText({ reason: input.footerReason ?? "You received this email because you have a ShootPortal account." })}`);
  return parts.join("\n\n");
}
