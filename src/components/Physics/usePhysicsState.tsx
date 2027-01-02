'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  applyLocalAction,
  loadLocalState,
} from '@/lib/study/local-state'
import type { SectionState } from '@/components/Study/StudySection'

export type PhysicsStateHook = {
  state: SectionState | null
  error: string | null
  /** 'signed-in' syncs via /api/state; 'local' keeps progress in
   * this browser; null until the first load resolves. */
  mode: 'signed-in' | 'local' | null
  act: (action: Record<string, unknown>) => Promise<boolean>
  reload: () => Promise<void>
}

/**
 * Physics progress state, section key 'physics'. Signed in:
 * /api/state sync. Signed out (401) or auth unavailable:
 * browser-local state with the same action semantics, merged
 * into the account later by LocalMergePrompt. Same contract as
 * the apologetics hook.
 */
export function usePhysicsState(): PhysicsStateHook {
  const [state, setState] = useState<SectionState | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [mode, setMode] = useState<'signed-in' | 'local' | null>(null)
  const modeRef = useRef<'signed-in' | 'local' | null>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/state?section=physics')
      if (res.ok) {
        const body = (await res.json()) as { state: SectionState }
        modeRef.current = 'signed-in'
        setMode('signed-in')
        setState(body.state)
        setError(null)
        return
      }
      if (res.status !== 401) throw new Error(`HTTP ${res.status}`)
    } catch {
      // Fall through to local mode.
    }
    modeRef.current = 'local'
    setMode('local')
    setState(loadLocalState('physics'))
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const act = useCallback(
    async (action: Record<string, unknown>): Promise<boolean> => {
      if (modeRef.current === 'local') {
        // applyLocalAction loads, mutates, and saves local state.
        setState(applyLocalAction('physics', action))
        setError(null)
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: 'physics', action }),
        })
        const body = (await res.json().catch(() => null)) as {
          state?: SectionState
          error?: string
        } | null
        if (res.ok && body?.state) {
          setState(body.state)
          setError(null)
          return true
        }
        setError(
          body?.error ??
            'Could not save progress. Your change was not synced; please retry.',
        )
        return false
      } catch {
        setError(
          'Could not save progress (network error). Your change was not synced; please retry.',
        )
        return false
      }
    },
    [],
  )

  return { state, error, mode, act, reload: load }
}

export function SyncNotice({ error }: { error: string | null }) {
  if (!error) return null
  return (
    <p className="sf-feedback sf-feedback-wrong" role="alert">
      {error}
    </p>
  )
}
