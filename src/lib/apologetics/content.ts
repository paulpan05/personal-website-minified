import type { PromptRubric } from '@/lib/study/types'
import { loadContentObject, loadContentSection } from '../content-store'
import {
  APOLOGETICS_CONTENT_PIN,
  APOLOGETICS_UNIT_META,
  type ApologeticsUnitMeta,
} from './meta'
import type {
  ApologeticsTrack,
  ApologeticsUnit,
  UnitEntry,
} from '@/lib/apologetics/types'

export { APOLOGETICS_CONTENT_PIN, APOLOGETICS_UNIT_META }
export type { ApologeticsUnitMeta }

/**
 * Apologetics curriculum data. Tracks A-J, all units generated
 * new from scratch (Dec 28, 2026): plain entry layer plus
 * six-section study layer, tradition-neutral, objections at
 * full strength, no verdict stamps. Counts in the UI are
 * derived from the metadata registry (meta.ts). Full units
 * ship as static assets in public/apologetics-content/
 * (track-<x>.json + glossary/bsb/lecture-manifest objects),
 * loaded server-side through the ASSETS binding (see
 * src/lib/content-store.ts), never imported — importing the
 * corpus bundles it into the Worker script and broke the
 * 65,536 KiB upload limit. Scripture is cited BSB by
 * book/chapter/verse and paraphrased.
 */

export const APOLOGETICS_TRACKS: ApologeticsTrack[] = [
  {
    id: 'A',
    title: 'Start with the basics',
    summary:
      'What apologetics is, how to think clearly, and how to stay gentle when a conversation gets hard.',
    plannedTopics: [],
  },
  {
    id: 'B',
    title: 'Can we trust the Bible we have?',
    summary:
      'Who chose the books, how the text was copied, and what to say about contradictions and hard passages.',
    plannedTopics: [],
  },
  {
    id: 'C',
    title: 'Jesus and the resurrection',
    summary:
      'What we can know about Jesus, the empty tomb, and the appearances — and where honest questions remain.',
    plannedTopics: [],
  },
  {
    id: 'D',
    title: 'Does God exist?',
    summary:
      'The main arguments for God, each with its strongest objections, in plain words.',
    plannedTopics: [],
  },
  {
    id: 'E',
    title: 'Suffering and evil',
    summary:
      'The hardest objection, stated at full strength, with honest answers and their limits.',
    plannedTopics: [],
  },
  {
    id: 'F',
    title: 'Science and faith',
    summary:
      'Evolution, the beginning of the universe, miracles, and what science can and cannot settle.',
    plannedTopics: [],
  },
  {
    id: 'G',
    title: 'Other faiths, fairly stated',
    summary:
      'Judaism, Islam, Hinduism, Buddhism, and others as their own followers would describe them.',
    plannedTopics: [],
  },
  {
    id: 'H',
    title: '“There is no God” — and other charges',
    summary:
      'God’s hiddenness, religion as human invention, violence, meaning without God, and church hurt.',
    plannedTopics: [],
  },
  {
    id: 'I',
    title: 'Hard questions about Christian teaching',
    summary:
      'Sexuality, hell, other religions, troubling Bible passages, politics, and doubt.',
    plannedTopics: [],
  },
  {
    id: 'J',
    title: 'Practice: saying it to a person',
    summary:
      'Short answers, listening well, and rehearsing real conversations before you have them.',
    plannedTopics: [],
  },
]

