'use client'

import { useEffect, useRef, useState } from 'react'
import {
  apologeticsLectureFileUrl,
  type ApologeticsLectureEntry,
  type ApologeticsLectureFile,
} from '@/lib/apologetics/lecture'

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Unit slide-lecture player. Rendered only for units in the
 * lecture manifest: narrated slide video with captions and
 * chapter seek. There is no audio-only mode (owner decision
 * Dec 25, 2026 — the lecture narration is the same reading).
 * Fetches a signed expiring media token (scope
 * `apologetics:<unit>`, same pattern as LecturePlayer) and
 * appends it to the media + transcript URLs; no download
 * affordance. Transcripts are served from R2, not bundled.
 */
export function ApologeticsLecturePlayer({
  lecture,
}: {
  lecture: ApologeticsLectureEntry
}) {
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  useEffect(() => {
    let cancelled = false
    fetch(
      `/api/media-token?scope=${encodeURIComponent(`apologetics:${lecture.unitId}`)}`,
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
  }, [lecture.unitId])
  const urlFor = (file: ApologeticsLectureFile) =>
    mediaToken
      ? `${apologeticsLectureFileUrl(lecture.unitId, file)}?${mediaToken}`
      : apologeticsLectureFileUrl(lecture.unitId, file)

  return (
    <section className="apologetics-card" aria-label="Watch this unit">
      <h2>Lecture</h2>
      <p className="apologetics-meta">
        {`Narrated slides for this unit's reading · ${formatDuration(lecture.durationSec)}`}
      </p>
      <video
        ref={videoRef}
        className="apologetics-video"
        controls
        preload="metadata"
        controlsList="nodownload"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor('lecture.mp4')}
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
      {lecture.chapters.length > 0 && (
        <ol className="apologetics-chapters">
          {lecture.chapters.map((chapter) => (
            <li key={`${chapter.startSec}-${chapter.title}`}>
              <button
                type="button"
                className="apologetics-chapter"
                onClick={() => {
                  const video = videoRef.current
                  if (!video) return
                  video.currentTime = chapter.startSec
                  void video.play().catch(() => {})
                }}
              >
                <span className="apologetics-meta">
                  {formatDuration(chapter.startSec)}
                </span>{' '}
                {chapter.title}
              </button>
            </li>
          ))}
        </ol>
      )}
      <p className="apologetics-actions">
        <a
          className="apologetics-button apologetics-button-ghost"
          href={urlFor('lecture-transcript.md')}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </section>
  )
}
