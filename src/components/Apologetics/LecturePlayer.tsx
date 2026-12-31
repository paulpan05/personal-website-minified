'use client'

import { useEffect, useRef, useState } from 'react'
import { useDraft } from '@/lib/study/use-draft'
import {
  apologeticsLectureFileUrl,
  formatLectureTimestamp,
  type ApologeticsLectureEntry,
  type ApologeticsLectureFile,
} from '@/lib/apologetics/lecture'

interface LectureProgress {
  positionSec: number
  completed: boolean
  speed: number
}

const EMPTY_PROGRESS: LectureProgress = {
  positionSec: 0,
  completed: false,
  speed: 1,
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]
const SAVE_INTERVAL_MS = 5000
const RESUME_MIN_SEC = 10

/**
 * Unit slide-lecture player, mirroring the Study lecture
 * player's timing form (owner Dec 31, 2026): exact duration,
 * speed control, chapter seek with ?chapter= URL restore,
 * resume offer, and progress/watched state. Position,
 * completed, and speed persist per unit through the drafts
 * mechanism (localStorage immediately, D1 debounced when
 * signed in) — resume is offered, never forced; watched marks
 * at >=90% or on ended. Single tier (no short/deep split), no
 * audio-only mode (owner decision Dec 25, 2026). Fetches a
 * signed expiring media token (scope `apologetics:<unit>`);
 * token failure is an explicit error with retry, never a dead
 * player. No download affordance; transcripts served from R2.
 */
