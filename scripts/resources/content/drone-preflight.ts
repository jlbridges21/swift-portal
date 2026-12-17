import { PREFLIGHT_GROUPS, PREFLIGHT_NOTE } from "../../../src/lib/resources/batch-B";
import type { Block, CheckGroup } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";

const BASE = "drone-preflight-checklist";

/** Template text and citations live in src/lib/resources/batch-B.ts (shared with the landing page). */
const groups: CheckGroup[] = PREFLIGHT_GROUPS.map((g, i) => ({
  title: `${i + 1}  ${g.title}`,
  items: g.items.map((it) => ({ text: it.text, hint: it.source })),
}));

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Part 107 drone operations",
    title: "Drone pre-flight checklist",
    subtitle: "Work through it before every commercial flight. The gray note under each item is the FAA rule behind it, or \"Good practice\" where there is no rule.",
    meta: [{ label: "Job / property" }, { label: "Date" }, { label: "Remote pilot" }, { label: "Aircraft / registration no." }],
  },
  { kind: "checkGroups", groups },
  { kind: "section", title: "Flight record" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Airspace class and authorization no." },
      { label: "NOTAMs / TFRs checked at (time)" },
      { label: "Wind, gusts, visibility, cloud base" },
      { label: "Visual observer (name)" },
      { label: "Takeoff time / landing time" },
      { label: "Batteries used" },
    ],
  },
  { kind: "prompt", label: "Notes and issues", lines: 3 },
  { kind: "paragraph", text: PREFLIGHT_NOTE, muted: true },
];

export async function buildDronePreflight(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Drone pre-flight checklist (Part 107)",
    subject: "Part 107 pre-flight checklist with FAA rule references: pilot, airspace, weather, site survey, crew, aircraft, flight limits and reporting",
    description: "Printable and editable Part 107 drone pre-flight checklist with 14 CFR references.",
    keywords: ["drone preflight checklist", "Part 107 checklist", "drone pre-flight", "drone photography"],
    runningTitle: "Drone pre-flight checklist",
  };
  const pdf = await renderPdf(meta, blocks);
  const docx = await renderDocx(meta, blocks);
  return {
    id: "drone-preflight-checklist",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
    ],
  };
}
