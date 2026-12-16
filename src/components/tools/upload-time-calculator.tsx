"use client";

import { useId, useMemo } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  BITRATE_PRESETS,
  calculateUpload,
  formatDuration,
  formatSize,
  newItem,
  sanitizeUploadState,
  uploadSeconds,
  UPLOAD_DEFAULTS,
  type UploadItem,
  type UploadState,
} from "@/lib/tools/upload-time";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField, Segmented, TextField } from "@/components/tools/controls";
import { Step } from "@/components/tools/studio";
import { trackEngagement } from "@/lib/analytics/engagement";

const COMPARE_SPEEDS = [10, 25, 50, 100, 300, 1000];

function PresetSelect({ value, onPick }: { value: number; onPick: (mbps: number) => void }) {
  const id = useId();
  const match = BITRATE_PRESETS.find((p) => p.mbps === value);
  return (
    <div className="min-w-0 sm:col-span-2">
      <label htmlFor={id} className="block text-sm font-medium text-[#334155]">
        Example bitrate (optional)
      </label>
      <select
        id={id}
        value={match ? match.id : ""}
        onChange={(e) => {
          const p = BITRATE_PRESETS.find((x) => x.id === e.target.value);
          if (p) onPick(p.mbps);
        }}
        className="mt-1.5 min-h-11 w-full min-w-0 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-[0.95rem] text-[#0F172A] outline-none focus-visible:border-[#818CF8] focus-visible:ring-4 focus-visible:ring-[#4F46E5]/12"
      >
        <option value="">Custom ({value.toLocaleString("en-US")} Mbps)</option>
        <optgroup label="YouTube recommended upload bitrates (SDR)">
          {BITRATE_PRESETS.filter((p) => p.group === "youtube").map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}: {p.mbps} Mbps
            </option>
          ))}
        </optgroup>
        <optgroup label="Drone camera maximums (manufacturer specs)">
          {BITRATE_PRESETS.filter((p) => p.group === "camera").map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}: {p.mbps.toLocaleString("en-US")} Mbps
            </option>
          ))}
        </optgroup>
      </select>
      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">Examples only. Your camera or export settings decide the real bitrate: check the file&apos;s info if you can.</p>
    </div>
  );
}

