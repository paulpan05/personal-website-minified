import Link from 'next/link'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  PHYSICS_SECTIONS,
  formatHours,
  physicsNeighbours,
} from '@/lib/physics/registry'
import type { PhysicsSectionSummary, PhysicsUnit } from '@/lib/physics/types'
import {
  physicsCardId,
  physicsCodeId,
  physicsPracticeId,
  physicsQuizId,
  physicsRubricCriteria,
  physicsSectionHref,
  physicsUnitHref,
} from '@/lib/physics/types'
import { PHYSICS_CONSTANTS, formatConstantUncertainty, formatConstantValue } from '@/lib/physics/constants'
import { PHYSICS_SOURCES } from '@/lib/physics/sources'
import { PhysicsDiagramFigure } from './Diagram'
import { CitationLine, Equation, RichText, citationLabels, richHtml } from './Rich'
import {
  PhysicsCards,
  PhysicsCodeExercise,
  PhysicsPracticeDetail,
  PhysicsQuiz,
  PracticeStatus,
  UnitProgress,
} from './PhysicsClient'
import { PhysicsLecture } from './PhysicsLecture'

/**
 * Server-rendered Physics pages. Content (with KaTeX HTML) is
 * rendered here; client islands receive only their slice.
 */

function Breadcrumb({
  section,
  unit,
  tail,
}: {
  section: PhysicsSectionSummary
  unit?: PhysicsUnit
  tail?: string
}) {
  return (
    <nav className="physics-breadcrumb" aria-label="Breadcrumb">
      <Link href={physicsSectionHref(section.id)}>
        {section.index}. {section.title}
      </Link>
      {unit ? (
        <>
          {' / '}
          {tail ? (
            <Link href={physicsUnitHref(section.id, unit.id)}>
              {unit.title}
            </Link>
          ) : (
            <span aria-current="page">{unit.title}</span>
          )}
        </>
      ) : null}
      {tail ? (
        <>
          {' / '}
          <span aria-current="page">{tail}</span>
        </>
      ) : null}
    </nav>
  )
}

