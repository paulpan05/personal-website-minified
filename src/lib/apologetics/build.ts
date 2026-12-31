import { SOURCE_BY_ID } from '@/lib/study/sources'
import type {
  CitationFields,
  PromptRubric,
  SourceLink,
  SourceRef,
} from '@/lib/study/types'
import type {
  ApologeticsCard,
  ApologeticsCoverageRow,
  ApologeticsPrompt,
  ApologeticsQuizQuestion,
  ApologeticsTrackId,
  ApologeticsUnit,
  ArgumentBullet,
  ArgumentSection,
  ArgumentSectionId,
  ClaimConnection,
  ObjectionEntry,
} from '@/lib/apologetics/types'

/**
 * Shared builders for apologetics units (Tracks A–J generation,
 * Dec 25 2026). Content stays typed data; these helpers remove
 * repetition and derive the coverage map from the items themselves
 * so claim -> card/quiz/prompt mapping can never drift from the
 * items' own claimIds. A claim no item assesses must carry an
 * explicit notAssessedReason in the unit spec (test-enforced).
 */

export function sourceLinks(ids: string[]): SourceLink[] {
  return ids.map((id) => {
    const entry = SOURCE_BY_ID.get(id)
    if (!entry) throw new Error(`unknown apologetics source id: ${id}`)
    return { title: entry.title, url: entry.url, kind: entry.kind }
  })
}

/** Compact sourceRef: r('bsb', '1 Peter 3:15–16'). */
export function r(sourceId: string, locator: string): SourceRef {
  return { sourceId, locator }
}

export function bullet(
  text: string,
  claimIds: string[],
  refs: SourceRef[] | { synthesis: string },
  heading?: string,
): ArgumentBullet {
  const cite: CitationFields = Array.isArray(refs)
    ? { sourceRefs: refs }
    : { synthesis: { justification: refs.synthesis } }
  return { text, claimIds, heading, ...cite }
}

/** Conversation-practice answer sections: accuracy and tone both judged. */
export const ANSWER_SECTIONS = [
  {
    id: 'steelman',
    label: 'Steelman and concession',
    placeholder:
      'State the objection as its proponent would recognize it, and concede what is true in it before answering…',
  },
  {
    id: 'answer',
    label: 'Accurate answer',
    placeholder:
      'Give the core answer in plain words, naming its earliest sources…',
  },
  {
    id: 'limits',
    label: 'Honest limits',
    placeholder:
      'Name what the evidence does not establish, where scholars disagree, and any “I don’t know” the answer needs…',
  },
  {
    id: 'tone',
    label: 'Gentleness, listening, next step',
    placeholder:
      'Respond to the person: listening question, gentleness and respect, and a fitting next step that respects a no…',
  },
]

/**
 * Guidance derived from the criterion text itself. The
 * prompt-specific criteria do not reliably match their slot
 * names (a "tone" slot may carry a substantive criterion, a
 * "noOverclaim" slot the gentleness one), so fixed per-slot
 * guidance paired criteria with the wrong instructions in
 * all 140 rubrics — including claim-category sorting
 * language in a scored view (final-audit fix). Deriving the
 * guidance from the criterion makes the pairing correct by
 * construction: it quotes the criterion and states the
 * self-judging test for it. `rubricGuidanceErrors` in
 * platform.ts gates the pairing and the absence of
 * claim-category language.
 */
function guidanceFor(criterion: string): string {
  const quoted = criterion.trim().replace(/[.!?]+$/, '')
  return `Judge this criterion exactly as written: “${quoted}.” Mark it only if a reader could point to where your written answer does this.`
}

const GENTLENESS_GATE_CRITERION =
  'Stays gentle and respectful toward the person, even when they push back'

/**
 * Standard rubric shape for conversation practice. Criteria text is
 * prompt-specific; points are fixed by the shape so tone is never
 * crowded out by facts. Gentleness is a mechanical gate
 * (RubricCriterion.gate, Dec 25 2026): unchecked, the attempt is
 * FAILED regardless of points — a tone-zero answer can total ~90
 * and still fail, by design (1 Peter 3:15). The gate is its own
 * canonical criterion, not a flag on the prompt's "tone" slot:
 * that slot's text is often substantive, which attached the
 * gentleness gate to criteria about something else entirely.
 * Every prompt-specific criterion is kept, with derived guidance.
 */