/**
 * Derived entry quiz (one per unit), in two types chosen by
 * hash (Codex audit2: 70/70 stems asked which claim to
 * avoid, so the key was always the should-not-claim item,
 * and every "we confess" option was a distractor): the
 * avoid type offers two safe claims and the claim to avoid;
 * the safe type offers one safe claim and two claims to
 * avoid, asking which claim can safely be made. Deterministic
 * per unit id (FNV-1a hash, different bit slices per choice)
 * so type, key position, and stem vary across units instead
 * of the old fixed [canSay, avoid, canSay] with the key
 * always in the middle. Stems and feedback never say
 * "overclaim": a should-not-claim item may be false, not
 * merely overstated, so that language would misdescribe it.
 * Candidate sets are also scored against near-duplicate
 * options (Codex audit2: the prosperity unit paired "Faith
 * trusts Christ; it does not manipulate God" with "Faith is
 * trust in Christ, not a lever to force God", leaving the
 * key identifiable by elimination) and against "we confess"
 * asymmetry between key and distractors.
 *
 * Options are verbatim claims, never re-framed or
 * lower-cased (audit2): the framed design ("The claim that
 * …", "Claiming that …") produced broken clauses in 18/70
 * units — lower-cased proper names ("richard Carrier"),
 * conjunction openers ("Claiming that but we confess…"),
 * dangling pronouns lifted from context, first-person
 * speech acts, and non-claim fragments — and absolute words
 * cued the key (44% of keys vs 17% of safe options).
 * Eligibility (isClaimSentence) keeps speech acts and
 * fragments out; the only rendering change is stripping a
 * leading complementizer "That" (renderClaim), which
 * otherwise opened 30/70 keys and 0/140 safe options.
 * The safe pair and avoid item are chosen jointly for a
 * hash-targeted key length rank and absolute-word parity,
 * with no padding filler. `entryQuizCueErrors` in
 * platform.ts gates all of this over every unit, with
 * known-bad mutations in the tests.
 */
const ENTRY_QUIZ_STEMS_AVOID = [
  'Which of these claims should you avoid making?',
  'Which claim below should you not make?',
  'One of these is the claim to avoid. Which one?',
  'Which of these would you leave unsaid in conversation?',
  'In conversation, which of these claims should you leave unsaid?',
  'Which statement here is the one to avoid?',
] as const

const ENTRY_QUIZ_STEMS_SAFE = [
  'Which of these claims can you safely make?',
  'Which claim below is safe to make in conversation?',
  'One of these claims is safe to make. Which one?',
  'Which of these would you gladly say out loud?',
  'In conversation, which of these claims can you stand behind?',
  'Which statement here is the safe one to make?',
] as const

/**
 * Absolute words whose presence must not cue the key
 * (audit2: key 44% vs safe 17% under the framed design).
 */
const ABSOLUTE_WORDS =
  /\b(?:every|only|never|always|all|none|no|entirely|completely|exactly|nothing|nobody|everyone|anyone|anything|everything)\b/i

const NON_CLAIM_OPENERS = new Set([
  'tell', 'ask', 'say', 'read', 'come', 'try', 'invite', 'listen',
  'pray', 'start', 'begin', 'name', 'state', 'give', 'take',
  'look', 'remember', 'keep', 'let', 'here', 'would', 'may',
  'have', 'do', "don't", 'never', 'please', 'share', 'offer',
  'point', 'show', 'use', 'make', 'put', 'set', 'hold', 'speak',
  'answer', 'respond', 'learn', 'summarise', 'summarize', 'clarify',
  'acknowledge', 'concede', 'admit', 'again',
])

