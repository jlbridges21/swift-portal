/**
 * Brand tab: business branding (from ShootPortal Settings) and reusable agent/client
 * kits. Applying a kit updates the video's branding layers in place (text, logo,
 * headshot, watermark) — no rebuild. Branding layers are tagged, so they can be
 * removed for an unbranded/MLS version in one click.
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import { BadgeCheck, CloudDownload, EyeOff, HardDrive, ImagePlus, Loader2, Save, Trash2, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { TextItem, TimelineItem, ImageItem } from '@/types/timeline'
import type { MediaMetadata } from '@/types/storage'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { addItem } from '@/features/timeline/stores/timeline-actions'
import { getHostConfig, hostApi } from '../host'
import { importBrandAsset, importLibraryAsset, signLibraryAsset } from '../library-import'
import { importFiles } from '../wizard/footage-import'
import { mediaLibraryService } from '@/features/media-library/services/media-library-service'
import { canvasSize, freeVideoTrack, refreshMediaLibrary, removeItems, updateItem } from '../timeline-helpers'

interface KitData {
  businessName?: string
  agentName?: string
  brokerage?: string
  phone?: string
  email?: string
  website?: string
  cta?: string
  primaryColor?: string
  accentColor?: string
  logoPath?: string | null
  headshotPath?: string | null
  watermark?: boolean
}

interface KitView {
  id: string
  kind: 'business' | 'agent'
  name: string
  clientId: string | null
  kit: KitData
  images: { logoUrl: string | null; headshotUrl: string | null; brokerageLogoUrl: string | null }
}

type Selection = { kind: 'business' } | { kind: 'kit'; id: string } | { kind: 'new' }

type SpItem = TimelineItem & { sp?: { overlay?: string; brand?: boolean } }

export function brandItems(): SpItem[] {
  return (useItemsStore.getState().items as SpItem[]).filter((i) => i.sp?.brand)
}

type ImageField = 'logoPath' | 'headshotPath'

/** Agent details typed in Quick Edit / template setup on this computer (see setup-wizard). */
function wizardDetails(projectId: string): Partial<KitData> {
  try {
    const saved = JSON.parse(localStorage.getItem(`sp-studio:generation:${projectId}`) ?? 'null') as {
      info?: Record<string, string>
    } | null
    const info = saved?.info ?? {}
    const out: Partial<KitData> = {}
    if (info.agent?.trim()) out.agentName = info.agent.trim()
    if (info.phone?.trim()) out.phone = info.phone.trim()
    if (info.brokerage?.trim()) out.brokerage = info.brokerage.trim()
    if (info.cta?.trim()) out.cta = info.cta.trim()
    return out
  } catch {
    return {}
  }
}

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

