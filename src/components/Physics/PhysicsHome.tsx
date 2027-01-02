import Link from 'next/link'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  PHYSICS_SECTIONS,
  formatHours,
  physicsTotals,
} from '@/lib/physics/registry'
import { PhysicsHubClient, type HubSection } from './PhysicsClient'

/**
 * Physics hub (server): derived totals and plan summaries, then
 * the client island for plan choice/progress. Only a compact
 * unit index crosses to the client — never the content corpus.
 * Rendered at `/` on physics hosts and `/physics` on previews.
 */
export function PhysicsHome({ homeHref }: { homeHref: string }) {
  const totals = physicsTotals()
  const sections: HubSection[] = PHYSICS_SECTIONS.map((section) => ({
    id: section.id,
    number: section.index,
    title: section.title,
    units: section.units.map((unit) => ({
      id: unit.id,
      title: unit.title,
      sectionId: section.id,
      accelerated: unit.accelerated,
      estMinutes: unit.estMinutes,
      cards: unit.cards,
      quiz: unit.quiz,
      practice: unit.practice,
      hasCode: unit.hasCode,
    })),
  }))
  return (
    <main className="physics-page">
      <header className="physics-header">
        <p className="physics-eyebrow">College physics, self-paced</p>
        <h1>Physics</h1>
        <p className="physics-intro">
          From measurement and mechanics to quantum theory, relativity,
          and the frontiers: every unit opens in plain English, then
          explains and applies the key results, states where the approximations hold,
          and gives you flashcards, a quiz, and practice to check
          yourself against. No account needed — progress saves in
          this browser, and signing in only syncs it.
        </p>
        <p className="physics-meta" role="status">
          {totals.sections} sections · {totals.units} units ·{' '}
          {totals.cards.toLocaleString()} flashcards ·{' '}
          {totals.quiz.toLocaleString()} quiz questions ·{' '}
          {totals.practice.toLocaleString()} practice items ·{' '}
          {totals.codeExercises} code exercises · {totals.diagrams}{' '}
          diagrams
        </p>
        <div className="physics-plan-cards">
          <section className="physics-plan-card" aria-label="Normal plan">
            <h2>Normal plan</h2>
            <p>
              All {totals.units} units in order, about{' '}
              {formatHours(totals.normalMinutes)} of study. The full
              path from foundations to advanced theory.
            </p>
          </section>
          <section
            className="physics-plan-card"
            aria-label="Accelerated plan"
          >
            <h2>Accelerated plan</h2>
            <p>
              The {totals.acceleratedUnits} load-bearing units, about{' '}
              {formatHours(totals.acceleratedMinutes)}. For engineers
              and returning learners who want the spine first; every
              other unit stays one click away.
            </p>
          </section>
        </div>
        <p className="physics-intro">
          Start with Section 1, Unit 1 (measurement and SI units). The
          course is calculus-based and progresses from introductory
          college physics to selected first-year graduate topics.
          Choose Normal for every unit or Accelerated for the core
          spine; both plans begin with the foundations, and switching
          plans only changes which units are highlighted as your path.
        </p>
        <p className="sf-controls">
          <span className="physics-meta">Reference:</span>
          <Link className="sf-pill" href="/physics/constants">
            Constants
          </Link>
          <Link className="sf-pill" href="/physics/sources">
            Sources
          </Link>
        </p>
      </header>
      <LocalMergePrompt />
      <PhysicsHubClient sections={sections} homeHref={homeHref} />
    </main>
  )
}
