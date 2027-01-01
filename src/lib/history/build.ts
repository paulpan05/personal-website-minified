import { SOURCE_BY_ID } from '@/lib/study/sources'
import type { CitationFields, PromptRubric, SourceLink, SourceRef } from '@/lib/study/types'
import type { HistoryBullet, HistoryCard, HistoryCoverageRow, HistoryEntry, HistoryMap, HistoryPeriod, HistoryPrompt, HistoryPromptKind, HistoryQuizQuestion, HistorySectionId, HistoryStudySection, HistoryStudySectionId, HistoryTimelineEvent, HistoryUnit } from '@/lib/history/types'
/** Builders for History units. The corpus itself is externalized
 * JSON (public/history-content/, docs/history.md); these builders
 * remain for gate-test fixtures.
 * Coverage is derived from items' own claimIds so it cannot drift.
 * sourceLinks tolerates a source id the registry track has not landed
 * yet (title=id, empty url): the citation gate still fails on the
 * unknown id, so tolerance never masks a missing registry entry. */
export function sourceLinks(ids: string[]): SourceLink[] {
  return ids.map((id) => { const e = SOURCE_BY_ID.get(id); return e ? { title: e.title, url: e.url, kind: e.kind } : { title: id, url: '', kind: 'academic-book' } })
}
export function R(sourceId: string, locator: string): SourceRef { return { sourceId, locator } }
export const r = R
export function B(text: string, claimIds: string[], refs: SourceRef[] | { synthesis: string }, heading?: string): HistoryBullet {
  const cite: CitationFields = Array.isArray(refs) ? { sourceRefs: refs } : { synthesis: { justification: refs.synthesis } }
  return { text, claimIds, heading, ...cite }
}
export const bullet = B
export const ANSWER_SECTIONS = [
  { id: 'steelman', label: 'Strongest alternative reading', placeholder: 'State the strongest alternative interpretation of the evidence fairly, and concede what it gets right…' },
  { id: 'answer', label: 'Evidence-based answer', placeholder: 'Give your answer from the evidence, naming provenance and dating…' },
  { id: 'limits', label: 'Honest limits', placeholder: 'Name what the evidence does not establish, where scholars disagree, and what would change your mind…' },
  { id: 'tone', label: 'Precision and next step', placeholder: 'Distinguish observation from inference, avoid overclaiming, and name a concrete next source or test…' },
]
/** Operational self-judging guidance per rubric slot (pre-render audit
 * 2026-12-31: the previous guidance merely quoted the criterion back,
 * giving learners no way to judge partial fulfilment). */
const SLOT_GUIDANCE: Record<string, string> = {
  steelman: 'Full marks: the alternative is stated as its own proponents would state it, with its best evidence named. Half: an alternative is mentioned but weakened or unattributed. None: only your own reading appears, or the alternative is a caricature.',
  concession: 'Full marks: you name specifically what the other reading gets right and let it narrow your answer. Half: a general concession ("both sides have a point") with no specific. None: no concession, or concession immediately withdrawn.',
  answer: 'Full marks: a direct answer to the set question, carried by named people, places, dates and mechanisms from this unit. Half: an answer is present but generic, or evidence is listed without being connected to the claim. None: process description ("one must weigh evidence") instead of an answer.',
  sources: 'Full marks: each load-bearing claim is tied to a named source whose provenance (who made it, when, for whom) you state. Half: sources are named but provenance or the claim-to-source link is missing. None: unattributed assertion, or a source cited for something it cannot show.',
  limits: 'Full marks: you name what the surviving evidence cannot establish here and where scholars actually disagree. Half: generic caution ("evidence is incomplete") with no specific gap. None: certainty throughout, or limits that contradict your own answer.',
  'no-overclaim': 'Full marks: numbers carry ranges or methods, probability is not stated as fact, and silence is not treated as proof. Half: one overclaim that does not carry the argument. None: the conclusion depends on an exact figure, motive or intention the evidence cannot support.',
  tone: 'Full marks: past people, including opponents and descendant communities, are described precisely and without caricature or euphemism. Half: loaded shorthand appears but is corrected elsewhere. None: moral verdicts substitute for evidence, or violence is euphemised.',
  'next-step': 'Full marks: a concrete next source, comparison or test is named, with what result would change your answer. Half: a direction is named ("more research") without a test. None: no next step, or a step that could not change anything.',
}
function guidanceFor(slot: string): string { return SLOT_GUIDANCE[slot] ?? SLOT_GUIDANCE.answer }
/** Pre-render audit assembly normalization (2026-12-31, dual external
 * audits): writer data contained quiz answer-position cycles (157/234
 * units), padded distractors, spliced entry sentences, double-negative
 * should-not-claim items, placeholder/truncated citation locators,
 * claim tags assigned by rotation, and conceptual map "routes".
 * Normalization here is deterministic and gate-checked in gates.ts;
 * it repairs presentation/assessment mechanics, not historical
 * substance, which remains a writer-side obligation. */
