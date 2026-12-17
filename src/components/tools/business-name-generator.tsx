"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, RefreshCw, RotateCcw, Star } from "lucide-react";
import {
  ICANN_LOOKUP,
  NAME_GEN_DEFAULTS,
  SBA_NAME_GUIDE,
  USPTO_SEARCH,
  cleanPlace,
  generateNames,
  handleFor,
  nameNotes,
  sanitizeNameGen,
  type NameGenState,
  type NameStyle,
  type Specialty,
} from "@/lib/tools/business-names";
import { useToolState } from "@/components/tools/use-tool-state";
import { Segmented, TextField } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { trackEngagement } from "@/lib/analytics/engagement";
import { cn } from "@/lib/utils";

const LINK_CLASS = "font-medium text-[#4F46E5] underline underline-offset-2";
const ICON_BTN =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]";

export function BusinessNameGenerator() {
  const { state: st, setState, reset } = useToolState<NameGenState>({
    storageKey: "sp:tool:name-generator:v1",
    defaults: NAME_GEN_DEFAULTS,
    sanitize: sanitizeNameGen,
    // Favorites can include the visitor's ideas; keep them on this device, not in the URL.
    urlState: false,
  });
  const set = (patch: Partial<NameGenState>) => setState((s) => ({ ...s, ...patch }));
  const names = useMemo(() => generateNames(st), [st]);
  const [copied, setCopied] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      trackEngagement("tool:name-generator:copy");
    } catch {
      setCopied(null);
    }
  }

  function toggleFavorite(name: string) {
    setState((s) => ({ ...s, favorites: s.favorites.includes(name) ? s.favorites.filter((f) => f !== name) : [...s.favorites, name].slice(0, 50) }));
    trackEngagement("tool:name-generator:favorite");
  }

  const focus = selected ?? st.favorites[0] ?? names[0] ?? null;
  const town = cleanPlace(st.town);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="Where and what" hint="Optional, but local names need a town or region.">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Town or city" value={st.town} onChange={(town) => set({ town })} placeholder="e.g. Mobile" maxLength={32} />
            <TextField label="Region or area name" value={st.region} onChange={(region) => set({ region })} placeholder="e.g. Gulf Coast" maxLength={32} />
          </div>
          <div className="mt-4 space-y-4">
            <Segmented<Specialty>
              label="What you shoot"
              value={st.specialty}
              options={[
                { value: "real-estate", label: "Real estate" },
                { value: "drone", label: "Drone" },
                { value: "video", label: "Video" },
                { value: "all", label: "All of it" },
              ]}
              onChange={(specialty) => {
                set({ specialty });
                trackEngagement("tool:name-generator:generated");
              }}
            />
            <Segmented<NameStyle>
              label="Style"
              value={st.style}
              options={[
                { value: "classic", label: "Classic" },
                { value: "modern", label: "Modern" },
                { value: "local", label: "Local" },
                { value: "premium", label: "Premium" },
              ]}
              onChange={(style) => {
                set({ style });
                trackEngagement("tool:name-generator:generated");
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              set({ round: st.round + 1 });
              setSelected(null);
              trackEngagement("tool:name-generator:regenerate", { once: false });
            }}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-5 text-[0.95rem] font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            <RefreshCw className="h-4 w-4" aria-hidden /> New names
          </button>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">The same inputs always give the same list, so you can come back to it. Generated in your browser.</p>
        </Step>

        <Step n={2} title="Before you pick" hint="Checks to run on your shortlist. This tool can't tell you if a name is free to use.">
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>
              Search the name and close variations in{" "}
              <a href={USPTO_SEARCH} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                USPTO Trademark Search
              </a>
              . Similar names for similar services count, not only exact matches.
            </li>
            <li>Search your state&apos;s business entity records (usually on the Secretary of State&apos;s website) and do a plain web search.</li>
            <li>
              Look up the domain in{" "}
              <a href={ICANN_LOOKUP} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                ICANN Lookup
              </a>{" "}
              to see if it&apos;s registered, then check the social handles you want.
            </li>
            <li>
              Read the SBA&apos;s{" "}
              <a href={SBA_NAME_GUIDE} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                guide to choosing a business name
              </a>{" "}
              for the entity name, DBA, trademark and domain steps.
            </li>
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-[#64748B]">Not legal advice. For a name you plan to invest in, a trademark attorney can run a full clearance search.</p>
        </Step>
      </div>

      <div className="min-w-0 space-y-4">
        <section aria-labelledby="names-results" className="rounded-3xl bg-[#E9EDF5] p-2 sm:p-5">
          <div className="rounded-2xl bg-[#0B1124] p-5 text-white sm:p-6" aria-live="polite">
            <h2 id="names-results" className="text-sm font-medium text-slate-300">
              {focus ? "Preview" : "Names"}
            </h2>
            {focus ? (
              <>
                <p className="mt-1 text-3xl font-bold tracking-tight [text-wrap:balance]">{focus}</p>
                <dl className="mt-4 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-400">As a web address</dt>
                    <dd className="mt-0.5 break-all font-mono text-slate-100">{handleFor(focus)}.com</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">As a social handle</dt>
                    <dd className="mt-0.5 break-all font-mono text-slate-100">@{handleFor(focus).slice(0, 30)}</dd>
                  </div>
                </dl>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                  {nameNotes(focus, town).map((n) => (
                    <li key={n.text} className={cn("rounded-full px-2.5 py-1", n.tone === "warn" ? "bg-amber-400/10 text-amber-200" : "bg-white/10 text-slate-300")}>
                      {n.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">A preview of how it reads, not an availability check. Look it up before you buy anything.</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-300">No names yet.</p>
            )}
          </div>

          {st.favorites.length ? (
            <div className="mt-4 rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-[#0F172A]">Your shortlist ({st.favorites.length})</h3>
                <button
                  type="button"
                  onClick={() => copyText(st.favorites.join("\n"), "__favorites")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                >
                  {copied === "__favorites" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  {copied === "__favorites" ? "Copied" : "Copy all"}
                </button>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {st.favorites.map((f) => (
                  <li key={f} className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] py-1 pl-3 pr-1 text-sm text-[#312E81]">
                    <button type="button" onClick={() => setSelected(f)} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                      {f}
                    </button>
                    <button type="button" onClick={() => toggleFavorite(f)} aria-label={`Remove ${f} from shortlist`} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                      <span aria-hidden>×</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-4 rounded-2xl bg-white p-2 sm:p-3">
            <p className="px-3 pb-2 pt-2 text-sm text-[#64748B]">
              {names.length} names. Star the ones you like; select a name to preview it.
            </p>
            <ul className="grid gap-1 sm:grid-cols-2">
              {names.map((n) => {
                const fav = st.favorites.includes(n);
                return (
                  <li key={n} className={cn("flex min-h-11 items-center gap-1 rounded-xl pl-3", focus === n ? "bg-[#EEF2FF]" : "hover:bg-[#F8FAFC]")}>
                    <button
                      type="button"
                      onClick={() => setSelected(n)}
                      aria-pressed={focus === n}
                      className="min-w-0 flex-1 truncate rounded py-2 text-left text-[0.95rem] font-medium text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                    >
                      {n}
                    </button>
                    <button type="button" onClick={() => copyText(n, n)} aria-label={`Copy ${n}`} className={ICON_BTN}>
                      {copied === n ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                    </button>
                    <button type="button" onClick={() => toggleFavorite(n)} aria-pressed={fav} aria-label={fav ? `Remove ${n} from shortlist` : `Add ${n} to shortlist`} className={ICON_BTN}>
                      <Star className={cn("h-4 w-4", fav && "fill-amber-400 text-amber-500")} aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="sr-only" aria-live="polite">
            {copied ? "Copied to the clipboard." : ""}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#475569]">
            <span>Saved on this device only. Nothing is sent to us.</span>
            <button
              type="button"
              onClick={() => {
                reset();
                setSelected(null);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-medium hover:bg-white/70 hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
