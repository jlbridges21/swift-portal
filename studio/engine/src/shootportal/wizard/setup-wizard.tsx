/**
 * First-run wizard for Quick Edit and template projects:
 *   1. Footage   — ShootPortal library and/or this computer (files, folders, drag & drop)
 *   2. Review    — local analysis: role guesses with confidence, quality warnings,
 *                  include/exclude/pin, manual role changes
 *   3. Options   — video type & style (Quick Edit), length, music, text, branding,
 *                  camera color profile
 *   4. Generate  — real, fully editable timeline
 * "Skip to the editor" is always available.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CloudDownload, FolderOpen, HardDrive, Loader2, Pause, Pin, Play, Sparkles, Upload } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/shared/ui/cn'
import type { MediaMetadata } from '@/types/storage'
import { getMediaForProject } from '@/infrastructure/storage'
import { mediaLibraryService } from '@/features/media-library/services/media-library-service'
import { BUILT_IN_TEMPLATES, getBuiltInTemplate } from '@sp-catalog/templates'
import { parseTemplateRef, sanitizeCustomTemplateDefinition, type CustomTemplateDefinition } from '@sp-catalog/custom-template'
import { customTemplateShell, resolveCustomGraphics } from '../generator/compose-custom'
import { EDITING_STYLES, QUICK_DURATIONS, QUICK_VIDEO_TYPES, getEditingStyle } from '@sp-catalog/styles'
import { MUSIC_TRACKS, MUSIC_VIBES, recommendTracks, type MusicTrack } from '@sp-catalog/music'
import { FOOTAGE_ROLE_LABELS, type EditingStyleId, type FootageRole, type MusicMood, type OverlayKind } from '@sp-catalog/types'
import { getHostConfig, hostApi } from '../host'
import { importLibraryAsset } from '../library-import'
import type { ClipAnalysis } from '../analysis/clip-analysis'
import { SOURCE_PROFILES, type SourceProfileId } from '../color/source-profiles'
import { DJI_LUT_DOWNLOAD_URL, getImportedLut, importLutFile } from '../color/lut-library'
import { applyStyle } from '../generator/compose'
import { analyzeClips, generateVideo } from '../generator/run-generation'
import { canPickFolders, importFromDrop, importFromFolder, importFromPicker, type ImportProgress } from './footage-import'

type Step = 'footage' | 'review' | 'options' | 'generating'

interface ClipRow {
  media: MediaMetadata
  analysis: ClipAnalysis | null
  error: string | null
  role?: FootageRole
  excluded: boolean
  pinned: boolean
  order: number
}

const WARNING_LABEL: Record<string, string> = {
  overexposed: 'Overexposed',
  underexposed: 'Too dark',
  blurry: 'Soft focus',
  shaky: 'Shaky',
  'low-resolution': 'Low resolution',
  vertical: 'Vertical',
}

const GEN_KEY = (projectId: string) => `sp-studio:generation:${projectId}`

interface SavedGeneration {
  videoType?: string
  styleId?: EditingStyleId
  durationId?: string
  customDuration?: string
  musicId?: string | null
  profile?: SourceProfileId
  includeBranding?: boolean
  seed?: number
  info?: Record<string, string>
  stillsMode?: 'hold' | 'montage'
  stillSeconds?: number
  rows?: Array<{ id: string; role?: FootageRole; excluded?: boolean; pinned?: boolean }>
}

function readSavedGeneration(projectId: string): SavedGeneration | null {
  try {
    return JSON.parse(localStorage.getItem(GEN_KEY(projectId)) ?? 'null') as SavedGeneration | null
  } catch {
    return null
  }
}

export function SetupWizard({ onDone, onSkip, regenerate = false }: { onDone: () => void; onSkip: () => void; regenerate?: boolean }) {
  const config = getHostConfig()
  const isTemplate = config.project.creationMode === 'template'
  const templateRef = parseTemplateRef(config.project.templateId)
  // Saved business template ("custom:<uuid>"): fixed shot slots + graphics, fetched once.
  const [saved, setSaved] = useState<{ id: string; name: string; definition: CustomTemplateDefinition } | null>(null)
  const [savedError, setSavedError] = useState<string | null>(null)
  useEffect(() => {
    if (templateRef?.kind !== 'custom') return
    void hostApi<{ template: { id: string; name: string; definition: unknown } }>(`/templates/${templateRef.id}`)
      .then(({ template: t }) => {
        const definition = sanitizeCustomTemplateDefinition(t.definition)
        if (definition) setSaved({ id: t.id, name: t.name, definition })
        else setSavedError('This saved template could not be read. You can still make a Quick Edit.')
      })
      .catch(() => setSavedError('This saved template is no longer available. You can still make a Quick Edit.'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.project.templateId])
  const template0 = saved
    ? customTemplateShell(saved.id, saved.name, saved.definition)
    : templateRef?.kind === 'built-in'
      ? getBuiltInTemplate(templateRef.id)
      : undefined
  const [step, setStep] = useState<Step>('footage')
  const [media, setMedia] = useState<MediaMetadata[]>([])
  const [rows, setRows] = useState<ClipRow[]>([])
  const [importing, setImporting] = useState<ImportProgress | null>(null)
  const [analysis, setAnalysis] = useState<{ done: number; total: number; name: string } | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  // Options (Regenerate starts from the choices used last time on this computer)
  const [prev] = useState(() => (regenerate ? readSavedGeneration(config.projectId) : null))
  const [videoType, setVideoType] = useState(prev?.videoType ?? QUICK_VIDEO_TYPES[0]!.id)
  const [styleId, setStyleId] = useState<EditingStyleId>(prev?.styleId ?? QUICK_VIDEO_TYPES[0]!.defaultStyle)
  const template = useMemo(() => {
    if (isTemplate && template0) return template0
    const type = QUICK_VIDEO_TYPES.find((t) => t.id === videoType)!
    return applyStyle(getBuiltInTemplate(type.templateId) ?? BUILT_IN_TEMPLATES[0]!, styleId, getEditingStyle(styleId))
  }, [isTemplate, template0, videoType, styleId])
  const [durationId, setDurationId] = useState<string>(prev?.durationId ?? (isTemplate && template0 ? String(template0.defaultDuration) : 'auto'))
  const [customDuration, setCustomDuration] = useState(prev?.customDuration ?? '')
  const [musicId, setMusicId] = useState<string | null>(prev?.musicId ?? null)
  // Until the user picks a track, the pick follows the video type's recommendation.
  const [musicTouched, setMusicTouched] = useState(prev?.musicId !== undefined)
  const text: Partial<Record<OverlayKind, string>> = {}
  const [info, setInfo] = useState({ address: '', price: '', beds: '', baths: '', sqft: '', agent: '', phone: '', brokerage: '', cta: '', acreage: '', title: '', progress: '', ...(prev?.info ?? {}) })
  const [includeBranding, setIncludeBranding] = useState(prev?.includeBranding ?? true)
  const [brand, setBrand] = useState<{ primaryColor: string; accentColor: string | null; logoUrl: string | null; headshotUrl: string | null }>({
    primaryColor: config.brand.primaryColor,
    accentColor: config.brand.accentColor,
    logoUrl: config.brand.logoUrl,
    headshotUrl: null,
  })
  const [profile, setProfile] = useState<SourceProfileId>(prev?.profile ?? 'standard')
  const [stillsMode, setStillsMode] = useState<'hold' | 'montage'>(prev?.stillsMode ?? 'hold')
  const [stillSeconds, setStillSeconds] = useState(prev?.stillSeconds ?? 3)
  const [limitedRange, setLimitedRange] = useState(true)
  const [hasDlogM, setHasDlogM] = useState(false)
  const [seed] = useState(() => Math.floor(Math.random() * 1e9))
  const [genStep, setGenStep] = useState('')

  useEffect(() => {
    void getMediaForProject(config.projectId).then(setMedia).catch(() => undefined)
    void getImportedLut('dji-dlog-m').then((l) => setHasDlogM(!!l))
    // Pre-fill text from the linked ShootPortal project (read-only).
    if (config.project.shootportalProjectId) {
      void hostApi<{ info: { address: string; locality: string; price: string | null; beds: string | null; baths: string | null; sqft: string | null; lotSize: string | null; agent: { name: string; phone: string; brokerage: string; headshotUrl: string | null } | null } | null }>(
        `/property-info?projectId=${config.project.shootportalProjectId}`,
      )
        .then(({ info: p }) => {
          if (!p || prev?.info) return
          setInfo((i) => ({
            ...i,
            address: [p.address, p.locality].filter(Boolean).join(', '),
            price: p.price ?? '',
            beds: p.beds ?? '',
            baths: p.baths ?? '',
            sqft: p.sqft ?? '',
            acreage: p.lotSize ?? '',
            agent: p.agent?.name ?? '',
            phone: p.agent?.phone ?? '',
            brokerage: p.agent?.brokerage ?? '',
          }))
          if (p.agent?.headshotUrl) setBrand((b) => ({ ...b, headshotUrl: p.agent!.headshotUrl }))
        })
        .catch(() => undefined)
    }
  }, [config.projectId, config.project.shootportalProjectId])

  useEffect(() => {
    if (saved) {
      setMusicId(saved.definition.musicTrackId)
      return
    }
    const rec = recommendTracks(template.musicMoods, 1)[0]
    if (!musicTouched) setMusicId(rec?.id ?? null)
  }, [template, saved, musicTouched])

  const addMedia = (list: MediaMetadata[]) => setMedia((prev) => [...prev, ...list.filter((m) => !prev.some((p) => p.id === m.id))])

  const runImport = async (fn: (onProgress: (p: ImportProgress) => void) => Promise<{ media: MediaMetadata[]; failed: Array<{ name: string; reason: string }> }>) => {
    try {
      const { media: imported, failed } = await fn(setImporting)
      addMedia(imported)
      if (failed.length) toast.error(`${failed.length} file(s) could not be imported`, { description: failed.slice(0, 3).map((f) => `${f.name}: ${f.reason}`).join('\n') })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Import failed')
    } finally {
      setImporting(null)
    }
  }

  const startAnalysis = async () => {
    const visual = media.filter((m) => m.mimeType.startsWith('video/') || m.mimeType.startsWith('image/'))
    if (visual.length === 0) {
      toast.info('Add some footage first.')
      return
    }
    setStep('review')
    const controller = new AbortController()
    abortRef.current = controller
    const results = await analyzeClips(visual, (done, total, name) => setAnalysis({ done, total, name }), controller.signal)
    setAnalysis(null)
    setRows(
      visual.map((m, i) => {
        const before = prev?.rows?.find((r) => r.id === m.id)
        return {
          media: m,
          analysis: results.get(m.id)?.analysis ?? null,
          error: results.get(m.id)?.error ?? null,
          excluded: !results.get(m.id)?.analysis || !!before?.excluded,
          pinned: !!before?.pinned,
          ...(before?.role ? { role: before.role } : {}),
          order: i,
        }
      }),
    )
  }

  const targetSeconds = durationId === 'auto' ? null : durationId === 'custom' ? Number(customDuration) || null : Number(durationId)

  const generate = async (nextSeed = seed) => {
    const usable = rows.filter((r) => r.analysis && !r.excluded)
    if (usable.length === 0) {
      toast.error('Include at least one clip.')
      return
    }
    setStep('generating')
    // "549000" or "$549,000" -> "$549,000"; anything else ("Call for price") as typed.
    const price = /^\$?[\d,]+(\.\d+)?$/.test(info.price.trim())
      ? `$${Number(info.price.replace(/[$,]/g, '')).toLocaleString('en-US', { maximumFractionDigits: 0 })}`
      : info.price.trim()
    const specs = [info.beds && `${info.beds} bd`, info.baths && `${info.baths} ba`, info.sqft && `${info.sqft} sq ft`].filter(Boolean).join(' · ')
    const agentLine = [info.agent, info.phone, info.brokerage].filter(Boolean).join(' · ')
    const overlayText: Partial<Record<OverlayKind, string>> = {
      'title-card': info.title || info.address.split(',')[0] || '',
      'address-lower-third': info.address,
      specs,
      price,
      'agent-card': agentLine,
      cta: info.cta || (agentLine ? 'Schedule a private showing' : ''),
      'acreage-label': info.acreage,
      'progress-bar': info.progress,
      'hook-text': info.title || (info.address ? `Inside ${info.address.split(',')[0]}` : ''),
      'just-listed-badge': 'Just Listed',
      'sold-badge': 'Sold',
      'room-label': '',
      'logo-outro': config.brand.businessName,
      'logo-intro': config.brand.businessName,
      'date-label': new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
      'poi-label': '',
      ...text,
    }
    try {
      const { warnings } = await generateVideo(
        {
          projectId: config.projectId,
          template,
          style: isTemplate ? null : getEditingStyle(styleId),
          width: config.project.width,
          height: config.project.height,
          fps: config.project.fps,
          targetSeconds,
          seed: nextSeed,
          clips: usable.map((r) => ({ media: r.media, analysis: r.analysis!, role: r.role, excluded: r.excluded, pinned: r.pinned, order: r.order })),
          musicTrackId: musicId,
          ownMusicMediaId: null,
          stills: { mode: stillsMode, seconds: stillSeconds },
          text: overlayText,
          includeBranding: includeBranding && template.branding !== 'none',
          brand,
          sourceProfile: profile,
          dlogLimitedRange: limitedRange,
          custom: saved
            ? {
                definition: saved.definition,
                graphics: resolveCustomGraphics(
                  saved.definition,
                  {
                    address: info.address,
                    city: info.address.split(',')[1]?.trim() ?? '',
                    price: info.price,
                    beds: info.beds,
                    baths: info.baths,
                    sqft: info.sqft,
                    acreage: info.acreage,
                    agentName: info.agent,
                    agentPhone: info.phone,
                    agentEmail: config.brand.email,
                    brokerage: info.brokerage,
                    businessName: config.brand.businessName,
                    website: config.brand.website,
                    cta: info.cta || (info.agent ? 'Schedule a private showing' : ''),
                    title: info.title || info.address.split(',')[0] || '',
                  },
                  includeBranding,
                ),
              }
            : null,
        },
        setGenStep,
      )
      try {
        const remember: SavedGeneration = {
          videoType, styleId, durationId, customDuration, musicId, profile, includeBranding, seed: nextSeed, info, stillsMode, stillSeconds,
          rows: rows.map((r) => ({ id: r.media.id, role: r.role, excluded: r.excluded, pinned: r.pinned })),
        }
        localStorage.setItem(GEN_KEY(config.projectId), JSON.stringify(remember))
      } catch {
        /* storage full or blocked: Regenerate just starts from defaults */
      }
      void hostApi(`/projects/${config.projectId}`, {
        method: 'PATCH',
        json: {
          settings: {
            generation: { videoType, styleId, durationId, musicId, profile, seed: nextSeed, includeBranding, stillsMode, stillSeconds },
            // Listing / agent details, so the Brand tab and Regenerate can reuse them.
            listing: info,
          },
        },
      }).catch(() => undefined)
      toast.success(regenerate ? 'Your new version is ready' : 'Your first cut is ready', {
        description: warnings.length
          ? warnings.slice(0, 2).join(' ')
          : regenerate
            ? 'Your previous edit is saved in Version history.'
            : 'Every clip, title and transition is editable.',
        duration: 8000,
      })
      onDone()
    } catch (e) {
      toast.error('Could not build the video', { description: e instanceof Error ? e.message : undefined })
      setStep('options')
    }
  }

  const includedCount = rows.filter((r) => r.analysis && !r.excluded).length
  const stillCount = rows.filter((r) => r.analysis && !r.excluded && r.media.mimeType.startsWith('image/')).length

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-primary" />
          <div>
            <h1 className="text-sm font-semibold">{regenerate ? 'Regenerate' : isTemplate && template0 ? `New video · ${template0.name}` : 'Quick Edit'}</h1>
            <p className="text-xs text-muted-foreground">{savedError ?? config.project.name}</p>
          </div>
        </div>
        <ol className="hidden items-center gap-4 text-xs text-muted-foreground md:flex" aria-label="Steps">
          {(['footage', 'review', 'options'] as const).map((s, i) => (
            <li key={s} className={cn('flex items-center gap-1', step === s && 'font-medium text-foreground')}>
              <span className={cn('flex h-5 w-5 items-center justify-center rounded-full border text-[10px]', step === s ? 'border-primary bg-primary text-primary-foreground' : 'border-border')}>{i + 1}</span>
              {s === 'footage' ? 'Footage' : s === 'review' ? 'Review' : 'Style & music'}
            </li>
          ))}
        </ol>
        <Button variant="ghost" size="sm" onClick={onSkip}>
          {regenerate ? 'Back to the editor' : 'Skip to the editor'}
        </Button>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        {step === 'footage' && (
          <section aria-label="Choose footage" className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold">Choose your footage</h2>
              <p className="text-sm text-muted-foreground">Use clips from ShootPortal or from this computer. Footage from your computer stays on your computer.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <LibraryPick onImported={addMedia} />
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragOver(true)
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragOver(false)
                  void runImport((p) => importFromDrop(e.dataTransfer, config.projectId, p))
                }}
                className={cn('flex flex-col gap-3 rounded-xl border border-dashed p-5', dragOver ? 'border-primary bg-primary/10' : 'border-border')}
              >
                <p className="flex items-center gap-2 text-sm font-medium">
                  <HardDrive className="h-4 w-4" /> From this computer
                </p>
                <p className="text-xs text-muted-foreground">Drop videos, photos or a folder here. SD cards and external drives work too.</p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => void runImport((p) => importFromPicker(config.projectId, p))}>
                    <Upload className="mr-1 h-3.5 w-3.5" /> Choose files
                  </Button>
                  {canPickFolders() && (
                    <Button size="sm" variant="outline" onClick={() => void runImport((p) => importFromFolder(config.projectId, p))}>
                      <FolderOpen className="mr-1 h-3.5 w-3.5" /> Import a folder
                    </Button>
                  )}
                </div>
                {importing && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Importing {Math.min(importing.done + 1, importing.total)} of {importing.total}… {importing.current}
                  </p>
                )}
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-medium">In this video ({media.length})</h3>
              {media.length === 0 ? (
                <p className="text-xs text-muted-foreground">Nothing yet.</p>
              ) : (
                <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                  {media.map((m) => (
                    <li key={m.id} className="flex items-center justify-between gap-2 rounded-md border border-border px-2 py-1 text-xs">
                      <span className="truncate">{m.fileName}</span>
                      <span className="shrink-0 tabular-nums text-muted-foreground">
                        {m.width && m.height ? `${m.width}×${m.height}` : ''} {m.duration ? `· ${Math.round(m.duration)}s` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex justify-end">
              <Button onClick={() => void startAnalysis()} disabled={media.length === 0 || !!importing}>
                Analyze footage <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </section>
        )}

        {step === 'review' && (
          <section aria-label="Review footage" className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Here’s what Studio found</h2>
                <p className="text-sm text-muted-foreground">
                  Analysis runs on this computer. Fix any shot type Studio got wrong, exclude clips you don’t want, and pin must-haves.
                </p>
              </div>
              {analysis && (
                <Button variant="outline" size="sm" onClick={() => abortRef.current?.abort()}>
                  Stop
                </Button>
              )}
            </div>
            {analysis ? (
              <div className="space-y-2 rounded-lg border border-border p-4" role="status">
                <p className="text-sm">
                  Analyzing {Math.min(analysis.done + 1, analysis.total)} of {analysis.total}: {analysis.name}
                </p>
                <div className="h-1.5 overflow-hidden rounded bg-muted">
                  <div className="h-full bg-primary transition-all" style={{ width: `${(analysis.done / Math.max(1, analysis.total)) * 100}%` }} />
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-border rounded-lg border border-border">
                {rows.map((r, i) => (
                  <li key={r.media.id} className={cn('flex flex-wrap items-center gap-3 px-3 py-2 text-xs', r.excluded && 'opacity-50')}>
                    <input
                      type="checkbox"
                      aria-label={`Include ${r.media.fileName}`}
                      checked={!r.excluded}
                      disabled={!r.analysis}
                      onChange={() => setRows((list) => list.map((x, j) => (j === i ? { ...x, excluded: !x.excluded } : x)))}
                    />
                    <MediaThumb media={r.media} />
                    <span className="min-w-0 flex-1 truncate font-medium">{r.media.fileName}</span>
                    {r.analysis ? (
                      <>
                        <select
                          aria-label="Shot type"
                          value={r.role ?? r.analysis.role}
                          onChange={(e) => setRows((list) => list.map((x, j) => (j === i ? { ...x, role: e.target.value as FootageRole } : x)))}
                          className="h-7 w-36 rounded border border-border bg-background px-1"
                        >
                          {(Object.keys(FOOTAGE_ROLE_LABELS) as FootageRole[]).map((role) => (
                            <option key={role} value={role}>
                              {FOOTAGE_ROLE_LABELS[role]}
                            </option>
                          ))}
                        </select>
                        <span className={cn('w-36 text-[11px]', !r.role && r.analysis.roleConfidence < 0.4 ? 'text-amber-300' : 'text-muted-foreground')}>
                          {r.role ? 'Set by you' : r.analysis.roleConfidence < 0.4 ? 'Not sure, please check' : `${Math.round(r.analysis.roleConfidence * 100)}% sure`}
                        </span>
                        <span className="text-muted-foreground">Quality {Math.round(r.analysis.score * 100)}</span>
                        {r.analysis.warnings.filter((w) => WARNING_LABEL[w]).map((w) => (
                          <span key={w} className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-200">
                            {WARNING_LABEL[w]}
                          </span>
                        ))}
                        <button
                          type="button"
                          aria-pressed={r.pinned}
                          title="Always include this clip"
                          onClick={() => setRows((list) => list.map((x, j) => (j === i ? { ...x, pinned: !x.pinned, excluded: false } : x)))}
                          className={cn('rounded p-1', r.pinned ? 'text-primary' : 'text-muted-foreground')}
                        >
                          <Pin className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" /> {r.error ?? 'Could not read'}
                        {/decode/i.test(r.error ?? '') ? ' — H.265/10-bit may need Chrome on Apple Silicon or Windows with HEVC support, or re-export as H.264.' : ''}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep('footage')}>
                <ArrowLeft className="mr-1 h-4 w-4" /> Back
              </Button>
              <Button onClick={() => setStep('options')} disabled={!!analysis || includedCount === 0}>
                Continue with {includedCount} clip{includedCount === 1 ? '' : 's'} <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </section>
        )}

        {step === 'options' && (
          <section aria-label="Style and music" className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              {!isTemplate && (
                <>
                  <fieldset>
                    <legend className="mb-2 text-sm font-medium">What kind of video?</legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {QUICK_VIDEO_TYPES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setVideoType(t.id)
                            setStyleId(t.defaultStyle)
                          }}
                          aria-pressed={videoType === t.id}
                          className={cn('rounded-lg border p-2 text-left', videoType === t.id ? 'border-primary bg-primary/10' : 'border-border hover:bg-accent')}
                        >
                          <span className="block text-xs font-medium">{t.name}</span>
                          <span className="block text-[11px] text-muted-foreground">{t.description}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="mb-2 text-sm font-medium">Style</legend>
                    <div className="flex flex-wrap gap-2">
                      {EDITING_STYLES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          title={s.description}
                          onClick={() => setStyleId(s.id)}
                          aria-pressed={styleId === s.id}
                          className={cn('rounded-full border px-3 py-1 text-xs', styleId === s.id ? 'border-primary bg-primary/15' : 'border-border')}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}
              {saved ? (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">Length</legend>
                  <p className="text-xs text-muted-foreground">
                    {template.description} Your saved template keeps its timing, transitions and looks; Studio picks your best clip for each shot.
                  </p>
                </fieldset>
              ) : (
              <fieldset>
                <legend className="mb-2 text-sm font-medium">Length</legend>
                <div className="flex flex-wrap items-center gap-2">
                  {QUICK_DURATIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDurationId(d.id)}
                      aria-pressed={durationId === d.id}
                      className={cn('rounded-full border px-3 py-1 text-xs', durationId === d.id ? 'border-primary bg-primary/15' : 'border-border')}
                    >
                      {d.label}
                    </button>
                  ))}
                  <label className="flex items-center gap-1 text-xs">
                    <input type="radio" checked={durationId === 'custom'} onChange={() => setDurationId('custom')} /> Custom
                    <Input className="h-7 w-16 text-xs" value={customDuration} onChange={(e) => { setCustomDuration(e.target.value.replace(/\D/g, '')); setDurationId('custom') }} placeholder="sec" aria-label="Custom length in seconds" />
                  </label>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">{template.name} works best between {template.durationRange[0]} and {template.durationRange[1]} seconds.</p>
              </fieldset>
              )}
              {stillCount > 0 && !saved && (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">Photos ({stillCount})</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <label className={cn('flex cursor-pointer gap-2 rounded-lg border p-2 text-xs', stillsMode === 'hold' ? 'border-primary bg-primary/10' : 'border-border')}>
                      <input type="radio" name="sp-stills" checked={stillsMode === 'hold'} onChange={() => setStillsMode('hold')} />
                      <span>
                        <span className="block font-medium">Show each photo</span>
                        <span className="text-muted-foreground">Photos mix in with your clips, with a slow push-in.</span>
                        {stillsMode === 'hold' && (
                          <span className="mt-1.5 flex flex-wrap gap-1">
                            {[1.5, 2, 3, 4, 5].map((sec) => (
                              <button
                                key={sec}
                                type="button"
                                aria-pressed={stillSeconds === sec}
                                onClick={() => setStillSeconds(sec)}
                                className={cn('rounded-full border px-2 py-0.5', stillSeconds === sec ? 'border-primary bg-primary/15' : 'border-border')}
                              >
                                {sec} s
                              </button>
                            ))}
                          </span>
                        )}
                      </span>
                    </label>
                    <label className={cn('flex cursor-pointer gap-2 rounded-lg border p-2 text-xs', stillsMode === 'montage' ? 'border-primary bg-primary/10' : 'border-border')}>
                      <input type="radio" name="sp-stills" checked={stillsMode === 'montage'} onChange={() => setStillsMode('montage')} />
                      <span>
                        <span className="block font-medium">Quick photo montage</span>
                        <span className="text-muted-foreground">
                          All photos in a fast run on the beat (about half a second each), right after the opening.
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>
              )}
              <fieldset>
                <legend className="mb-2 text-sm font-medium">Music</legend>
                <MusicPicker
                  value={musicId}
                  onChange={(id) => {
                    setMusicTouched(true)
                    setMusicId(id)
                  }}
                  moods={template.musicMoods}
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {saved
                    ? 'Your template’s music is selected. Shot timing stays as saved, so cuts don’t move to a new beat.'
                    : 'Cuts land on the beat. You can change the music or use your own later in the Music tab.'}
                </p>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">Camera color</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {SOURCE_PROFILES.map((p) => (
                    <label key={p.id} className={cn('flex cursor-pointer gap-2 rounded-lg border p-2 text-xs', profile === p.id ? 'border-primary bg-primary/10' : 'border-border')}>
                      <input type="radio" name="sp-profile" checked={profile === p.id} onChange={() => setProfile(p.id)} />
                      <span>
                        <span className="block font-medium">{p.name}</span>
                        <span className="text-muted-foreground">{p.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {profile === 'dji-dlog' && (
                  <label className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <input type="checkbox" checked={!limitedRange} onChange={(e) => setLimitedRange(!e.target.checked)} /> My files are full range (rare; DJI records limited range by default)
                  </label>
                )}
                {profile === 'dji-dlog-m' && !hasDlogM && (
                  <div className="mt-2 rounded-md border border-amber-500/40 bg-amber-500/10 p-2 text-[11px] text-amber-100">
                    DJI doesn’t publish D-Log M’s math or allow its LUTs to be redistributed, so import DJI’s official LUT once.{' '}
                    <a className="underline" href={DJI_LUT_DOWNLOAD_URL} target="_blank" rel="noreferrer">
                      Download it from dji.com/lut
                    </a>
                    , then{' '}
                    <button
                      type="button"
                      className="underline"
                      onClick={async () => {
                        const input = document.createElement('input')
                        input.type = 'file'
                        input.accept = '.cube'
                        input.onchange = async () => {
                          const file = input.files?.[0]
                          if (!file) return
                          try {
                            await importLutFile(file, 'dji-dlog-m')
                            setHasDlogM(true)
                            toast.success('D-Log M LUT saved on this computer')
                          } catch (e) {
                            toast.error(e instanceof Error ? e.message : 'Could not read the LUT')
                          }
                        }
                        input.click()
                      }}
                    >
                      choose the .cube file
                    </button>
                    .
                  </div>
                )}
              </fieldset>
            </div>
            <aside className="space-y-3 rounded-xl border border-border p-4">
              <h3 className="text-sm font-medium">Listing details</h3>
              <p className="text-[11px] text-muted-foreground">Everything you fill in appears as titles in the video. You can edit or move them in the editor.</p>
              {(
                [
                  ['title', 'Title'],
                  ['address', 'Address'],
                  ['price', 'Price'],
                  ['beds', 'Beds'],
                  ['baths', 'Baths'],
                  ['sqft', 'Sq ft'],
                  ...(template.sections.some((s) => s.overlays?.includes('acreage-label')) ? [['acreage', 'Acreage']] : []),
                  ...(template.sections.some((s) => s.overlays?.includes('progress-bar')) ? [['progress', 'Construction progress (%)']] : []),
                  ['agent', 'Agent name'],
                  ['phone', 'Phone'],
                  ['brokerage', 'Brokerage'],
                  ['cta', 'Call to action'],
                ] as Array<[keyof typeof info, string]>
              ).map(([key, label]) => (
                <label key={key} className="block text-[11px] text-muted-foreground">
                  {label}
                  <Input className="mt-0.5 h-8 text-xs" value={info[key]} onChange={(e) => setInfo((i) => ({ ...i, [key]: e.target.value }))} />
                </label>
              ))}
              <p className="text-[10px] text-muted-foreground">Leave a field blank to skip it. Acreage and boundaries are your annotations, not a survey.</p>
              {template.branding !== 'none' ? (
                <label className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={includeBranding} onChange={(e) => setIncludeBranding(e.target.checked)} /> Include branding (logo, agent, call to action)
                </label>
              ) : (
                <p className="text-[11px] text-muted-foreground">This template is unbranded (no agent, contact or logo).</p>
              )}
            </aside>
            <div className="flex justify-between lg:col-span-2">
              <Button variant="ghost" onClick={() => setStep('review')}>
                <ArrowLeft className="mr-1 h-4 w-4" /> Back
              </Button>
              <Button onClick={() => void generate()}>
                <Sparkles className="mr-1 h-4 w-4" /> Generate video
              </Button>
            </div>
          </section>
        )}

        {step === 'generating' && (
          <section className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center" role="status" aria-live="polite">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <p className="text-sm font-medium">{genStep || 'Starting…'}</p>
            <p className="max-w-sm text-xs text-muted-foreground">Everything Studio creates is a normal, editable timeline. Nothing is uploaded.</p>
          </section>
        )}
      </main>
    </div>
  )
}

interface LibraryAsset {
  id: string
  title: string
  kind: string
  mimeType: string | null
  thumbnailUrl: string | null
  fileSize: number | null
  durationSeconds: number | null
}

/** Browsers decode JPEG, PNG and WebP stills; RAW and HEIC stills are skipped. */
function usable(a: LibraryAsset): boolean {
  if (a.kind !== 'photo') return true
  return !a.mimeType || /^image\/(jpeg|png|webp)$/i.test(a.mimeType)
}

/** Compact ShootPortal-library picker used in the wizard's first step. */
function LibraryPick({ onImported }: { onImported: (media: MediaMetadata[]) => void }) {
  const config = getHostConfig()
  const [projects, setProjects] = useState<Array<{ id: string; name: string }>>([])
  const [projectId, setProjectId] = useState<string>(config.project.shootportalProjectId ?? 'all')
  const [assets, setAssets] = useState<LibraryAsset[] | null>(null)
  const [selected, setSelected] = useState<string[]>([])
  const [kind, setKind] = useState<'all' | 'video' | 'photo'>('all')
  const [progress, setProgress] = useState<string | null>(null)

  useEffect(() => {
    void hostApi<{ projects: Array<{ id: string; name: string }> }>('/shootportal-projects').then((d) => setProjects(d.projects)).catch(() => undefined)
  }, [])
  useEffect(() => {
    setAssets(null)
    void hostApi<{ assets: LibraryAsset[] }>(`/media?project=${projectId}&type=all`)
      .then((d) => {
        setAssets(d.assets)
        // A project's videos are preselected; photos are one click away ("Select all" or tap).
        setSelected(projectId !== 'all' ? d.assets.filter((a) => a.kind === 'video').map((a) => a.id) : [])
      })
      .catch(() => setAssets([]))
  }, [projectId])

  const shown = (assets ?? []).filter((a) => kind === 'all' || a.kind === kind)
  const videoCount = (assets ?? []).filter((a) => a.kind === 'video').length
  const photoCount = (assets ?? []).filter((a) => a.kind === 'photo').length

  const run = async () => {
    const imported: MediaMetadata[] = []
    for (let i = 0; i < selected.length; i += 1) {
      const asset = assets?.find((a) => a.id === selected[i])
      setProgress(`Downloading ${i + 1} of ${selected.length}${asset ? `: ${asset.title}` : ''}`)
      try {
        imported.push(await importLibraryAsset(selected[i]!, config.projectId))
      } catch (e) {
        toast.error(`Could not import ${asset?.title ?? 'a file'}`, { description: e instanceof Error ? e.message : undefined })
      }
    }
    setProgress(null)
    setSelected([])
    onImported(imported)
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-5">
      <p className="flex items-center gap-2 text-sm font-medium">
        <CloudDownload className="h-4 w-4" /> From ShootPortal
      </p>
      <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="h-8 rounded-md border border-border bg-background px-2 text-xs" aria-label="Project">
        <option value="all">All media</option>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1" role="group" aria-label="Show">
          {(['all', 'video', 'photo'] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={cn('rounded-full border px-2 py-0.5 text-[11px]', kind === k ? 'border-primary bg-primary/15' : 'border-border text-muted-foreground')}
            >
              {k === 'all' ? 'All' : k === 'video' ? `Videos (${videoCount})` : `Photos (${photoCount})`}
            </button>
          ))}
        </div>
        {shown.some((a) => usable(a)) && (
          <button
            type="button"
            className="text-[11px] text-primary hover:underline"
            onClick={() => {
              const ids = shown.filter(usable).map((a) => a.id)
              const all = ids.every((id) => selected.includes(id))
              setSelected((s) => (all ? s.filter((id) => !ids.includes(id)) : [...new Set([...s, ...ids])]))
            }}
          >
            {shown.filter(usable).every((a) => selected.includes(a.id)) ? 'Clear' : 'Select all'}
          </button>
        )}
      </div>
      <div className="max-h-56 overflow-y-auto">
        {assets === null ? (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        ) : shown.length === 0 ? (
          <p className="text-xs text-muted-foreground">{assets.length === 0 ? 'No media in this project yet.' : 'Nothing of this type here.'}</p>
        ) : (
          <ul className="grid grid-cols-4 gap-1">
            {shown.map((a) => {
              const ok = usable(a)
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    aria-pressed={selected.includes(a.id)}
                    disabled={!ok}
                    title={ok ? a.title : `${a.title}: RAW photos can't be used in videos. Use the JPEG.`}
                    onClick={() => setSelected((s) => (s.includes(a.id) ? s.filter((x) => x !== a.id) : [...s, a.id]))}
                    className={cn(
                      'relative block aspect-video w-full overflow-hidden rounded border bg-black disabled:cursor-not-allowed disabled:opacity-40',
                      selected.includes(a.id) ? 'border-primary ring-1 ring-primary' : 'border-border',
                    )}
                  >
                    {a.thumbnailUrl ? (
                      <img src={a.thumbnailUrl} alt="" className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <span className="flex h-full items-center justify-center p-0.5 text-[9px] text-muted-foreground">{a.title}</span>
                    )}
                    <span className="absolute bottom-0.5 left-0.5 rounded bg-black/70 px-1 text-[9px] text-white">
                      {a.kind === 'photo' ? 'Photo' : a.durationSeconds ? `${Math.round(a.durationSeconds)}s` : 'Video'}
                    </span>
                    {selected.includes(a.id) && <Check className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-primary text-primary-foreground" />}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {progress ? (
        <p className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> {progress}
        </p>
      ) : (
        <Button size="sm" variant="outline" disabled={selected.length === 0} onClick={() => void run()}>
          Use {selected.length || ''} selected
        </Button>
      )}
    </div>
  )
}

/** Small thumbnail so shot types can be checked at a glance. */
function MediaThumb({ media }: { media: MediaMetadata }) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    let cancelled = false
    void mediaLibraryService
      .getThumbnailBlobUrl(media.id, media.thumbnailId)
      .then((u) => !cancelled && setUrl(u ?? null))
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [media.id, media.thumbnailId])
  return (
    <span className="relative h-9 w-16 shrink-0 overflow-hidden rounded bg-black">
      {url && <img src={url} alt="" className="h-full w-full object-cover" />}
      {media.mimeType.startsWith('image/') && <span className="absolute bottom-0 left-0 bg-black/70 px-0.5 text-[8px] text-white">Photo</span>}
    </span>
  )
}

/** Music choice with listen-before-you-pick previews (one shared <audio>, stops on unmount). */
function MusicPicker({ value, onChange, moods }: { value: string | null; onChange: (id: string | null) => void; moods: MusicMood[] }) {
  const [playing, setPlaying] = useState<string | null>(null)
  const [position, setPosition] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const recommended = useMemo(() => recommendTracks(moods, 6), [moods])
  const [vibe, setVibe] = useState<MusicTrack['category'] | 'recommended'>('recommended')
  const shown = vibe === 'recommended' ? recommended : MUSIC_TRACKS.filter((t) => t.category === vibe)
  const vibeInfo = MUSIC_VIBES.find((v) => v.id === vibe)

  useEffect(
    () => () => {
      audioRef.current?.pause()
      audioRef.current = null
    },
    [],
  )

  const toggle = (track: MusicTrack) => {
    let audio = audioRef.current
    if (!audio) {
      audio = new Audio()
      audio.preload = 'none'
      audio.addEventListener('timeupdate', () => setPosition(audio!.currentTime))
      audio.addEventListener('ended', () => setPlaying(null))
      audioRef.current = audio
    }
    if (playing === track.id) {
      audio.pause()
      setPlaying(null)
      return
    }
    audio.src = track.url
    audio.currentTime = 0
    void audio.play().catch(() => toast.error('Preview could not play.'))
    setPlaying(track.id)
    setPosition(0)
  }

  const row = (t: MusicTrack) => {
    const selected = value === t.id
    return (
      <li key={t.id} className={cn('flex items-center gap-2 px-2 py-1.5', selected && 'bg-primary/10')}>
        <button
          type="button"
          onClick={() => toggle(t)}
          aria-label={playing === t.id ? `Pause ${t.title}` : `Listen to ${t.title}`}
          className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full border', playing === t.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-accent')}
        >
          {playing === t.id ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
        </button>
        <button type="button" onClick={() => onChange(t.id)} aria-pressed={selected} className="min-w-0 flex-1 text-left">
          <span className="block truncate text-xs font-medium">
            {t.title} <span className="font-normal text-muted-foreground">· {t.artist}</span>
          </span>
          <span className="block truncate text-[11px] text-muted-foreground">
            {t.description} {t.bpm ? `· ≈${t.bpm} BPM` : ''} · {Math.floor(t.durationSeconds / 60)}:{String(Math.round(t.durationSeconds % 60)).padStart(2, '0')}
          </span>
          {playing === t.id && (
            <span className="mt-1 block h-1 overflow-hidden rounded bg-muted">
              <span className="block h-full bg-primary" style={{ width: `${Math.min(100, (position / t.durationSeconds) * 100)}%` }} />
            </span>
          )}
        </button>
        {selected ? (
          <span className="flex shrink-0 items-center gap-1 text-[11px] text-primary">
            <Check className="h-3.5 w-3.5" /> Selected
          </span>
        ) : (
          <Button type="button" size="sm" variant="outline" className="h-7 shrink-0 text-[11px]" onClick={() => onChange(t.id)}>
            Use
          </Button>
        )}
      </li>
    )
  }

  const current = MUSIC_TRACKS.find((t) => t.id === value) ?? null
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-2 py-1.5 text-xs">
        <span className="text-muted-foreground">Selected:</span>
        {current ? (
          <>
            <span className="min-w-0 flex-1 truncate font-medium">
              {current.title} <span className="font-normal text-muted-foreground">· {current.artist}</span>
            </span>
            <button
              type="button"
              onClick={() => toggle(current)}
              className="flex shrink-0 items-center gap-1 rounded border border-border px-1.5 py-0.5 text-[11px] hover:bg-accent"
            >
              {playing === current.id ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />} {playing === current.id ? 'Pause' : 'Listen'}
            </button>
          </>
        ) : (
          <span className="flex-1 font-medium">No music</span>
        )}
      </div>
      <div className="border-b border-border px-2 py-1.5">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Music vibe">
          {[{ id: 'recommended' as const, label: 'Recommended' }, ...MUSIC_VIBES].map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={vibe === v.id}
              onClick={() => setVibe(v.id)}
              className={cn('rounded-full border px-2 py-0.5 text-[11px]', vibe === v.id ? 'border-primary bg-primary/15 text-foreground' : 'border-border text-muted-foreground hover:bg-accent')}
            >
              {v.label}
              {v.id !== 'recommended' && <span className="ml-1 opacity-60">{MUSIC_TRACKS.filter((t) => t.category === v.id).length}</span>}
            </button>
          ))}
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {vibeInfo ? vibeInfo.description : 'Tracks that suit the kind of video you picked.'}
        </p>
      </div>
      <div className="max-h-64 overflow-y-auto">
        <ul className="divide-y divide-border">{shown.map(row)}</ul>
      </div>
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-pressed={value === null}
        className={cn('flex w-full items-center gap-2 border-t border-border px-2 py-1.5 text-left text-xs', value === null ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent')}
      >
        {value === null && <Check className="h-3.5 w-3.5" />} No music
      </button>
    </div>
  )
}
