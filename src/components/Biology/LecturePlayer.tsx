'use client'

import { useEffect, useRef, useState } from 'react'
import {
  biologyLectureFileUrl,
  formatBiologyTimestamp,
  type BiologyLectureEntry,
  type BiologyLectureFile,
} from '@/lib/biology/lecture'

/**
 * Biology lecture player: short/deep narrated slide tiers with
 * chapters, seek, and resume position (localStorage per unit+tier).
 * The tier toggle renders only when the manifest carries both
 * tiers; a single tier shows its duration with no tier label
 * (Study parity). Media URLs carry a signed expiring token
 * (scope biology:<section>:<unit>); no download affordance.
 */
export function BiologyLecturePlayer({
  lectures,
}: {
  lectures: BiologyLectureEntry[]
}) {
  const [tier, setTier] = useState(lectures[0]?.tier ?? 'short')
  const lecture = lectures.find((l) => l.tier === tier) ?? lectures[0]
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [retryNonce, setRetryNonce] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (!lecture) return
    let cancelled = false
    fetch(
      `/api/media-token?scope=${encodeURIComponent(
        `biology:${lecture.sectionId}:${lecture.unitId}`,
      )}`,
    )
      .then((r) =>
        r.ok ? (r.json() as Promise<{ exp: number; sig: string }>) : null,
      )
      .then((t) => {
        if (cancelled) return
        if (t) {
          setMediaToken(`exp=${t.exp}&sig=${t.sig}`)
          setLoadError(null)
        } else {
          setLoadError('Lecture media could not be authorized. Retry to reload it.')
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError('Lecture media could not be loaded. Retry to reload it.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [lecture, retryNonce])

  if (!lecture) return null
  const resumeKey = `biology:lecture:${lecture.sectionId}/${lecture.unitId}:${lecture.tier}`
  const urlFor = (file: BiologyLectureFile) =>
    mediaToken
      ? `${biologyLectureFileUrl(lecture.sectionId, lecture.unitId, file)}?${mediaToken}`
      : biologyLectureFileUrl(lecture.sectionId, lecture.unitId, file)
  const bothTiers = lectures.length > 1

  return (
    <section className="biology-card" aria-label="Lecture">
      <h2>Lecture</h2>
      {bothTiers && (
        <div className="biology-tier-toggle" role="group" aria-label="Lecture length">
          {lectures.map((entry) => (
            <button
              key={entry.tier}
              type="button"
              aria-pressed={entry.tier === tier}
              className={entry.tier === tier ? 'biology-button' : 'biology-button biology-button-ghost'}
              onClick={() => setTier(entry.tier)}
            >
              {entry.tier === 'short' ? 'Short' : 'Deep'} ·{' '}
              {Math.max(1, Math.round(entry.durationSec / 60))} min
            </button>
          ))}
        </div>
      )}
      {!bothTiers && (
        <p className="biology-meta">
          About {Math.max(1, Math.round(lecture.durationSec / 60))} minutes
        </p>
      )}
      <video
        key={`${lecture.tier}-${mediaToken ?? 'pending'}`}
        ref={videoRef}
        className="biology-video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor(`${lecture.tier}.mp4` as BiologyLectureFile)}
        onError={() => {
          // Signed tokens expire; a media error most often means the
          // token aged out, so offer a one-click token refresh.
          if (mediaToken) {
            setLoadError(
              'Lecture playback failed, possibly because the media link expired. Retry to reload it.',
            )
          }
        }}
        onLoadedMetadata={(e) => {
          let saved = 0
          try {
            saved = Number(window.localStorage.getItem(resumeKey) ?? 0)
          } catch {
            saved = 0
          }
          if (saved > 5 && saved < lecture.durationSec - 5) {
            e.currentTarget.currentTime = saved
          }
        }}
        onTimeUpdate={(e) => {
          try {
            window.localStorage.setItem(
              resumeKey,
              String(Math.floor(e.currentTarget.currentTime)),
            )
          } catch {
            // Resume position is best-effort (private mode / quota).
          }
        }}
      >
        {mediaToken && (
          <track
            kind="captions"
            src={urlFor(`${lecture.tier}.vtt` as BiologyLectureFile)}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      {loadError && (
        <p className="biology-meta" role="alert">
          {loadError}{' '}
          <button
            type="button"
            className="biology-button biology-button-ghost"
            onClick={() => {
              setLoadError(null)
              setMediaToken(null)
              setRetryNonce((n) => n + 1)
            }}
          >
            Retry
          </button>
        </p>
      )}
      {lecture.chapters.length > 0 && (
        <details>
          <summary>Jump to a part</summary>
          <ol className="biology-chapters">
            {lecture.chapters.map((chapter) => (
              <li key={`${chapter.startSec}-${chapter.title}`}>
                <button
                  type="button"
                  className="biology-chapter"
                  onClick={() => {
                    const video = videoRef.current
                    if (!video) return
                    video.currentTime = chapter.startSec
                    void video.play().catch(() => {})
                  }}
                >
                  <span className="biology-meta">
                    {formatBiologyTimestamp(chapter.startSec)}
                  </span>{' '}
                  {chapter.title}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      <p className="biology-actions">
        <a
          className="biology-button biology-button-ghost"
          href={urlFor(`${lecture.tier}-transcript.md` as BiologyLectureFile)}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </section>
  )
}