export function PhysicsSectionPage({
  section,
  homeHref,
}: {
  section: PhysicsSectionSummary
  homeHref: string
}) {
  const accelerated = section.units.filter((u) => u.accelerated)
  const minutes = section.units.reduce((n, u) => n + u.estMinutes, 0)
  const prev = PHYSICS_SECTIONS[section.index - 2]
  const next = PHYSICS_SECTIONS[section.index]
  return (
    <main className="physics-page">
      <header className="physics-header">
        <p className="physics-eyebrow">
          <Link href={homeHref}>Physics</Link> · Section {section.index} of{' '}
          {PHYSICS_SECTIONS.length}
        </p>
        <h1>
          {section.index}. {section.title}
        </h1>
        <p className="physics-meta" role="status">
          {section.units.length} units ({accelerated.length} in the
          Accelerated plan) · about {formatHours(minutes)} ·{' '}
          {section.units.reduce((n, u) => n + u.cards, 0)}{' '}
          flashcards ·{' '}
          {section.units.reduce((n, u) => n + u.quiz, 0)} quiz
          questions ·{' '}
          {section.units.reduce((n, u) => n + u.practice, 0)}{' '}
          practice items
        </p>
      </header>
      <LocalMergePrompt />
      <ol className="physics-unit-cards">
        {section.units.map((unit) => (
          <li key={unit.id} className="physics-unit-card">
            <h2>
              <Link href={physicsUnitHref(section.id, unit.id)}>
                {unit.n}. {unit.title}
              </Link>
              {unit.accelerated ? (
                <span className="physics-badge">Accelerated</span>
              ) : null}
            </h2>
            <RichText text={unit.entry} className="physics-unit-entry" />
            <p className="physics-meta">
              About {unit.estMinutes} min · {unit.cards} cards ·{' '}
              {unit.quiz} quiz · {unit.practice} practice
              {unit.hasCode ? ' · code exercise' : ''}
              {unit.hasDiagram ? ' · diagram' : ''}
            </p>
          </li>
        ))}
      </ol>
      <nav className="physics-prev-next" aria-label="Sections">
        {prev ? (
          <Link className="sf-pill" href={physicsSectionHref(prev.id)}>
            ← {prev.index}. {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="sf-pill" href={physicsSectionHref(next.id)}>
            {next.index}. {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}

export function PhysicsUnitPage({
  section,
  unit,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
}) {
  const { prev, next } = physicsNeighbours(unit)
  const base = physicsUnitHref(section.id, unit.id)
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} />
      <header className="physics-header">
        <p className="physics-eyebrow">
          {section.index}. {section.title} · Unit {unit.n} of{' '}
          {section.units.length}
          {unit.accelerated ? ' · Accelerated plan' : ''}
        </p>
        <h1>{unit.title}</h1>
        <p className="physics-meta">
          About {unit.estMinutes} min · {unit.cards.length} flashcards
          · {unit.quiz.length} quiz questions · {unit.practice.length}{' '}
          practice items
          {unit.codeExercise ? ' · code exercise' : ''}
        </p>
        <UnitProgress unitId={unit.id} />
      </header>
      <LocalMergePrompt />

      <section aria-label="In plain English">
        <h2>In plain English</h2>
        <RichText text={unit.entry} className="physics-prose" />
      </section>

      <PhysicsLecture
        sectionId={section.id}
        unitId={unit.id}
        title={unit.title}
      />

      <section aria-label="Study">
        <h2>Study</h2>
        {unit.study.map((block, i) => (
          <div key={i} className="physics-study-block">
            <h3>{block.heading}</h3>
            <RichText text={block.body} className="physics-prose" />
            {block.equations.map((tex, j) => (
              <Equation key={j} tex={tex} />
            ))}
          </div>
        ))}
      </section>

      <PhysicsDiagramFigure diagram={unit.diagram} />

      <section className="physics-regime" aria-label="Where this holds">
        <h2>Where this holds</h2>
        <RichText text={unit.regime} className="physics-prose" />
      </section>

      <section aria-label="Worked example">
        <h2>Worked example</h2>
        <RichText
          text={unit.workedExample.prompt}
          className="physics-prose"
        />
        <RichText
          text={unit.workedExample.solution}
          className="physics-prose"
        />
        <p className="physics-answer-line">
          <strong>Answer:</strong>{' '}
          <span
            dangerouslySetInnerHTML={{
              __html: richHtml(unit.workedExample.answer),
            }}
          />
        </p>
      </section>

      <section aria-label="Common errors">
        <h2>Common errors</h2>
        <ul className="physics-errors">
          {unit.commonErrors.map((error, i) => (
            <RichText key={i} as="li" text={error} />
          ))}
        </ul>
      </section>

      <section aria-label="Check yourself">
        <h2>Check yourself</h2>
        <p className="sf-controls">
          <Link className="sf-pill" href={`${base}/cards`}>
            Flashcards ({unit.cards.length})
          </Link>
          <Link className="sf-pill" href={`${base}/quiz`}>
            Quiz ({unit.quiz.length})
          </Link>
          <Link className="sf-pill" href={`${base}/practice`}>
            Practice ({unit.practice.length}
            {unit.codeExercise ? ' + code exercise' : ''})
          </Link>
        </p>
        <PracticeStatus
          practiceIds={unit.practice.map((_, i) =>
            physicsPracticeId(unit.id, i),
          )}
          codeId={unit.codeExercise ? physicsCodeId(unit.id) : null}
        />
      </section>

      <section aria-label="Sources">
        <h2>Sources</h2>
        <CitationLine refs={unit.sources} />
      </section>

      <nav className="physics-prev-next" aria-label="Units">
        {prev ? (
          <Link
            className="sf-pill"
            href={physicsUnitHref(prev.sectionId, prev.id)}
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            className="sf-pill"
            href={physicsUnitHref(next.sectionId, next.id)}
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}

export function PhysicsCardsPage({
  section,
  unit,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
}) {
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} tail="Flashcards" />
      <header className="physics-header">
        <h1>Flashcards — {unit.title}</h1>
        <p className="physics-meta">
          {unit.cards.length} cards, spaced repetition. Try to recall
          each answer before revealing it, then grade your recall to
          schedule the next review. Grades save signed out in this
          browser and sync when signed in.
        </p>
      </header>
      <PhysicsCards
        unitHref={physicsUnitHref(section.id, unit.id)}
        cards={unit.cards.map((card, i) => ({
          id: physicsCardId(unit.id, i),
          questionHtml: richHtml(card.q),
          answerHtml: richHtml(card.a),
          citations: citationLabels(card.sourceRefs),
        }))}
      />
    </main>
  )
}

export function PhysicsQuizPage({
  section,
  unit,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
}) {
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} tail="Quiz" />
      <header className="physics-header">
        <h1>Quiz — {unit.title}</h1>
        <p className="physics-meta">
          {unit.quiz.length} questions with worked explanations.
          Question and option order are shuffled per attempt.
        </p>
      </header>
      <PhysicsQuiz
        unitId={unit.id}
        unitHref={physicsUnitHref(section.id, unit.id)}
        items={unit.quiz.map((item, i) => ({
          id: physicsQuizId(unit.id, i),
          questionHtml: richHtml(item.q),
          optionsHtml: item.options.map((option) => richHtml(option)),
          answerIndex: item.answerIndex,
          explanationHtml: richHtml(item.explanation),
          citations: citationLabels(item.sourceRefs),
        }))}
      />
    </main>
  )
}

export function PhysicsPracticePage({
  section,
  unit,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
}) {
  const base = physicsUnitHref(section.id, unit.id)
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} tail="Practice" />
      <header className="physics-header">
        <h1>Practice — {unit.title}</h1>
        <p className="physics-meta">
          {unit.practice.length} items, self-judged against a rubric
          with a model solution
          {unit.codeExercise ? ', plus a code exercise' : ''}.
        </p>
      </header>
      <PracticeStatus
        practiceIds={unit.practice.map((_, i) =>
          physicsPracticeId(unit.id, i),
        )}
        codeId={unit.codeExercise ? physicsCodeId(unit.id) : null}
      />
      <ol className="physics-practice-list">
        {unit.practice.map((item, i) => (
          <li key={i} className="physics-practice-card">
            <h2>
              <Link
                href={`${base}/practice/${physicsPracticeId(unit.id, i)}`}
              >
                {item.title}
              </Link>
              <span className="physics-badge">{item.kind}</span>
            </h2>
            <RichText text={item.prompt} className="physics-prose" />
          </li>
        ))}
        {unit.codeExercise ? (
          <li className="physics-practice-card">
            <h2>
              <Link href={`${base}/practice/${physicsCodeId(unit.id)}`}>
                {unit.codeExercise.title}
              </Link>
              <span className="physics-badge">code</span>
            </h2>
            <RichText
              text={unit.codeExercise.prompt}
              className="physics-prose"
            />
          </li>
        ) : null}
      </ol>
    </main>
  )
}

