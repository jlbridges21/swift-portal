import { RELEASE_CLAUSES, RELEASE_NOTE, RELEASE_USES } from "../../../src/lib/resources/batch-B";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";

const BASE = "property-release-form";

const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Photography & video",
    title: "Property release form",
    subtitle: "Owner permission for a photographer to use images of a property for portfolio, marketing or stock use.",
    logoBox: true,
    meta: [{ label: "Release no." }, { label: "Shoot date(s)" }, { label: "Project / job reference" }],
  },
  {
    kind: "parties",
    parties: [
      { title: "Photographer", fields: ["Business name", "Photographer name", "Address", "Phone and email"] },
      { title: "Property owner", fields: ["Owner name (or company and signer's title)", "Mailing address", "Phone", "Email"] },
    ],
  },

  { kind: "section", number: 1, title: "Property" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Property address", span: 2 },
      { label: "Property type (home, rental, commercial, land, venue)" },
      { label: "Areas included (interior, exterior, grounds, aerial)" },
    ],
  },

  { kind: "section", number: 2, title: "Release terms" },
  ...RELEASE_CLAUSES.map((text, i): Block => ({ kind: "paragraph", text: `${i + 1}. ${text}` })),

  { kind: "section", number: 3, title: "Permitted uses", intro: "Check each use the Owner agrees to. Anything unchecked is not permitted." },
  {
    kind: "checklist",
    columns: 2,
    items: RELEASE_USES,
  },
  { kind: "fields", columns: 2, items: [{ label: "Duration (for example, 5 years, or no end date)" }, { label: "Other limits or conditions" }] },

  { kind: "section", number: 4, title: "Items to remove or blur" },
  {
    kind: "prompt",
    guidance: "Family photos, artwork, documents, security systems, license plates, house numbers, or anything else the Owner does not want shown.",
    lines: 2,
  },
  { kind: "note", text: RELEASE_NOTE, tone: "muted" },

  { kind: "section", number: 5, title: "Signatures" },
  { kind: "signature", items: ["Owner signature", "Printed name and title (if signing for a company)", "Date"] },
  { kind: "signature", items: ["Photographer signature", "Printed name", "Date"] },
];

export async function buildPropertyRelease(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Property release form",
    subject: "Property owner permission to use photos and video of a property for portfolio, marketing or stock use",
    description: "Editable property release form for photographers and videographers. Not legal advice.",
    keywords: ["property release form", "property release", "photography release", "real estate photography"],
    runningTitle: "Property release form",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "property-release-form",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
