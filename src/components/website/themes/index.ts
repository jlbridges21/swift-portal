import type { ReactNode } from "react";
import type { SitePortfolioProject, SiteView } from "@/lib/website/view";
import type { WebsiteTemplateId } from "@/lib/website/settings";
import { CinematicAbout, CinematicContact, CinematicHome, CinematicPortfolio, CinematicProject, CinematicRequest, CinematicServices } from "@/components/website/themes/cinematic";
import { StudioAbout, StudioContact, StudioHome, StudioPortfolio, StudioProject, StudioRequest, StudioServices } from "@/components/website/themes/studio";
import {
  ArchitecturalAbout,
  ArchitecturalContact,
  ArchitecturalHome,
  ArchitecturalPortfolio,
  ArchitecturalProject,
  ArchitecturalRequest,
  ArchitecturalServices,
} from "@/components/website/themes/architectural";

type Device = "desktop" | "mobile";
type PageProps = { view: SiteView; preview: boolean; device: Device };

export type ThemePages = {
  Home: (p: PageProps) => ReactNode;
  Portfolio: (p: PageProps) => ReactNode;
  Project: (p: PageProps & { project: SitePortfolioProject }) => ReactNode;
  Services: (p: PageProps) => ReactNode;
  About: (p: PageProps) => ReactNode;
  Contact: (p: PageProps & { form: ReactNode }) => ReactNode;
  Request: (p: { view: SiteView; form: ReactNode }) => ReactNode;
};

/**
 * Templates with their own page compositions. Modern, Luxury and Minimal render through the
 * classic components in site-home / site-pages.
 */
export const THEME_PAGES: Partial<Record<WebsiteTemplateId, ThemePages>> = {
  cinematic: {
    Home: CinematicHome,
    Portfolio: CinematicPortfolio,
    Project: CinematicProject,
    Services: CinematicServices,
    About: CinematicAbout,
    Contact: CinematicContact,
    Request: CinematicRequest,
  },
  studio: {
    Home: StudioHome,
    Portfolio: StudioPortfolio,
    Project: StudioProject,
    Services: StudioServices,
    About: StudioAbout,
    Contact: StudioContact,
    Request: StudioRequest,
  },
  architectural: {
    Home: ArchitecturalHome,
    Portfolio: ArchitecturalPortfolio,
    Project: ArchitecturalProject,
    Services: ArchitecturalServices,
    About: ArchitecturalAbout,
    Contact: ArchitecturalContact,
    Request: ArchitecturalRequest,
  },
};
