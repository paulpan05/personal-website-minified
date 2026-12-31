import type { PromptRubric } from '@/lib/study/types'
import { TRACK_UNITS } from '@/lib/apologetics/units/index'
import { APOLOGETICS_ENTRY } from '@/lib/apologetics/entry/index'
import type {
  ApologeticsTrack,
  ApologeticsUnit,
} from '@/lib/apologetics/types'

/**
 * Apologetics curriculum data. Tracks A-J, all units generated
 * new from scratch (Dec 28, 2026): plain entry layer plus
 * six-section study layer, tradition-neutral, objections at
 * full strength, no verdict stamps. Counts in the UI are
 * derived from this registry. Scripture is cited BSB by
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
 * Derived entry quiz (one per unit): two safe claims and the
 * one claim to avoid. Deterministic per unit id (FNV-1a hash,
 * different bit slices per choice) so the key position, stem,
 * option frame, and which can-say / should-not-claim items are
 * used all vary across units instead of the old fixed
 * [canSay, avoid, canSay] with the key always in the middle.
 *
 * Options are grammatically parallel: every claim is embedded
 * in the same reported-speech frame ("That …", "The claim
 * that …", …) with its opening word lower-cased where that is
 * safe, so no option repeats a can-say / should-not-claim item
 * verbatim and the safe options cannot be picked out by
 * recognising the entry list's exact wording. Embedding
 * preserves each claim's meaning exactly — no synonym swaps
 * that could strengthen or weaken it — and exactly one option
 * (the should-not-claim item) is the claim to avoid.
 */
const ENTRY_QUIZ_STEMS = [
  'Which of these claims should you avoid making?',
  'Which claim below goes further than you should go?',
  'One of these overstates the case. Which one should you not claim?',
  'Which of these would be claiming more than the evidence supports?',
  'In conversation, which of these claims should you leave unsaid?',
  'Which statement here is the one to avoid?',
] as const

const ENTRY_QUIZ_FRAMES = [
  (clause: string) => `That ${clause}.`,
  (clause: string) => `The claim that ${clause}.`,
  (clause: string) => `Saying that ${clause}.`,
  (clause: string) => `Claiming that ${clause}.`,
] as const

/**
 * Opening proper nouns that keep their capital inside a
 * clause; every other opening word is lower-cased ("That
 * scholar percentages are…", not "That Scholar percentages…").
 * A new proper name missing here only loses its capital
 * mid-clause — meaning is unchanged either way.
 */
const CLAUSE_PROPER_FIRST = new Set([
  'i', 'god', "god's", 'jesus', "jesus'", 'christ', 'christians',
  'scripture', 'paul', "paul's", 'constantine', 'isaiah',
  "isaiah's", 'josephus', 'ehrman', "athanasius's", "hezekiah's",
  'micah', 'matthew', "daniel's", 'tacitus', 'pliny', 'thomas',
  'james', "job's", "barbour's", 'hume', 'muslim', 'muslims',
  'hindu', 'buddhists', 'leviticus', 'saturday',
])

function asClause(claim: string): string {
  // Join multi-sentence claims into one clause so the frame
  // stays a single parallel option; wording is otherwise kept.
  const joined = claim
    .trim()
    .replace(/\.\s+(?=[A-Z])/g, ', and ')
    .replace(/[.!?]+$/, '')
  const first = joined.match(/^[A-Za-z']+/)?.[0] ?? ''
  return CLAUSE_PROPER_FIRST.has(first.toLowerCase())
    ? joined
    : first.toLowerCase() + joined.slice(first.length)
}

/**
 * Items that embed cleanly as a declarative clause: single
 * sentence, not advice/imperative form ("Do not say…" would
 * reverse under an avoid-claiming stem and break the frame).
 */
function embeddable(claims: string[]): string[] {
  const clean = claims.filter(
    (claim) =>
      !/^\s*(do not|don't|never|let us|here is)\b/i.test(claim) &&
      (claim.match(/[.!?](?:\s|$)/g) ?? []).length <= 1,
  )
  return clean.length > 0 ? clean : claims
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

function entryQuizFor(unit: ApologeticsUnit, entry: NonNullable<ApologeticsUnit['entry']>) {
  const hash = unitHash(unit.id)
  const pick = (shift: number, count: number) =>
    Math.floor(hash / 2 ** shift) % count
  const embeddableSafe = embeddable(entry.canSay)
  const safePool = embeddableSafe.length >= 2 ? embeddableSafe : entry.canSay
  const avoidPool = embeddable(entry.shouldNotClaim)
  const safeAt = pick(9, safePool.length)
  const safe = [
    safePool[safeAt],
    safePool[(safeAt + 1 + pick(13, Math.max(1, safePool.length - 1))) % safePool.length],
  ]
  const avoid = avoidPool[pick(17, avoidPool.length)]
  const frame = ENTRY_QUIZ_FRAMES[pick(5, ENTRY_QUIZ_FRAMES.length)]
  const correct = pick(0, 3)
  const options: string[] = []
  let safeUsed = 0
  for (let i = 0; i < 3; i++) {
    options.push(frame(asClause(i === correct ? avoid : safe[safeUsed++])))
  }
  return {
    question: ENTRY_QUIZ_STEMS[pick(2, ENTRY_QUIZ_STEMS.length)],
    options,
    correct,
    safeGround: safe[0],
  }
}

function withEntry(unit: ApologeticsUnit): ApologeticsUnit {
  const entry = APOLOGETICS_ENTRY[unit.id]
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
      'Entry-layer takeaway derived from this unit’s cited study-layer bullets, how-to-say and honest-limits material.',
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
    explanation: `That overclaims what the evidence shows. Safer ground: ${derived.safeGround}`,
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

export const APOLOGETICS_UNITS: ApologeticsUnit[] = TRACK_UNITS.map(withEntry)
export const APOLOGETICS_CARDS = APOLOGETICS_UNITS.flatMap((unit) => unit.cards)
export const APOLOGETICS_QUIZ = APOLOGETICS_UNITS.flatMap((unit) => unit.quiz)
export const APOLOGETICS_PROMPTS = APOLOGETICS_UNITS.flatMap((unit) => unit.prompts)
export const APOLOGETICS_RUBRICS: PromptRubric[] = APOLOGETICS_UNITS.flatMap((unit) => unit.rubrics)
export const APOLOGETICS_COVERAGE = APOLOGETICS_UNITS.flatMap((unit) => unit.coverage)

export function apologeticsUnit(unitId: string): ApologeticsUnit | undefined {
  return APOLOGETICS_UNITS.find((unit) => unit.id === unitId)
}

export function apologeticsPrompt(promptId: string) {
  for (const unit of APOLOGETICS_UNITS) {
    const prompt = unit.prompts.find((candidate) => candidate.id === promptId)
    if (prompt) return { unit, prompt }
  }
  return undefined
}
