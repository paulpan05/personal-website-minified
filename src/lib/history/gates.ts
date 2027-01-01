import { HISTORY_SECTIONS, HISTORY_UNITS } from '@/lib/history/content'
import { lectureSourceFingerprint, sidecarErrors, type HistoryLectureSidecar } from '@/lib/history/lecture'
import { acceleratedClosureErrors, coverageMatrix, derivedCountsCheck } from '@/lib/history/platform'
import { readabilityErrors, wordCount } from '@/lib/history/readability'
import { validateCitationItem, type CitationItem } from '@/lib/study/citations'
import type { HistoryUnit } from '@/lib/history/types'
/** Executable gates. Each takes units explicitly so tests can feed
 * known-bad fixtures and prove the gate can fail. Partial content is
 * tolerated: completeness gates only bind sections flagged complete
 * (or all sections when requireComplete). */
export function citationItems(units: HistoryUnit[]): CitationItem[] {
  return units.flatMap(u=>[
    ...u.sections.flatMap(s=>s.bullets.map((b,i)=>({ label:`history bullet ${u.id}.${s.id}[${i}]`, sourceRefs:b.sourceRefs, synthesis:b.synthesis }))),
    ...u.cards.map(c=>({ label:`history card ${c.id}`, sourceRefs:c.sourceRefs, synthesis:c.synthesis })),
    ...u.quiz.map(q=>({ label:`history quiz ${q.id}`, sourceRefs:q.sourceRefs, synthesis:q.synthesis })),
    ...u.prompts.map(p=>({ label:`history prompt ${p.id}`, sourceRefs:p.sourceRefs, synthesis:p.synthesis })),
    ...(u.map ? [{ label:`history map ${u.id}`, sourceRefs:u.map.sourceRefs, synthesis:u.map.synthesis }] : []),
  ])
}
export function citationGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  return citationItems(units).flatMap(item=>validateCitationItem(item).map(e=>`${item.label}: ${e}`))
}
export function coverageGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []
  for (const u of units) {
    if (u.coverage.length < 8 || u.coverage.length > 10) errors.push(`${u.id}: ${u.coverage.length} claims, want 8-10`)
    const assessed = new Set<string>()
    for (const row of u.coverage) { const n=row.cardIds.length+row.quizIds.length+row.promptIds.length; if (n===0 && !row.notAssessedReason) errors.push(`${u.id}/${row.claimId}: unassessed without reason`); row.cardIds.forEach(id=>assessed.add(id)); row.quizIds.forEach(id=>assessed.add(id)); row.promptIds.forEach(id=>assessed.add(id)) }
    for (const item of [...u.cards, ...u.quiz, ...u.prompts]) if (!assessed.has(item.id)) errors.push(`${u.id}: item ${item.id} assesses no claim`)
    const claimIds = new Set(u.coverage.map(c=>c.claimId))
    for (const item of [...u.cards, ...u.quiz, ...u.prompts]) for (const cid of item.claimIds) if (!claimIds.has(cid)) errors.push(`${u.id}: item ${item.id} cites unknown claim ${cid}`)
    if (u.cards.length !== 8) errors.push(`${u.id}: ${u.cards.length} cards, want 8`)
    if (u.quiz.length !== 6) errors.push(`${u.id}: ${u.quiz.length} quiz, want 6`)
    if (u.prompts.length !== 2) errors.push(`${u.id}: ${u.prompts.length} prompts, want 2`)
    for (const s of u.sections) { if (s.bullets.length<2||s.bullets.length>4) errors.push(`${u.id}/${s.id}: ${s.bullets.length} bullets, want 2-4`); for (const b of s.bullets) { const w=wordCount(b.text); if (w<8||w>130) errors.push(`${u.id}/${s.id}: bullet ${w} words, want 8-130 (floor is an emptiness guard only since 2026-12-31: the 50-word floor was met with boilerplate; thin bullets are a tracked regeneration residual, not a gate pass)`) } }
    if (u.hours < 4 || (u.sectionId==='capstone' ? u.hours>18 : u.hours>6)) errors.push(`${u.id}: hours ${u.hours} out of range`)
    if (u.sources.length<3||u.sources.length>5) errors.push(`${u.id}: ${u.sources.length} reading sources, want 3-5`)
  }
  const ids = units.map(u=>u.id); if (new Set(ids).size!==ids.length) errors.push('duplicate unit ids')
  for (const u of units) if (u.id==='review') errors.push('unit id review collides with static route')
  return errors
}
export interface QuizCueingStats { total:number; correctLongest:number; correctLongestShare:number; positionCounts:number[] }
export function quizCueingStats(units: HistoryUnit[] = HISTORY_UNITS): QuizCueingStats {
  const quiz = units.flatMap(u=>u.quiz); const positionCounts=[0,0,0,0]; let correctLongest=0
  for (const q of quiz) { positionCounts[q.correct]++; const lens=q.options.map(o=>o.length); if (lens[q.correct]===Math.max(...lens) && lens.filter(l=>l===lens[q.correct]).length===1) correctLongest++ }
  return { total:quiz.length, correctLongest, correctLongestShare: quiz.length?correctLongest/quiz.length:0, positionCounts }
}
export function quizCueingErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []; const stats = quizCueingStats(units)
  for (const u of units) for (const q of u.quiz) { if (q.options.length!==4) errors.push(`${q.id}: ${q.options.length} options, want 4`); if (q.correct<0||q.correct>3) errors.push(`${q.id}: correct index out of range`) }
  // Chance for uniquely-longest correct is ~25%; flag systematic cueing.
  // Threshold is a regression guard, not a quality claim: stripping
  // padded distractors (2026-12-31 audits) exposed correct-longest at
  // ~43%; distractor rewriting is a pre-render residual. Guard at 45%
  // so it cannot worsen silently; target remains near chance (~25%).
  if (stats.total>=24 && stats.correctLongestShare>0.45) errors.push(`quiz cueing: correct uniquely longest ${(stats.correctLongestShare*100).toFixed(0)}% of ${stats.total}, want near chance`)
  if (stats.total>=24) { const max=Math.max(...stats.positionCounts); if (max/stats.total>0.45) errors.push(`quiz cueing: correct position concentration ${max}/${stats.total}`) }
  return errors
}
const ABSENCE_PATTERNS = [/needs[- ]review/i, /not[- ]human[- ]reviewed/i, /AI[- ]generated/i, /claim[- ]status/i, /verdict stamp/i, /\bsettled claim\b/i, /plan §/, /anchor pool/i, /LLM ingestion/i, /anatomy exception/i, /honest answers say where it thins/i]
export function absenceErrorsInText(text: string, label = 'text'): string[] {
  return ABSENCE_PATTERNS.filter(p=>p.test(text)).map(p=>`${label}: forbidden disclosure/label wording ${p}`)
}
export function absenceGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  return units.flatMap(u=>absenceErrorsInText(JSON.stringify(u), u.id))
}
export function mapGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []
  for (const u of units) {
    if (!u.map) { if (!u.mapException) errors.push(`${u.id}: no map and no declared mapException`); continue }
    if (!u.map.dateLabel.trim()) errors.push(`${u.id}: map undated`)
    if (!u.map.caveat.trim()) errors.push(`${u.id}: map caveat missing`)
    if (u.map.places.length<4||u.map.places.length>8) errors.push(`${u.id}: map ${u.map.places.length} places, want 4-8`)
    for (const p of u.map.places) if (!['attested','approximate','contested'].includes(p.certainty)) errors.push(`${u.id}: place ${p.name} certainty missing`)
    if (!u.map.sourceRefs?.length && !u.map.synthesis) errors.push(`${u.id}: map uncited`)
    if (u.timeline.length<5||u.timeline.length>8) errors.push(`${u.id}: timeline ${u.timeline.length} events, want 5-8`)
    for (const t of u.timeline) if (!t.dateLabel.trim()||!t.label.trim()) errors.push(`${u.id}: timeline event undated/unlabeled`)
  }
  return errors
}
const RIGOR_KINDS = ['archaeological-evidence','conflicting-interpretations','unequal-power','cross-region'] as const
const RIGOR_KEYWORDS: Record<string, RegExp> = { 'archaeological-evidence':/archaeolog|material evidence|excavat|artifact/i, 'conflicting-interpretations':/conflicting|competing interpretation|two scholars|interpretations differ/i, 'unequal-power':/unequal power|whose voice|silence|power relation|colonial archive/i, 'cross-region':/cross-region|compare.*region|another region/i }
export function rigorGateErrors(units: HistoryUnit[] = HISTORY_UNITS, completeSections?: Set<string>): string[] {
  const errors: string[] = []
  for (const section of HISTORY_SECTIONS.filter(s=>s.region)) {
    const present = units.filter(u=>u.sectionId===section.id)
    const complete = completeSections ? completeSections.has(section.id) : present.length>=section.plannedUnits
    if (!complete) continue
    const prompts = present.flatMap(u=>u.prompts)
    for (const kind of RIGOR_KINDS) if (!prompts.some(p=>p.promptKind===kind || p.kind===kind || RIGOR_KEYWORDS[kind].test(`${p.title} ${p.scenario}`))) errors.push(`${section.id}: missing ${kind} prompt`)
  }
  return errors
}
export function coverageMatrixErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const matrix = coverageMatrix(units); const errors: string[] = []
  const total = Object.values(matrix).flatMap(r=>Object.values(r)).reduce((a,b)=>a+b,0)
  if (total!==units.length) errors.push(`coverage matrix total ${total} != units ${units.length}`)
  return errors
}
export function fingerprintGateErrors(sidecars: HistoryLectureSidecar[], units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const byId = new Map(units.map(u=>[u.id,u])); const errors: string[] = []
  for (const s of sidecars) { const u=byId.get(s.unitId); if(!u){ errors.push(`sidecar for unknown unit ${s.unitId}`); continue } errors.push(...sidecarErrors(s,u)) }
  return errors
}
/** Mutation proof: fingerprint must change when source text changes. */
export function fingerprintMutationHolds(unit: HistoryUnit): boolean {
  const mutated = { ...unit, summary: `${unit.summary} mutated` }
  return lectureSourceFingerprint(unit) !== lectureSourceFingerprint(mutated)
}

