import { lazy, memo, Suspense, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Activity, SlidersHorizontal, Sparkles } from 'lucide-react'
import { maybeHostConfig } from '@/shootportal/host'
import { useEditorStore } from '@/shared/state/editor'
import { useColorPlayheadAutoSelect } from '../hooks/use-color-playhead-auto-select'
import { ColorGradePanel } from './properties-sidebar/color-grade-panel'

// ShootPortal Studio: a plain-language "Simple" mode next to the full grading controls.
const SimpleColorPanel = lazy(() =>
  import('@/shootportal/panels/simple-color').then((module) => ({ default: module.SimpleColorPanel })),
)
const MODE_KEY = 'sp-studio:color-mode'

function readMode(): 'simple' | 'advanced' {
  try {
    return localStorage.getItem(MODE_KEY) === 'advanced' ? 'advanced' : 'simple'
  } catch {
    return 'simple'
  }
}

export const ColorGradingDock = memo(function ColorGradingDock() {
  const { t } = useTranslation()
  useColorPlayheadAutoSelect()
  const studio = !!maybeHostConfig()
  const [mode, setMode] = useState<'simple' | 'advanced'>(() => (studio ? readMode() : 'advanced'))
  const scopesOpen = useEditorStore((s) => s.colorScopesOpen)

  const choose = (next: 'simple' | 'advanced') => {
    setMode(next)
    try {
      localStorage.setItem(MODE_KEY, next)
    } catch {
      /* ignore */
    }
  }

  return (
    <section
      className="panel-bg flex h-full min-h-0 flex-col border-t border-border"
      aria-label={t('editor.colorPanel.dockLabel')}
      data-testid="color-grading-dock"
    >
      {studio && (
        <div className="flex items-center gap-2 border-b border-border px-2 py-1">
          <div className="flex overflow-hidden rounded-md border border-border text-xs" role="tablist" aria-label="Color controls">
            {(
              [
                ['simple', 'Simple', Sparkles],
                ['advanced', 'Advanced', SlidersHorizontal],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => choose(id)}
                className={`flex items-center gap-1 px-2.5 py-1 ${mode === id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent'}`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>
          <span className="hidden text-[11px] text-muted-foreground md:inline">
            {mode === 'simple' ? 'Looks, LUTs and quick adjustments.' : 'Color wheels, curves, HSL and keyframes.'}
          </span>
          <button
            type="button"
            onClick={() => useEditorStore.getState().setColorScopesOpen(!scopesOpen)}
            aria-pressed={scopesOpen}
            title="Waveform, parade and vectorscope next to the preview"
            className={`ml-auto flex items-center gap-1 rounded-md border px-2 py-1 text-xs ${scopesOpen ? 'border-primary bg-primary/15 text-foreground' : 'border-border text-muted-foreground hover:bg-accent'}`}
          >
            <Activity className="h-3.5 w-3.5" /> {scopesOpen ? 'Hide scopes' : 'Show scopes'}
          </button>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-hidden p-2">
        {mode === 'simple' ? (
          <Suspense fallback={null}>
            <SimpleColorPanel />
          </Suspense>
        ) : (
          <ColorGradePanel layout="dock" />
        )}
      </div>
    </section>
  )
})
