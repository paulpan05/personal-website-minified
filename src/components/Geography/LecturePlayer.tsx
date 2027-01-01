'use client'

import { useEffect, useRef, useState } from 'react'
import {
  formatLectureTimestamp,
  geographyLectureFileUrl,
  type GeographyLectureEntry,
  type GeographyLectureFile,
} from '@/lib/geography/lecture'

/**
 * Unit lecture player, rendered only for units in the lecture
 * manifest. Short/deep tier toggle appears only when both tiers
 * exist; chapters seek, playback speed is selectable, position
 * resumes from this browser, and the transcript is one tap away.
 * Media URLs carry a signed expiring token (scope
 * geography:<unit>); unsigned media requests get 403.
 */
export default function GeographyLecturePlayer({
  lecture,
}: {
  lecture: GeographyLectureEntry
}) {
  const tiers = (['short', 'deep'] as const).filter((t) => lecture.tiers[t])
  const [tier, setTier] = useState<'short' | 'deep'>(tiers[0] ?? 'short')
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const [speed, setSpeed] = useState(1)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const active = lecture.tiers[tier]

  useEffect(() => {
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(`geography:${lecture.unitId}`)}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ exp: number; sig: string }>) : null))
      .then((t) => {
        if (!cancelled && t) setMediaToken(`exp=${t.exp}&sig=${t.sig}`)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [lecture.unitId])

  if (!active) return null
  const urlFor = (file: GeographyLectureFile) =>
    mediaToken
      ? `${geographyLectureFileUrl(lecture.unitId, file)}?${mediaToken}`
      : geographyLectureFileUrl(lecture.unitId, file)
  const resumeKey = `geography:lecture:${lecture.unitId}:${tier}`

  return (
    <section className="geo-card" aria-label="Lecture">
      <h2>Lecture</h2>
      {tiers.length > 1 && (
        <div className="geo-actions" role="group" aria-label="Lecture tier">
          {tiers.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tier === t}
              className={`geo-button${tier === t ? '' : ' geo-button-ghost'}`}
              onClick={() => setTier(t)}
            >
              {t === 'short' ? 'Short' : 'Deep'} ·{' '}
              {Math.max(1, Math.round((lecture.tiers[t]?.durationSec ?? 0) / 60))} min
            </button>
          ))}
        </div>
      )}
      <p className="geo-meta">
        {tiers.length === 1
          ? `About ${Math.max(1, Math.round(active.durationSec / 60))} minutes`
          : `${tier === 'short' ? 'Short' : 'Deep'} tier`}
      </p>
      <video
        key={tier}
        ref={videoRef}
        className="geo-video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor(`${tier}.mp4` as GeographyLectureFile)}
        onLoadedMetadata={(e) => {
          const video = e.currentTarget
          video.playbackRate = speed
          try {
            const saved = Number(window.localStorage.getItem(resumeKey) ?? 0)
            if (saved > 5 && saved < video.duration - 5) video.currentTime = saved
          } catch {
            // Resume is best-effort.
          }
        }}
        onTimeUpdate={(e) => {
          try {
            window.localStorage.setItem(resumeKey, String(e.currentTarget.currentTime))
          } catch {
            // Resume is best-effort.
          }
        }}
      >
        {mediaToken && (
          <track
            kind="captions"
            src={urlFor(`${tier}.vtt` as GeographyLectureFile)}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      <div className="geo-actions">
        <label>
          Speed{' '}
          <select
            className="geo-input geo-speed"
            value={speed}
            onChange={(e) => {
              const value = Number(e.target.value)
              setSpeed(value)
              if (videoRef.current) videoRef.current.playbackRate = value
            }}
          >
            {[0.75, 1, 1.25, 1.5, 2].map((s) => (
              <option key={s} value={s}>
                {s}×
              </option>
            ))}
          </select>
        </label>
        <a
          className="geo-button geo-button-ghost"
          href={urlFor(`${tier}-transcript.md` as GeographyLectureFile)}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </div>
      {active.chapters.length > 0 && (
        <details>
          <summary>Jump to a part</summary>
          <ol className="geo-chapters">
            {active.chapters.map((chapter) => (
              <li key={`${chapter.startSec}-${chapter.title}`}>
                <button
                  type="button"
                  className="geo-chapter"
                  onClick={() => {
                    const video = videoRef.current
                    if (!video) return
                    video.currentTime = chapter.startSec
                    void video.play().catch(() => {})
                  }}
                >
                  <span className="geo-meta">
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