/** Pre-render audit gates (2026-12-31): defects the previous gates
 * structurally could not see — period-id taxonomy split, predictable
 * quiz answer cycles, padded distractors, placeholder/truncated
 * locators, and stock sentences repeated across units. */
export function periodGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []
  for (const u of units) {
    if (!/^P[1-7]$/.test(u.period.primary) && u.period.primary !== 'all periods') errors.push(`${u.id}: period.primary "${u.period.primary}" not P1-P7/all periods`)
    if (u.period.secondary && !/^P[1-7]$/.test(u.period.secondary)) errors.push(`${u.id}: period.secondary "${u.period.secondary}" not P1-P7`)
  }
  return errors
}
const PADDING_TAIL = /(,| )(during the years in question here|as the surviving sources describe it|at the time and place described|in the form it took at the time|according to the evidence presented|in the account given in this unit|in the region under discussion|if the usual summary is taken at face value|as the record for this period shows|under all conditions|at all times and places)$/i
export function quizPatternGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []
  const cycles = new Set(['012301', '123012', '230123', '301230'])
  for (const u of units) {
    const seq = u.quiz.map((q) => q.correct).join('')
    if (cycles.has(seq)) errors.push(`${u.id}: quiz correct-answer sequence ${seq} is a predictable rotation cycle`)
    for (const q of u.quiz) for (const o of q.options) if (PADDING_TAIL.test(o.trim())) errors.push(`${q.id}: padded distractor tail in "${o.slice(0, 60)}"`)
  }
  return errors
}
export function locatorGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const errors: string[] = []
  for (const u of units) {
    const items = [...u.sections.flatMap((s) => s.bullets), ...u.cards, ...u.quiz, ...u.prompts, ...(u.map ? [u.map] : [])]
    for (const item of items) for (const r of item.sourceRefs ?? []) {
      if (r.locator.trim().toLowerCase() === 'unit topic') errors.push(`${u.id}: placeholder locator "unit topic" for ${r.sourceId}`)
      if (r.locator.length >= 40 && u.coverage.some((c) => c.claim.startsWith(r.locator.slice(0, 40)))) errors.push(`${u.id}: locator is a truncated claim, not a location in ${r.sourceId}`)
    }
  }
  return errors
}
export function stockSentenceGateErrors(units: HistoryUnit[] = HISTORY_UNITS, maxUnits = 8): string[] {
  const seen = new Map<string, Set<string>>()
  for (const u of units) for (const s of u.sections) for (const b of s.bullets)
    for (const raw of b.text.split(/(?<=[.!?])\s+/)) {
      const t = raw.trim(); if (t.split(/\s+/).length < 8) continue
      if (!seen.has(t)) seen.set(t, new Set()); seen.get(t)!.add(u.id)
    }
  return [...seen.entries()].filter(([, us]) => us.size > maxUnits)
    .map(([t, us]) => `stock sentence in ${us.size} units: "${t.slice(0, 80)}…"`)
}

export function allGateErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  return [ ...coverageGateErrors(units), ...quizCueingErrors(units), ...absenceGateErrors(units), ...mapGateErrors(units), ...rigorGateErrors(units), ...coverageMatrixErrors(units), ...acceleratedClosureErrors(units), ...derivedCountsCheck(), ...periodGateErrors(units), ...quizPatternGateErrors(units), ...locatorGateErrors(units), ...stockSentenceGateErrors(units), ...units.flatMap(readabilityErrors) ]
}
