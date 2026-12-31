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
 * and option frame vary across units instead of the old fixed
 * [canSay, avoid, canSay] with the key always in the middle.
 * Stems and feedback say only "the claim to avoid": a
 * should-not-claim item may be false, not merely overstated,
 * so overclaim language would misdescribe it (final-audit fix).
 *
 * Options are grammatically parallel: every claim is embedded
 * in the same reported-speech frame ("That …", "The claim
 * that …", …) with its opening word lower-cased where that is
 * safe, so no option repeats a can-say / should-not-claim item
 * verbatim and the safe options cannot be picked out by
 * recognising the entry list's exact wording. Embedding
 * preserves each claim's meaning — no synonym swaps that
 * could strengthen or weaken it — and exactly one option (the
 * should-not-claim item) is the claim to avoid.
 *
 * Cue removal (final-audit fix): should-not-claim items often
 * open with the complementizer "That …" while can-say items
 * do not, so framing them unchanged produced "Saying that
 * that …" in the correct option of 23-31 units, and the
 * correct option was uniquely shortest in 45 of 70. The
 * derivation therefore strips a leading complementizer
 * "that" (the frame supplies it), normalises terminal and
 * internal punctuation uniformly, and chooses the safe pair,
 * the avoid item, any safe-claim trim, and conversational
 * padding adjuncts jointly so the correct option is never
 * uniquely shortest or longest. Padding, when used at all,
 * is applied to every option so its presence cannot mark the
 * key. `entryQuizCueErrors` in platform.ts gates all of this
 * over every unit, with known-bad mutations in the tests.
 */
const ENTRY_QUIZ_STEMS = [
  'Which of these claims should you avoid making?',
  'Which claim below should you not make?',
  'One of these is the claim to avoid. Which one?',
  'Which of these would you leave unsaid in conversation?',
  'In conversation, which of these claims should you leave unsaid?',
  'Which statement here is the one to avoid?',
] as const

const ENTRY_QUIZ_FRAMES: ReadonlyArray<{
  /** Last word before the clause, for boundary-duplication checks. */
  tail: string
  render: (clause: string) => string
}> = [
  { tail: 'that', render: (clause) => `That ${clause}.` },
  { tail: 'that', render: (clause) => `The claim that ${clause}.` },
  { tail: 'that', render: (clause) => `Saying that ${clause}.` },
  { tail: 'that', render: (clause) => `Claiming that ${clause}.` },
  {
    tail: 'claim',
    render: (clause) =>
      `The claim: ${clause.charAt(0).toUpperCase()}${clause.slice(1)}.`,
  },
]

/**
 * Conversational padding adjuncts, graded by length. Appended
 * to a clause they scope the claim to conversation without
 * changing what it asserts; the optimiser below uses them
 * (on every option, or on none) to keep option lengths
 * comparable. Several wordings per length band so no single
 * phrase becomes a marker.
 */
const ENTRY_QUIZ_ADJUNCTS = [
  '',
  ', with a friend',
  ', when you speak',
  ', in conversation',
  ', in an honest conversation',
  ', as a claim in conversation',
  ', when speaking with a friend',
  ', when speaking honestly with a friend',
  ', as a claim made in honest conversation',
  ', in conversation with a friend who asks',
  ', when speaking honestly with a friend who asks',
  ', when speaking honestly with a friend who asks you about it',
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
  'hindu', 'buddhists', 'leviticus', 'saturday', 'plantinga',
])

/**
 * Words that can follow a demonstrative "that" subject ("That
 * is a fair question"). A leading "that" before one of these
 * is the subject itself, not a complementizer, so it cannot
 * be stripped; such items are excluded from the pool instead
 * of being framed into "Saying that that is …".
 */
const DEMONSTRATIVE_THAT_VERBS = new Set([
  'is', 'was', 'were', 'means', 'shows', 'seems', 'does', 'has',
  'have', 'will', 'would', 'can', 'could', 'must', 'should',
  'matters', 'counts', 'proves',
])

