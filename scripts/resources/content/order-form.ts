import { ORDER_SERVICES } from "../../../src/lib/resources/batch-B";
import type { Block } from "../blocks";
import type { DocMeta } from "../brand";
import { renderDocx } from "../docx";
import { renderPdf } from "../pdf";
import { LABELS, type ResourceBuild } from "../types";

const BASE = "real-estate-photography-order-form";


const blocks: Block[] = [
  {
    kind: "header",
    eyebrow: "Real estate photography",
    title: "Order form",
    subtitle: "Everything we need to schedule, shoot and deliver your listing. Fill in what you know; we will confirm the rest before the shoot.",
    logoBox: true,
    meta: [{ label: "Order no." }, { label: "Date ordered" }, { label: "Requested shoot date" }, { label: "Delivery needed by" }],
  },

  { kind: "section", number: 1, title: "Ordering agent" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Agent name" },
      { label: "Brokerage" },
      { label: "Email" },
      { label: "Mobile phone" },
      { label: "Co-listing agent or assistant (name, email)" },
      { label: "Who should receive the final files?" },
    ],
  },

  { kind: "section", number: 2, title: "Property" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Street address", span: 2 },
      { label: "City, state, ZIP" },
      { label: "MLS number (if listed)" },
      { label: "Property type (house, condo, townhome, land, multifamily, commercial)" },
      { label: "Bedrooms / bathrooms" },
    ],
  },
  { kind: "paragraph", text: "Approximate size (check one):" },
  {
    kind: "checklist",
    columns: 2,
    items: ["Under 1,500 sq ft", "1,500 to 2,499 sq ft", "2,500 to 3,999 sq ft", "4,000 to 5,999 sq ft", "6,000 sq ft or more", "Land or lot only"],
  },
  { kind: "fields", columns: 2, items: [{ label: "Detached structures (garage, guest house, barn, pool house)" }, { label: "Gated community or HOA rules to know about" }] },

  { kind: "section", number: 3, title: "Access and occupancy" },
  {
    kind: "checklist",
    columns: 2,
    items: ["Vacant", "Owner-occupied", "Tenant-occupied (tenant has been notified)", "Agent will be on site", "Seller will be on site", "Pets on the property"],
  },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Lockbox type and code, or key pickup" },
      { label: "Gate, alarm or garage code" },
      { label: "On-site contact and phone" },
      { label: "Parking instructions" },
      { label: "Rooms or areas NOT to photograph", span: 2 },
    ],
  },

  { kind: "section", number: 4, title: "Services ordered", intro: "Check each service. Prices and package details are on the current price sheet." },
  { kind: "checklist", columns: 2, items: ORDER_SERVICES },
  { kind: "fields", columns: 2, items: [{ label: "Package name (if ordering a package)" }, { label: "Other add-ons or special requests" }] },

  { kind: "section", number: 5, title: "Twilight and drone details" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Twilight: preferred date (shoot starts around sunset)" },
      { label: "Twilight: exterior lights, fireplace or pool lights to turn on" },
      { label: "Drone: features to show (lot lines, water, views, nearby amenities)" },
      { label: "Drone: HOA or neighbor concerns we should know about" },
    ],
  },
  {
    kind: "prompt",
    label: "Drone and airspace notes (photographer completes)",
    guidance:
      "Airspace class, nearby airports or heliports, whether an FAA airspace authorization (for example through LAANC) is needed, and any temporary flight restrictions. Aerial work is weather and airspace dependent and may be rescheduled.",
    lines: 3,
  },

  { kind: "section", number: 6, title: "Scheduling and deadlines" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "First choice date and time window" },
      { label: "Second choice date and time window" },
      { label: "Listing goes live (date)" },
      { label: "Open house or showing date" },
      { label: "Rush delivery needed?  Yes / No" },
      { label: "Photos must be ready by (date and time)" },
    ],
  },

  { kind: "section", number: 7, title: "Billing" },
  {
    kind: "fields",
    columns: 2,
    items: [
      { label: "Bill to (agent, brokerage, seller or title company)" },
      { label: "Billing contact name" },
      { label: "Billing email" },
      { label: "Purchase order or reference" },
      { label: "Payment due (at booking, before delivery, or at closing)" },
      { label: "Deposit amount (if any)" },
    ],
  },
  { kind: "prompt", label: "Notes for the photographer", lines: 3 },
  {
    kind: "paragraph",
    text: "By submitting this order you confirm the property will be ready at the scheduled time and that the owner or occupant has agreed to the shoot. Reschedule and cancellation terms: [your terms].",
    muted: true,
  },
  { kind: "signature", items: ["Ordered by (signature)", "Date"] },
];

export async function buildOrderForm(): Promise<ResourceBuild> {
  const meta: DocMeta = {
    title: "Real estate photography order form",
    subject: "Order form covering agent, property, access, occupancy, size, services, twilight and drone details, deadlines and billing",
    description: "Editable real estate photography order form for agents ordering a listing shoot.",
    keywords: ["real estate photography order form", "photography order form", "listing photo order", "real estate photography"],
    runningTitle: "Order form",
  };
  const docx = await renderDocx(meta, blocks);
  const pdf = await renderPdf(meta, blocks);
  return {
    id: "real-estate-photography-order-form",
    previewFrom: `${BASE}.pdf`,
    files: [
      { format: "docx", filename: `${BASE}.docx`, bytes: docx, label: LABELS.docx },
      { format: "pdf", filename: `${BASE}.pdf`, bytes: pdf.bytes, pages: pdf.pages, label: LABELS.pdf },
    ],
  };
}
