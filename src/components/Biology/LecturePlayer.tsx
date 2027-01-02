'use client'

import { SharedLecturePlayer } from '@/components/shared/LecturePlayer'
import {
  biologyLectureFileUrl,
  type BiologyLectureEntry,
  type BiologyLectureFile,
} from '@/lib/biology/lecture'

/**
 * Biology lecture adapter over the shared LecturePlayer. Keeps
 * the /api/biology-lecture endpoint and media-token scope
 * `biology:<section>:<unit>`; progress moves to the shared
 * drafts id, adopting pre-parity localStorage resume positions.
 */
export function BiologyLecturePlayer({
  lectures,
  title,
}: {
  lectures: BiologyLectureEntry[]
  /** Unit title, for the video's accessible label. */
  title?: string
}) {
  const first = lectures[0]
  if (!first) return null
  const tiers = Object.fromEntries(
    lectures.map((entry) => [
      entry.tier,
      { durationSec: entry.durationSec, chapters: entry.chapters },
    ]),
  )
  return (
    <section className="biology-card" aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={title ?? 'Biology unit'}
        tiers={tiers}
        fileUrl={(tier, kind) =>
          biologyLectureFileUrl(
            first.sectionId,
            first.unitId,
            (kind === 'transcript'
              ? `${tier}-transcript.md`
              : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`) as BiologyLectureFile,
          )
        }
        mediaScope={`biology:${first.sectionId}:${first.unitId}`}
        progressItemId={`biology:${first.sectionId}:${first.unitId}`}
        legacyResumeKeys={{
          short: `biology:lecture:${first.sectionId}/${first.unitId}:short`,
          deep: `biology:lecture:${first.sectionId}/${first.unitId}:deep`,
        }}
      />
    </section>
  )
}
