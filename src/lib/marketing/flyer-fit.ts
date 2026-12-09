/**
 * Flyer text fit (pure; no React or DOM).
 *
 * The single source of truth for how much text a flyer layout has room for. The flyer
 * templates (components/marketing/social/templates.tsx) lay out the page with these numbers,
 * and the editor uses getFlyerTextFit() to warn before text is cut off, so the warning and
 * the rendered flyer can never disagree.
 *
 * All sizes are in output pixels of the flyer canvas (US Letter at 300 dpi = 2550 × 3300);
 * `u` scales the design values when the canvas is rendered at another width.
 */
import { DEFAULT_FLYER, clampText, type FlyerConfig, type FlyerLayout } from "@/lib/marketing/model";
import type { ListingView } from "@/lib/marketing/view-model";

/** The subset of a flyer's render input that decides its layout. */
export type FlyerFitInput = {
  width: number;
  height: number;
  view: ListingView;
  flyer?: FlyerConfig;
  /** Supporting photos (only the count matters here). */
  supporting: readonly unknown[];
  /** QR code image; present = the footer band is shown. */
  qr?: string | null;
};

/** Width the flyer design values are drawn for. */
export const FLYER_DESIGN_WIDTH = 2550;

export function flyerUnit(input: Pick<FlyerFitInput, "width">): number {
  return input.width / FLYER_DESIGN_WIDTH;
}

function cfgOf(input: FlyerFitInput): FlyerConfig {
  return input.flyer ?? DEFAULT_FLYER;
}

/** Rough character budget for a text box (≈0.52 em per character). */
export function textBudget(width: number, height: number, fontSize: number, lineHeight = 1.5): number {
  const perLine = Math.floor(width / (fontSize * 0.52));
  const lines = Math.floor(height / (fontSize * lineHeight));
  return Math.max(0, perLine * lines - 6);
}

/** Length the fit check counts: whitespace collapsed, the same way clampText measures. */
export function flyerTextLength(text: string): number {
  return text.trim().replace(/\s+/g, " ").length;
}

/** The description flyers print: the short flyer description when set, else the full one. */
export function flyerDescriptionSource(view: ListingView): string {
  return view.property.flyerDescription?.trim() || view.property.description.trim();
}

/** Description shown on this flyer ("" when switched off or empty). */
export function flyerDescription(input: FlyerFitInput): string {
  return cfgOf(input).showDescription ? flyerDescriptionSource(input.view) : "";
}

/** Highlights shown on this flyer, in the order set in the editor. */
export function flyerHighlights(input: FlyerFitInput): string[] {
  return cfgOf(input).showHighlights ? input.view.property.highlights.map((h) => h.trim()).filter(Boolean) : [];
}

export function hasFlyerText(input: FlyerFitInput): boolean {
  return Boolean(flyerDescription(input) || flyerHighlights(input).length);
}

/** Footer band height in design units (multiply by `u`). */
export function flyerFooterHeight(input: FlyerFitInput): number {
  const cfg = cfgOf(input);
  const agent = input.view.showAgent && cfg.showAgent;
  if (agent || input.qr) return 400;
  return input.view.photographerCredit && input.view.businessName ? 130 : 0;
}

export type FlyerTextBox = { width: number; height: number; stacked: boolean };

// ---------------------------------------------------------------------------
// Layout geometry (one function per layout; the templates draw exactly these boxes)
// ---------------------------------------------------------------------------

export type GridGeometry = {
  u: number;
  pad: number;
  inner: number;
  gap: number;
  footH: number;
  photoCount: number;
  text: boolean;
  heroH: number;
  factsH: number;
  gridH: number;
  textBox: FlyerTextBox | null;
};

/** Classic Grid: cover photo, title, facts, a 3-column photo grid, then details. */
export function gridGeometry(input: FlyerFitInput): GridGeometry {
  const { width, height, view } = input;
  const u = flyerUnit(input);
  const pad = 120 * u;
  const inner = width - pad * 2;
  const gap = 56 * u;
  const footH = flyerFooterHeight(input) * u;
  const photoCount = Math.min(input.supporting.length, 6);
  const text = hasFlyerText(input);
  const heroH = (!photoCount ? 1400 : text ? 1000 : 1200) * u;
  const titleH = 236 * u;
  const factsH = view.facts.length ? 190 * u : 0;
  const body = height - heroH - footH - 76 * u - 70 * u;
  const blocks = [titleH, factsH, photoCount ? 1 : 0, text ? 1 : 0].filter(Boolean).length;
  const free = body - titleH - factsH - gap * (blocks - 1);
  const rows = Math.ceil(photoCount / 3);
  const gridH = photoCount ? Math.min(text ? free - 300 * u : free, rows * (text ? 600 : 900) * u) : 0;
  const textH = free - gridH;
  return {
    u,
    pad,
    inner,
    gap,
    footH,
    photoCount,
    text,
    heroH,
    factsH,
    gridH,
    textBox: text && textH > 120 * u ? { width: inner, height: textH, stacked: false } : null,
  };
}

