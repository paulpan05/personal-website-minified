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
      'What we can know about Jesus, the empty tomb, and the appearances — and what remains disputed.',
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
  const entryQuiz = {
    id: `${unit.id}-entry-quiz`,
    unitId: unit.id,
    question: 'Which of these should you avoid claiming?',
    options: [entry.canSay[0], entry.shouldNotClaim[0], entry.canSay[1]],
    correct: 1,
    explanation: `That overclaims what the evidence shows. Safer ground: ${entry.canSay[0]}`,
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
