'use client'

import { useEffect, useState } from 'react'
import {
  SharedLecturePlaceholder,
  SharedLecturePlayer,
  type SharedLectureProgress,
} from '@/components/shared/LecturePlayer'
import type { SectionContext } from '@/components/Study/StudySection'
import {
  earthAstronomyLectureFileUrl,
  parseLectureMetadata,
  type EarthAstronomyLectureFile,
  type LectureMetadata,
} from '@/lib/earth-astronomy/lecture'
import { unitSettingKey } from './progress'

/**
 * Earth/Astronomy lecture adapter over the shared
 * LecturePlayer. Tiers come from the unit's metadata.json
 * sidecar in R2 (fetched with a signed media token, scope
 * `earth-astronomy:<unit>`); only tiers the sidecar lists are
 * shown and a missing sidecar gets the shared honest
 * placeholder. Keeps the /api/earth-astronomy-lecture endpoint;
 * progress seeds from and mirrors back to the surface settings
 * store (localStorage signed out, /api/state signed in) so
 * existing saved position/speed/completion carry over.
 */
export function EarthAstronomyLecturePlayer({
  unitId,
  title,
  ctx,
  outline = [],
}: {
  unitId: string
  /** Unit title, for the video's accessible label. */
  title?: string
  ctx: SectionContext | null
  /** Server-rendered lecture outline (unit section titles), shown
   * in the static fallback before/without JS so the
   * server-rendered page states what the lectures cover instead
   * of an unresolved checking placeholder. Durations/chapters
   * live in the R2 sidecar and are only claimed once fetched. */
  outline?: string[]
}) {
  const [metadata, setMetadata] = useState<LectureMetadata | null>(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await fetch(
          `/api/media-token?scope=${encodeURIComponent(`earth-astronomy:${unitId}`)}`,
        )
        if (!res.ok) throw new Error('no token')
        const t = (await res.json()) as { exp: number; sig: string }
        const metaRes = await fetch(
          `${earthAstronomyLectureFileUrl(unitId, 'metadata.json')}?exp=${t.exp}&sig=${t.sig}`,
        )
        if (!metaRes.ok) throw new Error('no metadata')
        const parsed = parseLectureMetadata(await metaRes.json())
        if (!cancelled) setMetadata(parsed)
      } catch {
        if (!cancelled) setMetadata({ tiers: {} })
      } finally {
        if (!cancelled) setChecked(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [unitId])

  if (!checked) {
    // Server-rendered / no-JS state: an honest static fallback,
    // not an unresolved checking placeholder. It states the
    // lecture form and outline from server data; tier durations
    // and chapter timestamps come from the media sidecar and
    // appear once it loads in the browser.
    return (
      <section className="ea-card" aria-label="Lecture">
        <h2>Lecture</h2>
        <p className="ea-meta">
          Short and deep narrated slide lectures with captions, chapter
          seek, and a transcript load in your browser.
        </p>
        {outline.length > 0 && (
          <>
            <p className="ea-meta">Lecture outline:</p>
            <ol className="lecture-player-outline">
              {outline.map((chapterTitle) => (
                <li key={chapterTitle}>{chapterTitle}</li>
              ))}
            </ol>
          </>
        )}
        <noscript>
          <p className="ea-meta">
            Lecture playback needs JavaScript; the reading, diagrams,
            practice, cards, and quiz on this page cover the same
            material without it.
          </p>
        </noscript>
      </section>
    )
  }

  const tiers = metadata?.tiers ?? {}
  if (!tiers.short && !tiers.deep) {
    return (
      <SharedLecturePlaceholder
        sectionClassName="ea-card"
        message="No lecture media for this unit yet — the reading, diagrams, practice, cards, and quiz below cover the same material."
      />
    )
  }

  const setting = (tier: 'short' | 'deep', name: string) =>
    ctx?.state.settings[unitSettingKey(unitId, `lecture.${tier}.${name}`)]
  const seedProgress: SharedLectureProgress = {
    short: {
      positionSec: Number(setting('short', 'position') ?? 0) || 0,
      completed: setting('short', 'completed') === '1',
    },
    deep: {
      positionSec: Number(setting('deep', 'position') ?? 0) || 0,
      completed: setting('deep', 'completed') === '1',
    },
    speed:
      Number(setting('short', 'speed') ?? setting('deep', 'speed') ?? 1) || 1,
  }

  return (
    <section className="ea-card" aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={title ?? 'Earth and Astronomy unit'}
        tiers={{
          ...(tiers.short
            ? {
                short: {
                  durationSec: tiers.short.durationSec ?? 0,
                  chapters: tiers.short.chapters,
                },
              }
            : {}),
          ...(tiers.deep
            ? {
                deep: {
                  durationSec: tiers.deep.durationSec ?? 0,
                  chapters: tiers.deep.chapters,
                },
              }
            : {}),
        }}
        fileUrl={(tier, kind) =>
          earthAstronomyLectureFileUrl(
            unitId,
            (kind === 'transcript'
              ? `${tier}-transcript.md`
              : `${tier}.${kind === 'video' ? 'mp4' : 'vtt'}`) as EarthAstronomyLectureFile,
          )
        }
        mediaScope={`earth-astronomy:${unitId}`}
        progressItemId={`earth-astronomy:${unitId}`}
        seedProgress={seedProgress}
        onProgressSave={(tier, progress, speed) => {
          if (!ctx) return
          const post = (name: string, value: string) =>
            void ctx.post(
              {
                type: 'setSetting',
                key: unitSettingKey(unitId, `lecture.${tier}.${name}`),
                value,
              },
              { reload: false },
            )
          post('position', String(progress.completed ? 0 : progress.positionSec))
          post('completed', progress.completed ? '1' : '0')
          post('speed', String(speed))
        }}
      />
    </section>
  )
}
