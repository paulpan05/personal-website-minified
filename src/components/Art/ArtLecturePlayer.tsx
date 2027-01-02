'use client'

import { SharedLecturePlayer } from '@/components/shared/LecturePlayer'
import {
  artLectureFileUrl,
  type ArtLectureEntry,
  type ArtLectureFile,
} from '@/lib/art/lecture'

/**
 * Art lecture adapter over the shared LecturePlayer. Keeps the
 * /api/art-lecture endpoint and media-token scope
 * `art:<section>:<unit>`; progress moves to the shared drafts
 * id `art:<section>:<unit>`, adopting the pre-parity
 * localStorage resume positions. Rendered only for manifest
 * units — the empty slot lives in ArtUnit.
 */
export function ArtLecturePlayer({
  lecture,
  title,
}: {
  lecture: ArtLectureEntry
  /** Unit title, for the video's accessible label. */
  title?: string
}) {
  return (
    <SharedLecturePlayer
      title={title ?? 'Art unit'}
      tiers={lecture.tiers}
      fileUrl={(tier, kind) =>
        artLectureFileUrl(
          lecture.sectionSlug,
          lecture.unitId,
          (kind === 'transcript'
            ? `${tier}-transcript.md`
            : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`) as ArtLectureFile,
        )
      }
      mediaScope={`art:${lecture.sectionSlug}:${lecture.unitId}`}
      progressItemId={`art:${lecture.sectionSlug}:${lecture.unitId}`}
      legacyResumeKeys={{
        short: `art:lecture-resume:${lecture.unitId}:short`,
        deep: `art:lecture-resume:${lecture.unitId}:deep`,
      }}
    />
  )
}
