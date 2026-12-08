/**
 * Brand tab: business branding (from ShootPortal Settings) and reusable agent/client
 * kits. Applying a kit updates the video's branding layers in place (text, logo,
 * headshot, watermark) — no rebuild. Branding layers are tagged, so they can be
 * removed for an unbranded/MLS version in one click.
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import { BadgeCheck, EyeOff, ImagePlus, Loader2, Save, Trash2, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { TextItem, TimelineItem, ImageItem } from '@/types/timeline'
import { useItemsStore } from '@/features/timeline/stores/items-store'
import { addItem } from '@/features/timeline/stores/timeline-actions'
import { getHostConfig, hostApi } from '../host'
import { importBrandAsset } from '../library-import'
import { canvasSize, refreshMediaLibrary, removeItems, updateItem } from '../timeline-helpers'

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

export function BrandPanel() {
  const config = getHostConfig()
  const [business, setBusiness] = useState<{ kit: KitData; logoUrl: string | null } | null>(null)
  const [kits, setKits] = useState<KitView[]>([])
  const [selection, setSelection] = useState<Selection>({ kind: 'business' })
  const [draft, setDraft] = useState<KitData & { name?: string }>({})
  const [images, setImages] = useState<{ logoUrl: string | null; headshotUrl: string | null }>({ logoUrl: null, headshotUrl: null })
  const [busy, setBusy] = useState<string | null>(null)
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
      setDraft({ ...(business?.kit ?? {}), name: 'Business branding' })
      setImages({ logoUrl: business?.logoUrl ?? null, headshotUrl: null })
    } else if (selection.kind === 'kit') {
      const kit = kits.find((k) => k.id === selection.id)
      setDraft({ ...(kit?.kit ?? {}), name: kit?.name })
      setImages({ logoUrl: kit?.images.logoUrl ?? null, headshotUrl: kit?.images.headshotUrl ?? null })
    } else {
      setDraft({ name: 'New agent kit', primaryColor: business?.kit.primaryColor })
      setImages({ logoUrl: null, headshotUrl: null })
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
  }, [selection, kits, business, config.project.shootportalProjectId])

  const editable = selection.kind !== 'business'

  const uploadImage = async (field: 'logoPath' | 'headshotPath') => {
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
      const res = await fetch(`${config.apiBase}/brand-kits/assets`, { method: 'POST', credentials: 'same-origin', body: file })
      const data = (await res.json()) as { path?: string; url?: string; error?: string }
      if (!res.ok || !data.path) throw new Error(data.error || 'Upload failed')
      setDraft((d) => ({ ...d, [field]: data.path }))
      setImages((im) => ({ ...im, [field === 'logoPath' ? 'logoUrl' : 'headshotUrl']: data.url ?? null }))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setBusy(null)
    }
  }

  const save = async () => {
    setBusy('save')
    try {
      const { name, ...kit } = draft
      if (selection.kind === 'new') {
        const res = await hostApi<{ id: string }>('/brand-kits', { method: 'POST', json: { kind: 'agent', name: name || 'Agent kit', kit } })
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
      // Logo layers → this kit's logo.
      if (images.logoUrl) {
        const logo = await importBrandAsset({ url: images.logoUrl, fileName: 'logo.png' }, config.projectId)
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
            const tracks = useItemsStore.getState().tracks
            const top = [...tracks].filter((t) => (t.kind ?? 'video') === 'video').sort((a, b) => a.order - b.order)[0]
            if (top) {
              addItem({
                id: crypto.randomUUID(),
                type: 'image',
                trackId: top.id,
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
        {editable && (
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
            return (
              <button
                key={field}
                type="button"
                disabled={!editable || busy === field}
                onClick={() => void uploadImage(field)}
                className="flex aspect-video flex-col items-center justify-center gap-1 overflow-hidden rounded-md border border-dashed border-border text-[11px] text-muted-foreground hover:border-primary disabled:hover:border-border"
              >
                {url ? <img src={url} alt="" className="max-h-full max-w-full object-contain" /> : <ImagePlus className="h-4 w-4" />}
                {!url && (field === 'logoPath' ? 'Logo' : 'Headshot')}
              </button>
            )
          })}
        </div>
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-[11px] text-muted-foreground" htmlFor={`sp-kit-${f.key}`}>
              {f.label}
            </label>
            <Input
              id={`sp-kit-${f.key}`}
              className="h-8 text-xs"
              disabled={!editable}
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
              disabled={!editable}
              value={draft.primaryColor ?? '#1d4ed8'}
              onChange={(e) => setDraft((d) => ({ ...d, primaryColor: e.target.value }))}
              className="h-6 w-8 rounded border border-border bg-transparent"
            />
          </label>
          <label className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <input type="checkbox" disabled={!editable} checked={!!draft.watermark} onChange={(e) => setDraft((d) => ({ ...d, watermark: e.target.checked }))} />
            Logo watermark
          </label>
        </div>
      </div>
      <div className="space-y-1 border-t border-border p-2">
        {editable && (
          <Button size="sm" variant="outline" className="h-8 w-full text-[11px]" disabled={busy === 'save'} onClick={() => void save()}>
            {busy === 'save' ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Save className="mr-1 h-3 w-3" />} Save kit
          </Button>
        )}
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
    </div>
  )
}
