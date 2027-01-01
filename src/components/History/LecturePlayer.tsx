'use client'
import { useEffect, useRef, useState } from 'react'
import { formatLectureTimestamp, isLectureComplete, type HistoryLectureSidecar, type HistoryLectureTier } from '@/lib/history/lecture'
import type { HistoryUnit } from '@/lib/history/types'
/** Short+deep lecture player. Sidecar metadata.json is fetched with a
 * signed token; tiers render only when the sidecar fingerprint matches
 * current unit content (stale media is rejected, never shown). Tier
 * toggle only when both tiers exist. Chapters/seek/resume/speed/
 * captions/transcript mirror the Study player. */
export function HistoryLecturePlayer({ unit }: { unit: HistoryUnit }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [tokenQuery, setTokenQuery] = useState<string | null>(null)
  const [sidecar, setSidecar] = useState<HistoryLectureSidecar | null>(null)
  const [state, setState] = useState<'loading'|'absent'|'ready'|'error'>('loading')
  const [tier, setTier] = useState<HistoryLectureTier>('short')
  const [speed, setSpeed] = useState(1)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/media-token?scope=history:${unit.id}`)
        if (!res.ok) throw new Error(String(res.status))
        const token = await res.json() as { exp: number; sig: string }
        const q = `?exp=${token.exp}&sig=${token.sig}`
        const meta = await fetch(`/api/history-lecture/${unit.id}/metadata.json${q}`)
        if (cancelled) return
        setTokenQuery(q)
        if (!meta.ok) { setState('absent'); return }
        const data = await meta.json() as HistoryLectureSidecar
        if (!isLectureComplete(data, unit)) { setState('absent'); return }
        setSidecar(data); setState('ready')
      } catch { if (!cancelled) setState('error') }
    })()
    return () => { cancelled = true }
  }, [unit, attempt])
  if (state !== 'ready' || !sidecar || !tokenQuery) {
    return (<section className="history-lecture" aria-label="Lectures"><h2>Lectures</h2>
      {state === 'loading' ? <p role="status">Checking for lectures…</p> : state === 'error'
        ? <p>The lecture link could not be issued. <button type="button" onClick={() => setAttempt(a => a + 1)}>Retry</button></p>
        : <p>No complete short and deep lecture pair has been published for this unit yet. The reading, map, timeline, flashcards, quiz, and practice are complete without it.</p>}
    </section>)
  }
  const entry = sidecar.tiers[tier]!
  const both = Boolean(sidecar.tiers.short && sidecar.tiers.deep)
  const storageKey = `history-lecture-progress:${unit.id}:${tier}`
  const file = (name: string) => `/api/history-lecture/${unit.id}/${name}${tokenQuery}`
  return (
    <section className="history-lecture" aria-label="Lectures">
      <h2>Lectures</h2>
      {both ? <div className="history-controls" role="group" aria-label="Lecture tier">
        {(['short','deep'] as const).map(t => <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(t)}>{t === 'short' ? 'Short' : 'Deep'} · {formatLectureTimestamp(sidecar.tiers[t]!.durationSec)}</button>)}
      </div> : <p className="history-meta">{formatLectureTimestamp(entry.durationSec)}</p>}
      <video key={tier} ref={videoRef} controls preload="metadata" controlsList="nodownload" disablePictureInPicture src={file(`${tier}.mp4`)} aria-label={`${unit.title} ${tier} lecture`}
        onLoadedMetadata={e => { const v = e.currentTarget; v.playbackRate = speed; try { const saved = Number(localStorage.getItem(storageKey)); if (saved > 0 && saved < entry.durationSec * 0.9) v.currentTime = saved } catch {} }}
        onTimeUpdate={e => { try { localStorage.setItem(storageKey, String(e.currentTarget.currentTime)) } catch {} }}>
        <track kind="captions" srcLang="en" label="English" src={file(`${tier}.vtt`)} default />
      </video>
      <div className="history-controls">
        <span>{entry.slides} slides</span>
        <label>Speed <select value={speed} onChange={e => { const n = Number(e.target.value); setSpeed(n); if (videoRef.current) videoRef.current.playbackRate = n }}>{[0.75,1,1.25,1.5,2].map(r => <option key={r} value={r}>{r}×</option>)}</select></label>
        <a href={file(`${tier}-transcript.md`)}>Transcript</a>
      </div>
      <details><summary>Chapters</summary><ol className="history-chapters">
        {entry.chapters.map(ch => <li key={`${ch.startSec}-${ch.title}`}><button type="button" onClick={() => { const v = videoRef.current; if (v) { v.currentTime = ch.startSec; void v.play() } }}>{formatLectureTimestamp(ch.startSec)} {ch.title}</button></li>)}
      </ol></details>
    </section>
  )
}
export default HistoryLecturePlayer
