"use client";

import type { CSSProperties } from "react";
import { RequestFormBody } from "@/components/forms/public-request-form";
import type { WebsiteTemplateId } from "@/lib/website/settings";

/** Form surfaces per template (the shared controls read these CSS variables). */
const FORM_PALETTES: Partial<Record<WebsiteTemplateId, { dark: boolean; text: string; vars: Record<string, string> }>> = {
  luxury: {
    dark: true,
    text: "text-[#EDE7DE]",
    vars: {
      "--color-card": "#1B1916",
      "--color-background": "#141210",
      "--color-border": "rgba(255,255,255,0.14)",
      "--color-foreground": "#EDE7DE",
      "--color-heading": "#EDE7DE",
      "--color-muted": "#A59F95",
      "--color-subtle": "#1B1916",
    },
  },
  cinematic: {
    dark: true,
    text: "text-[#F2F1EE]",
    vars: {
      "--color-card": "#18181B",
      "--color-background": "#0E0E10",
      "--color-border": "rgba(255,255,255,0.16)",
      "--color-foreground": "#F2F1EE",
      "--color-heading": "#FFFFFF",
      "--color-muted": "#A1A1AA",
      "--color-subtle": "#18181B",
    },
  },
  studio: {
    dark: false,
    text: "text-[#121212]",
    vars: {
      "--color-card": "#FFFFFF",
      "--color-background": "#F7F5F1",
      "--color-border": "rgba(18,18,18,0.16)",
      "--color-foreground": "#121212",
      "--color-heading": "#121212",
      "--color-muted": "#5E5B57",
      "--color-subtle": "#F3F0EA",
    },
  },
  architectural: {
    dark: false,
    text: "text-[#2A2622]",
    vars: {
      "--color-card": "#FFFDF9",
      "--color-background": "#FFFDF9",
      "--color-border": "rgba(42,38,34,0.2)",
      "--color-foreground": "#2A2622",
      "--color-heading": "#2A2622",
      "--color-muted": "#6E665D",
      "--color-subtle": "#F1EBE1",
    },
  },
};

/**
 * The existing ShootPortal request form, dressed for the website template. The fields, validation,
 * /api/request submission, estimates, notifications and client matching are unchanged.
 */
export function SiteRequestForm({
  template,
  instantPreliminaryEstimate,
  signedInClient,
  portalOrigin,
  disabled = false,
}: {
  template: WebsiteTemplateId;
  instantPreliminaryEstimate: boolean;
  signedInClient: { name: string; email: string } | null;
  portalOrigin: string | null;
  disabled?: boolean;
}) {
  const palette = FORM_PALETTES[template];
  const dark = palette?.dark === true;
  const vars = palette ? ({ ...palette.vars, ...(dark ? { colorScheme: "dark" } : {}) } as CSSProperties) : undefined;
  return (
    <div data-surface={dark ? "dark" : undefined} style={vars} className={palette?.text ?? "text-[#171717]"}>
      <RequestFormBody
        instantPreliminaryEstimate={instantPreliminaryEstimate}
        signedInClient={signedInClient}
        portalOrigin={portalOrigin}
        disabled={disabled}
      />
    </div>
  );
}
