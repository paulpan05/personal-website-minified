'use client'

import { SharedLecturePlayer } from '@/components/shared/LecturePlayer'
import {
  literatureLectureFileUrl,
  type LitLectureEntry,
  type LitLectureFile,
} from '@/lib/literature/lecture'

/**
 * Literature lecture adapter over the shared LecturePlayer.
 * Keeps the /api/literature-lecture endpoint and media-token
 * scope `literature:<slug>`; progress moves to the shared
 * drafts id, adopting pre-parity localStorage resume positions.
 */
export function LiteratureLecturePlayer({
  lecture,
  title,
}: {
  lecture: LitLectureEntry
  /** Module title, for the video's accessible label. */
  title?: string
}) {
  return (
    <section className="literature-card" aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={title ?? 'Literature module'}
        tiers={{ short: lecture.short, deep: lecture.deep }}
        fileUrl={(tier, kind) =>
          literatureLectureFileUrl(
            lecture.slug,
            (kind === 'transcript'
              ? `${tier}-transcript.md`
              : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`) as LitLectureFile,
          )
        }
        mediaScope={`literature:${lecture.slug}`}
        progressItemId={`literature:${lecture.slug}`}
        legacyResumeKeys={{
          short: `literature-lecture:${lecture.slug}:short`,
          deep: `literature-lecture:${lecture.slug}:deep`,
        }}
      />
    </section>
  )
}
