'use client'

import { useEffect, useState } from 'react'
import {
  apologeticsAudioFileUrl,
  type ApologeticsAudioEntry,
} from '@/lib/apologetics/audio'

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.round(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Unit narration player. Rendered only for units in the audio
 * manifest. Fetches a signed expiring media token (scope
 * `apologetics:<unit>`, same pattern as LecturePlayer) and appends
 * it to the audio + transcript URLs; no download affordance.
 * Transcript is the narration script served from R2, not bundled.
 */
export function ApologeticsAudioPlayer({
  entry,
}: {
  entry: ApologeticsAudioEntry
}) {
  const [mediaToken, setMediaToken] = useState<string | null>(null)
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
  const urlFor = (file: 'audio.mp3' | 'transcript.txt') =>
    mediaToken
      ? `${apologeticsAudioFileUrl(entry.unitId, file)}?${mediaToken}`
      : apologeticsAudioFileUrl(entry.unitId, file)

  return (
    <section className="apologetics-card" aria-label="Listen to this unit">
      <h2>Listen</h2>
      <p className="apologetics-meta">
        Narration of this unit&apos;s reading
        {entry.durationSec > 0
          ? ` · ${formatDuration(entry.durationSec)}`
          : ''}
      </p>
      <audio
        className="apologetics-audio"
        controls
        preload="none"
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        src={urlFor('audio.mp3')}
      />
      <p className="apologetics-actions">
        <a
          className="apologetics-button apologetics-button-ghost"
          href={urlFor('transcript.txt')}
          target="_blank"
          rel="noreferrer"
        >
          Transcript
        </a>
      </p>
    </section>
  )
}
