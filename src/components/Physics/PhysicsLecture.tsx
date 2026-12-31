'use client'

import { useEffect, useState } from 'react'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import {
  physicsLectureFileUrl,
  physicsLectureScope,
} from '@/lib/physics/lecture'
import {
  sanitizeTierInfo,
  type UnitLectures,
} from '@/lib/study/lectures'

type LectureState =
  | { kind: 'loading' }
  | { kind: 'unavailable' }
  | { kind: 'error' }
  | { kind: 'ready'; lectures: UnitLectures }

/**
 * Physics lecture wiring: media token (scope
 * `physics:<section>:<unit>`) → `metadata.json` sidecar in R2
 * under `physics/<section>/<unit>/` → shared Study LecturePlayer
 * (short/deep tiers, captions, chapters, transcript, resume).
 * Units whose lectures are not uploaded yet get an explicit
 * empty state; a token/network failure is a distinct error.
 */
export function PhysicsLecture({
  sectionId,
  unitId,
  title,
}: {
  sectionId: string
  unitId: string
  title: string
}) {
  const [state, setState] = useState<LectureState>({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const scope = physicsLectureScope(sectionId, unitId)
    void (async () => {
      try {
        const tokenRes = await fetch(
          `/api/media-token?scope=${encodeURIComponent(scope)}`,
        )
        if (!tokenRes.ok) throw new Error(`media-token ${tokenRes.status}`)
        const token = (await tokenRes.json()) as { exp: number; sig: string }
        const sidecarUrl = `${physicsLectureFileUrl(sectionId, unitId, 'metadata.json')}?exp=${token.exp}&sig=${token.sig}`
        const res = await fetch(sidecarUrl)
        if (cancelled) return
        if (res.status === 404) {
          setState({ kind: 'unavailable' })
          return
        }
        if (!res.ok) throw new Error(`sidecar ${res.status}`)
        const body = (await res.json()) as Record<string, unknown>
        const lectures: UnitLectures = {}
        const short = sanitizeTierInfo(body.short, 'short')
        const deep = sanitizeTierInfo(body.deep, 'deep')
        if (short) lectures.short = short
        if (deep) lectures.deep = deep
        if (!lectures.short && !lectures.deep) {
          setState({ kind: 'unavailable' })
          return
        }
        setState({ kind: 'ready', lectures })
      } catch {
        if (!cancelled) setState({ kind: 'error' })
      }
    })()
    return () => {
      cancelled = true
    }
  }, [sectionId, unitId, attempt])

  if (state.kind === 'loading') {
    return (
      <section className="physics-lecture" aria-label="Lecture">
        <h2>Lecture</h2>
        <p className="physics-meta" role="status">
          Checking for lectures…
        </p>
      </section>
    )
  }
  if (state.kind === 'unavailable') {
    return (
      <section className="physics-lecture" aria-label="Lecture">
        <h2>Lecture</h2>
        <p className="physics-meta" role="status">
          Lectures for this unit are not available yet. The reading,
          flashcards, quiz, and practice below are complete without
          them.
        </p>
      </section>
    )
  }
  if (state.kind === 'error') {
    return (
      <section className="physics-lecture" aria-label="Lecture">
        <h2>Lecture</h2>
        <p className="study-callout study-callout-warn" role="alert">
          Could not check for lectures (network or media-token
          error).{' '}
          <button type="button" onClick={() => setAttempt((a) => a + 1)}>
            Retry
          </button>
        </p>
      </section>
    )
  }
  return (
    <section className="physics-lecture" aria-label="Lecture">
      <h2>Lecture</h2>
      <LecturePlayer
        section="physics"
        unitId={unitId}
        title={title}
        lectures={state.lectures}
        fileUrl={(file) => physicsLectureFileUrl(sectionId, unitId, file)}
        mediaScope={physicsLectureScope(sectionId, unitId)}
        progressItemId={`physics:${sectionId}:${unitId}`}
      />
    </section>
  )
}
