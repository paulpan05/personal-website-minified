'use client'

import { useEffect, useRef, useState } from 'react'
import type { SectionContext } from '@/components/Study/StudySection'
import {
  earthAstronomyLectureFileUrl,
  formatLectureTimestamp,
  parseLectureMetadata,
  type EarthAstronomyLectureFile,
  type LectureMetadata,
  type LectureTier,
} from '@/lib/earth-astronomy/lecture'
import { unitSettingKey } from './progress'

/**
 * Short/deep slide-lecture player. Tiers come from the unit's
 * metadata.json sidecar in R2 (fetched with a signed media token,
 * scope `earth-astronomy:<unit>`); only tiers the sidecar lists are
 * shown, a single tier shows no toggle, and a missing sidecar
 * degrades to a plain note. Position, speed, and completion persist
 * per unit+tier through progress settings (localStorage signed out,
 * /api/state signed in), so a refresh resumes where you left off.
 */
export function EarthAstronomyLecturePlayer({
  unitId,
  ctx,
  outline = [],
}: {
  unitId: string
  ctx: SectionContext | null
  /** Server-rendered lecture outline (unit section titles), shown in
   * the static fallback before/without JS so the server-rendered
   * page states what the lectures cover instead of an unresolved
   * checking placeholder. Durations/chapters live in the R2 sidecar
   * and are only claimed once fetched. */
  outline?: string[]
}) {
  const [token, setToken] = useState<string | null>(null)
  const [metadata, setMetadata] = useState<LectureMetadata | null>(null)
  const [checked, setChecked] = useState(false)
  const [tier, setTier] = useState<LectureTier>('short')
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const lastSavedRef = useRef(0)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await fetch(
          `/api/media-token?scope=${encodeURIComponent(`earth-astronomy:${unitId}`)}`,
        )
        if (!res.ok) throw new Error('no token')
        const t = (await res.json()) as { exp: number; sig: string }
        const query = `exp=${t.exp}&sig=${t.sig}`
        if (cancelled) return
        setToken(query)
        const metaRes = await fetch(
          `${earthAstronomyLectureFileUrl(unitId, 'metadata.json')}?${query}`,
        )
        if (!metaRes.ok) throw new Error('no metadata')
        const parsed = parseLectureMetadata(await metaRes.json())
        if (cancelled) return
        setMetadata(parsed)
        if (!parsed.tiers.short && parsed.tiers.deep) setTier('deep')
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

  const tiers = metadata
    ? (['short', 'deep'] as const).filter((t) => metadata.tiers[t])
    : []
  const activeTier = tiers.includes(tier) ? tier : tiers[0]
  const meta = activeTier ? metadata?.tiers[activeTier] : undefined

  const urlFor = (file: EarthAstronomyLectureFile) =>
    token
      ? `${earthAstronomyLectureFileUrl(unitId, file)}?${token}`
      : earthAstronomyLectureFileUrl(unitId, file)

  const saveSetting = (name: string, value: string) => {
    if (!ctx || !activeTier) return
    void ctx.post(
      {
        type: 'setSetting',
        key: unitSettingKey(unitId, `lecture.${activeTier}.${name}`),
        value,
      },
      { reload: false },
    )
  }

  if (!checked) {
    // Server-rendered / no-JS state: an honest static fallback, not
    // an unresolved checking placeholder. It states the lecture
    // form and outline from server data; tier durations and chapter
    // timestamps come from the media sidecar and appear once it
    // loads in the browser (Study parity: metadata is never
    // invented client-side).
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
            <ol className="ea-chapters">
              {outline.map((title) => (
                <li key={title}>{title}</li>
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
  if (!activeTier || !meta) {
    return (
      <section className="ea-card" aria-label="Lecture">
        <h2>Lecture</h2>
        <p className="ea-meta">
          No lecture media for this unit yet — the reading, diagrams,
          practice, cards, and quiz below cover the same material.
        </p>
      </section>
    )
  }

  const savedPosition = Number(
    ctx?.state.settings[
      unitSettingKey(unitId, `lecture.${activeTier}.position`)
    ] ?? 0,
  )
  const savedSpeed = Number(
    ctx?.state.settings[unitSettingKey(unitId, `lecture.${activeTier}.speed`)] ??
      1,
  )
  const completed =
    ctx?.state.settings[
      unitSettingKey(unitId, `lecture.${activeTier}.completed`)
    ] === '1'

  return (
    <section className="ea-card" aria-label="Lecture">
      <h2>Lecture</h2>
      {tiers.length > 1 && (
        <p className="ea-actions" role="group" aria-label="Lecture tier">
          {tiers.map((t) => (
            <button
              key={t}
              type="button"
              className={`ea-button${t === activeTier ? '' : ' ea-button-ghost'}`}
              aria-pressed={t === activeTier}
              onClick={() => setTier(t)}
            >
              {t === 'short' ? 'Short' : 'Deep dive'}
            </button>
          ))}
        </p>
      )}
      <p className="ea-meta">
        {meta.durationSec
          ? `About ${Math.max(1, Math.round(meta.durationSec / 60))} minutes`
          : tiers.length > 1
            ? activeTier === 'short'
              ? 'Short tier'
              : 'Deep-dive tier'
            : 'Narrated slides'}
        {completed ? ' · watched' : ''}
        {savedPosition > 5 && !completed
          ? ` · resumes at ${formatLectureTimestamp(savedPosition)}`
          : ''}
      </p>
      <video
        key={activeTier}
        ref={videoRef}
        className="ea-video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor(`${activeTier}.mp4` as EarthAstronomyLectureFile)}
        onLoadedMetadata={(e) => {
          const video = e.currentTarget
          if (savedSpeed > 0 && savedSpeed !== 1) {
            video.playbackRate = savedSpeed
          }
          if (
            savedPosition > 5 &&
            (!video.duration || savedPosition < video.duration - 5)
          ) {
            video.currentTime = savedPosition
          }
        }}
        onTimeUpdate={(e) => {
          const now = e.currentTarget.currentTime
          if (Math.abs(now - lastSavedRef.current) >= 5) {
            lastSavedRef.current = now
            saveSetting('position', String(Math.floor(now)))
          }
        }}
        onPause={(e) =>
          saveSetting('position', String(Math.floor(e.currentTarget.currentTime)))
        }
        onRateChange={(e) =>
          saveSetting('speed', String(e.currentTarget.playbackRate))
        }
        onEnded={() => {
          saveSetting('completed', '1')
          saveSetting('position', '0')
        }}
      >
        {token && (
          <track
            kind="captions"
            src={urlFor(`${activeTier}.vtt` as EarthAstronomyLectureFile)}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      {meta.chapters.length > 0 && (
        <details className="ea-chapters-details">
          <summary>Jump to a part</summary>
          <ol className="ea-chapters">
            {meta.chapters.map((chapter) => (
              <li key={`${chapter.startSec}-${chapter.title}`}>
                <button
                  type="button"
                  className="ea-chapter"
                  onClick={() => {
                    const video = videoRef.current
                    if (!video) return
                    video.currentTime = chapter.startSec
                    void video.play().catch(() => {})
                  }}
                >
                  <span className="ea-meta">
                    {formatLectureTimestamp(chapter.startSec)}
                  </span>{' '}
                  {chapter.title}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      <p className="ea-actions">
        <a
          className="ea-button ea-button-ghost"
          href={urlFor(
            `${activeTier}-transcript.md` as EarthAstronomyLectureFile,
          )}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </section>
  )
}
