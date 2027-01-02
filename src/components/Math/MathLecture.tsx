'use client'

import { useEffect, useState } from 'react'
import { SharedLecturePlaceholder } from '@/components/shared/LecturePlayer'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import {
  mathLectureFileUrl,
  mathLecturesFor,
  mathMediaScope,
  normalizeMathVideoMetadata,
  type MathVideoMetadata,
} from '@/lib/math/lecture'

/**
 * Lecture slot for one math unit, played by the shared
 * LecturePlayer (via the Study adapter). Metadata comes from
 * R2 sidecars aggregated by /api/video-metadata; until a unit's
 * lectures are uploaded this renders the shared honest
 * placeholder — never a broken empty player, never silent
 * absence. Keeps the /api/math-lecture endpoint, media-token
 * scope, and progress id.
 */
export function MathLecture({
  sectionId,
  unitId,
  title,
}: {
  sectionId: string
  unitId: string
  title: string
}) {
  const [metadata, setMetadata] = useState<MathVideoMetadata | null>(null)
  const [checked, setChecked] = useState(false)
  useEffect(() => {
    let cancelled = false
    fetch('/api/video-metadata?surface=math')
      .then(async (res) => {
        // 503 still carries the empty shape; anything else = absent.
        const body = await res.json().catch(() => null)
        if (!cancelled) setMetadata(normalizeMathVideoMetadata(body))
      })
      .catch(() => {
        if (!cancelled) setMetadata(null)
      })
      .finally(() => {
        if (!cancelled) setChecked(true)
      })
    return () => {
      cancelled = true
    }
  }, [])
  const lectures = mathLecturesFor(metadata, sectionId, unitId)
  if (!lectures) {
    return (
      <SharedLecturePlaceholder
        sectionClassName="math-lecture"
        state={checked ? 'missing' : 'loading'}
      />
    )
  }
  return (
    <section className="math-lecture" aria-label="Lecture">
      <h2>Lecture</h2>
      <LecturePlayer
        section={sectionId}
        unitId={unitId}
        title={title}
        lectures={lectures}
        fileUrl={(file) => mathLectureFileUrl(sectionId, unitId, file)}
        mediaScope={mathMediaScope(sectionId, unitId)}
        progressItemId={`math:${sectionId}:${unitId}`}
      />
    </section>
  )
}
