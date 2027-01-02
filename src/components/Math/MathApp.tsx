import 'katex/dist/katex.min.css'
import Link from 'next/link'
import {
  MATH_GLOBAL_PATHS,
  MATH_SECTIONS,
  findMathUnitAnywhere,
  mathCounts,
  mathPathPrerequisiteSections,
  mathPathSections,
  nextMathUnit,
} from '@/lib/math/registry'
import {
  firstSentence,
  plainMathText,
  renderMathText,
  renderRichText,
} from '@/lib/math/render-math'
import type { MathSection, MathSectionSummary, MathSourceRef, MathUnit } from '@/lib/math/types'
import { MathDiagram } from './MathDiagram'
import {
  MathCards,
  MathPractice,
  MathProgressSummary,
  MathQuiz,
  MathUnitShell,
  MathUnitStatus,
} from './MathInteractive'
import { MathLecture } from './MathLecture'

/**
 * Math hub/section/unit pages (server-rendered; KaTeX HTML is
 * produced here and handed to client islands for cards/quiz/
 * practice). `basePath` is '' on math hosts and '/math' on
 * dev/preview hosts, so every link stays host-correct. Counts
 * derive from the registry, never hardcoded.
 */

function MathText({
  text,
  as: Tag = 'p',
  className,
}: {
  text: string
  as?: 'p' | 'span' | 'li' | 'h1' | 'h2' | 'h3'
  className?: string
}) {
  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: renderMathText(text) }}
    />
  )
}

/** Inline KaTeX text for use inside links/headings/meta lines. */
function MathInline({ text }: { text: string }) {
  return (
    <span dangerouslySetInnerHTML={{ __html: renderMathText(text) }} />
  )
}

/**
 * Reader-facing form of a unit's code note: the internal
 * "Code note:" / "n/a:" / "Python exercise:" prefixes become a
 * plain label, and the note itself typesets like other text.
 */
export function codeNoteDisplay(codeNote: string): {
  label: string
  text: string
} {
  const trimmed = codeNote.trim()
  if (/^n\/a:\s*/i.test(trimmed)) {
    return {
      label: 'No code exercise',
      text: trimmed.replace(/^n\/a:\s*/i, ''),
    }
  }
  if (/^python exercise[^:]*:\s*/i.test(trimmed)) {
    return {
      label: 'Code exercise',
      text: trimmed.replace(/^python exercise[^:]*:\s*/i, ''),
    }
  }
  return { label: 'Code exercise', text: trimmed }
}

export function mathSourceLabel(
  section: MathSection,
  refs: MathSourceRef[] | undefined,
): string {
  if (!refs || refs.length === 0) return ''
  return refs
    .map((ref) => {
      if (ref.synthesis) return `Original synthesis — ${ref.synthesis}`
      const source = section.sources.find((s) => s.id === ref.source)
      return source
        ? `${source.title} (${source.author}), ${ref.locator}`
        : `${ref.source}, ${ref.locator}`
    })
    .join(' · ')
}

function hours(minutes: number): string {
  return `${Math.round(minutes / 60)} hours`
}