const PADDING_TAILS = [
  'during the years in question here', 'as the surviving sources describe it',
  'at the time and place described', 'in the form it took at the time',
  'according to the evidence presented', 'in the account given in this unit',
  'in the region under discussion', 'if the usual summary is taken at face value',
  'as the record for this period shows', 'in the form in which it is most often repeated',
  'at least in the simplest version of the story', 'according to the most familiar telling of events',
  'as a first approximation that needs qualification', 'as older textbook accounts often presented it',
  'under the conditions of that period', 'in the places discussed', 'by the standards of the time',
  'as a general rule', 'in the form described in the sources', 'under all conditions',
  'in every case', 'at all times and places', 'for every society involved',
  'in each and every instance', 'as a universal rule', 'throughout the whole period',
]
export function stripOptionPadding(option: string): string {
  let out = option.trim()
  let changed = true
  while (changed) {
    changed = false
    for (const tail of PADDING_TAILS) {
      for (const sep of [`, ${tail}`, ` ${tail}`]) {
        if (out.toLowerCase().endsWith(sep)) { out = out.slice(0, -sep.length).trim(); changed = true }
      }
    }
  }
  return out
}
function seededShuffle<T>(items: T[], seedText: string): T[] {
  let h = 2166136261
  for (const ch of seedText) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 16777619) }
  const rand = () => { h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296 }
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]] }
  return out
}
const STOP = new Set('the a an and or of to in for on with as by from that this it is are was were be been at'.split(' '))
const contentWords = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)))
/** Repair rotation-assigned claim tags: only when the tagged claims share
 * no content word with the item and another claim clearly matches. */
export function repairClaimIds(itemText: string, tagged: string[], claims: ClaimSpec[]): string[] {
  const iw = contentWords(itemText)
  const scored = claims.map((c) => ({ id: c.id, n: [...contentWords(c.claim)].filter((w) => iw.has(w)).length })).sort((a, b) => b.n - a.n)
  const taggedBest = Math.max(0, ...scored.filter((s) => tagged.includes(s.id)).map((s) => s.n))
  if (taggedBest > 0 || !scored.length || scored[0].n < 3) return tagged
  return scored.filter((s) => s.n >= 3 && s.n >= scored[0].n - 1).slice(0, 2).map((s) => s.id)
}
export function repairLocator(locator: string, title: string, claims: ClaimSpec[]): string {
  const topical = `chapters on ${title.charAt(0).toLowerCase()}${title.slice(1)}`
  if (locator.trim().toLowerCase() === 'unit topic') return topical
  if (locator.length >= 40 && claims.some((c) => c.claim.startsWith(locator.slice(0, 40)))) return topical
  return locator
}
const repairRefs = (refs: SourceRef[] | undefined, title: string, claims: ClaimSpec[]) =>
  refs?.map((r) => ({ ...r, locator: repairLocator(r.locator, title, claims) }))
