'use client'

import { useCallback, useEffect, useState } from 'react'
import type {
  SectionContext,
  SectionState,
} from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'

/**
 * Earth/Astronomy progress under the stable section key
 * `earth-astronomy` via the shared section-keyed state machinery
 * (mirrors Apologetics/Etch): signed-out progress lives in
 * localStorage immediately; signed-in progress syncs through
 * /api/state (surface-scoped to this key on earth-astronomy hosts),
 * and the hub's LocalMergePrompt offers merging the local copy into
 * the account after sign-in.
 */
export const SECTION = 'earth-astronomy' as const

export function useEarthAstronomyState(): {
  ctx: SectionContext | null
  error: string
} {
  const [state, setState] = useState<SectionState | null>(null)
  const [localMode, setLocalMode] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) {
        setLocalMode(true)
        setState(loadLocalState(SECTION))
        setError('')
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setLocalMode(false)
      setState(body)
      setError('')
    } catch (e) {
      setLocalMode(true)
      setState(loadLocalState(SECTION))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>, opts?: { reload?: boolean }) => {
      if (localMode) {
        setState(applyLocalAction(SECTION, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: SECTION, ...payload }),
        })
        const body = (await res.json().catch(() => ({}))) as { error?: string }
        if (!res.ok) {
          setError(body.error ?? `save failed: ${res.status}`)
          return false
        }
      } catch {
        setError('save failed: network error — change not saved')
        return false
      }
      if (opts?.reload !== false) await load()
      return true
    },
    [load, localMode],
  )

  if (!state) return { ctx: null, error }
  return {
    ctx: { state, signedOut: localMode, post, reload: load, openUnit: () => {} },
    error,
  }
}

export function SyncNotice({ error }: { error: string }) {
  if (!error) return null
  return (
    <p className="ea-alert" role="alert">
      Sync unavailable ({error}) — progress is kept in this browser for now.
    </p>
  )
}

export function unitStatus(
  ctx: SectionContext | null,
  unitId: string,
): 'completed' | 'in progress' | 'not started' {
  const topic = ctx?.state.topics.find((t) => t.topic_id === unitId)
  if (topic?.status === 'done') return 'completed'
  if (topic?.status === 'in-progress') return 'in progress'
  return 'not started'
}

/** Settings key for per-unit client state (quiz answers, lecture
 * position/speed/completed, practice checks). */
export function unitSettingKey(unitId: string, name: string): string {
  return `${SECTION}.${unitId}.${name}`
}
