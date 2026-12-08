import { AlertTriangle, Info, MonitorSmartphone } from 'lucide-react'
import type { StudioCapabilities } from '../capabilities'

export function UnsupportedBrowser({
  capabilities,
  onExit,
}: {
  capabilities: StudioCapabilities
  onExit: () => void
}) {
  const isPhone = capabilities.coarsePointer && capabilities.smallScreen
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-lg">
        <div className="mb-4 flex items-center gap-3">
          {isPhone ? (
            <MonitorSmartphone className="h-6 w-6 text-primary" aria-hidden />
          ) : (
            <AlertTriangle className="h-6 w-6 text-amber-400" aria-hidden />
          )}
          <h1 className="text-lg font-semibold text-foreground">
            {isPhone ? 'Open Studio on a computer to edit' : 'This browser can’t run the Studio editor'}
          </h1>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          {isPhone
            ? 'Video editing needs a larger screen and a mouse or trackpad. You can still browse projects, watch exports and read client feedback from your phone.'
            : 'Studio edits and exports video inside your browser, so it needs a few modern browser features. Google Chrome or Microsoft Edge on a Mac or Windows computer works best.'}
        </p>
        <ul className="mb-6 space-y-2">
          {capabilities.blockers.map((reason) => (
            <li key={reason} className="flex gap-2 text-sm text-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onExit}
          className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Back to Studio projects
        </button>
      </div>
    </div>
  )
}
