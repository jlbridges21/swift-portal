/** Small cross-component store for Studio session facts (capabilities, active brand kit, panels). */

import { create } from 'zustand'
import type { StudioCapabilities } from './capabilities'

interface StudioSessionState {
  capabilities: StudioCapabilities | null
  setCapabilities: (capabilities: StudioCapabilities) => void
}

export const useStudioSessionStore = create<StudioSessionState>((set) => ({
  capabilities: null,
  setCapabilities: (capabilities) => set({ capabilities }),
}))
