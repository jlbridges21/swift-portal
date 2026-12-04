import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSequences } from "@/lib/lifecycle/registry";
import { getSequenceStates } from "@/lib/lifecycle/store";
import { loadLifecycleCounts, type ConsoleWindow, type LifecycleCounts } from "@/lib/lifecycle/console-data";
import { ConsolePage, ConsolePageHeader } from "@/components/platform/console/page-header";
import { AutomationsOverview, type RankedEmail } from "@/components/platform/automations/automations-overview";
import { WindowToggle } from "@/components/platform/automations/window-toggle";
import { summarizeSequence, type SequenceStateMap } from "@/components/platform/automations/summaries";
import type { SequenceDefinition } from "@/lib/lifecycle/types";

const MIN_SENDS = 10;

async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    console.warn(`[automations] ${label} failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

/** Email steps with enough sends in the window, best click rate first. */
function rankEmails(sequences: SequenceDefinition[], counts: LifecycleCounts): RankedEmail[] {
  const out: RankedEmail[] = [];
  for (const seq of sequences) {
    const stats = counts.bySequence[seq.key];
    if (!stats) continue;
    for (const step of seq.steps) {
      if (step.kind !== "email") continue;
      const st = stats.steps[step.key];
      if (!st || st.sent < MIN_SENDS) continue;
      out.push({ sequenceKey: seq.key, letter: seq.letter, stepKey: step.key, code: step.code, label: step.label, sent: st.sent, clicked: st.clicked, rate: st.clicked / st.sent });
    }
  }
  return out.sort((a, b) => b.rate - a.rate || b.sent - a.sent);
}

/**
 * /platform/automations body (auth is the page's job): founder dashboard, needs-attention strip,
 * best and worst emails, the sequence table and the lifecycle story.
 */
export async function AutomationsOverviewView({ windowDays }: { windowDays: ConsoleWindow }) {
  let sequences: SequenceDefinition[] = [];
  try {
    sequences = getSequences();
  } catch {
    sequences = [];
  }
  const [states, counts] = await Promise.all([safe<SequenceStateMap>("sequence states", () => getSequenceStates(), {}), loadLifecycleCounts({ windowDays })]);
  const summaries = sequences.map((s) => summarizeSequence(s, states, counts.bySequence[s.key], null));

  return (
    <ConsolePage>
      <ConsolePageHeader
        title="Automations"
        description="Every lifecycle email sequence: who gets it, how it is doing and what needs a look. Click a sequence to see its steps and the people on it."
        actions={<WindowToggle value={windowDays} />}
        meta={
          <>
            <Link href="/platform/growth" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Lifecycle metrics <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <span className="text-muted" aria-hidden>
              ·
            </span>
            <Link href="/platform/emails" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              Sent emails <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </>
        }
      />
      <AutomationsOverview
        sequences={summaries}
        totals={counts.totals}
        daily={counts.daily}
        ranked={rankEmails(sequences, counts)}
        minSends={MIN_SENDS}
        windowDays={windowDays}
        ready={counts.ready}
        truncated={counts.truncated}
        now={counts.loadedAt}
      />
    </ConsolePage>
  );
}