function ItemCard({ item, index, sizeMB, canRemove, onChange, onRemove }: { item: UploadItem; index: number; sizeMB: number; canRemove: boolean; onChange: (patch: Partial<UploadItem>) => void; onRemove: () => void }) {
  const title = item.label.trim() || `File ${index + 1}`;
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-[#0F172A]">
          {title} <span className="font-normal text-[#64748B]">· {formatSize(sizeMB)}</span>
        </p>
        {canRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${title}`}
            className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#64748B] hover:bg-white hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove
          </button>
        ) : null}
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <TextField label="Name (optional)" value={item.label} onChange={(label) => onChange({ label })} placeholder="e.g. Listing video" maxLength={60} />
        <NumberField label="How many files like this" value={item.count} onChange={(count) => onChange({ count })} min={0} max={10000} integer />
        <Segmented
          label="Work out the size from"
          value={item.mode}
          options={[
            { value: "bitrate", label: "Bitrate and length" },
            { value: "size", label: "Known file size" },
          ]}
          onChange={(mode) => onChange({ mode })}
          wide
        />
        {item.mode === "bitrate" ? (
          <>
            <PresetSelect value={item.bitrateMbps} onPick={(bitrateMbps) => onChange({ bitrateMbps })} />
            <NumberField label="Video bitrate" suffix="Mbps" value={item.bitrateMbps} onChange={(bitrateMbps) => onChange({ bitrateMbps })} max={10000} hint="Megabits per second." wide />
            <NumberField label="Length: minutes" suffix="min" value={item.minutes} onChange={(minutes) => onChange({ minutes })} max={1440} integer />
            <NumberField label="Length: seconds" suffix="sec" value={item.seconds} onChange={(seconds) => onChange({ seconds })} max={59} integer />
          </>
        ) : (
          <NumberField label="File size" suffix="GB" value={item.sizeGB} onChange={(sizeGB) => onChange({ sizeGB })} max={100000} hint="Use 0.5 for 500 MB." wide />
        )}
      </div>
    </div>
  );
}

export function UploadTimeCalculator() {
  const { state: st, setState, reset } = useToolState<UploadState>({ storageKey: "sp:tool:upload-time:v1", defaults: UPLOAD_DEFAULTS, sanitize: sanitizeUploadState, urlState: false });
  const r = useMemo(() => calculateUpload(st), [st]);

  function set(patch: Partial<UploadState>) {
    setState((s) => ({ ...s, ...patch }));
    trackEngagement("tool:upload-time:calculated");
  }
  function setItem(id: string, patch: Partial<UploadItem>) {
    setState((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));
    trackEngagement("tool:upload-time:calculated");
  }

  const full = uploadSeconds(r.totalMB, st.uploadMbps, 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <Step n={1} title="What are you uploading?" hint="Add each clip or file type. Use the count for several files of the same kind, like ten 1-minute drone clips.">
          <div className="space-y-4">
            {st.items.map((item, i) => (
              <ItemCard
                key={item.id}
                item={item}
                index={i}
                sizeMB={r.perItemMB[i] ?? 0}
                canRemove={st.items.length > 1}
                onChange={(patch) => setItem(item.id, patch)}
                onRemove={() => set({ items: st.items.filter((x) => x.id !== item.id) })}
              />
            ))}
          </div>
          {st.items.length < 20 ? (
            <button
              type="button"
              onClick={() => set({ items: [...st.items, newItem({ label: "" })] })}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[#C7D2FE] bg-white px-4 text-sm font-semibold text-[#4F46E5] hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <Plus className="h-4 w-4" aria-hidden /> Add another file
            </button>
          ) : null}
        </Step>

        <Step n={2} title="Your connection" hint="Run a speed test on the network you'll upload from and use the upload number, not the download number.">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Upload speed" suffix="Mbps" value={st.uploadMbps} onChange={(uploadMbps) => set({ uploadMbps })} max={100000} />
            <NumberField
              label="Speed you actually get"
              suffix="%"
              value={st.efficiencyPct}
              onChange={(efficiencyPct) => set({ efficiencyPct })}
              min={10}
              max={100}
              hint="An assumption, 85% by default, for overhead, Wi-Fi and other traffic."
            />
          </div>
        </Step>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[#475569] hover:bg-white hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
        </button>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <section aria-labelledby="upload-results" className="rounded-3xl bg-[#0B1124] p-5 text-white sm:p-7">
          <h2 id="upload-results" className="text-sm font-medium text-slate-300">
            Estimated upload time
          </h2>
          <div aria-live="polite">
            <p className="mt-1 text-4xl font-bold tracking-tight tabular-nums">{formatDuration(r.seconds)}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {r.totalFiles.toLocaleString("en-US")} {r.totalFiles === 1 ? "file" : "files"}, <span className="font-semibold text-white">{formatSize(r.totalMB)}</span> in total, at{" "}
              {r.effectiveMbps.toLocaleString("en-US", { maximumFractionDigits: 1 })} Mbps ({st.efficiencyPct}% of {st.uploadMbps.toLocaleString("en-US")} Mbps).
              {full !== null && st.efficiencyPct < 100 ? <> At the full line speed it would take {formatDuration(full)}.</> : null}
            </p>
          </div>

          <figure className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-sm">
              <caption className="border-b border-white/10 px-4 py-2.5 text-left text-xs font-medium text-slate-300">Same upload at other speeds ({st.efficiencyPct}% efficiency)</caption>
              <thead>
                <tr className="text-left text-xs text-slate-400">
                  <th scope="col" className="px-4 py-2 font-medium">
                    Upload speed
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-medium">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 tabular-nums">
                {COMPARE_SPEEDS.map((mbps) => (
                  <tr key={mbps} className={mbps === st.uploadMbps ? "bg-white/5" : undefined}>
                    <th scope="row" className="px-4 py-2 text-left font-normal text-slate-300">
                      {mbps >= 1000 ? `${mbps / 1000} Gbps` : `${mbps} Mbps`}
                    </th>
                    <td className="px-4 py-2 text-right text-white">{formatDuration(uploadSeconds(r.totalMB, mbps, st.efficiencyPct))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Units: 1 GB = 1,000 MB and 1 MB = 8 megabits, the decimal units internet speeds are sold in. Size = bitrate (Mbps) × seconds ÷ 8. Audio and
            container overhead add a little on top of the video bitrate.
          </p>
        </section>
      </div>
    </div>
  );
}
