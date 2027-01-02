'use client'

import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'
import { SyncNotice, usePhysicsState } from './usePhysicsState'
import { gradeCardSm2 } from '@/lib/study/polish-logic'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import type { SectionState } from '@/components/Study/StudySection'
import type { PhysicsPlan } from '@/lib/physics/types'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'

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
  const now = Date.now()
  const dueCards = (state?.cards ?? []).filter(
    (c) => Date.parse(c.due_at) <= now,
  ).length

  const choosePlan = (next: PhysicsPlan) => {
    setPlan(next)
    void act({ type: 'setSetting', key: 'physics.plan', value: next })
  }

  return (
    <div className="physics-hub-client">
      <SyncNotice error={error} />
      <div className="physics-plan-toggle" role="group" aria-label="Study plan">
        <button
          type="button"
          className={effectivePlan === 'normal' ? 'active' : ''}
          aria-pressed={effectivePlan === 'normal'}
          onClick={() => choosePlan('normal')}
        >
          Normal plan
        </button>
        <button
          type="button"
          className={effectivePlan === 'accelerated' ? 'active' : ''}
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
        <p>
          <Link
            className="physics-continue"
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
      <p className="physics-meta">
        <Link href={homeHref}>Physics home</Link> ·{' '}
        <Link href="/physics/constants">Constants</Link> ·{' '}
        <Link href="/physics/sources">Sources</Link>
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
    <div className="physics-unit-progress">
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
          className={status === value ? 'active' : ''}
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

const GRADES: { quality: number; label: string }[] = [
  { quality: 0, label: 'Again' },
  { quality: 3, label: 'Hard' },
  { quality: 4, label: 'Good' },
  { quality: 5, label: 'Easy' },
]

export function PhysicsCards({ cards }: { cards: CardProp[] }) {
  const { state, error, act } = usePhysicsState()
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [graded, setGraded] = useState(0)

  const queue = useMemo(() => {
    const now = Date.now()
    const rows = new Map((state?.cards ?? []).map((r) => [r.card_id, r]))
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
  }, [cards, state === null])

  if (queue.length === 0) return <p>No flashcards in this unit.</p>
  if (index >= queue.length) {
    return (
      <div>
        <SyncNotice error={error} />
        <p role="status">
          Deck finished: {graded} card{graded === 1 ? '' : 's'} graded.
          Come back when cards are due.
        </p>
        <button
          type="button"
          onClick={() => {
            setIndex(0)
            setGraded(0)
            setRevealed(false)
          }}
        >
          Review again
        </button>
      </div>
    )
  }
  const card = queue[index]
  const grade = (quality: number) => {
    const row = state?.cards.find((r) => r.card_id === card.id)
    const schedule = gradeCardSm2(row, quality, Date.now())
    void act({
      type: 'gradeCard',
      cardId: card.id,
      ease: schedule.ease,
      intervalDays: schedule.intervalDays,
      repetitions: schedule.repetitions,
      dueAt: schedule.dueAt,
    })
    setGraded((n) => n + 1)
    setRevealed(false)
    setIndex((i) => i + 1)
  }
  return (
    <div className="physics-cards">
      <SyncNotice error={error} />
      <p className="physics-meta" role="status">
        Card {index + 1} of {queue.length}
      </p>
      <div
        className="physics-card-question"
        dangerouslySetInnerHTML={{ __html: card.questionHtml }}
      />
      {revealed ? (
        <>
          <div
            className="physics-card-answer"
            dangerouslySetInnerHTML={{ __html: card.answerHtml }}
          />
          {card.citations.length > 0 ? (
            <p className="physics-citations">
              Sources: {card.citations.join('; ')}
            </p>
          ) : null}
          <div className="physics-grade-row" role="group" aria-label="Grade">
            {GRADES.map(({ quality, label }) => (
              <button key={quality} type="button" onClick={() => grade(quality)}>
                {label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <button type="button" onClick={() => setRevealed(true)}>
          Reveal answer
        </button>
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

/** Deterministic per-attempt option shuffle (seeded by item id +
 * attempt number) so the correct position is not learnable. */
function shuffledOrder(length: number, seedText: string): number[] {
  let seed = 0
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0
  }
  const order = Array.from({ length }, (_, i) => i)
  for (let i = length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0
    const j = seed % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function PhysicsQuiz({
  unitId,
  items,
}: {
  unitId: string
  items: QuizProp[]
}) {
  const { error, act } = usePhysicsState()
  const [attempt, setAttempt] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)
  const recordedRef = useRef(false)

  const orders = useMemo(
    () =>
      items.map((item) =>
        shuffledOrder(item.optionsHtml.length, `${item.id}:${attempt}`),
      ),
    [items, attempt],
  )
  const answered = Object.keys(answers).length
  const score = items.filter((item) => answers[item.id] === item.answerIndex)
    .length

  const finish = () => {
    setFinished(true)
    if (!recordedRef.current) {
      recordedRef.current = true
      void act({
        type: 'recordQuiz',
        scope: unitId,
        score,
        total: items.length,
      })
    }
  }

  return (
    <div className="physics-quiz">
      <SyncNotice error={error} />
      <p className="physics-meta" role="status">
        {answered} of {items.length} answered
        {finished ? ` · Score ${score}/${items.length}` : ''}
      </p>
      <ol className="physics-quiz-list">
        {items.map((item, itemIdx) => {
          const chosen = answers[item.id]
          const order = orders[itemIdx]
          return (
            <li key={item.id} className="physics-quiz-item">
              <div
                className="physics-quiz-question"
                dangerouslySetInnerHTML={{ __html: item.questionHtml }}
              />
              <div
                className="physics-quiz-options"
                role="group"
                aria-label={`Options for question ${itemIdx + 1}`}
              >
                {order.map((optionIdx) => {
                  const isChosen = chosen === optionIdx
                  const isAnswer = item.answerIndex === optionIdx
                  const cls = [
                    isChosen ? 'chosen' : '',
                    chosen !== undefined && isAnswer ? 'correct' : '',
                    isChosen && !isAnswer ? 'wrong' : '',
                  ]
                    .join(' ')
                    .trim()
                  return (
                    <button
                      key={optionIdx}
                      type="button"
                      className={cls}
                      aria-pressed={isChosen}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: optionIdx }))
                      }
                      dangerouslySetInnerHTML={{
                        __html: item.optionsHtml[optionIdx],
                      }}
                    />
                  )
                })}
              </div>
              {chosen !== undefined ? (
                <div className="physics-quiz-feedback" role="status">
                  <p>
                    {chosen === item.answerIndex
                      ? 'Correct.'
                      : 'Not quite — the highlighted option is correct.'}
                  </p>
                  <div
                    dangerouslySetInnerHTML={{ __html: item.explanationHtml }}
                  />
                  {item.citations.length > 0 ? (
                    <p className="physics-citations">
                      Sources: {item.citations.join('; ')}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>
      {!finished ? (
        <button
          type="button"
          disabled={answered < items.length}
          onClick={finish}
        >
          Finish and record score
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setAttempt((a) => a + 1)
            setAnswers({})
            setFinished(false)
            recordedRef.current = false
          }}
        >
          Retake quiz
        </button>
      )}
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
  criteria: { id: string; labelHtml: string }[]
  citations: string[]
  codeHtml: string | null
}

export function PhysicsPracticeDetail({ item }: { item: PracticeProp }) {
  const { state, error, act } = usePhysicsState()
  const [revealed, setRevealed] = useState(false)
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState(false)
  const startedRef = useRef(Date.now())
  const draft = useDraft<string>({
    kind: 'physics-rubric',
    itemId: item.id,
    initial: '',
  })
  const attempts = (state?.rubricAttempts ?? []).filter(
    (a) => a.prompt_id === item.id,
  )
  const checkedIds = item.criteria
    .filter((c) => checked[c.id])
    .map((c) => c.id)

  const save = async () => {
    const ok = await act({
      type: 'saveRubricAttempt',
      promptId: item.id,
      checkedCriteria: checkedIds,
      answers: { answer: draft.value },
      durationSec: Math.round((Date.now() - startedRef.current) / 1000),
      // Local mode cannot recompute; signed-in server recomputes
      // from the rubric registry and ignores these.
      score: checkedIds.length,
      totalPoints: item.criteria.length,
    })
    if (ok) setSaved(true)
  }

  return (
    <div className="physics-practice-detail">
      <SyncNotice error={error} />
      <p className="physics-meta">
        {item.kind} · self-judged against the rubric below
      </p>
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
      <label className="physics-answer-label" htmlFor="physics-answer">
        Your answer
      </label>
      <textarea
        id="physics-answer"
        className="physics-answer"
        rows={10}
        value={draft.value}
        onChange={(e) => draft.setValue(e.target.value)}
        placeholder="Work the problem here before revealing the solution…"
      />
      <p className="physics-meta" role="status">
        {draftStatusLabel(draft.status)}
      </p>
      {!revealed ? (
        <button type="button" onClick={() => setRevealed(true)}>
          Reveal solution and rubric
        </button>
      ) : (
        <>
          <h3>Model solution</h3>
          <div
            className="physics-practice-solution"
            dangerouslySetInnerHTML={{ __html: item.solutionHtml }}
          />
          {item.citations.length > 0 ? (
            <p className="physics-citations">
              Sources: {item.citations.join('; ')}
            </p>
          ) : null}
          <h3>Rubric — check what your answer achieved</h3>
          <ul className="physics-rubric">
            {item.criteria.map((criterion) => (
              <li key={criterion.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[criterion.id])}
                    onChange={(e) =>
                      setChecked((prev) => ({
                        ...prev,
                        [criterion.id]: e.target.checked,
                      }))
                    }
                  />{' '}
                  <span
                    dangerouslySetInnerHTML={{ __html: criterion.labelHtml }}
                  />
                </label>
              </li>
            ))}
          </ul>
          <p role="status">
            Score: {checkedIds.length} of {item.criteria.length} criteria
          </p>
          <button type="button" onClick={() => void save()}>
            Save attempt
          </button>
          {saved ? (
            <p className="physics-meta" role="status">
              Attempt saved.
            </p>
          ) : null}
        </>
      )}
      {attempts.length > 0 ? (
        <>
          <h3>Past attempts</h3>
          <ul className="physics-attempts">
            {attempts.map((attempt, i) => (
              <li key={i}>
                {new Date(attempt.created_at).toLocaleString()} —{' '}
                {attempt.score}/{attempt.total_points}
              </li>
            ))}
          </ul>
        </>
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
    <div className="physics-code-exercise">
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
      <label className="physics-answer-label" htmlFor="physics-code">
        Your code
      </label>
      <textarea
        id="physics-code"
        className="physics-code"
        rows={16}
        spellCheck={false}
        value={draft.value}
        onChange={(e) => draft.setValue(e.target.value)}
      />
      <p className="physics-meta" role="status">
        {draftStatusLabel(draft.status)}
      </p>
      {!revealed ? (
        <button type="button" onClick={() => setRevealed(true)}>
          Reveal expected output
        </button>
      ) : (
        <>
          <h3>Expected output</h3>
          <div
            className="physics-code-expected"
            dangerouslySetInnerHTML={{ __html: exercise.expectedHtml }}
          />
          <label className="physics-self-check">
            <input
              type="checkbox"
              checked={matches}
              onChange={(e) => setMatches(e.target.checked)}
            />{' '}
            My output matches (within the stated tolerance)
          </label>
          <button type="button" onClick={() => void save()}>
            Save self-check
          </button>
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
