import { notFound } from "next/navigation";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { readStudioEngineManifest } from "@/lib/studio/engine-manifest";
import { StudioHarness } from "./studio-harness";

/**
 * Dev-only harness for Studio (no sign-in, no database): mounts the real landing UI or
 * the real editor engine against an in-browser mock of /api/admin/studio. Fixture
 * footage from .studio-fixtures/ is offered as "ShootPortal library" media.
 *   /dev/studio-harness?view=home
 *   /dev/studio-harness?view=editor&mode=quick|template|blank&template=luxury-estate&aspect=16:9
 */
export default async function StudioHarnessPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const sp = await searchParams;
  let fixtures: string[] = [];
  try {
    fixtures = (await readdir(join(process.cwd(), ".studio-fixtures"))).filter((f) => /\.(mp4|mov|jpg|png)$/i.test(f)).sort();
  } catch {
    fixtures = [];
  }
  return (
    <StudioHarness
      view={sp.view === "editor" ? "editor" : "home"}
      mode={sp.mode === "template" ? "template" : sp.mode === "blank" ? "blank" : "quick"}
      templateId={sp.template ?? (sp.mode === "template" ? "luxury-estate" : null)}
      aspect={sp.aspect === "9:16" ? "9:16" : sp.aspect === "1:1" ? "1:1" : "16:9"}
      projectId={sp.project ?? "00000000-0000-4000-8000-00000000a001"}
      fixtures={fixtures}
      engine={readStudioEngineManifest()}
    />
  );
}