export function ApologeticsLecturePlayer({
  lecture,
}: {
  lecture: ApologeticsLectureEntry
}) {
  const scope = `apologetics:${lecture.unitId}`
  const [tokenState, setTokenState] = useState<{
    scope: string
    token: string | null
    error: boolean
  }>({ scope, token: null, error: false })
  const [tokenAttempt, setTokenAttempt] = useState(0)
  useEffect(() => {
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(scope)}`)
      .then(async (r) => {
        if (!r.ok) throw new Error(`media-token ${r.status}`)
        return (await r.json()) as { exp: number; sig: string }
      })
      .then((t) => {
        if (!cancelled)
          setTokenState({
            scope,
            token: `exp=${t.exp}&sig=${t.sig}`,
            error: false,
          })
      })
      .catch(() => {
        if (!cancelled) setTokenState({ scope, token: null, error: true })
      })
    return () => {
      cancelled = true
    }
  }, [scope, tokenAttempt])
  const mediaToken = tokenState.scope === scope ? tokenState.token : null
  const tokenError = tokenState.scope === scope && tokenState.error
  const urlFor = (file: ApologeticsLectureFile) =>
    mediaToken
      ? `${apologeticsLectureFileUrl(lecture.unitId, file)}?${mediaToken}`
      : apologeticsLectureFileUrl(lecture.unitId, file)

  const [chapterSec, setChapterSec] = useState<number | null>(null)
  useEffect(() => {
    const applyFromUrl = () => {
      const params = new URLSearchParams(window.location.search)
      const chapter = Number(params.get('chapter'))
      setChapterSec(
        params.get('chapter') && Number.isFinite(chapter) && chapter >= 0
          ? chapter
          : null,
      )
    }
    applyFromUrl()
    window.addEventListener('popstate', applyFromUrl)
    return () => window.removeEventListener('popstate', applyFromUrl)
  }, [])

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const lastSaveRef = useRef(0)
  const [resumeDismissed, setResumeDismissed] = useState(false)

  const draft = useDraft<LectureProgress>({
    kind: 'lecture-progress',
    itemId: `apologetics:${lecture.unitId}`,
    initial: EMPTY_PROGRESS,
  })
  const progress = draft.value ?? EMPTY_PROGRESS
  const speed = SPEEDS.includes(progress.speed) ? progress.speed : 1

  const saveProgress = (patch: Partial<LectureProgress>) => {
    draft.setValue((prev) => ({ ...EMPTY_PROGRESS, ...prev, ...patch }))
  }

  // Apply remembered speed whenever the element (re)loads.
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed
  }, [speed, mediaToken])

  const recordPosition = (force = false) => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.currentTime)) return
    // eslint-disable-next-line react-hooks/purity -- handler-only clock read
    const now = Date.now()
    if (!force && now - lastSaveRef.current < SAVE_INTERVAL_MS) return
    lastSaveRef.current = now
    const duration = video.duration || lecture.durationSec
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
    const url = new URL(window.location.href)
    url.searchParams.set('chapter', String(Math.floor(atSec)))
    window.history.replaceState(null, '', url)
    if (play) void video.play().catch(() => {})
  }

  const showResume =
    !resumeDismissed &&
    !progress.completed &&
    progress.positionSec >= RESUME_MIN_SEC &&
    progress.positionSec < lecture.durationSec - RESUME_MIN_SEC

  return (
    <section className="apologetics-card" aria-label="Watch or listen">
      <h2>Prefer to watch or listen?</h2>
      <p>
        The same material as narrated slides, if you learn better by
        ear. Optional — the short version above is enough to start.
      </p>
      <div className="apologetics-lecture-controls">
        <span className="apologetics-meta">
          {formatLectureTimestamp(lecture.durationSec)}
          {progress.completed ? ' · watched ✓' : ''}
        </span>
        <label className="apologetics-lecture-speed">
          Speed{' '}
          <select
            value={speed}
            onChange={(e) => {
              const next = Number(e.target.value)
              if (videoRef.current) videoRef.current.playbackRate = next
              saveProgress({ speed: next })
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
        <p className="apologetics-lecture-resume">
          <button type="button" onClick={() => seekTo(progress.positionSec)}>
            Resume at {formatLectureTimestamp(progress.positionSec)}
          </button>{' '}
          <button type="button" onClick={() => setResumeDismissed(true)}>
            Start over
          </button>
        </p>
      )}
      {tokenError && (
        <p role="alert">
          Video access failed to load — the lecture exists, but its
          playback token could not be fetched.{' '}
          <button type="button" onClick={() => setTokenAttempt((n) => n + 1)}>
            Retry
          </button>
        </p>
      )}
      <video
        key={`${lecture.unitId}:${mediaToken ?? 'pending'}`}
        ref={videoRef}
        className="apologetics-video"
        aria-label="Lecture video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={mediaToken ? urlFor('lecture.mp4') : undefined}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = speed
          // Restore ?chapter= position without autoplaying.
          if (chapterSec !== null && chapterSec < lecture.durationSec) {
            e.currentTarget.currentTime = chapterSec
            setResumeDismissed(true)
          }
        }}
        onTimeUpdate={() => recordPosition()}
        onPause={() => recordPosition(true)}
        onSeeked={() => recordPosition(true)}
        onEnded={() =>
          saveProgress({ positionSec: lecture.durationSec, completed: true })
        }
      >
        {mediaToken && (
          <track
            kind="captions"
            src={urlFor('lecture.vtt')}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      <p className="apologetics-meta">
        {progress.completed
          ? 'Watched ✓ · '
          : progress.positionSec >= RESUME_MIN_SEC
            ? `Progress ${formatLectureTimestamp(progress.positionSec)} / ${formatLectureTimestamp(lecture.durationSec)} · `
            : ''}
        <a
          href={mediaToken ? urlFor('lecture-transcript.md') : '#transcript'}
          target={mediaToken ? '_blank' : undefined}
          rel="noreferrer"
          aria-disabled={!mediaToken}
          onClick={mediaToken ? undefined : (event) => event.preventDefault()}
        >
          Transcript
        </a>
        {!mediaToken && (
          <span> {tokenError ? 'unavailable (see retry above)' : 'loading…'}</span>
        )}
      </p>
      {lecture.chapters.length > 0 && (
        <details className="apologetics-chapters-details">
          <summary>Jump to a part</summary>
          <ol className="apologetics-chapters">
            {lecture.chapters.map((chapter) => (
              <li key={`${chapter.startSec}-${chapter.title}`}>
                <button
                  type="button"
                  className="apologetics-chapter"
                  onClick={() => seekTo(chapter.startSec)}
                >
                  <span className="apologetics-meta">
                    {formatLectureTimestamp(chapter.startSec)}
                  </span>{' '}
                  {chapter.title}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  )
}
