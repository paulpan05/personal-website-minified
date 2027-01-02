'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useDraft } from '@/lib/study/use-draft'

/**
 * The one shared lecture player for every Study-form surface
 * (UI parity, Jan 2 2027). Generalized from the Study player,
 * which is the baseline form: Short / Deep-dive tier pills with
 * exact m:ss durations, speed select, native-controls video with
 * captions and an accessible label, transcript link, a VISIBLE
 * timestamp chapter grid that seeks (never collapsed behind a
 * disclosure), resume offered never forced, watched at >=90% or
 * on ended. Position/completed/speed persist per unit+tier
 * through the drafts mechanism (localStorage immediately, D1
 * debounced when the surface host serves /api/drafts).
 *
 * Surfaces keep their own metadata source and media endpoints:
 * each adapter maps its manifest/sidecar entry into `tiers`,
 * builds file URLs with `fileUrl`, and names its media-token
 * scope and progress item id. Nothing surface-specific (file
 * names, scopes, ids) is baked in here.
 */

export type SharedLectureTierId = 'short' | 'deep'
export type SharedLectureFileKind = 'video' | 'captions' | 'transcript'

export interface SharedLectureChapter {
  title: string
  startSec: number
}

export interface SharedLectureTier {
  durationSec: number
  chapters?: SharedLectureChapter[]
  /** Optional slide count, shown in the meta line (History). */
  slides?: number
}

export interface SharedLectureTierProgress {
  positionSec: number
  completed: boolean
}

export interface SharedLectureProgress {
  short: SharedLectureTierProgress
  deep: SharedLectureTierProgress
  speed: number
}

const EMPTY_TIER: SharedLectureTierProgress = {
  positionSec: 0,
  completed: false,
}
const EMPTY_PROGRESS: SharedLectureProgress = {
  short: { ...EMPTY_TIER },
  deep: { ...EMPTY_TIER },
  speed: 1,
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]
const SAVE_INTERVAL_MS = 5000
const RESUME_MIN_SEC = 10

/** Exact duration m:ss (h:mm:ss past an hour) — the Study format. */
export function formatSharedLectureTime(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  const mm = h > 0 ? String(m).padStart(2, '0') : String(m)
  return `${h > 0 ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`
}

function tierLabel(tier: SharedLectureTierId): string {
  return tier === 'short' ? 'Short' : 'Deep-dive'
}

/**
 * Normalize a stored draft. The pre-parity Apologetics player
 * stored a single-tier shape ({positionSec, completed, speed})
 * under the same progress item id; read it as the short tier so
 * existing resume/watched state survives the migration.
 */
function normalizeProgress(
  value: SharedLectureProgress | null | undefined,
): SharedLectureProgress {
  if (!value) return EMPTY_PROGRESS
  const legacy = value as unknown as {
    positionSec?: unknown
    completed?: unknown
    speed?: unknown
  }
  if (typeof legacy.positionSec === 'number') {
    return {
      short: {
        positionSec: legacy.positionSec,
        completed: legacy.completed === true,
      },
      deep: { ...EMPTY_TIER },
      speed: typeof legacy.speed === 'number' ? legacy.speed : 1,
    }
  }
  return {
    short: { ...EMPTY_TIER, ...value.short },
    deep: { ...EMPTY_TIER, ...value.deep },
    speed: typeof value.speed === 'number' ? value.speed : 1,
  }
}

