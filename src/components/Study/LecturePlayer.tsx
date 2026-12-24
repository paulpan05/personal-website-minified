'use client'

import { useEffect, useRef, useState } from 'react'
import { useDraft } from '@/lib/study/use-draft'
import {
  formatLectureTime,
  lectureFileUrl,
  type UnitLectures,
} from '@/lib/study/lectures'
import type { LectureTier } from '@/lib/study/lecture-logic'
import type { StudySection } from '@/lib/study/types'

interface TierProgress {
  positionSec: number
  completed: boolean
}

interface LectureProgress {
  short: TierProgress
  deep: TierProgress
  speed: number
}

const EMPTY_PROGRESS: LectureProgress = {
  short: { positionSec: 0, completed: false },
  deep: { positionSec: 0, completed: false },
  speed: 1,
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]
const SAVE_INTERVAL_MS = 5000
const RESUME_MIN_SEC = 10

/**
 * Lecture player for one unit: tier toggle, native <video> with VTT
 * captions, chapter seek list, transcript link. Position/completed/
 * speed persist per unit+tier through the drafts mechanism
 * (localStorage immediately, D1 debounced) — resume is offered, never
 * forced; watched marks at >=90% or on ended.
 */
export function LecturePlayer({
  section,
  unitId,
  lectures,
  fileUrl,
  progressItemId,
  mediaScope,
}: {
  section: StudySection
  unitId: string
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
  const scope = mediaScope ?? `lecture:${section}:${unitId}`
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  useEffect(() => {
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(scope)}`)
      .then((r) =>
        r.ok ? (r.json() as Promise<{ exp: number; sig: string }>) : null,
      )
      .then((t) => {
        if (!cancelled && t) setMediaToken(`exp=${t.exp}&sig=${t.sig}`)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [scope])
  const urlFor = (file: string) =>
    mediaToken ? `${baseUrlFor(file)}?${mediaToken}` : baseUrlFor(file)
  const tiers = (['short', 'deep'] as LectureTier[]).filter(
    (tier) => lectures[tier],
  )
  const [tier, setTier] = useState<LectureTier>(tiers[0] ?? 'short')
  const info = lectures[tier]
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const lastSaveRef = useRef(0)
  const [resumeDismissed, setResumeDismissed] = useState(false)

  const draft = useDraft<LectureProgress>({
    kind: 'lecture-progress',
    itemId: progressItemId ?? `${section}:${unitId}`,
    initial: EMPTY_PROGRESS,
  })
  const progress = draft.value?.[tier] ?? EMPTY_PROGRESS[tier]
  const speed = SPEEDS.includes(draft.value?.speed) ? draft.value.speed : 1

  const saveProgress = (patch: Partial<TierProgress>, nextSpeed?: number) => {
    draft.setValue((prev) => ({
      ...EMPTY_PROGRESS,
      ...prev,
      [tier]: { ...EMPTY_PROGRESS[tier], ...prev?.[tier], ...patch },
      speed: nextSpeed ?? prev?.speed ?? 1,
    }))
  }

  // Apply remembered speed whenever the element (re)loads a tier.
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed
  }, [speed, tier])

  if (!info) return null

  const recordPosition = (force = false) => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.currentTime)) return
    const now = Date.now()
    if (!force && now - lastSaveRef.current < SAVE_INTERVAL_MS) return
    lastSaveRef.current = now
    const duration = video.duration || info.durationSec
    const completed =
      progress.completed ||
      (duration > 0 && video.currentTime / duration >= 0.9)
    saveProgress({
      positionSec: Math.floor(video.currentTime),
      completed,
    })
  }

  const seekTo = (atSec: number, play = true) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = atSec
    setResumeDismissed(true)
    if (play) void video.play().catch(() => {})
  }

  const showResume =
    !resumeDismissed &&
    !progress.completed &&
    progress.positionSec >= RESUME_MIN_SEC &&
    progress.positionSec < info.durationSec - RESUME_MIN_SEC

  return (
    <div className="study-lecture-player">
      <div className="study-lecture-controls">
        {tiers.length > 1 ? (
        <div className="study-lecture-tiers" role="group" aria-label="Lecture tier">
          {tiers.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === tier}
              className={t === tier ? 'study-lecture-tier is-active' : 'study-lecture-tier'}
              onClick={() => {
                recordPosition(true)
                setResumeDismissed(false)
                setTier(t)
              }}
            >
              {t === 'short' ? 'Short' : 'Deep-dive'} ·{' '}
              {formatLectureTime(lectures[t]?.durationSec ?? 0)}
              {draft.value?.[t]?.completed ? ' · watched ✓' : ''}
            </button>
          ))}
        </div>
        ) : (
          <span className="study-lecture-duration">
            {formatLectureTime(info.durationSec)}
            {progress.completed ? ' · watched ✓' : ''}
          </span>
        )}
        <label className="study-lecture-speed">
          Speed{' '}
          <select
            value={speed}
            onChange={(e) => {
              const next = Number(e.target.value)
              if (videoRef.current) videoRef.current.playbackRate = next
              saveProgress({}, next)
            }}
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>
                {s}×
              </option>
            ))}
          </select>
        </label>
      </div>

      {showResume && (
        <p className="study-lecture-resume">
          <button type="button" onClick={() => seekTo(progress.positionSec)}>
            Resume at {formatLectureTime(progress.positionSec)}
          </button>{' '}
          <button type="button" onClick={() => setResumeDismissed(true)}>
            Start over
          </button>
        </p>
      )}

      <video
        key={`${progressItemId ?? `${section}:${unitId}`}:${tier}`}
        ref={videoRef}
        className="study-lecture-video"
        controls
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        preload="metadata"
        src={mediaToken ? urlFor(info.video ?? `${tier}.mp4`) : undefined}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = speed
        }}
        onTimeUpdate={() => recordPosition()}
        onPause={() => recordPosition(true)}
        onSeeked={() => recordPosition(true)}
        onEnded={() =>
          saveProgress({ positionSec: info.durationSec, completed: true })
        }
      >
        {mediaToken && (
          <track
            kind="captions"
            src={urlFor(info.captions ?? `${tier}.vtt`)}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>

      <p className="study-lecture-meta">
        {progress.completed
          ? 'Watched ✓ · '
          : progress.positionSec >= RESUME_MIN_SEC
            ? `Progress ${formatLectureTime(progress.positionSec)} / ${formatLectureTime(info.durationSec)} · `
            : ''}
        <a
          href={urlFor(info.transcript ?? `${tier}-transcript.md`)}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>

      {info.chapters && info.chapters.length > 0 && (
        <ol className="study-lecture-chapters">
          {info.chapters.map((chapter) => (
            <li key={`${chapter.atSec}-${chapter.title}`}>
              <button type="button" onClick={() => seekTo(chapter.atSec)}>
                <span className="study-lecture-chapter-time">
                  {formatLectureTime(chapter.atSec)}
                </span>{' '}
                {chapter.title}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