export function BrandPanel() {
  const config = getHostConfig()
  const [business, setBusiness] = useState<{ kit: KitData; logoUrl: string | null } | null>(null)
  const [kits, setKits] = useState<KitView[]>([])
  const [selection, setSelection] = useState<Selection>({ kind: 'business' })
  const [draft, setDraft] = useState<KitData & { name?: string }>({})
  const [images, setImages] = useState<{ logoUrl: string | null; headshotUrl: string | null }>({ logoUrl: null, headshotUrl: null })
  const [busy, setBusy] = useState<string | null>(null)
  // Images picked for this video (already in the project's media): applied directly.
  const [picked, setPicked] = useState<{ logoPath?: MediaMetadata; headshotPath?: MediaMetadata }>({})
  const [libraryFor, setLibraryFor] = useState<ImageField | null>(null)
  const brandCount = useItemsStore((s) => (s.items as SpItem[]).filter((i) => i.sp?.brand).length)

  const load = useCallback(async () => {
    const data = await hostApi<{ business: { kit: KitData; logoUrl: string | null }; kits: KitView[] }>('/brand-kits')
    setBusiness(data.business)
    setKits(data.kits)
    return data
  }, [])

  useEffect(() => {
    void load().then((data) => {
      const initial = config.project.brandKitId && data.kits.some((k) => k.id === config.project.brandKitId)
        ? ({ kind: 'kit', id: config.project.brandKitId } as Selection)
        : ({ kind: 'business' } as Selection)
      setSelection(initial)
    }).catch(() => toast.error('Could not load brand kits'))
  }, [load, config.project.brandKitId])

  // Pre-fill a new agent kit from the linked project's client profile (Marketing Kit data).
  useEffect(() => {
    if (selection.kind === 'business') {
      // Business branding comes from Settings; the agent details typed in Quick Edit fill
      // in (and override) the per-video fields so they don't have to be typed twice.
      setDraft({ ...(business?.kit ?? {}), ...wizardDetails(config.projectId), name: 'Business branding' })
      setImages({ logoUrl: business?.logoUrl ?? null, headshotUrl: null })
      setPicked({})
    } else if (selection.kind === 'kit') {
      const kit = kits.find((k) => k.id === selection.id)
      setDraft({ ...(kit?.kit ?? {}), name: kit?.name })
      setImages({ logoUrl: kit?.images.logoUrl ?? null, headshotUrl: kit?.images.headshotUrl ?? null })
      setPicked({})
    } else {
      setDraft({ name: 'New agent kit', primaryColor: business?.kit.primaryColor, ...wizardDetails(config.projectId) })
      setImages({ logoUrl: null, headshotUrl: null })
      setPicked({})
      if (config.project.shootportalProjectId) {
        void hostApi<{ info: { agent: { name: string; phone: string; email: string; website: string; brokerage: string; headshotUrl: string | null } | null } | null }>(
          `/property-info?projectId=${config.project.shootportalProjectId}`,
        )
          .then(({ info }) => {
            if (!info?.agent) return
            setDraft((d) => ({
              ...d,
              name: info.agent!.name ? `${info.agent!.name}` : d.name,
              agentName: info.agent!.name,
              phone: info.agent!.phone,
              email: info.agent!.email,
              website: info.agent!.website,
              brokerage: info.agent!.brokerage,
            }))
          })
          .catch(() => undefined)
      }
    }
  }, [selection, kits, business, config.project.shootportalProjectId, config.projectId])

  const isKit = selection.kind !== 'business'

  /** Persist an image in the kit's storage (kits are reused across videos). */
  const storeInKit = async (field: ImageField, file: Blob) => {
    const res = await fetch(`${config.apiBase}/brand-kits/assets`, { method: 'POST', credentials: 'same-origin', body: file })
    const data = (await res.json()) as { path?: string; url?: string; error?: string }
    if (!res.ok || !data.path) throw new Error(data.error || 'Upload failed')
    setDraft((d) => ({ ...d, [field]: data.path }))
  }

  const applyPicked = (field: ImageField, media: MediaMetadata, previewUrl: string | null) => {
    setPicked((p) => ({ ...p, [field]: media }))
    setImages((im) => ({ ...im, [field === 'logoPath' ? 'logoUrl' : 'headshotUrl']: previewUrl }))
  }

  const pickFromComputer = async (field: ImageField) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/png,image/jpeg,image/webp'
    const file = await new Promise<File | null>((resolve) => {
      input.onchange = () => resolve(input.files?.[0] ?? null)
      input.click()
    })
    if (!file) return
    setBusy(field)
    try {
      const { media, failed } = await importFiles([file], config.projectId)
      if (!media[0]) throw new Error(failed[0]?.reason ?? 'Could not read the image')
      await refreshMediaLibrary()
      applyPicked(field, media[0], URL.createObjectURL(file))
      if (isKit) await storeInKit(field, file)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setBusy(null)
    }
  }

  const pickFromLibrary = async (field: ImageField, asset: LibraryImage) => {
    setLibraryFor(null)
    setBusy(field)
    try {
      const media = await importLibraryAsset(asset.id, config.projectId)
      await refreshMediaLibrary()
      const local = await mediaLibraryService.getMediaFile(media).catch(() => null)
      applyPicked(field, media, local ? URL.createObjectURL(local) : asset.thumbnailUrl)
      if (isKit) {
        const source = await signLibraryAsset(asset.id)
        const blob = await (await fetch(source.url)).blob()
        await storeInKit(field, blob)
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not use that image')
    } finally {
      setBusy(null)
    }
  }

  const save = async () => {
    setBusy('save')
    try {
      const { name, ...kit } = draft
      if (selection.kind === 'new' || selection.kind === 'business') {
        const kitName = selection.kind === 'business' ? kit.agentName || 'Agent kit' : name || 'Agent kit'
        const res = await hostApi<{ id: string }>('/brand-kits', { method: 'POST', json: { kind: 'agent', name: kitName, kit } })
        await load()
        setSelection({ kind: 'kit', id: res.id })
      } else if (selection.kind === 'kit') {
        await hostApi(`/brand-kits/${selection.id}`, { method: 'PATCH', json: { name, kit } })
        await load()
      }
      toast.success('Brand kit saved')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save')
    } finally {
      setBusy(null)
    }
  }

  const apply = async () => {
    setBusy('apply')
    try {
      const items = useItemsStore.getState().items as SpItem[]
      const agentLine = [draft.agentName || draft.businessName, draft.phone, draft.brokerage].filter(Boolean).join(' · ')
      let changed = 0
      for (const item of items) {
        if (item.type !== 'text') continue
        if (item.sp?.overlay === 'agent-card' && agentLine) {
          updateItem(item.id, { text: agentLine } as Partial<TextItem>)
          changed += 1
        }
        if (item.sp?.overlay === 'cta' && draft.cta) {
          updateItem(item.id, { text: draft.cta } as Partial<TextItem>)
          changed += 1
        }
        if (item.sp?.overlay === 'cta' && draft.primaryColor) {
          updateItem(item.id, { backgroundColor: `${draft.primaryColor}d9` } as Partial<TextItem>)
        }
      }
      // Headshot layers → the chosen headshot (added beside the agent card if missing).
      const headshot = picked.headshotPath
        ? picked.headshotPath
        : images.headshotUrl
          ? await importBrandAsset({ url: images.headshotUrl, fileName: 'headshot.jpg' }, config.projectId)
          : null
      if (headshot) {
        await refreshMediaLibrary()
        const existing = items.filter((i) => i.type === 'image' && i.sp?.overlay === 'agent-card')
        for (const item of existing) {
          updateItem(item.id, { mediaId: headshot.id, sourceWidth: headshot.width || undefined, sourceHeight: headshot.height || undefined } as Partial<ImageItem>)
          changed += 1
        }
        if (existing.length === 0) {
          for (const card of items.filter((i) => i.type === 'text' && i.sp?.overlay === 'agent-card')) {
            const t = card.transform ?? { x: 0, y: 0, width: 0, height: 80 }
            const size = Math.max(60, (t.height ?? 80) * 2.2)
            // Sit above the call to action when one is on screen at the same time.
            const cta = items.find(
              (i) => i.type === 'text' && i.sp?.overlay === 'cta' && i.from < card.from + card.durationInFrames && i.from + i.durationInFrames > card.from,
            )
            const topOf = cta?.transform ? (cta.transform.y ?? 0) - (cta.transform.height ?? 0) / 2 : (t.y ?? 0) - (t.height ?? 80) / 2
            const headY = topOf - (t.height ?? 80) * 0.3 - size / 2
            addItem({
              id: crypto.randomUUID(),
              type: 'image',
              trackId: freeVideoTrack(card.from, card.from + card.durationInFrames),
              from: card.from,
              durationInFrames: card.durationInFrames,
              label: 'Headshot',
              mediaId: headshot.id,
              src: '',
              sourceWidth: headshot.width || undefined,
              sourceHeight: headshot.height || undefined,
              transform: { x: t.x ?? 0, y: headY, width: size, height: size, rotation: 0, opacity: 1, cornerRadius: size / 2 },
              sp: { overlay: 'agent-card', brand: true },
            } as ImageItem & { sp: unknown })
            changed += 1
          }
        }
      }
      // Logo layers → this kit's logo.
      const logo = picked.logoPath
        ? picked.logoPath
        : images.logoUrl
          ? await importBrandAsset({ url: images.logoUrl, fileName: 'logo.png' }, config.projectId)
          : null
      if (logo) {
        await refreshMediaLibrary()
        const logoItems = items.filter((i) => i.type === 'image' && ['logo-intro', 'logo-outro', 'watermark'].includes(i.sp?.overlay ?? ''))
        for (const item of logoItems) {
          updateItem(item.id, { mediaId: logo.id, sourceWidth: logo.width || undefined, sourceHeight: logo.height || undefined } as Partial<ImageItem>)
          changed += 1
        }
        if (draft.watermark && !items.some((i) => i.sp?.overlay === 'watermark')) {
          const { width, height } = canvasSize()
          const end = items.filter((i) => i.type !== 'audio').reduce((m, i) => Math.max(m, i.from + i.durationInFrames), 0)
          if (end > 0 && logo.width && logo.height) {
            const s = Math.min((width * 0.12) / logo.width, (height * 0.08) / logo.height)
            {
              addItem({
                id: crypto.randomUUID(),
                type: 'image',
                trackId: freeVideoTrack(0, end),
                from: 0,
                durationInFrames: end,
                label: 'Watermark',
                mediaId: logo.id,
                src: '',
                sourceWidth: logo.width,
                sourceHeight: logo.height,
                transform: { x: width / 2 - width * 0.06 - (logo.width * s) / 2, y: height / 2 - height * 0.06 - (logo.height * s) / 2, width: logo.width * s, height: logo.height * s, rotation: 0, opacity: 0.75 },
                sp: { overlay: 'watermark', brand: true },
              } as ImageItem & { sp: unknown })
              changed += 1
            }
          }
        }
      }
      if (selection.kind === 'kit') {
        await hostApi(`/projects/${config.projectId}`, { method: 'PATCH', json: { brandKitId: selection.id } }).catch(() => undefined)
      }
      toast.success(changed ? `Branding applied to ${changed} layer${changed === 1 ? '' : 's'}` : 'No branding layers to update yet', {
        description: changed ? undefined : 'Templates and Quick Edit add agent, logo and call-to-action layers you can brand here.',
      })
    } catch (e) {
      toast.error('Could not apply branding', { description: e instanceof Error ? e.message : undefined })
    } finally {
      setBusy(null)
    }
  }

  const removeBranding = () => {
    const ids = brandItems().map((i) => i.id)
    if (!ids.length) return
    removeItems(ids)
    toast.success(`Removed ${ids.length} branding layer${ids.length === 1 ? '' : 's'}`, { description: 'Undo with ⌘Z / Ctrl+Z.' })
  }

  const fields: Array<{ key: keyof KitData; label: string; placeholder?: string }> = useMemo(
    () => [
      { key: 'agentName', label: 'Agent name' },
      { key: 'brokerage', label: 'Brokerage' },
      { key: 'businessName', label: 'Business name' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email' },
      { key: 'website', label: 'Website' },
      { key: 'cta', label: 'Call to action', placeholder: 'Schedule a private showing' },
    ],
    [],
  )

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2 border-b border-border p-2">
        <label className="text-[11px] text-muted-foreground" htmlFor="sp-kit-select">
          Brand kit
        </label>
        <select
          id="sp-kit-select"
          className="h-8 w-full rounded-md border border-border bg-background px-2 text-xs"
          value={selection.kind === 'kit' ? selection.id : selection.kind}
          onChange={(e) => {
            const v = e.target.value
            setSelection(v === 'business' ? { kind: 'business' } : v === 'new' ? { kind: 'new' } : { kind: 'kit', id: v })
          }}
        >
          <option value="business">{business?.kit.businessName ?? 'Your business'} (Settings)</option>
          {kits.map((k) => (
            <option key={k.id} value={k.id}>
              {k.name}
            </option>
          ))}
          <option value="new">+ New agent / client kit</option>
        </select>
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-2">
        {selection.kind === 'business' && (
          <p className="text-[11px] text-muted-foreground">Business branding comes from ShootPortal Settings → Branding. Create an agent kit to brand videos for a client.</p>
        )}
        {isKit && (
          <div>
            <label className="text-[11px] text-muted-foreground" htmlFor="sp-kit-name">
              Kit name
            </label>
            <Input id="sp-kit-name" className="h-8 text-xs" value={draft.name ?? ''} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          {(['logoPath', 'headshotPath'] as const).map((field) => {
            const url = field === 'logoPath' ? images.logoUrl : images.headshotUrl
            const label = field === 'logoPath' ? 'Logo' : 'Headshot'
            return (
              <div
                key={field}
                className="group relative flex aspect-video flex-col items-center justify-center gap-1 overflow-hidden rounded-md border border-dashed border-border text-[11px] text-muted-foreground focus-within:border-primary hover:border-primary"
              >
                {busy === field ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : url ? (
                  <img src={url} alt={label} className="max-h-full max-w-full object-contain" />
                ) : (
                  <>
                    <ImagePlus className="h-4 w-4" />
                    {label}
                  </>
                )}
                {/* Choices appear on hover (and on keyboard focus). */}
                <div className="absolute inset-0 flex flex-col items-stretch justify-center gap-1 bg-background/90 p-1.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
                  <button
                    type="button"
                    disabled={busy === field}
                    onClick={() => setLibraryFor(field)}
                    className="flex items-center justify-center gap-1 rounded border border-border bg-secondary px-1 py-1 text-[10px] text-foreground hover:bg-accent"
                  >
                    <CloudDownload className="h-3 w-3" /> Upload from library
                  </button>
                  <button
                    type="button"
                    disabled={busy === field}
                    onClick={() => void pickFromComputer(field)}
                    className="flex items-center justify-center gap-1 rounded border border-border bg-secondary px-1 py-1 text-[10px] text-foreground hover:bg-accent"
                  >
                    <HardDrive className="h-3 w-3" /> Upload from computer
                  </button>
                </div>
              </div>
            )
          })}
        </div>
        {selection.kind === 'business' && (
          <p className="text-[10px] text-muted-foreground">Changes here apply to this video only. Save them as an agent kit to reuse them.</p>
        )}
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-[11px] text-muted-foreground" htmlFor={`sp-kit-${f.key}`}>
              {f.label}
            </label>
            <Input
              id={`sp-kit-${f.key}`}
              className="h-8 text-xs"
              placeholder={f.placeholder}
              value={(draft[f.key] as string | undefined) ?? ''}
              onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
            />
          </div>
        ))}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
            Brand color
            <input
              type="color"
              value={draft.primaryColor ?? '#1d4ed8'}
              onChange={(e) => setDraft((d) => ({ ...d, primaryColor: e.target.value }))}
              className="h-6 w-8 rounded border border-border bg-transparent"
            />
          </label>
          <label className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <input type="checkbox" checked={!!draft.watermark} onChange={(e) => setDraft((d) => ({ ...d, watermark: e.target.checked }))} />
            Logo watermark
          </label>
        </div>
      </div>
      <div className="space-y-1 border-t border-border p-2">
        <Button size="sm" variant="outline" className="h-8 w-full text-[11px]" disabled={busy === 'save'} onClick={() => void save()}>
          {busy === 'save' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Save className="mr-1 h-3 w-3" />}{' '}
          {isKit ? 'Save kit' : 'Save as agent kit'}
        </Button>
        <Button size="sm" className="h-8 w-full text-[11px]" disabled={busy === 'apply'} onClick={() => void apply()}>
          {busy === 'apply' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Wand2 className="mr-1 h-3 w-3" />} Apply to this video
        </Button>
        <Button size="sm" variant="ghost" className="h-8 w-full text-[11px]" disabled={brandCount === 0} onClick={removeBranding}>
          <EyeOff className="mr-1 h-3 w-3" /> Remove branding ({brandCount})
        </Button>
        {selection.kind === 'kit' && (
          <button
            type="button"
            className="flex w-full items-center justify-center gap-1 text-[10px] text-muted-foreground hover:text-red-400"
            onClick={async () => {
              await hostApi(`/brand-kits/${selection.id}`, { method: 'DELETE' }).catch(() => undefined)
              await load()
              setSelection({ kind: 'business' })
            }}
          >
            <Trash2 className="h-3 w-3" /> Delete this kit
          </button>
        )}
        <p className="flex items-start gap-1 text-[10px] leading-snug text-muted-foreground">
          <BadgeCheck className="mt-0.5 h-3 w-3 shrink-0" /> Branding layers are tagged so unbranded / MLS versions can drop them automatically. Branding burned into the footage itself (signs, vehicles) can't be removed.
        </p>
      </div>
      <LibraryImageDialog
        open={libraryFor !== null}
        title={libraryFor === 'headshotPath' ? 'Choose a headshot' : 'Choose a logo'}
        onClose={() => setLibraryFor(null)}
        onPick={(asset) => libraryFor && void pickFromLibrary(libraryFor, asset)}
      />
    </div>
  )
}