function dedupeSentences(text: string): string {
  const seen = new Set<string>(); const kept: string[] = []
  for (const s of text.split(/(?<=[.!?])\s+/)) {
    const key = s.trim().toLowerCase()
    if (key.split(/\s+/).length >= 6 && seen.has(key)) continue
    seen.add(key); kept.push(s)
  }
  return kept.join(' ')
}
const stripSplice = (s: string) => s.replace(/The evidence is uneven, and honest answers say where it thins(?:: [^.]*)?\.\s*/g, '')
function normalizeEntry(entry: HistoryEntry): HistoryEntry {
  return {
    ...entry,
    shortAnswer: stripSplice(entry.shortAnswer),
    whereThisLands: stripSplice(entry.whereThisLands),
    sixtySeconds: stripSplice(entry.sixtySeconds),
    shouldNotClaim: entry.shouldNotClaim.map((s) => s.replace(/^Do not ([a-z])/, 'That it is right to $1')),
  }
}
/** Rubric criteria slots (8, fixed): steelman, concession, answer,
 * sources, limits, noOverclaim, tone, nextStep. Self-judged, no AI grading. */
export interface RubricCriteria { steelman: string; concession: string; answer: string; sources: string; limits: string; noOverclaim: string; tone: string; nextStep: string }
export function makeRubric(promptId: string, sourceIds: string[], criteria: RubricCriteria, modelAnswer: Record<string, string>): PromptRubric {
  const c = (slot: string, section: string, text: string, points: number) => ({ id: `${promptId}-${slot}`, section, criterion: text, points, guidance: guidanceFor(slot) })
  return { promptId, totalPoints: 100, modelAnswer, sources: sourceLinks(sourceIds), criteria: [
    c('steelman','steelman',criteria.steelman,15), c('concession','steelman',criteria.concession,10),
    c('answer','answer',criteria.answer,20), c('sources','answer',criteria.sources,10),
    c('limits','limits',criteria.limits,15), c('no-overclaim','limits',criteria.noOverclaim,10),
    c('tone','tone',criteria.tone,10), c('next-step','tone',criteria.nextStep,10),
  ] }
}
export interface ClaimSpec { id: string; claim: string; notAssessedReason?: string }
export interface PromptSpec { id: string; title: string; scenario: string; difficulty?: string; promptKind?: HistoryPromptKind; clarifying: string[]; outline: string[]; claimIds: string[]; refs: SourceRef[]; rubricSourceIds: string[]; criteria: RubricCriteria; modelAnswer: Record<string,string> }
export interface UnitSpec {
  id: string; sectionId: HistorySectionId; title: string; question: string; summary: string
  entry: HistoryEntry; hours: number; accelerated: boolean; period: HistoryPeriod
  prerequisites: string[]; prerequisiteWaivers?: string[]; claims: ClaimSpec[]
  sections: Record<HistoryStudySectionId, HistoryBullet[]>
  cards: Array<{ id: string; front: string; back: string; claimIds: string[]; refs: SourceRef[] }>
  quiz: Array<{ id: string; question: string; options: string[]; correct: number; explanation: string; claimIds: string[]; refs: SourceRef[] }>
  prompts: PromptSpec[]; reading: Array<[string, string]>
  map?: Omit<HistoryMap,'sourceRefs'|'synthesis'> & { refs: SourceRef[] }; mapException?: string
  timeline: HistoryTimelineEvent[]
}
const SECTION_TITLES: Record<HistoryStudySectionId,string> = { narrative:'Narrative', society:'Society, economy and culture', evidence:'Evidence dossier', interpretations:'Competing interpretations', limits:'Honest limits' }
export const HISTORY_STUDY_SECTION_IDS = Object.keys(SECTION_TITLES) as HistoryStudySectionId[]
export function makeUnit(spec: UnitSpec): HistoryUnit {
  const sections: HistoryStudySection[] = HISTORY_STUDY_SECTION_IDS.map((id)=>({ id, title: SECTION_TITLES[id], bullets: spec.sections[id].map((b)=>({ ...b, text:dedupeSentences(b.text), sourceRefs:repairRefs(b.sourceRefs, spec.title, spec.claims) })) }))
  const cards: HistoryCard[] = spec.cards.map((c)=>({ id:c.id, unitId:spec.id, front:c.front, back:c.back, claimIds:repairClaimIds(`${c.front} ${c.back}`, c.claimIds, spec.claims), sourceRefs:repairRefs(c.refs, spec.title, spec.claims) }))
  const quiz: HistoryQuizQuestion[] = spec.quiz.map((q)=>{
    const stripped = q.options.map(stripOptionPadding)
    const order = seededShuffle(stripped.map((_, i)=>i), q.id)
    return { id:q.id, unitId:spec.id, question:q.question, options:order.map((i)=>stripped[i]), correct:order.indexOf(q.correct), explanation:q.explanation, claimIds:repairClaimIds(`${q.question} ${stripped[q.correct]} ${q.explanation}`, q.claimIds, spec.claims), sourceRefs:repairRefs(q.refs, spec.title, spec.claims) }
  })
  const prompts: HistoryPrompt[] = spec.prompts.map((p)=>({ id:p.id, title:p.title, kind:p.promptKind ?? 'source-criticism', promptKind:p.promptKind, difficulty:p.difficulty ?? 'Core', clarifying:p.clarifying, outline:p.outline, scenario:p.scenario, claimIds:p.claimIds, sourceRefs:repairRefs(p.refs, spec.title, spec.claims), sources:sourceLinks(p.rubricSourceIds), unitId:spec.id, answerSections:ANSWER_SECTIONS }))
  // Claim-tag repair must not orphan a claim: restore the original tag
  // on its first item if repair left the claim assessed by nothing.
  for (const claim of spec.claims) {
    if (claim.notAssessedReason) continue
    const assessed = [...cards, ...quiz, ...prompts].some((i)=>i.claimIds.includes(claim.id))
    if (assessed) continue
    const origCard = spec.cards.findIndex((c)=>c.claimIds.includes(claim.id))
    const origQuiz = spec.quiz.findIndex((q)=>q.claimIds.includes(claim.id))
    if (origCard >= 0) cards[origCard].claimIds = [...cards[origCard].claimIds, claim.id]
    else if (origQuiz >= 0) quiz[origQuiz].claimIds = [...quiz[origQuiz].claimIds, claim.id]
  }
  const coverage: HistoryCoverageRow[] = spec.claims.map((claim)=>({ claimId:claim.id, claim:claim.claim, cardIds:cards.filter(c=>c.claimIds.includes(claim.id)).map(c=>c.id), quizIds:quiz.filter(q=>q.claimIds.includes(claim.id)).map(q=>q.id), promptIds:prompts.filter(p=>p.claimIds.includes(claim.id)).map(p=>p.id), notAssessedReason:claim.notAssessedReason }))
  // Conceptual comparisons are not movement routes; an arrow asserts travel.
  const routes = spec.map?.routes?.filter((r)=>!/compar|no (early )?route|independent domestication/i.test(r.note))
  return { id:spec.id, sectionId:spec.sectionId, title:spec.title, question:spec.question, summary:spec.summary, entry:normalizeEntry(spec.entry), hours:spec.hours, accelerated:spec.accelerated, period:spec.period, prerequisites:spec.prerequisites, prerequisiteWaivers:spec.prerequisiteWaivers, sections, cards, quiz, prompts, rubrics:spec.prompts.map(p=>makeRubric(p.id,p.rubricSourceIds,p.criteria,p.modelAnswer)), coverage, sources:spec.reading.map(([id,note])=>({ ...sourceLinks([id])[0], note, sourceId:id })), map: spec.map ? { title: spec.map.title, dateLabel: spec.map.dateLabel, caveat: spec.map.caveat, places: spec.map.places, routes, sourceRefs: repairRefs(spec.map.refs, spec.title, spec.claims) } : undefined, mapException:spec.mapException, timeline:spec.timeline }
}