export function makeRubric(
  promptId: string,
  sourceIds: string[],
  criteria: {
    steelman: string
    concession: string
    answer: string
    sources: string
    limits: string
    noOverclaim: string
    tone: string
    nextStep: string
  },
  modelAnswer: Record<string, string>,
): PromptRubric {
  const criterion = (
    slot: string,
    section: string,
    text: string,
    points: number,
  ) => ({
    id: `${promptId}-${slot}`,
    section,
    criterion: text,
    points,
    guidance: guidanceFor(text),
  })
  return {
    promptId,
    totalPoints: 100,
    criteria: [
      criterion('steelman', 'steelman', criteria.steelman, 15),
      criterion('concession', 'steelman', criteria.concession, 10),
      criterion('answer', 'answer', criteria.answer, 20),
      criterion('sources', 'answer', criteria.sources, 10),
      criterion('limits', 'limits', criteria.limits, 15),
      criterion('no-overclaim', 'limits', criteria.noOverclaim, 10),
      {
        id: `${promptId}-gentleness-gate`,
        section: 'tone',
        criterion: GENTLENESS_GATE_CRITERION,
        points: 10,
        gate: true,
        guidance:
          'GATE: gentleness and respect (1 Peter 3:15) under pushback; ' +
          'the person is heard, not handled. If this criterion is ' +
          'unmet, the prompt is failed regardless of the points ' +
          `total. ${guidanceFor(GENTLENESS_GATE_CRITERION)}`,
      },
      criterion('tone', 'tone', criteria.tone, 5),
      criterion('next-step', 'tone', criteria.nextStep, 5),
    ],
    modelAnswer,
    sources: sourceLinks(sourceIds),
  }
}

export interface ClaimSpec {
  id: string
  claim: string
  notAssessedReason?: string
}

export interface PromptSpec {
  id: string
  title: string
  scenario: string
  difficulty?: string
  clarifying: string[]
  outline: string[]
  claimIds: string[]
  refs: SourceRef[]
  rubricSourceIds: string[]
  criteria: Parameters<typeof makeRubric>[2]
  modelAnswer: Record<string, string>
}

export interface UnitSpec {
  id: string
  trackId: ApologeticsTrackId
  title: string
  question: string
  summary: string
  claims: ClaimSpec[]
  sections: Record<ArgumentSectionId, ArgumentBullet[]>
  cards: Array<{
    id: string
    front: string
    back: string
    claimIds: string[]
    refs: SourceRef[]
  }>
  quiz: Array<{
    id: string
    question: string
    options: string[]
    correct: number
    explanation: string
    claimIds: string[]
    refs: SourceRef[]
  }>
  prompts: PromptSpec[]
  /** Go-deeper reading in order: [sourceId, note]. */
  reading: Array<[string, string]>
  connections?: ClaimConnection[]
  objections?: ObjectionEntry[]
}

const SECTION_TITLES: Record<ArgumentSectionId, string> = {
  'biblical-case': 'What the Bible says',
  evidence: 'Evidence and responses',
  objection: 'The strongest objections, answered',
  traditions: 'Where traditions differ',
  'honest-limits': 'Honest limits',
  'how-to-say-it': 'How to say it to a person',
}

export function makeUnit(spec: UnitSpec): ApologeticsUnit {
  const sections: ArgumentSection[] = (
    Object.keys(SECTION_TITLES) as ArgumentSectionId[]
  ).map((id) => ({ id, title: SECTION_TITLES[id], bullets: spec.sections[id] }))
  const cards: ApologeticsCard[] = spec.cards.map((c) => ({
    id: c.id,
    unitId: spec.id,
    front: c.front,
    back: c.back,
    claimIds: c.claimIds,
    sourceRefs: c.refs,
  }))
  const quiz: ApologeticsQuizQuestion[] = spec.quiz.map((q) => ({
    id: q.id,
    unitId: spec.id,
    question: q.question,
    options: q.options,
    correct: q.correct,
    explanation: q.explanation,
    claimIds: q.claimIds,
    sourceRefs: q.refs,
  }))
  const prompts: ApologeticsPrompt[] = spec.prompts.map((p) => ({
    id: p.id,
    title: p.title,
    kind: 'conversation',
    difficulty: p.difficulty ?? 'Core',
    clarifying: p.clarifying,
    outline: p.outline,
    scenario: p.scenario,
    claimIds: p.claimIds,
    sourceRefs: p.refs,
    sources: sourceLinks(p.rubricSourceIds),
    unitId: spec.id,
    answerSections: ANSWER_SECTIONS,
  }))
  const rubrics = spec.prompts.map((p) =>
    makeRubric(p.id, p.rubricSourceIds, p.criteria, p.modelAnswer),
  )
  const coverage: ApologeticsCoverageRow[] = spec.claims.map((claim) => ({
    claimId: claim.id,
    claim: claim.claim,
    cardIds: cards.filter((c) => c.claimIds.includes(claim.id)).map((c) => c.id),
    quizIds: quiz.filter((q) => q.claimIds.includes(claim.id)).map((q) => q.id),
    promptIds: prompts
      .filter((p) => p.claimIds.includes(claim.id))
      .map((p) => p.id),
    notAssessedReason: claim.notAssessedReason,
  }))
  return {
    id: spec.id,
    trackId: spec.trackId,
    title: spec.title,
    question: spec.question,
    summary: spec.summary,
    sections,
    cards,
    quiz,
    prompts,
    rubrics,
    coverage,
    connections: spec.connections,
    objections: spec.objections,
    sources: spec.reading.map(([id, note]) => ({
      ...sourceLinks([id])[0],
      note,
    })),
  }
}
