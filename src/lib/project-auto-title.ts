import { defaultProjectTitle, formatAutoProjectName } from "@/lib/address";
import { MULTI_SERVICE_LABEL, projectTitleForServices } from "@/lib/project-service-names";
import { defaultProjectName } from "@/lib/utils";

/**
 * Project titles are stored as plain text; there is no "custom title" flag. A title counts as
 * automatic when it is empty or exactly one of the titles ShootPortal generates for the
 * project's previous services. Then a service change re-titles it with the same pattern.
 * Anything else was typed by the user in Details and is left alone.
 */
type TitleInput = {
  projectName: string | null | undefined;
  propertyAddress: string | null | undefined;
  clientName: string | null | undefined;
  oldServiceNames: string[];
  newServiceNames: string[];
};

function serviceLabel(names: string[]): string {
  const list = names.map((n) => n.trim()).filter(Boolean);
  return list.length > 1 ? MULTI_SERVICE_LABEL : (list[0] ?? "");
}

/** Every auto pattern, as [title for the old services, title for the new ones]. */
function patterns(input: TitleInput): [string, string][] {
  const address = (input.propertyAddress ?? "").trim();
  const street = address.split(",")[0]?.trim() || address;
  const client = (input.clientName ?? "").trim();
  const oldLabel = serviceLabel(input.oldServiceNames);
  const newLabel = serviceLabel(input.newServiceNames);
  const oldJoined = input.oldServiceNames.join(" + ");
  const newJoined = input.newServiceNames.join(" + ");
  return [
    // New Project: "Client - Street - Service" (one service).
    [formatAutoProjectName(client, street, oldLabel), formatAutoProjectName(client, street, newLabel)],
    // New Project fallback / several services: "Street — Service" / "Street — Multiple Services".
    [defaultProjectTitle(address, oldLabel), defaultProjectTitle(address, newLabel)],
    [projectTitleForServices(street, input.oldServiceNames), projectTitleForServices(street, input.newServiceNames)],
    // Details save with an empty name: "Full address — Service".
    [defaultProjectName(address, oldJoined), defaultProjectName(address, newJoined)],
  ];
}

/** The new automatic title, or null when the title is custom (or would not change). */
export function autoTitleForServiceChange(input: TitleInput): string | null {
  const current = (input.projectName ?? "").trim();
  const pairs = patterns(input).filter(([before]) => before);
  let next: string | null = null;
  if (!current) next = pairs[0]?.[1] ?? null;
  else next = pairs.find(([before]) => before === current)?.[1] ?? null;
  if (!next || next === current) return null;
  return next;
}
