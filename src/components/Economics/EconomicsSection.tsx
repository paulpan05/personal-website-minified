'use client'

import { useEffect, useState } from 'react'
import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { economicsRichText } from './Formula'
import { EconomicsUnitEntry, EconomicsUnitExtras } from './UnitExtras'
import {
  economicsPracticeRoute,
  economicsSectionRoute,
  type EconomicsSectionDef,
} from '@/lib/economics/sections'
import type { EconomicsSource } from '@/lib/economics/types'
import type {
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'

export interface EconomicsSectionContent {
  SOURCES: EconomicsSource[]
  UNITS: StudyUnit[]
  CARDS: Flashcard[]
  QUIZ: QuizQuestion[]
  PRACTICE: PracticePrompt[]
}

/**
 * Per-section content modules, dynamically imported so a section
 * page bundles only its own units/cards/quiz (plus KaTeX), never
 * another section's. Adding a wave = convert its sections and add
 * the loaders here.
 */
const CONTENT_LOADERS: Record<
  number,
  () => Promise<EconomicsSectionContent>
> = {
  1: () => import('@/lib/economics/section-01'),
  2: () => import('@/lib/economics/section-02'),
  11: () => import('@/lib/economics/section-11'),
  16: () => import('@/lib/economics/section-16'),
}

const RUBRIC_LOADERS: Record<number, () => Promise<{ RUBRICS: PromptRubric[] }>> =
  {
    1: () => import('@/lib/economics/section-01-rubrics'),
    2: () => import('@/lib/economics/section-02-rubrics'),
    11: () => import('@/lib/economics/section-11-rubrics'),
    16: () => import('@/lib/economics/section-16-rubrics'),
  }

function useSectionContent(section: EconomicsSectionDef) {
  const [content, setContent] = useState<EconomicsSectionContent | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let cancelled = false
    const loader = CONTENT_LOADERS[section.number]
    if (!loader) {
      setError('This section is not available yet.')
      return
    }
    loader()
      .then((loaded) => {
        if (!cancelled) setContent(loaded)
      })
      .catch(() => {
        if (!cancelled) setError('Section content failed to load.')
      })
    return () => {
      cancelled = true
    }
  }, [section.number])
  return { content, error }
}

export default function EconomicsSection({
  section,
}: {
  section: EconomicsSectionDef
}) {
  const { content, error } = useSectionContent(section)
  if (error) return <p role="alert">{error}</p>
  if (!content) return <p className="study-loading">Loading section…</p>
  const { SOURCES, UNITS, CARDS, QUIZ, PRACTICE } = content
  const citationLabels = Object.fromEntries(
    SOURCES.map((source) => [source.id, source.shortLabel]),
  )
  const accelerated = UNITS.filter((unit) => unit.accelerated).length
  return (
    <StudySection
      section={section.id}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      citationLabels={citationLabels}
      richText={economicsRichText}
      unitEntry={(unit) => <EconomicsUnitEntry unit={unit} />}
      unitExtras={(unit) => <EconomicsUnitExtras unit={unit} />}
      learnIntro={
        <>
          <p>{section.blurb}</p>
          <p>
            This section ships {UNITS.length} units ({accelerated} in the
            Accelerated plan; deferred units stay visible, not hidden),{' '}
            {CARDS.length} flashcards, {QUIZ.length} quiz questions, and{' '}
            {PRACTICE.length} practice prompts. Counts are derived from the
            content. Each unit opens with a plain-language entry, then the
            cited study layer with formulas, a figure, and a worked example.
            Lecture videos appear in the unit view in Short and Deep-dive
            tiers as they are uploaded; a unit without one says so plainly.
          </p>
          <p>
            Contested questions are handled by attribution in prose and
            evidence weighting: who claims what, on what design, with what
            uncertainty. Dated numbers carry their vintage and jurisdiction.
            Personal-finance material is education, not advice.
          </p>
        </>
      }
      todayPracticeNote="Work the problem, self-judge against the rubric (check the arithmetic where the rubric carries numbers), then compare with the model answer."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next =
          PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
        return next
          ? {
              label: `${attempted.has(next.id) ? 'Revisit prompt' : 'Next prompt'}: ${next.title}`,
              href: economicsPracticeRoute(section, next.id),
            }
          : null
      }}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => (
          <Practice section={section} prompts={PRACTICE} ctx={ctx} />
        ),
      }}
      extraTabs={[
        {
          id: 'reference',
          label: 'Reference',
          render: () => <Reference section={section} sources={SOURCES} />,
        },
      ]}
      footerNote="Sources are vetted texts, papers, and official primary/data sources, cited per item with locators; original synthesis is labelled as such. Dated facts carry vintage and jurisdiction."
    />
  )
}

function Practice({
  section,
  prompts,
  ctx,
}: {
  section: EconomicsSectionDef
  prompts: PracticePrompt[]
  ctx: SectionContext
}) {
  return (
    <RubricPromptList
      section={section.id}
      prompts={prompts}
      ctx={ctx}
      promptHref={(promptId) => economicsPracticeRoute(section, promptId)}
      groups={[
        { kind: 'calculation', label: 'Calculation' },
        { kind: 'rubric', label: 'Written judgment' },
        { kind: 'code', label: 'Code (pure-stdlib Python)' },
      ]}
      intro={
        <p>
          Write or compute your answer, reveal the rubric and self-judge,
          then compare with the model answer and save the attempt.
          Calculation prompts are judged on the arithmetic as well as the
          reasoning.
        </p>
      }
    />
  )
}

export function EconomicsProblem({
  section,
  promptId,
}: {
  section: EconomicsSectionDef
  promptId: string
}) {
  const { content, error } = useSectionContent(section)
  const [rubrics, setRubrics] = useState<PromptRubric[] | null>(null)
  useEffect(() => {
    let cancelled = false
    RUBRIC_LOADERS[section.number]?.()
      .then((loaded) => {
        if (!cancelled) setRubrics(loaded.RUBRICS)
      })
      .catch(() => {
        if (!cancelled) setRubrics([])
      })
    return () => {
      cancelled = true
    }
  }, [section.number])
  if (error) return <p role="alert">{error}</p>
  if (!content || !rubrics) {
    return <p className="study-loading">Loading practice prompt…</p>
  }
  return (
    <RubricProblemPage
      rubrics={rubrics}
      section={section.id}
      prompts={content.PRACTICE}
      promptId={promptId}
      backHref={`${economicsSectionRoute(section)}?tab=practice`}
      promptHref={(id) => economicsPracticeRoute(section, id)}
    />
  )
}

function Reference({
  section,
  sources,
}: {
  section: EconomicsSectionDef
  sources: EconomicsSource[]
}) {
  return (
    <section className="study-section study-reference">
      <h2>Reference — sources for {section.label}</h2>
      <p>
        Every key point, card, and quiz question in this section cites one
        of these sources with a locator, or is labelled original synthesis.
        Provenance and conflicts are stated per source; institutional
        sources are primary for their own data and stated policy, and are
        attributed as interested parties for evaluations of their own
        programs.
      </p>
      <ul>
        {sources.map((source) => (
          <li key={source.id}>
            {source.url ? (
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            ) : (
              source.title
            )}{' '}
            ({source.kind})
            {source.authors ? ` — ${source.authors}` : ''}
            {source.edition ? `, ${source.edition}` : ''}
            {source.year ? ` (${source.year})` : ''}
            {source.publisher ? `, ${source.publisher}` : ''}
            <br />
            <span className="study-unit-meta">
              Provenance: {source.provenance} Conflict/standpoint:{' '}
              {source.conflict}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