interface LibraryImage {
  id: string
  title: string
  thumbnailUrl: string | null
  mimeType: string | null
}

/** Photos from the ShootPortal media library (JPEG/PNG/WebP only; RAW can't be used as a logo). */
function LibraryImageDialog({ open, title, onClose, onPick }: { open: boolean; title: string; onClose: () => void; onPick: (asset: LibraryImage) => void }) {
  const [assets, setAssets] = useState<LibraryImage[] | null>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    if (!open || assets) return
    void hostApi<{ assets: Array<LibraryImage & { kind: string }> }>('/media?project=all&type=photo')
      .then((d) => setAssets(d.assets.filter((a) => !a.mimeType || IMAGE_TYPES.has(a.mimeType))))
      .catch(() => setAssets([]))
  }, [open, assets])
  const list = (assets ?? []).filter((a) => !query.trim() || a.title.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>From your ShootPortal media library.</DialogDescription>
        </DialogHeader>
        <Input placeholder="Search photos" value={query} onChange={(e) => setQuery(e.target.value)} className="h-8 text-xs" />
        {assets === null ? (
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        ) : list.length === 0 ? (
          <p className="text-xs text-muted-foreground">No photos found.</p>
        ) : (
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {list.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  title={a.title}
                  onClick={() => onPick(a)}
                  className="block aspect-square w-full overflow-hidden rounded border border-border bg-black hover:border-primary"
                >
                  {a.thumbnailUrl ? (
                    <img src={a.thumbnailUrl} alt={a.title} className="h-full w-full object-contain" loading="lazy" />
                  ) : (
                    <span className="flex h-full items-center justify-center p-1 text-[10px] text-muted-foreground">{a.title}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  )
}