export function SharedLecturePlayer({
  title,
  tiers,
  fileUrl,
  mediaScope,
  progressItemId,
  legacyResumeKeys,
  seedProgress,
  onProgressSave,
  chapterParamMode = 'seconds',
}: {
  /** Proper unit/module name, for the video's accessible label. */
  title: string
  /** Tiers that actually exist; one tier shows duration only. */
  tiers: Partial<Record<SharedLectureTierId, SharedLectureTier>>
  /** Surface media endpoint URL for one tier file (unsigned). */
  fileUrl: (tier: SharedLectureTierId, kind: SharedLectureFileKind) => string
  /** Media-token scope; a function when the scope is per-tier. */
  mediaScope: string | ((tier: SharedLectureTierId) => string)
  /** Drafts item id for resume/watched/speed, namespaced per surface. */
  progressItemId: string
  /** Pre-parity localStorage resume keys to adopt once, per tier. */
  legacyResumeKeys?: Partial<Record<SharedLectureTierId, string>>
  /** Progress seeded from a surface store (Earth settings sync). */
  seedProgress?: SharedLectureProgress
  /** Mirror every progress save into a surface store, if any. */
  onProgressSave?: (
    tier: SharedLectureTierId,
    progress: SharedLectureTierProgress,
    speed: number,
  ) => void
  /** ?chapter= carries seconds (Study form) or a 1-based index (Life). */
  chapterParamMode?: 'seconds' | 'index'
}) {
  const tierIds = (['short', 'deep'] as SharedLectureTierId[]).filter(
    (tier) => tiers[tier],
  )
  // Tier lives in the URL (?tier=deep) and a per-unit preference,
  // so refresh/Back/share restore it instead of snapping to Short.
  // URL wins over the stored preference.
  const [tier, setTierState] = useState<SharedLectureTierId>(
    tierIds[0] ?? 'short',
  )
  const activeTier = tierIds.includes(tier) ? tier : (tierIds[0] ?? 'short')
  const [chapterSec, setChapterSec] = useState<number | null>(null)
  useEffect(() => {
    const applyFromUrl = () => {
      const params = new URLSearchParams(window.location.search)
      const urlTier = params.get('tier')
      let stored: string | null = null
      try {
        stored = window.localStorage.getItem(
          `lecture-tier:${progressItemId}`,
        )
      } catch {
        /* storage unavailable */
      }
      const wanted =
        urlTier === 'deep' || urlTier === 'short'
          ? urlTier
          : stored === 'deep' || stored === 'short'
            ? stored
            : null
      if (wanted && tierIds.includes(wanted)) setTierState(wanted)
      const raw = params.get('chapter')
      const chapter = Number(raw)
      if (raw && Number.isFinite(chapter) && chapter >= 0) {
        if (chapterParamMode === 'index') {
          const target =
            tiers[activeTier]?.chapters?.[Math.floor(chapter) - 1]
          setChapterSec(target ? target.startSec : null)
        } else {
          setChapterSec(chapter)
        }
      } else {
        setChapterSec(null)
      }
    }
    applyFromUrl()
    window.addEventListener('popstate', applyFromUrl)
    return () => window.removeEventListener('popstate', applyFromUrl)
    // tierIds/tiers identity changes per render; progressItemId
    // scopes the preference.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressItemId])
  const setTier = (next: SharedLectureTierId) => {
    setTierState(next)
    try {
      window.localStorage.setItem(`lecture-tier:${progressItemId}`, next)
    } catch {
      /* storage unavailable */
    }
    const url = new URL(window.location.href)
    if (next === 'short') url.searchParams.delete('tier')
    else url.searchParams.set('tier', next)
    url.searchParams.delete('chapter')
    setChapterSec(null)
    window.history.replaceState(null, '', url)
  }

  const scope =
    typeof mediaScope === 'function' ? mediaScope(activeTier) : mediaScope
  // Token is bound to its scope: switching tier/unit can never
  // reuse the previous track's token. Failure is an explicit
  // error with retry, never a dead player.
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
  const urlFor = (kind: SharedLectureFileKind) => {
    const base = fileUrl(activeTier, kind)
    return mediaToken ? `${base}?${mediaToken}` : base
  }

  const info = tiers[activeTier]
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const lastSaveRef = useRef(0)
  const [resumeDismissed, setResumeDismissed] = useState(false)

  const draft = useDraft<SharedLectureProgress>({
    kind: 'lecture-progress',
    itemId: progressItemId,
    initial: seedProgress ?? EMPTY_PROGRESS,
  })
  const stored = normalizeProgress(draft.value)
  const progress = stored[activeTier]
  const speed = SPEEDS.includes(stored.speed) ? stored.speed : 1

  const saveProgress = (
    patch: Partial<SharedLectureTierProgress>,
    nextSpeed?: number,
  ) => {
    const nextTier = { ...progress, ...patch }
    const nextSpeedValue = nextSpeed ?? stored.speed ?? 1
    draft.setValue((prev) => {
      const base = normalizeProgress(prev)
      return { ...base, [activeTier]: nextTier, speed: nextSpeedValue }
    })
    onProgressSave?.(activeTier, nextTier, nextSpeedValue)
  }

  // Adopt pre-parity per-surface resume positions once, when the
  // shared draft has nothing yet.
  const legacyAdoptedRef = useRef<string | null>(null)
  useEffect(() => {
    if (!legacyResumeKeys) return
    if (legacyAdoptedRef.current === progressItemId) return
    legacyAdoptedRef.current = progressItemId
    const adopted: Partial<
      Record<SharedLectureTierId, SharedLectureTierProgress>
    > = {}
    for (const t of ['short', 'deep'] as SharedLectureTierId[]) {
      const key = legacyResumeKeys[t]
      if (!key || stored[t].positionSec > 0) continue
      try {
        const saved = Number(window.localStorage.getItem(key) ?? 0)
        if (Number.isFinite(saved) && saved > 0)
          adopted[t] = { positionSec: Math.floor(saved), completed: false }
      } catch {
        /* storage unavailable */
      }
    }
    if (Object.keys(adopted).length > 0) {
      draft.setValue((prev) => ({ ...normalizeProgress(prev), ...adopted }))
    }
    // One adoption pass per unit; stored/draft are mount-time here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressItemId])

  // Apply remembered speed whenever the element (re)loads a tier.
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = speed
  }, [speed, activeTier, mediaToken])

  if (!info) return null

  const recordPosition = (force = false) => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.currentTime)) return
    // eslint-disable-next-line react-hooks/purity -- handler-only clock read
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
    const url = new URL(window.location.href)
    if (chapterParamMode === 'index') {
      const index = (info.chapters ?? []).findIndex(
        (chapter) => chapter.startSec === atSec,
      )
      if (index >= 0) url.searchParams.set('chapter', String(index + 1))
    } else {
      url.searchParams.set('chapter', String(Math.floor(atSec)))
    }
    if (activeTier !== 'short') url.searchParams.set('tier', activeTier)
    window.history.replaceState(null, '', url)
    if (play) void video.play().catch(() => {})
  }

  const showResume =
    !resumeDismissed &&
    !progress.completed &&
    progress.positionSec >= RESUME_MIN_SEC &&
    progress.positionSec < info.durationSec - RESUME_MIN_SEC

  return (
    <div className="lecture-player">
      <div className="lecture-player-controls">
        {tierIds.length > 1 ? (
          <div
            className="lecture-player-tiers"
            role="group"
            aria-label="Lecture tier"
          >
            {tierIds.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === activeTier}
                className={
                  t === activeTier
                    ? 'lecture-player-tier is-active'
                    : 'lecture-player-tier'
                }
                onClick={() => {
                  recordPosition(true)
                  setResumeDismissed(false)
                  setTier(t)
                }}
              >
                {tierLabel(t)} ·{' '}
                {formatSharedLectureTime(tiers[t]?.durationSec ?? 0)}
                {stored[t].completed ? ' · watched ✓' : ''}
              </button>
            ))}
          </div>
        ) : (
          <span className="lecture-player-duration">
            {formatSharedLectureTime(info.durationSec)}
            {progress.completed ? ' · watched ✓' : ''}
          </span>
        )}
        <label className="lecture-player-speed">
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
        <p className="lecture-player-resume">
          <button type="button" onClick={() => seekTo(progress.positionSec)}>
            Resume at {formatSharedLectureTime(progress.positionSec)}
          </button>{' '}
          <button type="button" onClick={() => setResumeDismissed(true)}>
            Start over
          </button>
        </p>
      )}

      {tokenError && (
        <p className="lecture-player-empty" role="alert">
          Video access failed to load — the lecture exists, but its
          playback token could not be fetched.{' '}
          <button
            type="button"
            onClick={() => setTokenAttempt((n) => n + 1)}
          >
            Retry
          </button>
        </p>
      )}
      <video
        key={`${progressItemId}:${activeTier}:${scope}:${mediaToken ?? 'pending'}`}
        ref={videoRef}
        className="lecture-player-video"
        aria-label={`${title} — ${tierLabel(activeTier)} lecture video`}
        controls
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        preload="metadata"
        src={mediaToken ? urlFor('video') : undefined}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = speed
          // Restore ?chapter= position without autoplaying.
          if (chapterSec !== null && chapterSec < info.durationSec) {
            e.currentTarget.currentTime = chapterSec
            setResumeDismissed(true)
          }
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
            src={urlFor('captions')}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>

      <p className="lecture-player-meta">
        {info.slides ? `${info.slides} slides · ` : ''}
        {progress.completed
          ? 'Watched ✓ · '
          : progress.positionSec >= RESUME_MIN_SEC
            ? `Progress ${formatSharedLectureTime(progress.positionSec)} / ${formatSharedLectureTime(info.durationSec)} · `
            : ''}
        {mediaToken ? (
          <a href={urlFor('transcript')} target="_blank" rel="noreferrer">
            Transcript
          </a>
        ) : (
          <span>
            Transcript{' '}
            {tokenError ? 'unavailable (see retry above)' : 'loading…'}
          </span>
        )}
      </p>

      {info.chapters && info.chapters.length > 0 && (
        <ol className="lecture-player-chapters">
          {info.chapters.map((chapter) => (
            <li key={`${chapter.startSec}-${chapter.title}`}>
              <button type="button" onClick={() => seekTo(chapter.startSec)}>
                <span className="lecture-player-chapter-time">
                  {formatSharedLectureTime(chapter.startSec)}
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

/**
 * The one honest missing-lecture placeholder, same on every
 * surface: a Lecture heading, a plain statement that no lecture
 * media is published for this unit yet, and — when the surface
 * has one — the chapter outline the lectures will cover. Never
 * a dead player, never silent absence. `state` distinguishes
 * still-checking and check-failed from genuinely unpublished.
 */
export function SharedLecturePlaceholder({
  state = 'missing',
  message,
  outline,
  onRetry,
  sectionClassName,
}: {
  state?: 'missing' | 'loading' | 'error'
  /** Surface-specific honest sentence; defaults to the shared one. */
  message?: string
  /** Chapter outline (short/deep lists) shown while unpublished. */
  outline?: { heading: string; chapters: string[] }[]
  onRetry?: () => void
  /** Surface card class for the section wrapper, if any. */
  sectionClassName?: string
}) {
  let body: ReactNode
  if (state === 'loading') {
    body = (
      <p className="lecture-player-empty" role="status">
        Checking for lectures…
      </p>
    )
  } else if (state === 'error') {
    body = (
      <p className="lecture-player-empty" role="alert">
        {message ??
          'Could not check for lectures (network or media-token error).'}{' '}
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </p>
    )
  } else {
    body = (
      <>
        <p className="lecture-player-empty">
          {message ??
            'Lecture media for this unit is not yet published. The reading, flashcards, quiz, and practice on this page are complete without it.'}
        </p>
        {outline?.map((part) => (
          <div key={part.heading}>
            <h3>{part.heading}</h3>
            <ol className="lecture-player-outline">
              {part.chapters.map((chapter) => (
                <li key={chapter}>{chapter}</li>
              ))}
            </ol>
          </div>
        ))}
      </>
    )
  }
  return (
    <section className={sectionClassName} aria-label="Lecture">
      <h2>Lecture</h2>
      {body}
    </section>
  )
}
