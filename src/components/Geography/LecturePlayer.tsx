'use client'

import { SharedLecturePlayer } from '@/components/shared/LecturePlayer'
import {
  geographyLectureFileUrl,
  type GeographyLectureEntry,
  type GeographyLectureFile,
} from '@/lib/geography/lecture'

/**
 * Geography lecture adapter over the shared LecturePlayer,
 * rendered only for units in the lecture manifest (the caller
 * shows the shared honest placeholder otherwise). Keeps the
 * /api/geography-lecture endpoint and media-token scope
 * `geography:<unit>`; progress moves to the shared drafts id,
 * adopting pre-parity localStorage resume positions.
 */
export default function GeographyLecturePlayer({
  lecture,
  title,
}: {
  lecture: GeographyLectureEntry
  /** Unit title, for the video's accessible label. */
  title?: string
}) {
  return (
    <section className="geo-card" aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={title ?? 'Geography unit'}
        tiers={lecture.tiers}
        fileUrl={(tier, kind) =>
          geographyLectureFileUrl(
            lecture.unitId,
            (kind === 'transcript'
              ? `${tier}-transcript.md`
              : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`) as GeographyLectureFile,
          )
        }
        mediaScope={`geography:${lecture.unitId}`}
        progressItemId={`geography:${lecture.unitId}`}
        legacyResumeKeys={{
          short: `geography:lecture:${lecture.unitId}:short`,
          deep: `geography:lecture:${lecture.unitId}:deep`,
        }}
      />
    </section>
  )
}
