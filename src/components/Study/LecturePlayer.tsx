'use client'

import {
  SharedLecturePlayer,
  type SharedLectureTier,
} from '@/components/shared/LecturePlayer'
import { lectureFileUrl, type UnitLectures } from '@/lib/study/lectures'

/**
 * Study lecture player: a thin adapter over the one shared
 * LecturePlayer (src/components/shared/LecturePlayer.tsx), whose
 * form this surface defines. Study keeps its sidecar metadata
 * shape (UnitLectures, chapters atSec, per-tier file names), its
 * /api/lecture endpoint, media-token scope, and progress ids;
 * Math/Physics/Economics reuse this adapter with overrides.
 */
export function LecturePlayer({
  section,
  unitId,
  title,
  lectures,
  fileUrl,
  progressItemId,
  mediaScope,
}: {
  /** Section id; math/physics units pass their section id with fileUrl/mediaScope overrides. */
  section: string
  unitId: string
  /** Proper unit/track name, for the video's accessible label. */
  title: string
  lectures: UnitLectures
  /** Override file URL builder (language library); defaults to lecture API. */
  fileUrl?: (file: string) => string
  /** Override drafts item id; defaults to `<section>:<unitId>`. */
  progressItemId?: string
  /** Media-token scope; defaults to `lecture:<section>:<unitId>`. */
  mediaScope?: string
}) {
  const baseUrlFor =
    fileUrl ?? ((file: string) => lectureFileUrl(section, unitId, file))
  const tiers: Partial<Record<'short' | 'deep', SharedLectureTier>> = {}
  for (const tier of ['short', 'deep'] as const) {
    const info = lectures[tier]
    if (!info) continue
    tiers[tier] = {
      durationSec: info.durationSec,
      chapters: info.chapters?.map((chapter) => ({
        title: chapter.title,
        startSec: chapter.atSec,
      })),
    }
  }
  return (
    <SharedLecturePlayer
      title={title}
      tiers={tiers}
      fileUrl={(tier, kind) =>
        baseUrlFor(
          kind === 'video'
            ? (lectures[tier]?.video ?? `${tier}.mp4`)
            : kind === 'captions'
              ? (lectures[tier]?.captions ?? `${tier}.vtt`)
              : (lectures[tier]?.transcript ?? `${tier}-transcript.md`),
        )
      }
      mediaScope={mediaScope ?? `lecture:${section}:${unitId}`}
      progressItemId={progressItemId ?? `${section}:${unitId}`}
    />
  )
}
