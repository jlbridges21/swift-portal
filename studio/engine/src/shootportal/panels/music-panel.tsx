/**
 * Music tab: the built-in CC0 library (preview, favorites, filters, add/replace),
 * the user's own music, and beat tools (markers + snap cuts to the beat).
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { AudioLines, Heart, Loader2, Music2, Pause, Play, Plus, Replace, Search, Upload, Wand2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/shared/ui/cn'
import { MUSIC_VIBES, type MusicTrack } from '@sp-catalog/music'
import { getBuiltInTemplate } from '@sp-catalog/templates'
import { getHostConfig, hostApi } from '../host'
import { importLocalFileCopy, importMusicTrack, pickLocalFiles } from '../library-import'
import { addMusicToTimeline, refreshMediaLibrary } from '../timeline-helpers'
import { addBeatMarkers, beatsForMedia, clearBeatMarkers, findMusicItem, snapCutsToBeats, timelineBeats } from '../audio/beat-sync'

const CATEGORY_LABEL = Object.fromEntries(MUSIC_VIBES.map((v) => [v.id, v.label])) as Record<MusicTrack['category'], string>

function fmt(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`
}

export function MusicPanel() {
  const config = getHostConfig()
  const [tracks, setTracks] = useState<MusicTrack[] | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<MusicTrack['category'] | 'all' | 'favorites' | 'recommended'>('all')
  const [playing, setPlaying] = useState<string | null>(null)
  const [position, setPosition] = useState(0)
  const [busy, setBusy] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const template = getBuiltInTemplate(config.project.templateId)

  useEffect(() => {
    void hostApi<{ tracks: MusicTrack[] }>('/music').then((d) => setTracks(d.tracks)).catch(() => setTracks([]))
    void hostApi<{ prefs: { favoriteMusic?: string[] } }>('/preferences')
      .then((d) => setFavorites(d.prefs.favoriteMusic ?? []))
      .catch(() => undefined)
    if (template) setCategory('recommended')
    return () => {
      audioRef.current?.pause()
    }
  }, [template])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (tracks ?? []).filter((t) => {
      if (category === 'favorites' && !favorites.includes(t.id)) return false
      if (category === 'recommended' && template && !t.moods.some((m) => template.musicMoods.includes(m))) return false
      if (category !== 'all' && category !== 'favorites' && category !== 'recommended' && t.category !== category) return false
      return !q || [t.title, t.artist, t.description].some((v) => v.toLowerCase().includes(q))
    })
  }, [tracks, query, category, favorites, template])

  const togglePlay = (track: MusicTrack) => {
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

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]
    setFavorites(next)
    void hostApi('/preferences', { method: 'PATCH', json: { favoriteMusic: next } }).catch(() => undefined)
  }

  const use = async (track: MusicTrack, replace: boolean) => {
    setBusy(track.id)
    try {
      const media = await importMusicTrack({ id: track.id, url: track.url, fileName: `${track.title}.mp3`, fileSize: track.fileBytes }, config.projectId)
      await refreshMediaLibrary()
      await addMusicToTimeline(media, { replace })
      toast.success(replace ? `Soundtrack set to “${track.title}”` : `“${track.title}” added`)
    } catch (e) {
      toast.error('Could not add the track', { description: e instanceof Error ? e.message : undefined })
    } finally {
      setBusy(null)
    }
  }

  const addOwnMusic = async () => {
    try {
      const handles = await pickLocalFiles({ 'audio/*': ['.mp3', '.m4a', '.aac', '.wav', '.ogg', '.flac'] }, false)
      const { mediaLibraryService } = await import('@/features/media-library/services/media-library-service')
      let media
      if (handles === null) {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = 'audio/*'
        const file = await new Promise<File | null>((resolve) => {
          input.onchange = () => resolve(input.files?.[0] ?? null)
          input.click()
        })
        if (!file) return
        media = await importLocalFileCopy(file, config.projectId)
      } else {
        if (!handles[0]) return
        media = await mediaLibraryService.importMediaWithHandle(handles[0], config.projectId)
      }
      await refreshMediaLibrary()
      await addMusicToTimeline(media, { replace: true })
      toast.success('Your music was added as the soundtrack')
    } catch (e) {
      toast.error('Could not add your music', { description: e instanceof Error ? e.message : undefined })
    }
  }

  const beatTool = async (action: 'markers' | 'downbeats' | 'subtle' | 'energetic' | 'clear') => {
    if (action === 'clear') {
      clearBeatMarkers()
      return
    }
    const music = findMusicItem()
    if (!music?.mediaId) {
      toast.info('Add music to the timeline first.')
      return
    }
    setBusy('beats')
    try {
      const analysis = await beatsForMedia(music.mediaId)
      const beats = timelineBeats(analysis, music)
      if (analysis.confidence < 0.25) {
        toast.warning('This track has no steady beat', { description: 'Cuts were left as they are. Try a more rhythmic track.' })
        return
      }
      if (action === 'markers' || action === 'downbeats') {
        const n = addBeatMarkers(beats, action === 'downbeats')
        toast.success(`${n} beat markers added (≈${Math.round(analysis.bpm)} BPM)`)
      } else {
        const moved = snapCutsToBeats(beats, action)
        toast.success(moved ? `${moved} cuts moved onto the beat` : 'Cuts already line up with the beat')
      }
    } catch (e) {
      toast.error('Beat analysis failed', { description: e instanceof Error ? e.message : undefined })
    } finally {
      setBusy(null)
    }
  }

  const chips: Array<{ id: typeof category; label: string }> = [
    ...(template ? [{ id: 'recommended' as const, label: `For ${template.name}` }] : []),
    { id: 'all', label: 'All' },
    { id: 'favorites', label: 'Favorites' },
    ...(Object.keys(CATEGORY_LABEL) as MusicTrack['category'][]).map((c) => ({ id: c, label: CATEGORY_LABEL[c] })),
  ]

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2 border-b border-border p-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search music" aria-label="Search music" className="h-8 pl-7 text-xs" />
        </div>
        <div className="flex flex-wrap gap-1">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={cn('rounded-full border px-2 py-0.5 text-[11px]', category === c.id ? 'border-primary bg-primary/20 text-foreground' : 'border-border text-muted-foreground')}
            >
              {c.label}
            </button>
          ))}
        </div>
        {MUSIC_VIBES.find((v) => v.id === category) && (
          <p className="mt-1 text-[11px] text-muted-foreground">{MUSIC_VIBES.find((v) => v.id === category)!.description}</p>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tracks === null ? (
          <p className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading music…
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {list.map((t) => (
              <li key={t.id} className="p-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => togglePlay(t)}
                    aria-label={playing === t.id ? `Pause ${t.title}` : `Preview ${t.title}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-foreground hover:bg-primary/30"
                  >
                    {playing === t.id ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-foreground">{t.title}</p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {t.artist} · {fmt(t.durationSeconds)}
                      {t.bpm ? ` · ≈${t.bpm} BPM` : ''} · {CATEGORY_LABEL[t.category]}
                    </p>
                  </div>
                  <button type="button" aria-label="Favorite" aria-pressed={favorites.includes(t.id)} onClick={() => toggleFavorite(t.id)} className="text-muted-foreground hover:text-rose-400">
                    <Heart className={cn('h-3.5 w-3.5', favorites.includes(t.id) && 'fill-rose-400 text-rose-400')} />
                  </button>
                </div>
                {playing === t.id && (
                  <input
                    type="range"
                    aria-label="Scrub preview"
                    min={0}
                    max={t.durationSeconds}
                    step={0.1}
                    value={position}
                    onChange={(e) => {
                      if (audioRef.current) audioRef.current.currentTime = Number(e.target.value)
                    }}
                    className="mt-2 w-full accent-[var(--primary)]"
                  />
                )}
                <div className="mt-2 flex gap-1">
                  <Button size="sm" variant="outline" className="h-7 flex-1 text-[11px]" disabled={busy === t.id} onClick={() => void use(t, true)}>
                    {busy === t.id ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Replace className="mr-1 h-3 w-3" />} Use as soundtrack
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 text-[11px]" disabled={busy === t.id} onClick={() => void use(t, false)} title="Add on another audio track">
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-2 border-t border-border p-2">
        <p className="flex items-center gap-1 text-[11px] font-medium text-foreground">
          <AudioLines className="h-3.5 w-3.5" /> Beat sync
        </p>
        <div className="grid grid-cols-2 gap-1">
          <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={busy === 'beats'} onClick={() => void beatTool('markers')}>
            Show beats
          </Button>
          <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={busy === 'beats'} onClick={() => void beatTool('downbeats')}>
            Downbeats only
          </Button>
          <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={busy === 'beats'} onClick={() => void beatTool('subtle')}>
            <Wand2 className="mr-1 h-3 w-3" /> Snap cuts (subtle)
          </Button>
          <Button size="sm" variant="outline" className="h-7 text-[11px]" disabled={busy === 'beats'} onClick={() => void beatTool('energetic')}>
            <Wand2 className="mr-1 h-3 w-3" /> Snap (energetic)
          </Button>
        </div>
        <button type="button" className="text-[10px] text-muted-foreground underline" onClick={() => void beatTool('clear')}>
          Remove beat markers
        </button>
        <Button size="sm" variant="secondary" className="h-8 w-full text-[11px]" onClick={() => void addOwnMusic()}>
          <Upload className="mr-1 h-3.5 w-3.5" /> Use your own music
        </Button>
        <p className="flex items-start gap-1 text-[10px] leading-snug text-muted-foreground">
          <Music2 className="mt-0.5 h-3 w-3 shrink-0" />
          Built-in tracks are CC0 (free for commercial use). For your own music, make sure you have the rights to use it in client videos.
        </p>
      </div>
    </div>
  )
}
