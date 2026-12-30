import Link from 'next/link'

const TABS = [
  ['today', 'Today'],
  ['learn', 'Learn'],
  ['cards', 'Cards'],
  ['quiz', 'Quiz'],
  ['practice', 'Practice'],
  ['reference', 'Reference'],
] as const

/**
 * Server-rendered Suspense fallback (F-33): real tab navigation
 * and an explanation instead of a bare "Loading…" — what a no-JS
 * or slow-network visitor actually sees first.
 */
export function SectionFallback({ route }: { route: string }) {
  return (
    <div className="study-study">
      <nav className="study-tabs" aria-label="Section">
        {TABS.map(([tab, label]) => (
          <Link
            key={tab}
            href={tab === 'today' ? route : `${route}?tab=${tab}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <p className="study-loading" role="status">
        Loading your progress… Reading works signed out; progress,
        quizzes, and flashcards need JavaScript.
      </p>
    </div>
  )
}
