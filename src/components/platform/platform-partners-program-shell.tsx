"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  PLATFORM_PARTNERS_DEFAULT_SECTION,
  PLATFORM_PARTNERS_SECTIONS,
  platformPartnersSectionForHash,
  type PlatformPartnersSectionId,
} from "@/lib/platform-partners-nav";
import { LazyPartnersSectionPanel } from "@/components/platform/partners-program-sections";

/**
 * Body of /platform/partners. The tabs live in the Platform Console top bar and set location.hash.
 * The partner table is rendered by the server; every other tab loads its own data the first time
 * it's opened and stays mounted after that (so switching back keeps its state).
 */
export function PlatformPartnersProgramShell({ partners }: { partners: ReactNode }) {
  const [section, setSection] = useState<PlatformPartnersSectionId>(PLATFORM_PARTNERS_DEFAULT_SECTION);
  const [opened, setOpened] = useState<Set<PlatformPartnersSectionId>>(() => new Set([PLATFORM_PARTNERS_DEFAULT_SECTION]));

  useEffect(() => {
    function syncFromHash() {
      const id = platformPartnersSectionForHash(window.location.hash) ?? PLATFORM_PARTNERS_DEFAULT_SECTION;
      setSection(id);
      setOpened((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <div className="min-w-0 space-y-4">
      {PLATFORM_PARTNERS_SECTIONS.map((s) => {
        const selected = s.id === section;
        if (!opened.has(s.id)) return null;
        return (
          <div key={s.id} role="tabpanel" id={`partners-panel-${s.id}`} hidden={!selected} aria-label={s.label} className="min-w-0 space-y-4">
            {s.id !== PLATFORM_PARTNERS_DEFAULT_SECTION ? (
              <div>
                <h2 className="text-lg font-semibold text-heading">{s.label}</h2>
                <p className="mt-0.5 text-sm text-muted">{s.description}</p>
              </div>
            ) : null}
            <div id={s.hashes[0]} tabIndex={-1} className="scroll-mt-24 outline-none">
              {s.id === "partners" ? partners : <LazyPartnersSectionPanel section={s.id} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
