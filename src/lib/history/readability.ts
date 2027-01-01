import type { HistoryUnit } from '@/lib/history/types'
/** Entry-layer readability gate: plain-English budgets. Proxy, not
 * proof of comprehension; human lay-reader test remains separate. */
/** Floor lowered from 150 (2026-12-31 dual pre-render audits): the
 * hard minimum was met with spliced/padded sentences. */
export const SHORT_ANSWER_MIN_WORDS = 110
export const SHORT_ANSWER_MAX_WORDS = 250
export const ENTRY_MAX_AVG_SENTENCE_WORDS = 24
export const ENTRY_MAX_LONG_SENTENCE_SHARE = 0.15
export const LONG_SENTENCE_WORDS = 32
export function wordCount(text: string): number { return text.trim().split(/\s+/).filter(Boolean).length }
export function entryText(unit: HistoryUnit): string { const e=unit.entry; return [e.invitation,e.whyItMatters,e.shortAnswer,...e.canSay,...e.shouldNotClaim,e.sixtySeconds,e.whereThisLands].join(' ') }
export function readabilityErrors(unit: HistoryUnit): string[] {
  const errors: string[] = []; const e = unit.entry
  const short = wordCount(e.shortAnswer)
  if (short < SHORT_ANSWER_MIN_WORDS || short > SHORT_ANSWER_MAX_WORDS) errors.push(`${unit.id}: shortAnswer ${short} words, want ${SHORT_ANSWER_MIN_WORDS}-${SHORT_ANSWER_MAX_WORDS}`)
  for (const [field, value] of Object.entries(e)) { if (typeof value==='string' && !value.trim()) errors.push(`${unit.id}: entry.${field} empty`) }
  if (e.canSay.length < 2) errors.push(`${unit.id}: entry.canSay needs >=2 items`)
  if (e.shouldNotClaim.length < 1) errors.push(`${unit.id}: entry.shouldNotClaim needs >=1 item`)
  const sentences = entryText(unit).split(/[.!?]+/).map(s=>s.trim()).filter(Boolean)
  const lengths = sentences.map(wordCount)
  const avg = lengths.reduce((a,b)=>a+b,0)/Math.max(1,lengths.length)
  if (avg > ENTRY_MAX_AVG_SENTENCE_WORDS) errors.push(`${unit.id}: entry avg sentence ${avg.toFixed(1)} words > ${ENTRY_MAX_AVG_SENTENCE_WORDS}`)
  const longShare = lengths.filter(n=>n>LONG_SENTENCE_WORDS).length/Math.max(1,lengths.length)
  if (longShare > ENTRY_MAX_LONG_SENTENCE_SHARE) errors.push(`${unit.id}: entry long-sentence share ${(longShare*100).toFixed(0)}% > ${ENTRY_MAX_LONG_SENTENCE_SHARE*100}%`)
  return errors
}
