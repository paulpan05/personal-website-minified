'use client'

import { useEffect, useState } from 'react'
import {
  SharedLecturePlaceholder,
  SharedLecturePlayer,
} from '@/components/shared/LecturePlayer'
import {
  isLectureComplete,
  type HistoryLectureSidecar,
} from '@/lib/history/lecture'
import type { HistoryUnit } from '@/lib/history/types'

/**
 * History lecture adapter over the shared LecturePlayer.
 * Sidecar metadata.json is fetched with a signed token (scope
 * `history:<unit>`); tiers render only when the sidecar
 * fingerprint matches current unit content (stale media is
 * rejected, never shown). Keeps the /api/history-lecture
 * endpoint; progress moves to the shared drafts id, adopting
 * pre-parity localStorage resume positions. Missing/incomplete
 * pairs get the shared honest placeholder.
 */
export function HistoryLecturePlayer({ unit }: { unit: HistoryUnit }) {
  const [sidecar, setSidecar] = useState<HistoryLectureSidecar | null>(null)
  const [state, setState] = useState<'loading' | 'absent' | 'ready' | 'error'>(
    'loading',
  )
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await fetch(
          `/api/media-token?scope=${encodeURIComponent(`history:${unit.id}`)}`,
        )
        if (!res.ok) throw new Error(String(res.status))
        const token = (await res.json()) as { exp: number; sig: string }
        const meta = await fetch(
          `/api/history-lecture/${unit.id}/metadata.json?exp=${token.exp}&sig=${token.sig}`,
        )
        if (cancelled) return
        if (!meta.ok) {
          setState('absent')
          return
        }
        const data = (await meta.json()) as HistoryLectureSidecar
        if (!isLectureComplete(data, unit)) {
          setState('absent')
          return
        }
        setSidecar(data)
        setState('ready')
      } catch {
        if (!cancelled) setState('error')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [unit, attempt])

  if (state !== 'ready' || !sidecar) {
    return (
      <SharedLecturePlaceholder
        sectionClassName="history-lecture"
        state={
          state === 'loading' ? 'loading' : state === 'error' ? 'error' : 'missing'
        }
        message={
          state === 'error'
            ? 'The lecture link could not be issued.'
            : 'No complete short and deep lecture pair has been published for this unit yet. The reading, map, timeline, flashcards, quiz, and practice are complete without it.'
        }
        onRetry={() => setAttempt((a) => a + 1)}
      />
    )
  }
  return (
    <section className="history-lecture" aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={unit.title}
        tiers={sidecar.tiers}
        fileUrl={(tier, kind) =>
          `/api/history-lecture/${unit.id}/${
            kind === 'transcript'
              ? `${tier}-transcript.md`
              : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`
          }`
        }
        mediaScope={`history:${unit.id}`}
        progressItemId={`history:${unit.id}`}
        legacyResumeKeys={{
          short: `history-lecture-progress:${unit.id}:short`,
          deep: `history-lecture-progress:${unit.id}:deep`,
        }}
      />
    </section>
  )
}
export default HistoryLecturePlayer