function firstWord(text: string): string {
  return text.trim().match(/^[A-Za-z']+/)?.[0] ?? ''
}

/**
 * A self-contained declarative claim usable verbatim as an
 * option. Options are never re-framed or lower-cased: the
 * framed design produced "richard Carrier", "Claiming that
 * but we confess…", dangling pronouns lifted from context,
 * first-person speech acts, and non-claim fragments
 * (audit2, 18/70 units). Verbatim claims cannot break that
 * way; eligibility keeps speech acts and fragments out.
 */
function isClaimSentence(claim: string): boolean {
  const trimmed = claim.trim()
  if (!trimmed.endsWith('.') || trimmed.includes('?')) return false
  if (/^(?:But|And|So|Yet|Then|There|Here|That|This|It|He|She|They)\b/.test(trimmed)) return false
  // Discourse openers whose antecedent sits in the previous
  // sentence, and truncated fragments from sentence splitting
  // on decimals/initials ("...an earth about 4.", "Graham
  // Oppy, J.") — neither stands alone as an option.
  if (/^(?:Yes|Still|Therefore|Honestly|Only then)\b/.test(trimmed)) return false
  if (/\b[A-Z]\.$/.test(trimmed) || /\s\d\.$/.test(trimmed)) return false
  if (/^(?:I|You)\b/.test(trimmed)) return false
  if (NON_CLAIM_OPENERS.has(firstWord(trimmed).toLowerCase())) return false
  if ((trimmed.match(/[.!?](?:\s|$)/g) ?? []).length > 1) return false
  // Fragment guard: a finite-verb-looking token must be present.
  if (!/\b(?:is|are|was|were|has|have|had|does|did|can|could|will|would|should|must|may|might)\b|\b\w+(?:s|ed)\b/i.test(trimmed)) return false
  return true
}

const DEMONSTRATIVE_THAT_VERBS = new Set([
  'is', 'was', 'were', 'means', 'shows', 'seems', 'does', 'has',
  'have', 'will', 'would', 'can', 'could', 'must', 'should',
  'matters', 'counts', 'proves',
])

/**
 * Render a claim verbatim, stripping only a leading
 * complementizer "That" and capitalising the next word
 * ("That every physicist agrees…" -> "Every physicist
 * agrees…"). Without this, "That…" opened 30/70 keys and
 * 0/140 safe options — a form cue. Never lower-case:
 * proper names keep their capitals.
 */
function renderClaim(claim: string): string {
  const match = claim.match(/^That\s+([A-Za-z']+)/)
  if (match && !DEMONSTRATIVE_THAT_VERBS.has(match[1].toLowerCase())) {
    const rest = claim.slice('That '.length)
    return rest.charAt(0).toUpperCase() + rest.slice(1)
  }
  return claim
}

/**
 * Safe-claim supplement from the unit's own short answer /
 * sixty-seconds, used only when can-say items are speech
 * acts rather than claims. Strictly self-contained: no
 * pronouns whose antecedent sits in a previous sentence,
 * no demonstrative "that" outside a reporting verb.
 */
function supplementSentences(entry: NonNullable<ApologeticsUnit['entry']>): string[] {
  // Protect decimals ("4.54 billion") and initials ("J. L.
  // Mackie") from the sentence splitter, which otherwise
  // produced truncated options ("...an earth about 4.").
  const protectedText = `${entry.shortAnswer} ${entry.sixtySeconds}`
    .replace(/(\d)\.(\d)/g, '$1\u0001$2')
    .replace(/\b([A-Z])\.(?=\s[A-Z])/g, '$1\u0001')
  const sentences = protectedText
    .match(/[^.!?]+[.!?]/g)?.map((s) => s.replace(/\u0001/g, '.').trim()) ?? []
  return [...new Set(sentences.filter((sentence) =>
    sentence.length >= 40 && sentence.length <= 140 &&
    isClaimSentence(sentence) &&
    !/^The\b/.test(sentence) &&
    !/\b(?:it|they|them|he|she|him|her|his|hers|their|theirs|this|these|those|you|your|yours|me|my|both)\b/i.test(sentence) &&
    (!/\bthat\b/i.test(sentence) ||
      /\b(?:confess|believe|say|says|show|shows|teach|teaches|means|argue|argues|claim|claims|know|trust|warns|records|states)\s+that\b/i.test(sentence)),
  ))]
}

function unitHash(id: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  // Avalanche finalizer so low bits (key position) are not
  // correlated with the id's last characters.
  hash ^= hash >>> 16
  hash = Math.imul(hash, 0x7feb352d)
  hash ^= hash >>> 15
  return hash >>> 0
}

/**
 * Content-word Jaccard similarity between two options. The
 * derivation penalises near-duplicates (Codex audit2: the
 * prosperity pair scored 0.40 here, every other entry pair
 * in the corpus scored under 0.35) so no two options say
 * the same thing in different words, leaving the third
 * identifiable by elimination. Same measure in the gate
 * (platform.ts entryQuizCueErrors).
 */
function optionSimilarity(a: string, b: string): number {
  const tokens = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, ' ')
        .split(/\s+/)
        .filter(
          (w) =>
            w.length > 2 &&
            !['the', 'and', 'that', 'with', 'from', 'this', 'what', 'which'].includes(w),
        ),
    )
  const A = tokens(a)
  const B = tokens(b)
  const shared = [...A].filter((w) => B.has(w)).length
  return shared / (A.size + B.size - shared)
}

function entryQuizFor(unit: ApologeticsUnit, entry: NonNullable<ApologeticsUnit['entry']>) {
  const hash = unitHash(unit.id)
  const pick = (shift: number, count: number) =>
    Math.floor(hash / 2 ** shift) % count

  const eligibleAvoid = entry.shouldNotClaim.filter(isClaimSentence)
  const avoidPool = (eligibleAvoid.length > 0 ? eligibleAvoid : entry.shouldNotClaim).map(renderClaim)
  let safePool = entry.canSay.filter(isClaimSentence).map(renderClaim)
  if (safePool.length < 12) {
    safePool = [...safePool, ...supplementSentences(entry).filter((s) => !safePool.includes(s))]
  }
  safePool = safePool.slice(0, 12)
  if (safePool.length < 2) safePool = entry.canSay.map(renderClaim)

  // Two question types (Codex audit2): avoid type keys the
  // claim to avoid among two safe claims; safe type keys the
  // safe claim among two claims to avoid. The safe type
  // needs two eligible avoid claims as distractors.
  const safeType = pick(14, 2) === 1 && avoidPool.length >= 2 && safePool.length >= 1
  const keyPool = safeType ? safePool : avoidPool
  const distractorPool = safeType ? avoidPool : safePool

  // Joint choice: hash-targeted length rank for the key,
  // absolute-word and "we confess" parity between key and
  // distractors (asym = |2*key - distractorCount|, so the
  // marker carries no signal), near-duplicate options
  // heavily penalised, then length spread. No padding.
  const targetRank = pick(11, 3)
  let best:
    | { score: number; key: string; distractors: [string, string] }
    | undefined
  let candidateIndex = 0
  for (let i = 0; i < distractorPool.length; i++) {
    for (let j = i + 1; j < distractorPool.length; j++) {
      for (const key of keyPool) {
        const a = distractorPool[i]
        const b = distractorPool[j]
        if (key === a || key === b) continue
        const rank = key.length < Math.min(a.length, b.length) ? 0
          : key.length > Math.max(a.length, b.length) ? 2 : 1
        const spread = Math.max(a.length, b.length, key.length)
          - Math.min(a.length, b.length, key.length)
        const markerAsym = (marker: RegExp) =>
          Math.abs(
            2 * (marker.test(key) ? 1 : 0) -
              ((marker.test(a) ? 1 : 0) + (marker.test(b) ? 1 : 0)),
          )
        const asym = markerAsym(ABSOLUTE_WORDS)
        const confessAsym = markerAsym(/\bwe confess\b/i)
        const maxSimilarity = Math.max(
          optionSimilarity(key, a),
          optionSimilarity(key, b),
          optionSimilarity(a, b),
        )
        const nearDuplicate = Math.max(0, maxSimilarity - 0.32)
        const jitter = ((hash ^ Math.imul(candidateIndex++, 2654435761)) >>> 0) % 7
        const score = (rank === targetRank ? 0 : 200_000) + asym * 150_000
          + confessAsym * 150_000 + nearDuplicate * 4_000_000
          + Math.max(0, spread - 60) * 100 + spread * 0.5 + jitter
        if (!best || score < best.score) best = { score, key, distractors: [a, b] }
      }
    }
  }
  if (!best) throw new Error(`no entry quiz candidate for ${unit.id}`)
  const correct = pick(0, 3)
  const options: string[] = []
  let distractorUsed = 0
  for (let i = 0; i < 3; i++) {
    options.push(i === correct ? best.key : best.distractors[distractorUsed++])
  }
  const stems = safeType ? ENTRY_QUIZ_STEMS_SAFE : ENTRY_QUIZ_STEMS_AVOID
  const keyClaim = best.key.replace(/[.!?]*$/, '')
  return {
    question: stems[pick(2, stems.length)],
    options,
    correct,
    // Feedback names the key claim explicitly: the old "That
    // is the claim to avoid" read as endorsing a wrong pick
    // after "Not quite." (re-audit M4). The claim to avoid may
    // be false, not merely an overclaim, so the explanation
    // does not assert which.
    explanation: safeType
      ? `The claim you can safely make is: “${keyClaim}.” The other two are claims to avoid.`
      : `The claim to avoid is: “${keyClaim}.” Safer ground: ${best.distractors[0].replace(/[.!?]*$/, '.')}`,
  }
}

/** Attach the entry layer (derived entry card/quiz/coverage). */
export function assembleApologeticsUnit(
  unit: ApologeticsUnit,
  entry: UnitEntry | undefined,
): ApologeticsUnit {
  if (!entry) return unit
  const sayClaimIds = [
    ...new Set(
      unit.sections
        .find((s) => s.id === 'how-to-say-it')
        ?.bullets.flatMap((b) => b.claimIds) ?? [],
    ),
  ]
  const claimIds = sayClaimIds.length > 0 ? sayClaimIds : [unit.coverage[0].claimId]
  const synthesis = {
    justification:
      'The short version of this unit, drawn from its cited sources below.',
  }
  const entryCard = {
    id: `${unit.id}-entry-card`,
    unitId: unit.id,
    front: unit.question,
    back: entry.sixtySeconds,
    claimIds,
    synthesis,
  }
  const derived = entryQuizFor(unit, entry)
  const entryQuiz = {
    id: `${unit.id}-entry-quiz`,
    unitId: unit.id,
    question: derived.question,
    options: derived.options,
    correct: derived.correct,
    explanation: derived.explanation,
    claimIds,
    synthesis,
  }
  return {
    ...unit,
    entry,
    summary: entry.invitation,
    cards: [entryCard, ...unit.cards],
    quiz: [entryQuiz, ...unit.quiz],
    coverage: unit.coverage.map((row) =>
      claimIds.includes(row.claimId)
        ? {
            ...row,
            cardIds: [entryCard.id, ...row.cardIds],
            quizIds: [entryQuiz.id, ...row.quizIds],
          }
        : row,
    ),
  }
}

interface ApologeticsTrackFile {
  track: string
  units: ApologeticsUnit[]
  entry: Record<string, UnitEntry>
}

/** One track's assembled units (entry layer attached). */
export async function loadApologeticsTrack(
  trackId: string,
): Promise<ApologeticsUnit[]> {
  const key = `track-${trackId.toLowerCase()}`
  if (!APOLOGETICS_CONTENT_PIN.sections[key]) return []
  const data = await loadContentSection<ApologeticsTrackFile>(
    APOLOGETICS_CONTENT_PIN,
    key,
  )
  return data.units.map((unit) => assembleApologeticsUnit(unit, data.entry[unit.id]))
}

/** Every assembled unit in curriculum order. Server-only. */
export async function loadApologeticsUnits(): Promise<ApologeticsUnit[]> {
  const perTrack = await Promise.all(
    APOLOGETICS_TRACKS.map((track) => loadApologeticsTrack(track.id)),
  )
  return perTrack.flat()
}

export function apologeticsUnitMeta(
  unitId: string,
): ApologeticsUnitMeta | undefined {
  return APOLOGETICS_UNIT_META.find((u) => u.id === unitId)
}

/** One assembled unit by id (loads only its track). */
export async function loadApologeticsUnit(
  unitId: string,
): Promise<ApologeticsUnit | undefined> {
  const meta = apologeticsUnitMeta(unitId)
  if (!meta) return undefined
  const units = await loadApologeticsTrack(meta.trackId)
  return units.find((u) => u.id === unitId)
}

export async function loadApologeticsPrompt(promptId: string) {
  for (const unit of await loadApologeticsUnits()) {
    const prompt = unit.prompts.find((candidate) => candidate.id === promptId)
    if (prompt) return { unit, prompt }
  }
  return undefined
}

/** Rubrics for the scoring-projection generator (server-only). */
export async function loadApologeticsRubrics(): Promise<PromptRubric[]> {
  return (await loadApologeticsUnits()).flatMap((unit) => unit.rubrics)
}

export interface ApologeticsBsbData {
  meta: { attribution: string; termsUrl: string; sourceSha256: string }
  verses: Record<string, string | null>
  locators: Record<string, string[]>
}

/** Cited BSB verses object (server-only; pages pass subsets). */
export async function loadApologeticsBsb(): Promise<ApologeticsBsbData> {
  return loadContentObject<ApologeticsBsbData>(
    APOLOGETICS_CONTENT_PIN,
    'bsb.json',
  )
}
