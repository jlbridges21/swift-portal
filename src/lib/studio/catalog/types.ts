/**
 * Studio creative catalog — shared, dependency-free types.
 *
 * Imported by the Next.js app (template gallery, Quick Edit options) and by the
 * Studio engine bundle (`@sp-catalog/*`, see studio/engine/vite.shootportal.config.ts),
 * which turns a recipe + analyzed footage into a real, fully editable FreeCut timeline.
 * Keep this folder free of imports outside itself.
 */

export type Aspect = "16:9" | "9:16" | "1:1" | "4:5";

/** What a shot shows. Assigned by local footage analysis, or by the user when unsure. */
export type FootageRole =
  | "aerial" // drone, wide, establishing
  | "aerial-detail" // drone, closer: roofline, pool, orbit
  | "exterior" // ground-level outside
  | "interior" // rooms
  | "detail" // close-ups: fixtures, finishes
  | "fpv" // fast immersive flythrough
  | "community" // neighborhood, amenities, points of interest
  | "construction" // site progress
  | "people" // agent / talking / lifestyle
  | "other";

export const FOOTAGE_ROLE_LABELS: Record<FootageRole, string> = {
  aerial: "Aerial (wide)",
  "aerial-detail": "Aerial (close)",
  exterior: "Exterior",
  interior: "Interior",
  detail: "Detail",
  fpv: "FPV",
  community: "Neighborhood",
  construction: "Construction",
  people: "People",
  other: "Other",
};

export type TransitionStyle =
  | "cut"
  | "dissolve" // cross dissolve
  | "dip-black" // fade to black and back
  | "dip-white"
  | "slide" // directional
  | "zoom" // lens warp zoom (energetic)
  | "blur" // blur dissolve (smooth, motion)
  | "light-leak"; // tasteful light leak burn

export type CameraMotion = "none" | "push-in" | "pull-out" | "drift-left" | "drift-right";

export type OverlayKind =
  | "title-card" // centered property / video title
  | "address-lower-third"
  | "specs" // beds · baths · sq ft
  | "price"
  | "agent-card" // headshot/logo + name + phone
  | "cta" // "Schedule a showing" etc.
  | "logo-intro"
  | "logo-outro"
  | "watermark"
  | "room-label" // per interior shot
  | "acreage-label"
  | "boundary" // property boundary placeholder (drawn + tracked by the user)
  | "location-pin"
  | "poi-label"
  | "date-label" // construction date / phase
  | "progress-bar" // construction phase indicator
  | "just-listed-badge"
  | "sold-badge"
  | "hook-text"; // social opening hook

export type SpeedPresetId =
  | "none"
  | "slow-motion"
  | "smooth-speed-up"
  | "slow-to-fast"
  | "fast-to-slow"
  | "fast-slow-fast"
  | "cinematic-reveal"
  | "orbit-ramp"
  | "flythrough-ramp"
  | "impact-ramp";

export type GradePresetId =
  | "none"
  | "natural-real-estate"
  | "luxury-neutral"
  | "warm-cinematic"
  | "clean-architectural"
  | "golden-hour"
  | "coastal"
  | "vibrant-aerial"
  | "soft-interior"
  | "moody-commercial"
  | "high-contrast";

export type EditingStyleId = "cinematic" | "luxury" | "energetic" | "calm" | "modern" | "professional" | "minimal" | "dramatic";

export type MusicMood = "cinematic" | "luxury" | "upbeat" | "energetic" | "calm" | "corporate";

export interface TitleStyle {
  fontFamily: string;
  fontWeight: "normal" | "medium" | "semibold" | "bold";
  uppercase: boolean;
  /** Letter spacing in px at 1080p. */
  tracking: number;
  /** Title size at 1080p canvas height. */
  titleSize: number;
  bodySize: number;
  align: "left" | "center";
  /** Bar / scrim behind lower thirds. */
  backing: "none" | "bar" | "scrim";
}

export interface TemplateSection {
  id: string;
  label: string;
  /** Preferred footage roles, most preferred first. */
  roles: FootageRole[];
  /** Number of shots [min, max]; the composer scales within this to hit the duration. */
  shots: [number, number];
  /** Seconds per shot on the timeline [min, max]. */
  shotSeconds: [number, number];
  required?: boolean;
  speed?: SpeedPresetId;
  /** Slow footage down when it was shot at ≥ 48 fps (real slow motion, no frame invention). */
  preferSlowMotion?: boolean;
  motion?: CameraMotion;
  /** Transition into the first shot of this section. */
  transitionIn?: TransitionStyle;
  /** Overlays that start with this section. */
  overlays?: OverlayKind[];
  /** Per-shot overlays (e.g. room labels on every interior shot). */
  perShotOverlay?: OverlayKind;
}

export interface TemplateDefinition {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "real-estate" | "luxury" | "aerial" | "social" | "land" | "commercial" | "construction" | "community" | "promo" | "mls";
  aspect: Aspect;
  /** Other aspects this template adapts to cleanly. */
  aspects: Aspect[];
  durationRange: [number, number];
  defaultDuration: number;
  style: EditingStyleId;
  sections: TemplateSection[];
  /** Transition used between shots inside a section. */
  transition: TransitionStyle;
  transitionSeconds: number;
  beatSync: "none" | "subtle" | "energetic";
  grade: GradePresetId;
  titleStyle: TitleStyle;
  musicMoods: MusicMood[];
  branding: "required" | "optional" | "none";
  /** Footage guidance shown before import. */
  footageTips: string[];
  /** Original preview art direction (no third-party footage). */
  preview: { palette: [string, string, string]; motif: "sweep" | "pulse" | "grid" | "line" | "pin" | "timeline" | "badge" | "rise" };
}
