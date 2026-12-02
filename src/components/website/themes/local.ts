import type { ReactNode } from "react";
import type { SiteView } from "@/lib/website/view";
import type { SiteServiceAreaPage } from "@/lib/website/local-pages";
import type { WebsiteTemplateId } from "@/lib/website/settings";
import { CinematicArea, CinematicAreas, CinematicFaq } from "@/components/website/themes/cinematic-local";
import { StudioArea, StudioAreas, StudioFaq } from "@/components/website/themes/studio-local";
import { ArchitecturalArea, ArchitecturalAreas, ArchitecturalFaq } from "@/components/website/themes/architectural-local";

type Device = "desktop" | "mobile";
type PageProps = { view: SiteView; preview: boolean; device: Device };

export type ThemeLocalPages = {
  Faq: (p: PageProps) => ReactNode;
  Areas: (p: PageProps) => ReactNode;
  Area: (p: PageProps & { page: SiteServiceAreaPage }) => ReactNode;
};

/** FAQ / Service Areas pages for templates with their own compositions (classic ones live in site-local). */
export const THEME_LOCAL: Partial<Record<WebsiteTemplateId, ThemeLocalPages>> = {
  cinematic: { Faq: CinematicFaq, Areas: CinematicAreas, Area: CinematicArea },
  studio: { Faq: StudioFaq, Areas: StudioAreas, Area: StudioArea },
  architectural: { Faq: ArchitecturalFaq, Areas: ArchitecturalAreas, Area: ArchitecturalArea },
};
