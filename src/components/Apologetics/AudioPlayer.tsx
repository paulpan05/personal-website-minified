'use client'

import { useEffect, useRef, useState } from 'react'
import {
  apologeticsAudioFileUrl,
  type ApologeticsAudioEntry,
  type ApologeticsAudioFile,
  type ApologeticsLectureEntry,
} from '@/lib/apologetics/audio'

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Unit narration player. Rendered only for units in the audio
 * manifest. Units with a slide lecture (lecture manifest) default
 * to the narrated slide video with captions and chapter seek,
 * with the audio-only player kept as a toggle; other units show
 * the audio player alone. Fetches a signed expiring media token
 * (scope `apologetics:<unit>`, same pattern as LecturePlayer) and
 * appends it to the media + transcript URLs; no download
 * affordance. Transcripts are served from R2, not bundled.
 */
export function ApologeticsAudioPlayer({
  entry,
  lecture,
}: {
  entry: ApologeticsAudioEntry
  lecture?: ApologeticsLectureEntry
}) {
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const [mode, setMode] = useState<'lecture' | 'audio'>(
    lecture ? 'lecture' : 'audio',
  )
  const videoRef = useRef<HTMLVideoElement | null>(null)
  useEffect(() => {
    let cancelled = false
    fetch(
      `/api/media-token?scope=${encodeURIComponent(`apologetics:${entry.unitId}`)}`,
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
  }, [entry.unitId])
  const urlFor = (file: ApologeticsAudioFile) =>
    mediaToken
      ? `${apologeticsAudioFileUrl(entry.unitId, file)}?${mediaToken}`
      : apologeticsAudioFileUrl(entry.unitId, file)

  const showLecture = lecture && mode === 'lecture'
  return (
    <section
      className="apologetics-card"
      aria-label={lecture ? 'Watch or listen to this unit' : 'Listen to this unit'}
    >
      <h2>{lecture ? 'Lecture' : 'Listen'}</h2>
      <p className="apologetics-meta">
        {showLecture
          ? `Narrated slides for this unit's reading · ${formatDuration(lecture.durationSec)}`
          : `Narration of this unit's reading${
              entry.durationSec > 0
                ? ` · ${formatDuration(entry.durationSec)}`
                : ''
            }`}
      </p>
      {lecture && (
        <p className="apologetics-actions" role="group" aria-label="Lecture or audio only">
          <button
            type="button"
            aria-pressed={mode === 'lecture'}
            className={
              mode === 'lecture'
                ? 'apologetics-button'
                : 'apologetics-button apologetics-button-ghost'
            }
            onClick={() => setMode('lecture')}
          >
            Slides + narration
          </button>
          <button
            type="button"
            aria-pressed={mode === 'audio'}
            className={
              mode === 'audio'
                ? 'apologetics-button'
                : 'apologetics-button apologetics-button-ghost'
            }
            onClick={() => setMode('audio')}
          >
            Audio only
          </button>
        </p>
      )}
      {showLecture ? (
        <>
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
        </>
      ) : (
        <audio
          className="apologetics-audio"
          controls
          preload="none"
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          src={urlFor('audio.mp3')}
        />
      )}
      <p className="apologetics-actions">
        <a
          className="apologetics-button apologetics-button-ghost"
          href={urlFor(showLecture ? 'lecture-transcript.md' : 'transcript.txt')}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </section>
  )
}