/** Imperative / speech-act openers: not declarative claims. */
const NON_CLAIM_OPENERS = new Set([
  'tell', 'ask', 'say', 'read', 'come', 'try', 'invite', 'listen',
  'pray', 'start', 'begin', 'name', 'state', 'give', 'take',
  'look', 'remember', 'keep', 'let', 'here', 'would', 'may',
  'have', 'do', "don't", 'never', 'please', 'share', 'offer',
  'point', 'show', 'use', 'make', 'put', 'set', 'hold', 'speak',
  'answer', 'respond', 'summarise', 'summarize', 'clarify',
  'acknowledge', 'concede', 'admit', 'again',
])

function firstWord(text: string): string {
  return text.trim().match(/^[A-Za-z']+/)?.[0] ?? ''
}

function hasDuplicatedWord(text: string): boolean {
  return /\b([A-Za-z]{2,})[-\s]+\1\b/i.test(text)
}

/**
 * Normalise a claim to the clause embedded in the frame:
 * uniform punctuation (no semicolons or terminal marks of
 * its own), leading complementizer "that" stripped because
 * the frame supplies it ("That a clever argument guarantees
 * conversion" -> "a clever argument guarantees conversion"),
 * opening word lower-cased unless it is a proper noun, and
 * any duplicated adjacent word collapsed so no derived
 * option can carry that cue even from fallback data.
 */
function asClause(claim: string): string {
  let joined = claim
    .trim()
    .replace(/;/g, ',')
    // Join multi-sentence claims into one clause so the frame
    // stays a single parallel option; wording is otherwise kept.
    .replace(/\.\s+(?=[A-Z])/g, ', and ')
    .replace(/[.!?]+$/, '')
  for (;;) {
    const match = joined.match(/^that\s+([A-Za-z']+)/i)
    if (!match || DEMONSTRATIVE_THAT_VERBS.has(match[1].toLowerCase())) {
      break
    }
    joined = joined.slice(match[0].length - match[1].length)
  }
  joined = joined.replace(/\b([A-Za-z]{2,})([-\s]+)\1\b/gi, '$1')
  const first = firstWord(joined)
  return CLAUSE_PROPER_FIRST.has(first.toLowerCase()) ||
    /^[A-Z]{2,}$/.test(first)
    ? joined
    : first.toLowerCase() + joined.slice(first.length)
}

/**
 * Items that embed cleanly as a declarative clause: single
 * sentence, no question, not advice/imperative form ("Do not
 * say…" would reverse under an avoid-claiming stem and break
 * the frame), no demonstrative-"that" subject, and no
 * duplicated adjacent word of its own.
 */
function isEmbeddable(claim: string): boolean {
  const trimmed = claim.trim()
  if (!trimmed || trimmed.includes('?')) return false
  if (/^["“']/.test(trimmed)) return false
  if (NON_CLAIM_OPENERS.has(firstWord(trimmed).toLowerCase())) {
    return false
  }
  if ((trimmed.match(/[.!?](?:\s|$)/g) ?? []).length > 1) return false
  if (hasDuplicatedWord(trimmed)) return false
  const that = trimmed.match(/^that\s+([A-Za-z']+)/i)
  if (that && DEMONSTRATIVE_THAT_VERBS.has(that[1].toLowerCase())) {
    return false
  }
  return true
}

function embeddable(claims: string[]): string[] {
  return claims.filter(isEmbeddable)
}

/**
 * Clause variants for a safe claim: the full clause, plus
 * trims at a semicolon or a final ", and/but …" tail. A
 * trimmed safe claim asserts less, never more, so it stays
 * safe; avoid items are never trimmed, because a dropped
 * tail could be the qualifier that makes the claim one to
 * avoid. Trims exist so a long safe claim can be brought
 * near the avoid item's length instead of padding the avoid
 * item up to it.
 */
function safeClauseVariants(claim: string): string[] {
  const full = asClause(claim)
  const variants = [full]
  if (claim.includes(';')) {
    const head = asClause(`${claim.split(';')[0]}.`)
    if (head.length >= 35 && head.length < full.length) {
      variants.push(head)
    }
  }
  for (const separator of [', and ', ', but ']) {
    const index = full.lastIndexOf(separator)
    if (index >= 45 && full.length - index <= 45) {
      variants.push(full.slice(0, index))
    }
  }
  return [...new Set(variants)]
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

  const embeddableAvoid = embeddable(entry.shouldNotClaim)
  const avoidPool =
    embeddableAvoid.length > 0 ? embeddableAvoid : entry.shouldNotClaim

  // Safe pool: embeddable can-say items. A unit whose can-say
  // list is speech acts rather than claims (questions,
  // imperatives — e.g. listening practice) supplements from
  // declarative sentences of its own short answer, which are
  // safe claims by construction, instead of framing a
  // question into a garbled clause.
  let safePool = embeddable(entry.canSay)
  if (safePool.length < 2) {
    const avoidLengths = avoidPool.map((item) => asClause(item).length)
    const target =
      avoidLengths.reduce((a, b) => a + b, 0) / avoidLengths.length
    const sentences = `${entry.shortAnswer} ${entry.sixtySeconds}`
      .match(/[^.!?]+[.!?]/g)
      ?.map((sentence) => sentence.trim())
      .filter(
        (sentence) =>
          /^[A-Z]/.test(sentence) &&
          // No dangling pronoun subject lifted from context.
          !/^(?:He|She|It|They|This|That)\b/.test(sentence) &&
          sentence.length >= 35 &&
          sentence.length <= 115 &&
          isEmbeddable(sentence) &&
          !safePool.includes(sentence),
      )
      .sort(
        (a, b) =>
          Math.abs(asClause(a).length - target) -
          Math.abs(asClause(b).length - target),
      )
    safePool = [...safePool, ...new Set(sentences ?? [])].slice(0, 6)
  }
  if (safePool.length < 2) safePool = entry.canSay

  // Joint choice of safe pair, safe trims, avoid item, and
  // padding adjuncts. Hard constraints dominate the score:
  // the correct option must not be uniquely shortest or
  // longest, and the length spread stays small; subject to
  // that, minimise padding/trimming distortion and adjunct
  // length disparity. A small hash jitter varies which
  // near-equal candidate wins across units. Adjuncts are
  // all-or-none so padding presence cannot mark the key.
  const adjunctLengths = ENTRY_QUIZ_ADJUNCTS.map((adjunct) => adjunct.length)
  const safeVariants = safePool.map((item) => safeClauseVariants(item))
  const safeFullLengths = safeVariants.map((variants) => variants[0].length)
  const avoidClauses = avoidPool.map((item) => asClause(item))
  let best: {
    score: number
    safe: [string, string]
    clauses: [string, string, string]
    adjuncts: [string, string, string]
  } | undefined
  let candidateIndex = 0
  for (let i = 0; i < safePool.length; i++) {
    for (let j = i + 1; j < safePool.length; j++) {
      const safe: [string, string] = [safePool[i], safePool[j]]
      for (const safeClauseA of safeVariants[i]) {
        for (const safeClauseB of safeVariants[j]) {
          const trim =
            safeFullLengths[i] -
            safeClauseA.length +
            (safeFullLengths[j] - safeClauseB.length)
          for (const avoidClause of avoidClauses) {
            const base0 = safeClauseA.length
            const base1 = safeClauseB.length
            const base2 = avoidClause.length
            const maxBase = Math.max(base0, base1, base2)
            // Prune adjuncts per option to those bringing its
            // total near the longest clause (plus the empty
            // adjunct for the all-unpadded case): the full
            // adjunct cube is never useful and this derivation
            // runs at module import, including in the browser.
            const candidates = [base0, base1, base2].map((base) => {
              const near = adjunctLengths
                .map((length, index) => ({ length, index }))
                .filter(
                  ({ length }) =>
                    length === 0 ||
                    (base + length >= maxBase - 5 &&
                      base + length <= maxBase + 30),
                )
                .map(({ index }) => index)
              return near.length > 1 ? near : [0, adjunctLengths.length - 1]
            })
            for (const a of candidates[0]) {
              for (const b of candidates[1]) {
                for (const c of candidates[2]) {
                  const pad0 = adjunctLengths[a]
                  const pad1 = adjunctLengths[b]
                  const pad2 = adjunctLengths[c]
                  const padded =
                    (pad0 > 0 ? 1 : 0) + (pad1 > 0 ? 1 : 0) + (pad2 > 0 ? 1 : 0)
                  if (padded !== 0 && padded !== 3) continue
                  const length0 = base0 + pad0
                  const length1 = base1 + pad1
                  const correctLength = base2 + pad2
                  const safeMin = Math.min(length0, length1)
                  const safeMax = Math.max(length0, length1)
                  const uniquelyExtreme =
                    correctLength < safeMin || correctLength > safeMax
                  const spread =
                    Math.max(safeMax, correctLength) -
                    Math.min(safeMin, correctLength)
                  const jitter =
                    ((hash ^ Math.imul(candidateIndex++, 2654435761)) >>> 0) % 7
                  const score =
                    (uniquelyExtreme ? 100_000 : 0) +
                    Math.max(0, spread - 20) * 1_000 +
                    pad0 +
                    pad1 +
                    pad2 +
                    2 * trim +
                    (Math.max(pad0, pad1, pad2) - Math.min(pad0, pad1, pad2)) +
                    spread * 0.5 +
                    jitter
                  if (!best || score < best.score) {
                    best = {
                      score,
                      safe,
                      clauses: [safeClauseA, safeClauseB, avoidClause],
                      adjuncts: [
                        ENTRY_QUIZ_ADJUNCTS[a],
                        ENTRY_QUIZ_ADJUNCTS[b],
                        ENTRY_QUIZ_ADJUNCTS[c],
                      ],
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  if (!best) throw new Error(`no entry quiz candidate for ${unit.id}`)

  const bodies = best.clauses.map(
    (clause, index) => `${clause}${best!.adjuncts[index]}`,
  )
  const entryItems = new Set([...entry.canSay, ...entry.shouldNotClaim])
  const eligibleFrames = ENTRY_QUIZ_FRAMES.filter((frame) =>
    bodies.every((body) => {
      const rendered = frame.render(body)
      return (
        frame.tail !== firstWord(body).toLowerCase() &&
        !hasDuplicatedWord(rendered) &&
        // The bare "That …" frame would reconstruct a
        // complementizer-led entry item verbatim.
        !entryItems.has(rendered)
      )
    }),
  )
  const frames = eligibleFrames.length > 0 ? eligibleFrames : ENTRY_QUIZ_FRAMES
  const frame = frames[pick(5, frames.length)]
  const correct = pick(0, 3)
  const options: string[] = []
  let safeUsed = 0
  for (let i = 0; i < 3; i++) {
    options.push(frame.render(bodies[i === correct ? 2 : safeUsed++]))
  }
  return {
    question: ENTRY_QUIZ_STEMS[pick(2, ENTRY_QUIZ_STEMS.length)],
    options,
    correct,
    safeGround: best.safe[0],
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
    // Neutral feedback: the claim to avoid may be false, not
    // merely an overclaim, so the explanation must not assert
    // which. It names the safer ground instead.
    explanation: `That is the claim to avoid. Safer ground: ${derived.safeGround.replace(/[.!?]*$/, '.')}`,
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