export function MathHub({ basePath }: { basePath: string }) {
  const counts = mathCounts()
  const allUnitIds = MATH_SECTIONS.flatMap((s) => s.units.map((u) => u.id))
  return (
    <main className="math-page">
      <header className="math-header">
        <p className="math-eyebrow">Math</p>
        <h1>Mathematics, built to be studied</h1>
        <p>
          {counts.sections} sections and {counts.units} units from proof
          foundations through calculus, linear algebra, discrete
          mathematics, and probability — plain-English entry, precise
          definitions and theorems with proofs, worked examples and
          counterexamples, diagrams computed from data, flashcards, quiz,
          and self-judged practice, all from vetted textbooks with
          citations. Everything is open signed out; an account only saves
          and syncs progress.
        </p>
        <p className="math-meta">
          Normal plan: {counts.normalWeeks} weeks · {hours(counts.normalMinutes)}{' '}
          of unit time · Accelerated plan: {counts.acceleratedWeeks} weeks ·{' '}
          {counts.acceleratedUnits} core units · {hours(counts.acceleratedMinutes)}{' '}
          · {counts.cards} flashcards · {counts.quiz} quiz questions ·{' '}
          {counts.practice} practice problems
        </p>
        <MathProgressSummary unitIds={allUnitIds} />
      </header>

      <section aria-labelledby="math-paths">
        <h2 id="math-paths">Paths</h2>
        <div className="math-grid">
          {MATH_GLOBAL_PATHS.map((path) => {
            const sections = mathPathSections(path)
            const pathCounts = mathCounts(sections)
            const prerequisiteSections = mathPathPrerequisiteSections(path)
            return (
              <article key={path.id} className="math-card">
                <MathText text={path.label} as="h3" />
                <MathText text={path.blurb} />
                <p className="math-meta">
                  {sections.length} section{sections.length === 1 ? '' : 's'} ·{' '}
                  {pathCounts.units} units ·{' '}
                  {pathCounts.normalWeeks} weeks normal /{' '}
                  {pathCounts.acceleratedWeeks} accelerated
                </p>
                <ol className="math-path-list">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <Link href={`${basePath}/${section.id}`}>
                        <MathInline text={section.title} />
                      </Link>
                    </li>
                  ))}
                </ol>
                {prerequisiteSections.length ? (
                  <p className="math-meta">
                    Draws on earlier units in{' '}
                    {prerequisiteSections.map((section, i) => (
                      <span key={section.id}>
                        {i > 0 ? ', ' : ''}
                        <Link href={`${basePath}/${section.id}`}>
                          <MathInline text={section.title} />
                        </Link>
                      </span>
                    ))}
                    {' '}— work those first if they are new.
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="math-sections">
        <h2 id="math-sections">Sections</h2>
        <div className="math-grid">
          {MATH_SECTIONS.map((section) => {
            const sectionCounts = mathCounts([section])
            return (
              <article key={section.id} className="math-card">
                <p className="math-eyebrow">Section {section.number}</p>
                <h3>
                  <Link href={`${basePath}/${section.id}`}>
                    <MathInline text={section.title} />
                  </Link>
                </h3>
                <MathText text={section.tagline} />
                <p className="math-meta">
                  {sectionCounts.units} units ({sectionCounts.acceleratedUnits}{' '}
                  accelerated) · {section.normalWeeks} weeks normal /{' '}
                  {section.acceleratedWeeks} accelerated
                </p>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export function MathSectionPage({
  section,
  basePath,
}: {
  section: MathSectionSummary
  basePath: string
}) {
  const counts = mathCounts([section])
  return (
    <main className="math-page">
      <p className="math-back">
        <Link href={basePath || '/'}>← Math hub</Link>
      </p>
      <header className="math-header">
        <p className="math-eyebrow">Section {section.number}</p>
        <MathText text={section.title} as="h1" />
        <MathText text={section.overview} />
        <p className="math-meta">
          Normal plan: {section.normalWeeks} weeks, all {counts.units} units ·{' '}
          Accelerated plan: {section.acceleratedWeeks} weeks,{' '}
          {counts.acceleratedUnits} core units (marked below)
        </p>
        <MathProgressSummary unitIds={section.units.map((u) => u.id)} />
      </header>
      <ol className="math-unit-list">
        {section.units.map((unit, i) => (
          <li key={unit.id} className="math-card">
            <p className="math-eyebrow">
              Unit {i + 1} · {unit.minutes} min
              {unit.accelerated ? ' · Accelerated core' : ''}
            </p>
            <h2>
              <Link href={`${basePath}/${section.id}/${unit.id}`}>
                <MathInline text={unit.title} />
              </Link>
            </h2>
            <MathText text={firstSentence(unit.entry)} />
            <p className="math-meta">
              {unit.cards} cards · {unit.quiz} quiz ·{' '}
              {unit.practice} practice
              {unit.prereqs.length ? (
                <>
                  {' '}· after{' '}
                  {unit.prereqs.map((id, i) => (
                    <span key={id}>
                      {i > 0 ? ', ' : ''}
                      <MathInline
                        text={findMathUnitAnywhere(id)?.unit.title ?? id}
                      />
                    </span>
                  ))}
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ol>
      <section aria-labelledby="math-section-sources">
        <h2 id="math-section-sources">Sources</h2>
        <ul className="math-sources">
          {section.sources.map((source) => (
            <li key={source.id}>
              <cite>
                <MathInline text={source.title} />
              </cite>{' '}
              — <MathInline text={source.author} /> (
              <MathInline text={source.publisher} />)
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

function BlockView({
  section,
  block,
}: {
  section: MathSection
  block: MathUnit['blocks'][number]
}) {
  switch (block.type) {
    case 'heading':
      return <MathText text={block.text} as="h3" className="math-block-heading" />
    case 'para':
      return (
        <div>
          <MathText text={block.text} />
          {block.sourceRefs?.length ? (
            <MathText
              text={mathSourceLabel(section, block.sourceRefs)}
              className="math-meta"
            />
          ) : null}
        </div>
      )
    case 'definition':
    case 'theorem':
    case 'example':
    case 'counterexample':
    case 'warning':
      return (
        <section className={`math-block math-block-${block.type}`}>
          <p className="math-eyebrow">
            {block.type} ·{' '}
            <span className="math-block-title">
              <MathInline text={block.title} />
            </span>
          </p>
          <MathText text={block.text} />
          {block.type === 'theorem' && block.proof ? (
            <details className="math-proof">
              <summary>Proof</summary>
              <MathText text={block.proof} />
            </details>
          ) : null}
          {block.sourceRefs?.length ? (
            <MathText
              text={mathSourceLabel(section, block.sourceRefs)}
              className="math-meta"
            />
          ) : null}
        </section>
      )
    case 'list':
      return (
        <ul>
          {block.items.map((item, i) => (
            <MathText key={i} text={item} as="li" />
          ))}
        </ul>
      )
    case 'diagram':
      return <MathDiagram block={block} />
    case 'code':
      return (
        <figure className="math-code">
          <pre>
            <code>{block.code}</code>
          </pre>
          <figcaption>
            <span className="math-eyebrow">{block.language}</span>{' '}
            <MathText text={block.caption} as="span" />
          </figcaption>
        </figure>
      )
  }
}

export function MathUnitPage({
  section,
  unit,
  basePath,
}: {
  section: MathSection
  unit: MathUnit
  basePath: string
}) {
  const next = nextMathUnit(section.id, unit.id)
  return (
    <main className="math-page">
      <p className="math-back">
        <Link href={`${basePath}/${section.id}`}>
          ← <MathInline text={section.title} />
        </Link>
      </p>
      <header className="math-header">
        <p className="math-eyebrow">
          <MathInline text={section.title} /> · {unit.minutes} min
          {unit.accelerated ? ' · Accelerated core' : ''}
        </p>
        <MathText text={unit.title} as="h1" />
        <MathText text={unit.entry} />
        <MathUnitStatus unitId={unit.id} />
      </header>

      <MathUnitShell
        cardCount={unit.cards.length}
        quizCount={unit.quiz.length}
        practiceCount={unit.practice.length}
        learn={
          <>
            {unit.prereqs.length ? (
              <section aria-labelledby="math-prereqs">
                <h2 id="math-prereqs">Before this unit</h2>
                <ul>
                  {unit.prereqs.map((id) => {
                    const loc = findMathUnitAnywhere(id)
                    return (
                      <li key={id}>
                        {loc ? (
                          <Link href={`${basePath}/${loc.section.id}/${loc.unit.id}`}>
                            <MathInline text={loc.unit.title} />
                          </Link>
                        ) : (
                          id
                        )}
                      </li>
                    )
                  })}
                </ul>
              </section>
            ) : null}

            <section aria-labelledby="math-objectives">
              <h2 id="math-objectives">Objectives</h2>
              <ul>
                {unit.objectives.map((objective, i) => (
                  <MathText key={i} text={objective} as="li" />
                ))}
              </ul>
            </section>

            <MathLecture
              sectionId={section.id}
              unitId={unit.id}
              title={plainMathText(unit.title)}
            />

            <section aria-labelledby="math-study">
              <h2 id="math-study">Study</h2>
              {unit.blocks.map((block, i) => (
                <BlockView key={i} section={section} block={block} />
              ))}
              {(() => {
                const note = codeNoteDisplay(unit.codeNote)
                return (
                  <p className="math-meta">
                    {note.label}: <MathInline text={note.text} />
                  </p>
                )
              })()}
            </section>

            <section aria-labelledby="math-sources">
              <h2 id="math-sources">Sources</h2>
              <ul className="math-sources">
                {section.sources.map((source) => (
                  <li key={source.id}>
                    <cite>
                      <MathInline text={source.title} />
                    </cite>{' '}
                    — <MathInline text={source.author} /> (
                    <MathInline text={source.publisher} />)
                  </li>
                ))}
              </ul>
            </section>
          </>
        }
        cards={
          <MathCards
            unitId={unit.id}
            cards={unit.cards.map((card) => ({
              frontHtml: renderMathText(card.front),
              backHtml: renderMathText(card.back),
              sourceHtml: renderMathText(mathSourceLabel(section, card.sourceRefs)),
            }))}
          />
        }
        quiz={
          <MathQuiz
            sectionId={section.id}
            unitId={unit.id}
            items={unit.quiz.map((item) => ({
              qHtml: renderMathText(item.q),
              optionsHtml: item.options.map((o) => renderMathText(o)),
              answer: item.answer,
              explanationHtml: renderMathText(item.explanation),
              sourceHtml: renderMathText(mathSourceLabel(section, item.sourceRefs)),
            }))}
          />
        }
        practice={
          <MathPractice
            unitId={unit.id}
            items={unit.practice.map((item) => ({
              kind: item.kind,
              promptHtml: renderMathText(item.prompt),
              rubricHtml: item.rubric.map((r) => renderMathText(r)),
              solutionHtml: renderRichText(item.solution),
              sourceHtml: renderMathText(mathSourceLabel(section, item.sourceRefs)),
            }))}
          />
        }
      />

      {next ? (
        <p className="math-next">
          Next:{' '}
          <Link href={`${basePath}/${next.section.id}/${next.unit.id}`}>
            <MathInline text={next.unit.title} />
          </Link>{' '}
          <span className="math-meta">
            (<MathInline text={next.section.title} />)
          </span>
        </p>
      ) : null}
    </main>
  )
}
