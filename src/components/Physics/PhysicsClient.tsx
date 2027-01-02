'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { SyncNotice, usePhysicsState } from './usePhysicsState'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { QuizPanel, SrsDeck } from '@/components/StudyForm/StudyForm'
import { RubricAttemptView } from '@/components/Study/RubricPractice'
import type {
  SectionContext,
  SectionState,
} from '@/components/Study/StudySection'
import type { PracticePrompt, PromptRubric } from '@/lib/study/types'
import type { PhysicsPlan } from '@/lib/physics/types'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'

/**
 * Physics client islands. Routes stay per-unit (cards / quiz /
 * practice pages); the activities themselves are the shared
 * Study-form controls — SrsDeck, QuizPanel, RubricAttemptView —
 * with sf-pill controls everywhere else. Progress payloads
 * (gradeCard / recordQuiz / saveRubricAttempt / savePractice)
 * and the `physics` section key are unchanged.
 */

/* ------------------------------------------------------------------ */
/* Shared prop shapes (server pre-renders math HTML into these)         */
/* ------------------------------------------------------------------ */

export type HubUnit = {
  id: string
  title: string
  sectionId: string
  accelerated: boolean
  estMinutes: number
  cards: number
  quiz: number
  practice: number
  hasCode: boolean
}

export type HubSection = {
  id: string
  number: number
  title: string
  units: HubUnit[]
}

function statusOf(
  topics: SectionState['topics'] | undefined,
  unitId: string,
): string {
  return topics?.find((row) => row.topic_id === unitId)?.status ?? 'not-started'
}

export function planSetting(
  settings: Record<string, string> | undefined,
): PhysicsPlan {
  return settings?.['physics.plan'] === 'accelerated'
    ? 'accelerated'
    : 'normal'
}

/* ------------------------------------------------------------------ */
/* Hub island: plan toggle, progress, continue, due cards              */
/* ------------------------------------------------------------------ */

