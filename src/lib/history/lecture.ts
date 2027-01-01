import type { HistoryUnit } from '@/lib/history/types'
/** History lectures: short + deep tiers, sidecar + fingerprint (§11.5).
 * Objects live in private R2 bucket `study-lectures` under
 * `history/<unit>/`: short.mp4/.vtt/-transcript.md, deep.* likewise,
 * plus metadata.json sidecar. Publish is manifest-last atomic: upload
 * tier objects first, metadata.json LAST; a unit is lecture-complete
 * only when the sidecar lists BOTH tiers whose sourceHash equals the
 * recomputed fingerprint of current unit content. Stale media is
 * rejected by that hash check; rollback = previous prefix version.
 * No committed manifest: registering a unit = uploading its sidecar. */
export const HISTORY_LECTURE_FILES = ['short.mp4','short.vtt','short-transcript.md','deep.mp4','deep.vtt','deep-transcript.md','metadata.json'] as const
export type HistoryLectureFile = (typeof HISTORY_LECTURE_FILES)[number]
export type HistoryLectureTier = 'short' | 'deep'
export interface HistoryLectureChapter { title: string; startSec: number }
export interface HistoryLectureTierEntry { durationSec: number; bytes: number; slides: number; words: number; chapters: HistoryLectureChapter[]; sourceHash: string; artifactHash?: string }
export interface HistoryLectureSidecar { unitId: string; version: string; publishedAt: string; tiers: Partial<Record<HistoryLectureTier, HistoryLectureTierEntry>> }
export const LECTURE_GENERATOR_ORDER_TOKEN = 'history-entry-core-deep-v1'
export function formatLectureTimestamp(sec: number): string { const t=Math.max(0,Math.round(sec)); return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}` }
/** Fingerprint over everything a lecture derives from + generator
 * token. Gate recomputes it; mutation fixture proves drift fails. */
export function lectureSourceFingerprint(unit: HistoryUnit): string {
  const canonical = JSON.stringify([LECTURE_GENERATOR_ORDER_TOKEN, unit.id, unit.title, unit.question, unit.summary, unit.entry, unit.sections, unit.map ?? null, unit.timeline, unit.sources, unit.coverage.map(c=>c.claim)])
  const hash = (seed:number)=>{ let h1=0xdeadbeef^seed, h2=0x41c6ce57^seed; for(let i=0;i<canonical.length;i++){ const ch=canonical.charCodeAt(i); h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677) } h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909); return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0') }
  return hash(0)+hash(1)
}
export function sidecarErrors(sidecar: HistoryLectureSidecar, unit: HistoryUnit): string[] {
  const errors: string[] = []; const fp = lectureSourceFingerprint(unit)
  if (sidecar.unitId !== unit.id) errors.push(`sidecar unit ${sidecar.unitId} != ${unit.id}`)
  for (const tier of ['short','deep'] as const) { const e=sidecar.tiers[tier]; if(!e){ errors.push(`${unit.id}: ${tier} tier missing (not lecture-complete)`); continue } if(e.sourceHash!==fp) errors.push(`${unit.id}: ${tier} sourceHash stale`); if(!(e.durationSec>0)||!(e.bytes>0)) errors.push(`${unit.id}: ${tier} duration/bytes not measured`); if(!e.chapters.length||e.chapters[0].startSec!==0) errors.push(`${unit.id}: ${tier} chapters must start at 0`) }
  return errors
}
export function isLectureComplete(sidecar: HistoryLectureSidecar | null, unit: HistoryUnit): boolean { return !!sidecar && sidecarErrors(sidecar, unit).length===0 }
const CONTENT_TYPES: Record<string,string> = { mp4:'video/mp4', vtt:'text/vtt; charset=utf-8', md:'text/markdown; charset=utf-8', json:'application/json' }
export function parseHistoryLectureKey(unit: string, file: string): { key: string; contentType: string } | null {
  if (!/^[a-z][a-z0-9-]{0,63}$/.test(unit) || unit==='review') return null
  if (!(HISTORY_LECTURE_FILES as readonly string[]).includes(file)) return null
  const ext = file.split('.').pop()!
  return { key: `history/${unit}/${file}`, contentType: CONTENT_TYPES[ext] ?? 'application/octet-stream' }
}
