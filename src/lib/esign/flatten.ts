import { PDFDocument, StandardFonts, degrees, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { formatSignDate, type SignEvent, type SignField, type SignRequestRow, type SignValues } from "./shared";

/**
 * Stamping signed values into a PDF (pdf-lib only, no server imports, so it runs in scripts).
 * Field positions are fractions of the page as displayed; rotated pages are mapped back to
 * PDF space and drawn upright the way the signer saw them.
 */


type Box = { x0: number; y0: number; cw: number; ch: number; rot: 0 | 90 | 180 | 270 };

function pageBox(page: PDFPage): Box {
  const crop = page.getCropBox();
  const angle = ((Math.round(page.getRotation().angle / 90) * 90) % 360 + 360) % 360;
  return { x0: crop.x, y0: crop.y, cw: crop.width, ch: crop.height, rot: angle as Box["rot"] };
}

/** Displayed page size in points (rotation swaps width and height). */
function displaySize(box: Box): { W: number; H: number } {
  return box.rot === 90 || box.rot === 270 ? { W: box.ch, H: box.cw } : { W: box.cw, H: box.ch };
}

/** A point on the displayed page (points from top-left) → PDF user space. */
function toPdf(box: Box, dx: number, dy: number): { x: number; y: number } {
  const { W, H } = displaySize(box);
  const u = dx / W;
  const v = dy / H;
  switch (box.rot) {
    case 90:
      return { x: box.x0 + v * box.cw, y: box.y0 + u * box.ch };
    case 180:
      return { x: box.x0 + (1 - u) * box.cw, y: box.y0 + v * box.ch };
    case 270:
      return { x: box.x0 + (1 - v) * box.cw, y: box.y0 + (1 - u) * box.ch };
    default:
      return { x: box.x0 + u * box.cw, y: box.y0 + (1 - v) * box.ch };
  }
}

/** Drop characters the standard font can't encode (it throws on them). */
function safeText(font: PDFFont, text: string): string {
  const set = new Set(font.getCharacterSet());
  return [...text.replace(/[\r\n\t]+/g, " ")].filter((ch) => set.has(ch.codePointAt(0)!)).join("");
}

function fitFontSize(font: PDFFont, text: string, maxW: number, maxH: number): number {
  let size = Math.max(6, Math.min(14, maxH * 0.72));
  while (size > 5 && font.widthOfTextAtSize(text, size) > maxW) size -= 0.5;
  return size;
}

function dataUrlBytes(dataUrl: string): Uint8Array {
  return new Uint8Array(Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64"));
}

const INK = rgb(0.06, 0.09, 0.22);

/** Stamp every value onto its page. Date fields get the date their signer signed. */
export async function stampValues(
  pdf: PDFDocument,
  fields: SignField[],
  values: SignValues,
  dates: { owner: string | null; client: string | null }
): Promise<void> {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const pages = pdf.getPages();
  for (const field of fields) {
    const page = pages[field.page - 1];
    if (!page) continue;
    const box = pageBox(page);
    const { W, H } = displaySize(box);
    const bx = field.x * W;
    const by = field.y * H;
    const bw = field.w * W;
    const bh = field.h * H;
    const rotate = degrees(box.rot);
    const value = field.type === "date" ? dates[field.signer] : values[field.id];
    if (!value) continue;

    if (field.type === "signature" || field.type === "initials") {
      if (typeof value !== "string") continue;
      const image = await pdf.embedPng(dataUrlBytes(value));
      const scale = Math.min(bw / image.width, bh / image.height);
      const dw = image.width * scale;
      const dh = image.height * scale;
      const anchor = toPdf(box, bx + (bw - dw) / 2, by + (bh - dh) / 2 + dh);
      page.drawImage(image, { x: anchor.x, y: anchor.y, width: dw, height: dh, rotate });
      continue;
    }

    if (field.type === "checkbox") {
      if (value !== true) continue;
      const s = Math.min(bw, bh);
      const ox = bx + (bw - s) / 2;
      const oy = by + (bh - s) / 2;
      const p = (fx: number, fy: number) => toPdf(box, ox + fx * s, oy + fy * s);
      const thickness = Math.max(1, s * 0.12);
      page.drawLine({ start: p(0.18, 0.55), end: p(0.42, 0.8), thickness, color: INK });
      page.drawLine({ start: p(0.42, 0.8), end: p(0.84, 0.2), thickness, color: INK });
      continue;
    }

    const text = safeText(font, String(value));
    if (!text) continue;
    const size = fitFontSize(font, text, bw - 2, bh);
    const anchor = toPdf(box, bx + 1, by + bh / 2 + size * 0.35);
    page.drawText(text, { x: anchor.x, y: anchor.y, size, font, color: INK, rotate });
  }
}

const ACTION_LABEL: Record<SignEvent["action"], string> = {
  created: "Created",
  owner_signed: "Signed by sender",
  sent: "Sent for signature",
  resent: "Sent again",
  viewed: "Opened by signer",
  client_signed: "Signed by client",
  completed: "Completed",
  voided: "Cancelled",
};

function formatStamp(iso: string, timeZone: string): string {
  const d = new Date(iso);
  try {
    return d.toLocaleString("en-US", {
      timeZone,
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    });
  } catch {
    return d.toISOString();
  }
}

/** Final page: who signed, when, from where, and the original file's fingerprint. */
export async function appendCertificate(
  pdf: PDFDocument,
  row: SignRequestRow,
  info: { businessName: string; documentName: string; timeZone: string; values: SignValues }
): Promise<void> {
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page = pdf.addPage([612, 792]);
  const left = 54;
  let y = 738;
  const muted = rgb(0.4, 0.43, 0.5);
  const line = (text: string, opts: { size?: number; f?: PDFFont; color?: ReturnType<typeof rgb>; x?: number } = {}) => {
    const size = opts.size ?? 10;
    const f = opts.f ?? font;
    if (y < 60) {
      page = pdf.addPage([612, 792]);
      y = 738;
    }
    page.drawText(safeText(f, text).slice(0, 140), { x: opts.x ?? left, y, size, font: f, color: opts.color ?? INK });
    y -= size + 6;
  };

  line("Signature certificate", { size: 18, f: bold });
  y -= 4;
  line(`Document: ${info.documentName}`);
  line(`Sent by: ${info.businessName}`);
  line(`Request ID: ${row.id}`, { color: muted, size: 9 });
  line(`Original file SHA-256: ${row.source_sha256 ?? "unknown"}`, { color: muted, size: 9 });
  y -= 10;

  const signers: { role: string; name: string | null; email: string | null; at: string | null; ip: string | null }[] = [];
  const ownerEvent = [...row.events].reverse().find((e) => e.action === "owner_signed");
  const clientEvent = [...row.events].reverse().find((e) => e.action === "client_signed");
  if (row.fields.some((f) => f.signer === "owner")) {
    signers.push({ role: "Sender", name: row.owner_name, email: row.owner_email, at: row.owner_signed_at, ip: ownerEvent?.ip ?? null });
  }
  if (row.fields.some((f) => f.signer === "client")) {
    signers.push({ role: "Client", name: row.client_name, email: row.client_email, at: row.client_signed_at, ip: clientEvent?.ip ?? null });
  }

  for (const s of signers) {
    line(`${s.role}: ${s.name || "—"}`, { size: 12, f: bold });
    if (s.email) line(`Email: ${s.email}`);
    if (s.at) line(`Signed: ${formatStamp(s.at, info.timeZone)}`);
    if (s.ip) line(`IP address: ${s.ip}`);
    // Show the adopted signature beside the record.
    const sigField = row.fields.find((f) => f.signer === (s.role === "Sender" ? "owner" : "client") && f.type === "signature");
    const sig = sigField ? info.values[sigField.id] : null;
    if (typeof sig === "string") {
      const image = await pdf.embedPng(dataUrlBytes(sig));
      const scale = Math.min(180 / image.width, 44 / image.height);
      if (y < 110) {
        page = pdf.addPage([612, 792]);
        y = 738;
      }
      page.drawRectangle({ x: left, y: y - 50, width: 200, height: 54, borderColor: rgb(0.85, 0.87, 0.92), borderWidth: 1 });
      page.drawImage(image, { x: left + 10, y: y - 46, width: image.width * scale, height: image.height * scale });
      y -= 64;
    }
    y -= 8;
  }

  line("History", { size: 12, f: bold });
  for (const e of row.events) {
    const who = [e.name, e.email].filter(Boolean).join(", ");
    line(`${formatStamp(e.at, info.timeZone)}  ·  ${ACTION_LABEL[e.action] ?? e.action}${who ? `  ·  ${who}` : ""}${e.ip ? `  ·  IP ${e.ip}` : ""}`, {
      size: 9,
    });
  }
  y -= 10;
  line(
    "Each signer agreed to sign electronically. Signatures were applied by ShootPortal on behalf of the sender.",
    { size: 8, color: muted }
  );
}

export async function buildSignedPdf(
  source: Uint8Array,
  row: SignRequestRow,
  info: { businessName: string; documentName: string; timeZone: string }
): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(source, { ignoreEncryption: true });
  const dates = {
    owner: row.owner_signed_at ? formatSignDate(new Date(row.owner_signed_at), info.timeZone) : null,
    client: row.client_signed_at ? formatSignDate(new Date(row.client_signed_at), info.timeZone) : null,
  };
  await stampValues(pdf, row.fields, row.field_values, dates);
  await appendCertificate(pdf, row, { ...info, values: row.field_values });
  pdf.setModificationDate(new Date());
  return pdf.save();
}

