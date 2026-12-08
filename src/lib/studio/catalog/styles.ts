/**
 * Quick Edit editing styles and video types. A video type picks the base recipe
 * (one of the built-in templates); a style adjusts its pacing, transitions,
 * grade and type so the same footage can be cut several ways.
 */
import type { EditingStyleId, GradePresetId, MusicMood, TransitionStyle } from "./types";

export interface EditingStyle {
  id: EditingStyleId;
  name: string;
  description: string;
  /** Multiplies shot lengths (>1 = slower). */
  pace: number;
  transition: TransitionStyle;
  transitionSeconds: number;
  beatSync: "none" | "subtle" | "energetic";
  grade: GradePresetId;
  /** Use speed ramps on aerials. */
  ramps: boolean;
  titleFont: string;
  musicMoods: MusicMood[];
}

export const EDITING_STYLES: EditingStyle[] = [
  { id: "cinematic", name: "Cinematic", description: "Sweeping, filmic, gently ramped.", pace: 1.15, transition: "blur", transitionSeconds: 0.7, beatSync: "subtle", grade: "warm-cinematic", ramps: true, titleFont: "Josefin Sans", musicMoods: ["cinematic"] },
  { id: "luxury", name: "Luxury", description: "Slow, elegant, refined.", pace: 1.3, transition: "dissolve", transitionSeconds: 0.9, beatSync: "subtle", grade: "luxury-neutral", ramps: false, titleFont: "Cormorant Garamond", musicMoods: ["luxury"] },
  { id: "energetic", name: "Energetic", description: "Fast, beat-driven cuts.", pace: 0.6, transition: "cut", transitionSeconds: 0.25, beatSync: "energetic", grade: "high-contrast", ramps: true, titleFont: "Bebas Neue", musicMoods: ["energetic", "upbeat"] },
  { id: "calm", name: "Calm", description: "Relaxed pacing, soft dissolves.", pace: 1.25, transition: "dissolve", transitionSeconds: 0.8, beatSync: "none", grade: "soft-interior", ramps: false, titleFont: "Raleway", musicMoods: ["calm"] },
  { id: "modern", name: "Modern", description: "Clean cuts and crisp type.", pace: 0.9, transition: "cut", transitionSeconds: 0.4, beatSync: "subtle", grade: "natural-real-estate", ramps: false, titleFont: "Montserrat", musicMoods: ["upbeat"] },
  { id: "professional", name: "Professional", description: "Steady, informative, corporate.", pace: 1, transition: "dissolve", transitionSeconds: 0.5, beatSync: "none", grade: "clean-architectural", ramps: false, titleFont: "Libre Franklin", musicMoods: ["corporate"] },
  { id: "minimal", name: "Minimal", description: "Few titles, neutral cuts.", pace: 1.05, transition: "cut", transitionSeconds: 0.4, beatSync: "none", grade: "natural-real-estate", ramps: false, titleFont: "Inter", musicMoods: ["calm", "corporate"] },
  { id: "dramatic", name: "Dramatic", description: "Bold contrast, big reveals.", pace: 0.95, transition: "dip-black", transitionSeconds: 0.6, beatSync: "energetic", grade: "moody-commercial", ramps: true, titleFont: "Oswald", musicMoods: ["cinematic", "energetic"] },
];

export interface QuickVideoType {
  id: string;
  name: string;
  description: string;
  /** Built-in template used as the recipe. */
  templateId: string;
  defaultStyle: EditingStyleId;
}

export const QUICK_VIDEO_TYPES: QuickVideoType[] = [
  { id: "property-showcase", name: "Property showcase", description: "Balanced exterior + interior tour.", templateId: "modern-showcase", defaultStyle: "modern" },
  { id: "luxury", name: "Luxury property", description: "Slow, premium presentation.", templateId: "luxury-estate", defaultStyle: "luxury" },
  { id: "aerial-showcase", name: "Aerial drone showcase", description: "Drone footage front and center.", templateId: "cinematic-aerial", defaultStyle: "cinematic" },
  { id: "social-reel", name: "Social media reel", description: "Vertical, hooky, quick.", templateId: "social-reel", defaultStyle: "energetic" },
  { id: "interior-walkthrough", name: "Interior walkthrough", description: "Room-by-room flow.", templateId: "interior-walkthrough", defaultStyle: "calm" },
  { id: "land", name: "Land and acreage", description: "Parcel, access, surroundings.", templateId: "land-acreage", defaultStyle: "professional" },
  { id: "commercial", name: "Commercial property", description: "Building, access, key facts.", templateId: "commercial", defaultStyle: "professional" },
  { id: "construction", name: "Construction progress", description: "Dated progress update.", templateId: "construction-progress", defaultStyle: "professional" },
  { id: "neighborhood", name: "Neighborhood showcase", description: "Location and lifestyle.", templateId: "neighborhood", defaultStyle: "calm" },
  { id: "fpv", name: "FPV video", description: "Continuous immersive flight.", templateId: "fpv-flythrough", defaultStyle: "energetic" },
  { id: "showreel", name: "Drone pilot showreel", description: "Promote your work.", templateId: "drone-showreel", defaultStyle: "dramatic" },
];

export const QUICK_DURATIONS: Array<{ id: string; label: string; seconds: number | null }> = [
  { id: "15", label: "15 s", seconds: 15 },
  { id: "30", label: "30 s", seconds: 30 },
  { id: "45", label: "45 s", seconds: 45 },
  { id: "60", label: "1 min", seconds: 60 },
  { id: "90", label: "1.5 min", seconds: 90 },
  { id: "120", label: "2 min", seconds: 120 },
  { id: "180", label: "3 min", seconds: 180 },
  { id: "auto", label: "Automatic", seconds: null },
];

export function getEditingStyle(id: EditingStyleId | null | undefined): EditingStyle {
  return EDITING_STYLES.find((s) => s.id === id) ?? (EDITING_STYLES[4] as EditingStyle);
}