export function PhysicsPracticeItemPage({
  section,
  unit,
  itemIndex,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
  itemIndex: number
}) {
  const item = unit.practice[itemIndex]
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} tail="Practice" />
      <header className="physics-header">
        <h1>{item.title}</h1>
      </header>
      <PhysicsPracticeDetail
        item={{
          id: physicsPracticeId(unit.id, itemIndex),
          kind: item.kind,
          title: item.title,
          promptHtml: richHtml(item.prompt),
          solutionHtml: richHtml(item.solution),
          criteria: physicsRubricCriteria(item.rubric).map(
            (label, i) => ({
              id: `c${i + 1}`,
              label,
              labelHtml: richHtml(label),
            }),
          ),
          citations: citationLabels(item.sourceRefs),
          codeHtml: item.code
            ? `<pre class="physics-code-block"><code>${item.code
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')}</code></pre>`
            : null,
        }}
      />
    </main>
  )
}

export function PhysicsCodePage({
  section,
  unit,
}: {
  section: PhysicsSectionSummary
  unit: PhysicsUnit
}) {
  const exercise = unit.codeExercise
  if (!exercise) return null
  return (
    <main className="physics-page">
      <Breadcrumb section={section} unit={unit} tail="Code exercise" />
      <header className="physics-header">
        <h1>{exercise.title}</h1>
      </header>
      <PhysicsCodeExercise
        exercise={{
          id: physicsCodeId(unit.id),
          title: exercise.title,
          promptHtml: richHtml(exercise.prompt),
          starter: exercise.starter,
          expectedHtml: richHtml(exercise.expected),
        }}
      />
    </main>
  )
}

export function PhysicsConstantsPage() {
  return (
    <main className="physics-page">
      <header className="physics-header">
        <p className="physics-eyebrow">Physics reference</p>
        <h1>Physical constants</h1>
        <p className="physics-intro">
          {PHYSICS_CONSTANTS.length} constants from one registry: SI
          defining constants are exact (their decimal displays may be
          rounded); measured values follow CODATA 2022 with their
          uncertainties. Units use these values throughout.
        </p>
      </header>
      <div className="physics-table-wrap">
        <table className="physics-table">
          <thead>
            <tr>
              <th scope="col">Symbol</th>
              <th scope="col">Name</th>
              <th scope="col">Value</th>
              <th scope="col">Unit</th>
              <th scope="col">Uncertainty</th>
              <th scope="col">Source</th>
            </tr>
          </thead>
          <tbody>
            {PHYSICS_CONSTANTS.map((entry) => (
              <tr key={entry.key} id={entry.key}>
                <td>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: richHtml(`$${entry.symbol}$`),
                    }}
                  />
                </td>
                <td>{entry.name}</td>
                <td className="physics-numeric">
                  {formatConstantValue(entry)}
                </td>
                <td>{entry.unit}</td>
                <td>{formatConstantUncertainty(entry)}</td>
                <td>{entry.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export function PhysicsSourcesPage() {
  return (
    <main className="physics-page">
      <header className="physics-header">
        <p className="physics-eyebrow">Physics reference</p>
        <h1>Sources</h1>
        <p className="physics-intro">
          {PHYSICS_SOURCES.length} vetted sources. Every flashcard,
          quiz question, and practice item cites one of these with a
          chapter or section locator; commercial textbooks are cited,
          never reproduced.
        </p>
      </header>
      <ul className="physics-source-list">
        {PHYSICS_SOURCES.map((source) => (
          <li key={source.id} id={source.id} className="physics-source">
            <h2>{source.title}</h2>
            <p className="physics-meta">
              {source.authors.join(', ')}
              {source.edition ? ` · ${source.edition}${/edition$/i.test(source.edition) ? '' : ' edition'}` : ''}
              {source.year ? ` · ${source.year}` : ''} · {source.kind} ·{' '}
              {source.licence}
            </p>
          </li>
        ))}
      </ul>
    </main>
  )
}
