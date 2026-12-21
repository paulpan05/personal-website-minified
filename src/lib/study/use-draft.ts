'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  draftStorageKey,
  parseDraft,
  pickNewestDraft,
  type DraftKind,
  type DraftRecord,
} from '@/lib/study/draft-logic'

export type DraftStatus =
  | 'loading'
  | 'saved' // synced to D1
  | 'saving'
  | 'local-only' // D1 unavailable (e.g. migration 0008 not applied yet)
  | 'restored'

const SYNC_DEBOUNCE_MS = 800

/**
 * Draft persistence for one piece of in-progress work.
 * Edits save to localStorage immediately and sync to D1 debounced
 * (POST /api/study/drafts). On mount/key change the newest of
 * localStorage vs D1 is restored. If the drafts API is unavailable
 * (503, e.g. migration 0008 pending) drafts stay local-only and the
 * status says so — work is never silently dropped. A beforeunload
 * guard arms only while a sync is pending.
 */
export function useDraft<T>(options: {
  kind: DraftKind
  itemId: string
  language?: string
  initial: T
  /** Ignore drafts at/before this timestamp (saved-row updated_at). */
  baselineUpdatedAt?: string
}) {
  const { kind, itemId, language = '', baselineUpdatedAt } = options
  const key = draftStorageKey(kind, itemId, language)
  const [value, setValueState] = useState<T>(options.initial)
  const [status, setStatus] = useState<DraftStatus>('loading')
  const initialRef = useRef(options.initial)
  const valueRef = useRef(value)
  const pendingRef = useRef<DraftRecord<T> | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hydratedKeyRef = useRef<string | null>(null)

  const sync = useCallback(
    async (record: DraftRecord<T>, keepalive = false) => {
      try {
        const res = await fetch('/api/study/drafts', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            kind,
            itemId,
            language,
            payload: record.payload,
            updatedAt: record.updatedAt,
          }),
          keepalive,
        })
        if (!res.ok) throw new Error(`draft sync ${res.status}`)
        if (pendingRef.current?.updatedAt === record.updatedAt) {
          pendingRef.current = null
          setStatus('saved')
        }
      } catch {
        // Local copy is already saved; surface local-only, keep pending
        // so beforeunload still warns and the next edit retries.
        setStatus('local-only')
      }
    },
    [itemId, kind, language],
  )

  // Hydrate on mount / key change: local first (instant), then D1.
  useEffect(() => {
    let cancelled = false
    hydratedKeyRef.current = null
    // One-time rename migration: rubric drafts used kind 'sd-rubric'
    // before migration 0009; move the local copy to the current key.
    if (kind === 'system-design-rubric' && !window.localStorage.getItem(key)) {
      const oldKey = `study-draft:sd-rubric:${itemId}:${language}`
      const old = window.localStorage.getItem(oldKey)
      if (old) {
        window.localStorage.setItem(key, old)
        window.localStorage.removeItem(oldKey)
      }
    }
    const local = parseDraft<T>(window.localStorage.getItem(key))
    const localPick = pickNewestDraft(local, null, baselineUpdatedAt)
    const frame = requestAnimationFrame(() => {
      if (cancelled) return
      setStatus('loading')
      if (localPick) {
        setValueState(localPick.payload)
        valueRef.current = localPick.payload
        setStatus('restored')
      } else {
        setValueState(initialRef.current)
        valueRef.current = initialRef.current
      }
    })
    void (async () => {
      let remote: DraftRecord<T> | null = null
      let remoteOk = false
      try {
        const params = new URLSearchParams({ kind, itemId, language })
        const res = await fetch(`/api/study/drafts?${params}`)
        if (res.ok) {
          remoteOk = true
          const body = (await res.json()) as {
            draft: DraftRecord<T> | null
          }
          remote = body.draft
        }
      } catch {
        remoteOk = false
      }
      if (cancelled) return
      hydratedKeyRef.current = key
      const newest = pickNewestDraft(local, remote, baselineUpdatedAt)
      // Don't clobber edits made while the fetch was in flight.
      if (newest && !pendingRef.current) {
        if (newest !== localPick) {
          setValueState(newest.payload)
          valueRef.current = newest.payload
          window.localStorage.setItem(key, JSON.stringify(newest))
          setStatus('restored')
        } else if (localPick) {
          setStatus(remoteOk ? 'saved' : 'local-only')
        } else {
          setStatus(remoteOk ? 'saved' : 'local-only')
        }
      } else if (!pendingRef.current) {
        setStatus(remoteOk ? 'saved' : 'local-only')
      }
    })()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
    // initial/baseline are mount-time inputs for this key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved =
        typeof next === 'function'
          ? (next as (prev: T) => T)(valueRef.current)
          : next
      valueRef.current = resolved
      setValueState(resolved)
      const record: DraftRecord<T> = {
        payload: resolved,
        updatedAt: new Date().toISOString(),
      }
      try {
        window.localStorage.setItem(key, JSON.stringify(record))
      } catch {
        // Storage full/blocked: D1 sync below still runs.
      }
      pendingRef.current = record
      setStatus('saving')
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => void sync(record), SYNC_DEBOUNCE_MS)
    },
    [key, sync],
  )

  // Flush pending sync on page hide; warn on unload only if unsynced.
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (pendingRef.current) {
        e.preventDefault()
        void sync(pendingRef.current, true)
      }
    }
    const onPageHide = () => {
      if (pendingRef.current) void sync(pendingRef.current, true)
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('pagehide', onPageHide)
      if (timerRef.current) clearTimeout(timerRef.current)
      if (pendingRef.current) void sync(pendingRef.current, true)
    }
  }, [sync])

  return { value, setValue, status }
}

export function draftStatusLabel(status: DraftStatus): string {
  switch (status) {
    case 'loading':
      return 'Loading draft…'
    case 'saving':
      return 'Saving draft…'
    case 'saved':
      return 'Draft saved'
    case 'restored':
      return 'Draft restored'
    case 'local-only':
      return 'Draft saved on this device only'
  }
}
