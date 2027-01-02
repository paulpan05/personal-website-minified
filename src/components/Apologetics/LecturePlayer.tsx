'use client'

import { SharedLecturePlayer } from '@/components/shared/LecturePlayer'
import {
  apologeticsLectureFileUrl,
  type ApologeticsLectureEntry,
  type ApologeticsLectureFile,
} from '@/lib/apologetics/lecture'

/**
 * Apologetics lecture adapter over the shared LecturePlayer.
 * Single full tier (the reading layer is the deep tier, so no
 * short/deep split — duration only, no tier label, as in Study
 * single-tier units); no audio-only mode (owner Dec 25, 2026).
 * Keeps the /api/apologetics-lecture endpoint, media-token scope
 * `apologetics:<unit>`, and progress id `apologetics:<unit>`
 * (the shared player reads the pre-parity single-tier draft
 * shape, so resume/watched/speed carry over). Chapters are the
 * visible Study grid, not collapsed.
 */
export function ApologeticsLecturePlayer({
  lecture,
  title,
}: {
  lecture: ApologeticsLectureEntry
  /** Unit title, for the video's accessible label. */
  title?: string
}) {
  const files: Record<'video' | 'captions' | 'transcript', ApologeticsLectureFile> =
    {
      video: 'lecture.mp4',
      captions: 'lecture.vtt',
      transcript: 'lecture-transcript.md',
    }
  return (
    <section className="apologetics-card" aria-label="Lecture">
      <h2>Lecture</h2>
      <p>
        The same material as narrated slides, if you learn better by
        ear. Optional — the short version above is enough to start.
      </p>
      <SharedLecturePlayer
        title={title ?? 'Apologetics unit'}
        tiers={{
          short: {
            durationSec: lecture.durationSec,
            chapters: lecture.chapters,
          },
        }}
        fileUrl={(_tier, kind) =>
          apologeticsLectureFileUrl(lecture.unitId, files[kind])
        }
        mediaScope={`apologetics:${lecture.unitId}`}
        progressItemId={`apologetics:${lecture.unitId}`}
      />
    </section>
  )
}