export type ShowcaseGeometry = {
  u: number;
  pad: number;
  footH: number;
  photoCount: number;
  heroH: number;
  bodyH: number;
  colGap: number;
  infoW: number;
  photoW: number;
  photoGap: number;
  largeH: number;
  titleH: number;
  textBox: FlyerTextBox | null;
};

/** Large + Grid supporting photos (the rest of the input is shared with the grid fallback). */
export function showcaseInput<T extends FlyerFitInput>(input: T): T {
  return input.supporting.length > 5 ? { ...input, supporting: input.supporting.slice(0, 5) } : input;
}

/**
 * Large + Grid: cover photo, details column beside a large photo and a 2 × 2 grid.
 * null = nothing to put in the details column; the Classic Grid is drawn instead (with the
 * showcase's 5 photos, see showcaseInput).
 */
export function showcaseGeometry(input: FlyerFitInput): ShowcaseGeometry | null {
  const { width, height, view } = input;
  if (!view.facts.length && !hasFlyerText(input)) return null;
  const u = flyerUnit(input);
  const pad = 120 * u;
  const inner = width - pad * 2;
  const footH = flyerFooterHeight(input) * u;
  const photoCount = Math.min(input.supporting.length, 5);
  const heroH = 1180 * u;
  const bodyH = height - heroH - footH - 80 * u - 76 * u;
  const colGap = 80 * u;
  const infoW = photoCount ? 960 * u : inner;
  const photoW = inner - infoW - colGap;
  const photoGap = 28 * u;
  const largeH = photoCount > 1 ? Math.round(bodyH * 0.5) : bodyH;
  const facts = view.facts.length;
  const factsH = facts ? (Math.ceil(Math.min(facts, 6) / 2) * 140 + 34) * u : 0;
  const addrLines = clampText(view.property.address || "Your Listing", 48).length > 17 ? 2 : 1;
  const titleH = (addrLines * 104 + (view.property.locality ? 72 : 0) + (view.priceText ? 112 : 0) + 10) * u;
  const textH = bodyH - titleH - factsH - 50 * u * (facts ? 2 : 1);
  return {
    u,
    pad,
    footH,
    photoCount,
    heroH,
    bodyH,
    colGap,
    infoW,
    photoW,
    photoGap,
    largeH,
    titleH,
    textBox: textH > 160 * u ? { width: infoW, height: textH, stacked: true } : null,
  };
}

export type GalleryGeometry = {
  u: number;
  pad: number;
  inner: number;
  gap: number;
  footH: number;
  photoCount: number;
  text: boolean;
  heroH: number;
  factsH: number;
  cols: number;
  gridH: number;
  textBox: FlyerTextBox | null;
};

/** Gallery: title over the cover photo, facts, then a 4-column photo wall. */
export function galleryGeometry(input: FlyerFitInput): GalleryGeometry {
  const { width, height, view } = input;
  const u = flyerUnit(input);
  const pad = 120 * u;
  const inner = width - pad * 2;
  const gap = 50 * u;
  const footH = flyerFooterHeight(input) * u;
  const photoCount = Math.min(input.supporting.length, 8);
  const text = hasFlyerText(input);
  const heroH = (text ? 1260 : 1400) * u;
  const factsH = view.facts.length ? 180 * u : 0;
  const body = height - heroH - footH - 64 * u - 64 * u;
  const blocks = [factsH, photoCount ? 1 : 0, text ? 1 : 0].filter(Boolean).length;
  const free = body - factsH - gap * Math.max(0, blocks - 1);
  const cols = photoCount <= 4 ? Math.max(1, photoCount) : 4;
  const rows = Math.ceil(photoCount / cols);
  const gridH = photoCount ? Math.min(text ? free - 240 * u : free, rows * (text ? 640 : 820) * u) : 0;
  const textH = free - gridH;
  return {
    u,
    pad,
    inner,
    gap,
    footH,
    photoCount,
    text,
    heroH,
    factsH,
    cols,
    gridH,
    textBox: text && textH > 120 * u ? { width: inner, height: textH, stacked: false } : null,
  };
}

