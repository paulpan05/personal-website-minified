'use client'

import { useEffect, useRef, useState } from 'react'
import {
  artLectureFileUrl,
  formatArtLectureTimestamp,
  type ArtLectureEntry,
  type ArtLectureTier,
} from '@/lib/art/lecture'
import { readerText } from './readerText'

/**
 * Unit lecture player (short/deep tiers, Study parity): tier
 * toggle only when both tiers exist, chapters seek, captions,
 * transcript link, and resume position kept in localStorage per
 * unit+tier. Fetches the signed expiring media token (scope
 * `art:<section>:<unit>`) and appends it to media URLs; no
 * download affordance. Rendered only for manifest units — the
 * empty slot lives in ArtUnit.
 */
export function ArtLecturePlayer({
  lecture,
}: {
  lecture: ArtLectureEntry
}) {
  const tiers = (['short', 'deep'] as const).filter((t) => lecture.tiers[t])
  const [tier, setTier] = useState<ArtLectureTier>(tiers[0] ?? 'short')
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const entry = lecture.tiers[tier]
  const resumeKey = `art:lecture-resume:${lecture.unitId}:${tier}`

  useEffect(() => {
    let cancelled = false
    fetch(
      `/api/media-token?scope=${encodeURIComponent(
        `art:${lecture.sectionSlug}:${lecture.unitId}`,
      )}`,
    )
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
  }, [lecture.sectionSlug, lecture.unitId])

  const urlFor = (file: 'mp4' | 'vtt' | 'transcript') => {
    const name =
      file === 'transcript' ? `${tier}-transcript.md` : `${tier}.${file}`
    const base = artLectureFileUrl(
      lecture.sectionSlug,
      lecture.unitId,
      name as Parameters<typeof artLectureFileUrl>[2],
    )
    return mediaToken ? `${base}?${mediaToken}` : base
  }

  if (!entry) return null

  return (
    <div>
      {tiers.length > 1 && (
        <p className="art-actions" role="group" aria-label="Lecture length">
          {tiers.map((t) => (
            <button
              key={t}
              type="button"
              className="art-button art-button-ghost"
              aria-pressed={tier === t}
              onClick={() => setTier(t)}
            >
              {t === 'short' ? 'Short' : 'Deep'} · about{' '}
              {Math.max(1, Math.round((lecture.tiers[t]?.durationSec ?? 0) / 60))}{' '}
              min
            </button>
          ))}
        </p>
      )}
      {tiers.length === 1 && (
        <p className="art-meta">
          About {Math.max(1, Math.round(entry.durationSec / 60))} minutes
        </p>
      )}
      <video
        key={tier}
        ref={videoRef}
        className="art-video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor('mp4')}
        onLoadedMetadata={(e) => {
          const saved = Number(window.localStorage.getItem(resumeKey) ?? 0)
          if (saved > 5 && saved < e.currentTarget.duration - 5) {
            e.currentTarget.currentTime = saved
          }
        }}
        onTimeUpdate={(e) => {
          window.localStorage.setItem(
            resumeKey,
            String(Math.floor(e.currentTarget.currentTime)),
          )
        }}
      >
        {mediaToken && (
          <track
            kind="captions"
            src={urlFor('vtt')}
            srcLang="en"
            label="English"
            default
          />
        )}
      </video>
      {entry.chapters.length > 0 && (
        <details>
          <summary>Jump to a part</summary>
          <ol className="art-chapters">
            {entry.chapters.map((chapter) => (
              <li key={`${chapter.startSec}-${chapter.title}`}>
                <button
                  type="button"
                  className="art-chapter"
                  onClick={() => {
                    const video = videoRef.current
                    if (!video) return
                    video.currentTime = chapter.startSec
                    void video.play().catch(() => {})
                  }}
                >
                  <span className="art-meta">
                    {formatArtLectureTimestamp(chapter.startSec)}
                  </span>{' '}
                  {chapter.title}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      <p className="art-actions">
        <a
          className="art-button art-button-ghost"
          href={urlFor('transcript')}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </div>
  )
}
