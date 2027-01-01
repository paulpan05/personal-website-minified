'use client'

import { useEffect, useRef, useState } from 'react'
import {
  formatLectureTimestamp,
  literatureLectureFileUrl,
  type LitLectureEntry,
  type LitLectureFile,
  type LitLectureTier,
} from '@/lib/literature/lecture'

/**
 * Literature lecture player: short/deep narrated slide tiers with
 * captions, chapter seek, and resume position kept in this browser.
 * Media served via signed expiring token (scope `literature:<slug>`);
 * no download or picture-in-picture affordance.
 */
export function LiteratureLecturePlayer({ lecture }: { lecture: LitLectureEntry }) {
  const [tier, setTier] = useState<LitLectureTier>('short')
  const [mediaToken, setMediaToken] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const entry = lecture[tier]

  useEffect(() => {
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(`literature:${lecture.slug}`)}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ exp: number; sig: string }>) : null))
      .then((t) => {
        if (!cancelled && t) setMediaToken(`exp=${t.exp}&sig=${t.sig}`)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [lecture.slug])

  const urlFor = (file: LitLectureFile) =>
    mediaToken
      ? `${literatureLectureFileUrl(lecture.slug, file)}?${mediaToken}`
      : literatureLectureFileUrl(lecture.slug, file)

  const resumeKey = `literature-lecture:${lecture.slug}:${tier}`
  const onLoaded = () => {
    const v = videoRef.current
    if (!v) return
    const saved = Number(window.localStorage.getItem(resumeKey) ?? 0)
    if (saved > 5 && saved < entry.durationSec - 10) v.currentTime = saved
  }
  const onTime = () => {
    const v = videoRef.current
    if (v) window.localStorage.setItem(resumeKey, String(Math.floor(v.currentTime)))
  }
  const seek = (sec: number) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = sec
    void v.play().catch(() => {})
  }

  return (
    <section className="literature-card" aria-label="Lecture">
      <div className="literature-tabs" role="tablist" aria-label="Lecture length">
        {(['short', 'deep'] as LitLectureTier[]).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tier === t}
            className={tier === t ? 'literature-tab active' : 'literature-tab'}
            onClick={() => setTier(t)}
          >
            {t === 'short' ? 'Short' : 'Deep'} · {formatLectureTimestamp(lecture[t].durationSec)}
          </button>
        ))}
      </div>
      <video
        key={tier}
        ref={videoRef}
        controls
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload"
        src={urlFor(`${tier}.mp4`)}
        onLoadedMetadata={onLoaded}
        onTimeUpdate={onTime}
        style={{ width: '100%', maxWidth: '100%' }}
      >
        <track kind="captions" src={urlFor(`${tier}.vtt`)} srcLang="en" label="English" default />
      </video>
      <ol className="literature-chapters">
        {entry.chapters.map((c) => (
          <li key={`${c.startSec}-${c.title}`}>
            <button type="button" onClick={() => seek(c.startSec)}>
              {formatLectureTimestamp(c.startSec)} — {c.title}
            </button>
          </li>
        ))}
      </ol>
      <p>
        <a href={urlFor(`${tier}-transcript.md`)}>Read the {tier} transcript</a>
      </p>
    </section>
  )
}