// ---------------------------------------------------------------------------
// Text block (description + highlights) inside a layout's text box
// ---------------------------------------------------------------------------

export type FlyerTextPlan = {
  width: number;
  height: number;
  stacked: boolean;
  /** Body font size. */
  fs: number;
  gap: number;
  descW: number;
  descH: number;
  hiW: number;
  hiH: number;
  /** Description as printed (already trimmed to the budget); "" = none. */
  description: string;
  descriptionBudget: number;
  /** Highlights as printed, in order (each trimmed to one line). */
  highlights: string[];
};

/** How the description and highlights share `box`. null = no text to show. */
export function flyerTextPlan(input: FlyerFitInput, box: FlyerTextBox): FlyerTextPlan | null {
  const u = flyerUnit(input);
  const { width, height, stacked } = box;
  const fs = 40 * u;
  const rowH = fs * 1.35 + 20 * u;
  const desc = flyerDescription(input);
  const allHighlights = flyerHighlights(input);
  if (!desc && !allHighlights.length) return null;
  const gap = 80 * u;
  const both = Boolean(desc && allHighlights.length);
  const descW = both && !stacked ? (width - gap) * 0.56 : width;
  const hiW = both && !stacked ? width - gap - descW : width;
  let descH = height;
  let hiH = height;
  if (both && stacked) {
    hiH = Math.min(height * 0.45, rowH * Math.min(allHighlights.length, 5) + 50 * u);
    descH = height - hiH - 40 * u;
  }
  const maxHi = Math.max(0, Math.floor((hiH - 50 * u) / rowH));
  const highlights = allHighlights.slice(0, maxHi).map((h) => clampText(h, Math.floor(hiW / (fs * 0.52)) - 4));
  const descriptionBudget = textBudget(descW, descH, fs);
  return {
    width,
    height,
    stacked,
    fs,
    gap,
    descW,
    descH,
    hiW,
    hiH,
    description: desc ? clampText(desc, descriptionBudget) : "",
    descriptionBudget,
    highlights,
  };
}

/** The text box a flyer layout draws (null = the layout has no room for text). */
export function flyerTextBox(input: FlyerFitInput): FlyerTextBox | null {
  const layout = cfgOf(input).layout;
  if (layout === "showcase") {
    const sc = showcaseInput(input);
    return (showcaseGeometry(sc) ?? gridGeometry(sc)).textBox;
  }
  if (layout === "gallery") return galleryGeometry(input).textBox;
  return gridGeometry(input).textBox;
}

// ---------------------------------------------------------------------------
// Public fit check (editor warnings, download confirm, tests)
// ---------------------------------------------------------------------------

export type FlyerTextFit = {
  layout: FlyerLayout;
  /** Characters of description the layout has room for (0 = no room at all). */
  descriptionBudget: number;
  /** Characters in the description the flyer prints (short flyer description, else full). */
  descriptionLength: number;
  /** True when the description prints in full (or there is none to print). */
  descriptionFits: boolean;
  /** True when the printed description comes from property.flyerDescription. */
  usesFlyerDescription: boolean;
  highlightsShown: number;
  highlightsTotal: number;
};

/** Does the flyer's text fit `layout` (default: the layout chosen in the flyer config)? */
export function getFlyerTextFit(input: FlyerFitInput, layout?: FlyerLayout): FlyerTextFit {
  const cfg = cfgOf(input);
  const at: FlyerFitInput = layout && layout !== cfg.layout ? { ...input, flyer: { ...cfg, layout } } : input;
  const desc = flyerDescription(at);
  const highlights = flyerHighlights(at);
  const box = flyerTextBox(at);
  const plan = box ? flyerTextPlan(at, box) : null;
  const descriptionLength = flyerTextLength(desc);
  const descriptionBudget = plan ? plan.descriptionBudget : 0;
  return {
    layout: layout ?? cfg.layout,
    descriptionBudget,
    descriptionLength,
    descriptionFits: !desc || descriptionLength <= descriptionBudget,
    usesFlyerDescription: Boolean(desc && at.view.property.flyerDescription?.trim()),
    highlightsShown: plan ? plan.highlights.length : 0,
    highlightsTotal: highlights.length,
  };
}

/** True when either the description or some highlights get left off / cut. */
export function flyerTextOverflows(fit: FlyerTextFit): boolean {
  return !fit.descriptionFits || fit.highlightsShown < fit.highlightsTotal;
}