export function PhysicsHubClient({
  sections,
  homeHref,
}: {
  sections: HubSection[]
  homeHref: string
}) {
  const { state, error, act } = usePhysicsState()
  const [plan, setPlan] = useState<PhysicsPlan | null>(null)
  const effectivePlan = plan ?? planSetting(state?.settings)

  const allUnits = useMemo(
    () => sections.flatMap((s) => s.units.map((u) => ({ ...u, section: s }))),
    [sections],
  )
  const planUnits = useMemo(
    () =>
      effectivePlan === 'accelerated'
        ? allUnits.filter((u) => u.accelerated)
        : allUnits,
    [allUnits, effectivePlan],
  )
  const done = planUnits.filter(
    (u) => statusOf(state?.topics, u.id) === 'done',
  ).length
  const inProgress = planUnits.filter(
    (u) => statusOf(state?.topics, u.id) === 'in-progress',
  ).length
  const nextUnit =
    planUnits.find((u) => statusOf(state?.topics, u.id) === 'in-progress') ??
    planUnits.find((u) => statusOf(state?.topics, u.id) !== 'done')
  const [now] = useState(() => Date.now())
  const dueCards = (state?.cards ?? []).filter(
    (c) => Date.parse(c.due_at) <= now,
  ).length

  const choosePlan = (next: PhysicsPlan) => {
    setPlan(next)
    void act({ type: 'setSetting', key: 'physics.plan', value: next })
  }

  return (
    <div>
      <SyncNotice error={error} />
      <div className="sf-controls" role="group" aria-label="Study plan">
        <button
          type="button"
          className={
            effectivePlan === 'normal' ? 'sf-pill sf-pill-active' : 'sf-pill'
          }
          aria-pressed={effectivePlan === 'normal'}
          onClick={() => choosePlan('normal')}
        >
          Normal plan
        </button>
        <button
          type="button"
          className={
            effectivePlan === 'accelerated'
              ? 'sf-pill sf-pill-active'
              : 'sf-pill'
          }
          aria-pressed={effectivePlan === 'accelerated'}
          onClick={() => choosePlan('accelerated')}
        >
          Accelerated plan
        </button>
      </div>
      <p className="physics-progress-line" role="status">
        {state
          ? `${done} of ${planUnits.length} units done${
              inProgress > 0 ? `, ${inProgress} in progress` : ''
            }${dueCards > 0 ? ` · ${dueCards} flashcards due` : ''}`
          : 'Loading progress…'}
      </p>
      {nextUnit && state ? (
        <p className="sf-controls">
          <Link
            className="sf-pill sf-pill-primary"
            href={`/physics/${nextUnit.sectionId}/${nextUnit.id}`}
          >
            {done + inProgress > 0 ? 'Continue' : 'Start'}:{' '}
            {nextUnit.section.number}. {nextUnit.section.title} —{' '}
            {nextUnit.title} →
          </Link>
        </p>
      ) : null}
      <ol className="physics-section-list">
        {sections.map((section) => {
          const units =
            effectivePlan === 'accelerated'
              ? section.units.filter((u) => u.accelerated)
              : section.units
          const sectionDone = units.filter(
            (u) => statusOf(state?.topics, u.id) === 'done',
          ).length
          return (
            <li key={section.id} className="physics-section-card">
              <h3>
                <Link href={`/physics/${section.id}`}>
                  {section.number}. {section.title}
                </Link>
              </h3>
              <p className="physics-meta">
                {units.length} units
                {effectivePlan === 'accelerated'
                  ? ` of ${section.units.length}`
                  : ''}
                {' · '}
                {sectionDone} done
              </p>
              <SectionUnitsDetails
                label={`Units in ${section.title}`}
                count={units.length}
              >
              <ul className="physics-unit-list">
                {units.map((unit) => {
                  const status = statusOf(state?.topics, unit.id)
                  return (
                    <li key={unit.id}>
                      <Link href={`/physics/${section.id}/${unit.id}`}>
                        {unit.title}
                      </Link>
                      {unit.accelerated ? (
                        <span className="physics-badge">Accelerated</span>
                      ) : null}
                      {status === 'done' ? (
                        <span className="physics-badge physics-badge-done">
                          Done
                        </span>
                      ) : status === 'in-progress' ? (
                        <span className="physics-badge physics-badge-progress">
                          In progress
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
              </SectionUnitsDetails>
            </li>
          )
        })}
      </ol>
      <p className="sf-controls">
        <Link className="sf-pill" href={homeHref}>
          Physics home
        </Link>
        <Link className="sf-pill" href="/physics/constants">
          Constants
        </Link>
        <Link className="sf-pill" href="/physics/sources">
          Sources
        </Link>
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Unit progress controls                                              */
/* ------------------------------------------------------------------ */

export function UnitProgress({ unitId }: { unitId: string }) {
  const { state, error, act } = usePhysicsState()
  const status = statusOf(state?.topics, unitId)
  const set = (next: string) =>
    void act({ type: 'setTopic', topicId: unitId, status: next })
  return (
    <div className="sf-controls">
      <SyncNotice error={error} />
      <span className="physics-meta">Unit status: </span>
      {(
        [
          ['not-started', 'Not started'],
          ['in-progress', 'In progress'],
          ['done', 'Done'],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={status === value ? 'sf-pill sf-pill-active' : 'sf-pill'}
          aria-pressed={status === value}
          onClick={() => set(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Flashcards                                                          */
/* ------------------------------------------------------------------ */

export type CardProp = {
  id: string
  questionHtml: string
  answerHtml: string
  citations: string[]
}

/**
 * Unit deck on the shared SM-2 session (SrsDeck): due cards first,
 * then new, then the rest — the queue is snapshotted when progress
 * state first loads, so grading never reshuffles it mid-session.
 * Again requeues within the session (Study form); grades post the
 * same gradeCard payload as before.
 */
export function PhysicsCards({
  cards,
  unitHref,
}: {
  cards: CardProp[]
  unitHref: string
}) {
  const { state, error, act } = usePhysicsState()
  const [now] = useState(() => Date.now())
  const stateLoaded = state !== null
  const queue = useMemo(() => {
    if (!state) return null
    const rows = new Map(state.cards.map((r) => [r.card_id, r]))
    const due = cards.filter((c) => {
      const row = rows.get(c.id)
      return row && Date.parse(row.due_at) <= now
    })
    const fresh = cards.filter((c) => !rows.has(c.id))
    const rest = cards.filter((c) => !due.includes(c) && !fresh.includes(c))
    return [...due, ...fresh, ...rest]
    // Queue order is fixed once state first loads; grading updates
    // rows but must not reshuffle the deck mid-session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, stateLoaded])

  return (
    <div>
      <SyncNotice error={error} />
      {!queue ? (
        <p className="physics-meta" role="status">
          Loading flashcards…
        </p>
      ) : (
        <SrsDeck
          heading={null}
          cards={queue.map((card) => ({
            id: card.id,
            front: (
              <span dangerouslySetInnerHTML={{ __html: card.questionHtml }} />
            ),
            back: (
              <span dangerouslySetInnerHTML={{ __html: card.answerHtml }} />
            ),
            footer:
              card.citations.length > 0 ? (
                <p className="physics-citations">
                  Sources: {card.citations.join('; ')}
                </p>
              ) : undefined,
          }))}
          getRow={(card) => state?.cards.find((r) => r.card_id === card.id)}
          onGrade={({ card, next }) =>
            void act({
              type: 'gradeCard',
              cardId: card.id,
              ease: next.ease,
              intervalDays: next.intervalDays,
              repetitions: next.repetitions,
              dueAt: next.dueAt,
            })
          }
          empty={<p>No flashcards in this unit.</p>}
          finishedActions={({ restart }) => (
            <>
              <button
                type="button"
                className="sf-pill sf-pill-primary"
                onClick={restart}
              >
                Review again
              </button>
              <Link className="sf-pill" href={`${unitHref}/quiz`}>
                Take the quiz
              </Link>
              <Link className="sf-pill" href={unitHref}>
                Back to unit
              </Link>
            </>
          )}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Quiz                                                                */
/* ------------------------------------------------------------------ */

export type QuizProp = {
  id: string
  questionHtml: string
  optionsHtml: string[]
  answerIndex: number
  explanationHtml: string
  citations: string[]
}

/**
 * Unit quiz on the shared QuizPanel: one question at a time,
 * question + option order shuffled deterministically per attempt
 * (retake bumps the seed), picks changeable before advancing as
 * before, score recorded once via the same recordQuiz payload.
 */
export function PhysicsQuiz({
  unitId,
  unitHref,
  items,
}: {
  unitId: string
  unitHref: string
  items: QuizProp[]
}) {
  const { error, act } = usePhysicsState()
  const [attempt, setAttempt] = useState(0)
  return (
    <div>
      <SyncNotice error={error} />
      <QuizPanel
        heading={null}
        shuffleSeed={`physics:${unitId}:${attempt}`}
        allowChange
        questions={items.map((item) => ({
          id: item.id,
          question: (
            <span dangerouslySetInnerHTML={{ __html: item.questionHtml }} />
          ),
          options: item.optionsHtml.map((optionHtml, i) => (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: optionHtml }}
            />
          )),
          answer: item.answerIndex,
          why: (
            <span
              dangerouslySetInnerHTML={{ __html: item.explanationHtml }}
            />
          ),
          footer:
            item.citations.length > 0 ? (
              <p className="physics-citations">
                Sources: {item.citations.join('; ')}
              </p>
            ) : undefined,
        }))}
        onComplete={(score, total) =>
          void act({ type: 'recordQuiz', scope: unitId, score, total })
        }
        onRetake={() => setAttempt((a) => a + 1)}
        finishedActions={({ retake }) => (
          <>
            <button
              type="button"
              className="sf-pill sf-pill-primary"
              onClick={retake}
            >
              Retake quiz
            </button>
            <Link className="sf-pill" href={`${unitHref}/practice`}>
              Practice
            </Link>
            <Link className="sf-pill" href={unitHref}>
              Back to unit
            </Link>
          </>
        )}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Practice detail (self-judged against rubric)                        */
/* ------------------------------------------------------------------ */

export type PracticeProp = {
  id: string
  kind: string
  title: string
  promptHtml: string
  solutionHtml: string
  criteria: { id: string; label: string; labelHtml: string }[]
  citations: string[]
  codeHtml: string | null
}

/**
 * Practice item on the shared rubric engine (RubricAttemptView,
 * section `physics`): staged write → self-judge → model, timer,
 * draft autosave, versioned saves, attempt history. The single
 * `answer` section keeps the saved answers shape
 * ({ answer: … }) and criteria ids (c1…) the server rubric
 * registry recomputes from; criterion/model KaTeX HTML renders
 * through the view's rich-text slots. Pre-migration string drafts
 * under the same `physics-rubric` kind normalize into `answer`.
 */
export function PhysicsPracticeDetail({ item }: { item: PracticeProp }) {
  const { state, error, mode, act, reload } = usePhysicsState()
  const prompt: PracticePrompt = {
    id: item.id,
    title: item.title,
    kind: item.kind,
    difficulty: item.kind,
    clarifying: [],
    outline: [],
    sources: [],
    answerSections: [
      {
        id: 'answer',
        label: 'Your answer',
        placeholder:
          'Work the problem here before revealing the solution…',
      },
    ],
  }
  const rubric: PromptRubric = {
    promptId: item.id,
    totalPoints: item.criteria.length,
    criteria: item.criteria.map((criterion) => ({
      id: criterion.id,
      section: 'answer',
      criterion: criterion.label,
      points: 1,
      guidance: '',
    })),
    modelAnswer: { answer: '' },
    sources: [],
  }
  const ctx: SectionContext | null = state
    ? {
        state,
        signedOut: mode === 'local',
        post: (payload) => act(payload),
        reload,
        openUnit: () => {},
      }
    : null
  return (
    <div>
      <SyncNotice error={error} />
      <div
        className="physics-practice-prompt"
        dangerouslySetInnerHTML={{ __html: item.promptHtml }}
      />
      {item.codeHtml ? (
        <details className="physics-practice-code">
          <summary>Starter / reference code</summary>
          <div dangerouslySetInnerHTML={{ __html: item.codeHtml }} />
        </details>
      ) : null}
      {!ctx ? (
        <p className="physics-meta" role="status">
          Loading practice…
        </p>
      ) : (
        <RubricAttemptView
          key={item.id}
          section="physics"
          prompt={prompt}
          rubric={rubric}
          ctx={ctx}
          renderCriterion={(criterion) => {
            const html = item.criteria.find(
              (c) => c.id === criterion.id,
            )?.labelHtml
            return html ? (
              <span dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              criterion.criterion
            )
          }}
          renderModelAnswer={() => (
            <div dangerouslySetInnerHTML={{ __html: item.solutionHtml }} />
          )}
        />
      )}
      {item.citations.length > 0 ? (
        <p className="physics-citations">
          Sources: {item.citations.join('; ')}
        </p>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Code exercise (self-judged, no judge service)                       */
/* ------------------------------------------------------------------ */

export type CodeProp = {
  id: string
  title: string
  promptHtml: string
  starter: string
  expectedHtml: string
}

export function PhysicsCodeExercise({ exercise }: { exercise: CodeProp }) {
  const { state, error, act } = usePhysicsState()
  const [revealed, setRevealed] = useState(false)
  const [matches, setMatches] = useState(false)
  const [saved, setSaved] = useState(false)
  const draft = useDraft<string>({
    kind: 'physics-code',
    itemId: exercise.id,
    initial: exercise.starter,
  })
  const attempts = (state?.practiceSessions ?? []).filter(
    (a) => a.question_id === exercise.id,
  )

  const save = async () => {
    const ok = await act({
      type: 'savePractice',
      questionId: exercise.id,
      rating: matches ? 5 : 1,
      durationSec: 0,
    })
    if (ok) setSaved(true)
  }

  return (
    <div>
      <SyncNotice error={error} />
      <div
        className="physics-practice-prompt"
        dangerouslySetInnerHTML={{ __html: exercise.promptHtml }}
      />
      <p className="physics-meta">
        Run this in your own Python environment; compare your output
        with the expected output below. Nothing is executed or sent
        to a judging service.
      </p>
      <label className="sf-field" htmlFor="physics-code">
        Your code
      </label>
      <textarea
        id="physics-code"
        className="sf-textarea physics-code"
        rows={16}
        spellCheck={false}
        value={draft.value}
        onChange={(e) => draft.setValue(e.target.value)}
      />
      <p className="physics-meta" role="status">
        {draftStatusLabel(draft.status)}
      </p>
      {!revealed ? (
        <p className="sf-controls">
          <button
            type="button"
            className="sf-pill sf-pill-primary"
            onClick={() => setRevealed(true)}
          >
            Reveal expected output
          </button>
        </p>
      ) : (
        <>
          <h3>Expected output</h3>
          <div
            className="sf-model"
            dangerouslySetInnerHTML={{ __html: exercise.expectedHtml }}
          />
          <label className="sf-option-row">
            <input
              type="checkbox"
              checked={matches}
              onChange={(e) => setMatches(e.target.checked)}
            />{' '}
            My output matches (within the stated tolerance)
          </label>
          <p className="sf-controls">
            <button
              type="button"
              className="sf-pill sf-pill-primary"
              onClick={() => void save()}
            >
              Save self-check
            </button>
          </p>
          {saved ? (
            <p className="physics-meta" role="status">
              Self-check saved.
            </p>
          ) : null}
        </>
      )}
      {attempts.length > 0 ? (
        <p className="physics-meta" role="status">
          {attempts.length} self-check{attempts.length === 1 ? '' : 's'}{' '}
          saved; latest rating {attempts[attempts.length - 1].rating}/5.
        </p>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Practice list status badges                                         */
/* ------------------------------------------------------------------ */

export function PracticeStatus({
  practiceIds,
  codeId,
}: {
  practiceIds: string[]
  codeId: string | null
}) {
  const { state } = usePhysicsState()
  const attempted = new Set(
    (state?.rubricAttempts ?? []).map((a) => a.prompt_id),
  )
  const done = practiceIds.filter((id) => attempted.has(id)).length
  const codeDone = codeId
    ? (state?.practiceSessions ?? []).some((a) => a.question_id === codeId)
    : false
  if (!state) return null
  return (
    <p className="physics-meta" role="status">
      {done} of {practiceIds.length} practice items attempted
      {codeId ? ` · code exercise ${codeDone ? 'attempted' : 'not attempted'}` : ''}
    </p>
  )
}
