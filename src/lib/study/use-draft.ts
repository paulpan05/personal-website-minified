'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  draftStorageKey,
  parseDraft,
  pickNewestDraft,
  type DraftKind,
  type DraftRecord,
} from '@/lib/study/draft-logic'
import { signedInProbe } from '@/lib/study/session-probe'

export type DraftStatus =
  | 'loading'
  | 'saved' // synced to D1
  | 'saving'
  | 'local-only' // signed out, or D1 unavailable: kept in this browser
  | 'restored'

const SYNC_DEBOUNCE_MS = 800

/**
 * Draft persistence for one piece of in-progress work.
 * Edits save to localStorage immediately and sync to D1 debounced
 * (POST /api/drafts) — but only once the drafts GET has proven a
 * signed-in session. Signed out (401) nothing is ever POSTed
 * (F-13: draft text must not leave the device when the UI says
 * "this device only"), pending sync is cleared, and no
 * beforeunload warning arms for work that is safely in
 * localStorage. On mount/key change the newest of localStorage vs
 * D1 is restored; a local draft newer than the server copy (e.g.
 * written signed out, then signed in) syncs up on hydration.
 * The value resets synchronously when the key changes (language /
 * item switch), so a previous draft can never render under the
 * new key (F-11).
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
  const valueRef = useRef(value)
  const pendingRef = useRef<{ key: string; kind: DraftKind; itemId: string; language: string; record: DraftRecord<T> } | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // null = session unknown yet (sync gated), false = signed out
  // (never POST), true = signed in.
  const signedInRef = useRef<boolean | null>(null)
  const localSavedRef = useRef(true)
  const keyRef = useRef(key)
  const initialRef = useRef(options.initial)

  // Key change (language/item switch): reset to this key's initial
  // value during render, before anything paints, and drop the old
  // key's pending sync/session knowledge.
  /* eslint-disable react-hooks/refs -- render-phase key reset: refs must not leak the previous draft */
  if (keyRef.current !== key) {
    keyRef.current = key
    initialRef.current = options.initial
    if (pendingRef.current && signedInRef.current === true) {
      const old = pendingRef.current
      void fetch('/api/drafts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind: old.kind, itemId: old.itemId, language: old.language, payload: old.record.payload, updatedAt: old.record.updatedAt }),
        keepalive: true,
      }).catch(() => undefined)
    }
    pendingRef.current = null
    signedInRef.current = null
    if (timerRef.current) clearTimeout(timerRef.current)
    valueRef.current = options.initial
    setValueState(options.initial)
    setStatus('loading')
  }
  /* eslint-enable react-hooks/refs */

  const sync = useCallback(
    async (record: DraftRecord<T>, keepalive = false) => {
      if (signedInRef.current !== true) return
      try {
        const res = await fetch('/api/drafts', {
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
        if (res.status === 401) {
          // Session ended: stop POSTing, keep the local copy.
          signedInRef.current = false
          pendingRef.current = null
          setStatus('local-only')
          return
        }
        if (!res.ok) throw new Error(`draft sync ${res.status}`)
        if (pendingRef.current?.record.updatedAt === record.updatedAt) {
          pendingRef.current = null
          setStatus('saved')
        }
      } catch {
        // Local copy is already saved; surface local-only. The
        // next edit (or hydration) retries the sync.
        setStatus('local-only')
      }
    },
    [itemId, kind, language],
  )

  // Hydrate on mount / key change: local first (instant), then D1.
  useEffect(() => {
    let cancelled = false
    const forKey = key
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
    if (localPick && !pendingRef.current) {
      setValueState(localPick.payload)
      valueRef.current = localPick.payload
      setStatus('restored')
    }
    void (async () => {
      let remote: DraftRecord<T> | null = null
      let remoteOk = false
      let signedOut = false
      try {
        if ((await signedInProbe()) === false) {
          signedOut = true
          throw new Error('signed out')
        }
        const params = new URLSearchParams({ kind, itemId, language })
        const res = await fetch(`/api/drafts?${params}`)
        if (res.status === 401) {
          signedOut = true
        } else if (res.ok) {
          remoteOk = true
          const body = (await res.json()) as {
            draft: DraftRecord<T> | null
          }
          remote = body.draft
        }
      } catch {
        remoteOk = false
      }
      if (cancelled || keyRef.current !== forKey) return
      if (signedOut) {
        signedInRef.current = false
        // Anything typed before the session check is local-only;
        // it must never be POSTed (F-13).
        pendingRef.current = null
        if (timerRef.current) clearTimeout(timerRef.current)
        setStatus('local-only')
        return
      }
      signedInRef.current = remoteOk ? true : signedInRef.current
      const newest = pickNewestDraft(local, remote, baselineUpdatedAt)
      // Don't clobber edits made while the fetch was in flight.
      if (pendingRef.current) {
        if (remoteOk) void sync(pendingRef.current.record)
        return
      }
      if (newest && newest !== localPick) {
        setValueState(newest.payload)
        valueRef.current = newest.payload
        try {
          window.localStorage.setItem(key, JSON.stringify(newest))
        } catch {
          // Storage full/blocked: server copy still restored.
        }
        setStatus('restored')
      } else if (newest && remoteOk && newest.updatedAt !== remote?.updatedAt) {
        // Local draft is newer than the server copy (written signed
        // out or on another device): sync it up now.
        pendingRef.current = { key, kind, itemId, language, record: newest }
        void sync(newest)
      } else {
        setStatus(remoteOk ? 'saved' : 'local-only')
      }
    })()
    return () => {
      cancelled = true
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
        localSavedRef.current = true
      } catch {
        localSavedRef.current = false
      }
      if (signedInRef.current === false) {
        // Signed out: localStorage is the whole story.
        pendingRef.current = null
        setStatus('local-only')
        return
      }
      pendingRef.current = { key, kind, itemId, language, record }
      setStatus('saving')
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => void sync(record), SYNC_DEBOUNCE_MS)
    },
[key, kind, itemId, language, sync],
  )

  // Flush pending sync on page hide. Warn on unload only when the
  // work is genuinely unsaved anywhere (localStorage write failed
  // and the server sync has not landed) — a locally saved draft
  // must never trigger a false "Leave site?" (F-13).
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (pendingRef.current && !localSavedRef.current) {
        e.preventDefault()
      }
      if (pendingRef.current) void sync(pendingRef.current.record, true)
    }
    const onPageHide = () => {
      if (pendingRef.current) void sync(pendingRef.current.record, true)
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden' && pendingRef.current) {
        if (timerRef.current) clearTimeout(timerRef.current)
        void sync(pendingRef.current.record, true)
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    window.addEventListener('pagehide', onPageHide)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('pagehide', onPageHide)
      document.removeEventListener('visibilitychange', onVisibility)
      if (timerRef.current) clearTimeout(timerRef.current)
      if (pendingRef.current) void sync(pendingRef.current.record, true)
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
